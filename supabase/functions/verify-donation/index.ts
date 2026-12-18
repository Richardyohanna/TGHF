import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { createDonationAdminEmail, createDonationDonorEmail } from "../_shared/emailTemplates.ts";
import {
  formatTghfSender,
  getTghfAdminRecipient,
  TGHF_DONATION_EMAIL,
} from "../_shared/emailIdentity.ts";
import { sendResendEmail } from "../_shared/sendResendEmail.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

type ReceiptStatus = "pending" | "sent" | "failed";
type ReceiptRecipient = "donor" | "admin";
type ReceiptColumnSet = {
  sent: string;
  claimed: string;
  lastError: string;
};

const receiptClaimLeaseMs = 5 * 60 * 1000;

function receiptColumns(recipient: ReceiptRecipient): ReceiptColumnSet {
  return recipient === "donor"
    ? {
      sent: "donor_email_sent_at",
      claimed: "donor_email_claimed_at",
      lastError: "donor_email_last_error",
    }
    : {
      sent: "admin_email_sent_at",
      claimed: "admin_email_claimed_at",
      lastError: "admin_email_last_error",
    };
}

async function getReceiptStatus(
  supabase: ReturnType<typeof createClient>,
  txRef: string,
  recipient: ReceiptRecipient,
): Promise<ReceiptStatus> {
  const columns = receiptColumns(recipient);
  const { data, error } = await supabase
    .from("donation_receipts")
    .select(`${columns.sent}, ${columns.claimed}, ${columns.lastError}`)
    .eq("tx_ref", txRef)
    .maybeSingle();
  if (error || !data) {
    console.error("Could not read donation email status.", { recipient, error: error?.message });
    return "pending";
  }
  if (data[columns.sent]) return "sent";
  const claimedAt = data[columns.claimed];
  if (claimedAt && Date.parse(claimedAt) > Date.now() - receiptClaimLeaseMs) return "pending";
  return data[columns.lastError] ? "failed" : "pending";
}

async function sendTrackedDonationEmail(
  supabase: ReturnType<typeof createClient>,
  donation: Record<string, unknown>,
  recipient: ReceiptRecipient,
): Promise<ReceiptStatus> {
  const txRef = String(donation.tx_ref);
  const columns = receiptColumns(recipient);
  const claimTime = new Date().toISOString();
  const staleClaimBefore = new Date(Date.now() - receiptClaimLeaseMs).toISOString();
  const donorEmail = String(donation.donor_email ?? "");
  const adminEmail = getTghfAdminRecipient(Deno.env.get("ADMIN_EMAIL"));
  const to = recipient === "donor" ? donorEmail : adminEmail;
  const donorName = donation.is_anonymous ? "Anonymous donor" : String(donation.donor_name ?? "Supporter");
  const donationData = {
    donorName,
    donorEmail,
    amount: Number(donation.amount),
    currency: String(donation.currency),
    transactionReference: txRef,
    donationDate: String(donation.paid_at ?? donation.created_at ?? new Date().toISOString()),
    siteUrl: Deno.env.get("SITE_URL") ?? "https://www.thegeorgehopenestfoundation.org",
  };
  const template = recipient === "donor"
    ? createDonationDonorEmail(donationData)
    : createDonationAdminEmail(donationData);

  const { data: claim, error: claimError } = await supabase
    .from("donation_receipts")
    .update({ [columns.claimed]: claimTime, [columns.lastError]: null })
    .eq("tx_ref", txRef)
    .is(columns.sent, null)
    .or(`${columns.claimed}.is.null,${columns.claimed}.lt.${staleClaimBefore}`)
    .select("tx_ref")
    .maybeSingle();
  if (claimError) {
    console.error("Could not claim donation email delivery.", { recipient, error: claimError.message });
    return "pending";
  }
  if (!claim) return getReceiptStatus(supabase, txRef, recipient);

  const result = await sendResendEmail({
    from: recipient === "admin"
      ? formatTghfSender("admin", Deno.env.get("ADMIN_RESEND_FROM_EMAIL"))
      : formatTghfSender("donation", Deno.env.get("DONATION_RESEND_FROM_EMAIL")),
    to,
    subject: template.subject,
    html: template.html,
    text: template.text,
    replyTo: recipient === "admin" ? donorEmail : TGHF_DONATION_EMAIL,
    idempotencyKey: `tghf-donation-${txRef}-${recipient}`,
  });
  const { error: updateError } = await supabase
    .from("donation_receipts")
    .update({
      [columns.sent]: result.sent ? new Date().toISOString() : null,
      [columns.claimed]: null,
      [columns.lastError]: result.sent ? null : result.errorCode,
    })
    .eq("tx_ref", txRef);
  if (updateError) {
    console.error("Could not persist donation email outcome.", { recipient, error: updateError.message });
    return "pending";
  }
  return result.sent ? "sent" : "failed";
}

async function sendReceiptEmails(
  supabase: ReturnType<typeof createClient>,
  donation: Record<string, unknown>,
) {
  if (donation.payment_status !== "successful") {
    return { donor: "pending" as const, admin: "pending" as const };
  }

  const txRef = String(donation.tx_ref);
  const { error: insertError } = await supabase
    .from("donation_receipts")
    .upsert({ tx_ref: txRef }, { onConflict: "tx_ref", ignoreDuplicates: true });
  if (insertError) {
    console.error("Could not initialize donation email tracking.", insertError.message);
    return { donor: "pending" as const, admin: "pending" as const };
  }

  const [donor, admin] = await Promise.all([
    sendTrackedDonationEmail(supabase, donation, "donor"),
    sendTrackedDonationEmail(supabase, donation, "admin"),
  ]);
  return { donor, admin };
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const secretKey = Deno.env.get("FLW_SECRET_KEY");
    if (!supabaseUrl || !serviceRoleKey || !secretKey) {
      return new Response(JSON.stringify({ error: "Payment verification is not configured." }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const { txRef, transactionId } = await request.json();
    if (!txRef || !transactionId) {
      return new Response(JSON.stringify({ error: "Transaction reference and transaction ID are required." }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const { data: donation, error: donationError } = await supabase
      .from("donations")
      .select("*")
      .eq("tx_ref", txRef)
      .maybeSingle();
    if (donationError || !donation) {
      return new Response(JSON.stringify({ error: "Donation record was not found." }), { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    if (donation.payment_status === "failed") {
      return new Response(JSON.stringify({ status: "failed", txRef }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    if (donation.payment_status === "successful") {
      const emailStatuses = await sendReceiptEmails(supabase, donation);
      return new Response(JSON.stringify({
        status: "successful",
        txRef,
        amount: donation.amount,
        currency: donation.currency,
        emailStatuses,
      }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const verification = await fetch(`https://api.flutterwave.com/v3/transactions/${encodeURIComponent(String(transactionId))}/verify`, {
      headers: { Authorization: `Bearer ${secretKey}` },
    });
    const verificationBody = await verification.json();
    const transaction = verificationBody.data;
    const verified =
      verification.ok &&
      verificationBody.status === "success" &&
      transaction?.status === "successful" &&
      String(transaction.tx_ref) === txRef &&
      String(transaction.currency).toUpperCase() === String(donation.currency).toUpperCase() &&
      Number(transaction.amount) === Number(donation.amount);

    if (!verified) {
      if (transaction?.status === "failed" || transaction?.status === "cancelled") {
        const { error: updateError } = await supabase
          .from("donations")
          .update({
            payment_status: "failed",
            flutterwave_transaction_id: String(transactionId),
            payment_method: transaction.payment_type ?? null,
          })
          .eq("tx_ref", txRef)
          .eq("payment_status", "pending");
        if (updateError) {
          console.error("Could not save failed donation status.", updateError.message);
          return new Response(JSON.stringify({ error: "Could not save payment status." }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
        }
        return new Response(JSON.stringify({ status: "failed", txRef }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
      return new Response(JSON.stringify({ status: "pending", txRef }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const paidAt = new Date().toISOString();
    const { data: updated, error: paymentUpdateError } = await supabase
      .from("donations")
      .update({
        payment_status: "successful",
        flutterwave_transaction_id: String(transaction.id ?? transactionId),
        payment_method: transaction.payment_type ?? null,
        paid_at: paidAt,
      })
      .eq("tx_ref", txRef)
      .eq("payment_status", "pending")
      .select("*")
      .maybeSingle();

    if (paymentUpdateError) {
      console.error("Could not persist verified donation status.", paymentUpdateError.message);
    }
    let confirmedDonation = updated;
    if (!confirmedDonation) {
      const { data: alreadyUpdated, error: readError } = await supabase
        .from("donations")
        .select("*")
        .eq("tx_ref", txRef)
        .maybeSingle();
      if (readError) {
        console.error("Could not confirm verified donation status.", readError.message);
      }
      confirmedDonation = alreadyUpdated;
    }
    if (!confirmedDonation || confirmedDonation.payment_status !== "successful") {
      return new Response(JSON.stringify({ error: "Payment was verified, but could not be recorded." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const emailStatuses = await sendReceiptEmails(supabase, confirmedDonation);

    return new Response(JSON.stringify({
      status: "successful",
      txRef,
      amount: confirmedDonation.amount,
      currency: confirmedDonation.currency,
      emailStatuses,
    }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Donation verification failed", error);
    return new Response(JSON.stringify({ error: "Could not verify donation." }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
