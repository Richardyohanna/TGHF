import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function sendReceiptEmails(supabase: ReturnType<typeof createClient>, donation: Record<string, unknown>) {
  const txRef = String(donation.tx_ref);
  await supabase
    .from("donation_receipts")
    .insert({ tx_ref: txRef })
    .maybeSingle();
  const { data: receipt } = await supabase
    .from("donation_receipts")
    .select("*")
    .eq("tx_ref", txRef)
    .maybeSingle();

  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  const donorEmail = String(donation.donor_email ?? "");
  const adminEmail = Deno.env.get("DONATION_ADMIN_EMAIL") ?? Deno.env.get("ADMIN_EMAIL");
  const fromEmail = Deno.env.get("RESEND_FROM_EMAIL");
  const siteUrl = Deno.env.get("SITE_URL") ?? "https://tghf.org";
  if (!resendApiKey || !fromEmail) return;

  const amount = Number(donation.amount).toLocaleString("en-NG", {
    minimumFractionDigits: donation.currency === "USD" ? 2 : 0,
    maximumFractionDigits: donation.currency === "USD" ? 2 : 2,
  });
  const symbol = donation.currency === "NGN" ? "₦" : "$";
  const donorName = donation.is_anonymous ? "Anonymous donor" : String(donation.donor_name ?? "Supporter");
  const paidAt = donation.paid_at ? new Date(String(donation.paid_at)).toLocaleString("en-NG", { timeZone: "Africa/Lagos" }) : new Date().toLocaleString("en-NG", { timeZone: "Africa/Lagos" });

  if (!receipt?.donor_email_sent_at && donorEmail) {
    const { data: donorClaim } = await supabase
      .from("donation_receipts")
      .update({ donor_email_claimed_at: new Date().toISOString() })
      .eq("tx_ref", txRef)
      .is("donor_email_claimed_at", null)
      .select("tx_ref")
      .maybeSingle();
    if (donorClaim) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: fromEmail,
          to: [donorEmail],
          subject: "Thank You for Supporting The George Hopenest Foundation",
          html: `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#334155"><div style="background:#063B70;padding:24px;color:white"><h1 style="margin:0">The George Hopenest Foundation</h1></div><div style="padding:24px;border:1px solid #e2e8f0"><p>Dear ${donorName},</p><p>Thank you for supporting TGHF.</p><p><strong>Donation:</strong> ${symbol}${amount} ${donation.currency}<br><strong>Transaction reference:</strong> ${txRef}<br><strong>Payment date:</strong> ${paidAt}</p><p><a href="${siteUrl}" style="color:#07549A;font-weight:bold">Visit the TGHF website</a></p></div></div>`,
        }),
      });
      if (response.ok) {
        await supabase.from("donation_receipts").update({ donor_email_sent_at: new Date().toISOString() }).eq("tx_ref", txRef);
      } else {
        console.error("Donor receipt failed", await response.text());
      }
    }
  }

  if (!receipt?.admin_email_sent_at && adminEmail) {
    const { data: adminClaim } = await supabase
      .from("donation_receipts")
      .update({ admin_email_claimed_at: new Date().toISOString() })
      .eq("tx_ref", txRef)
      .is("admin_email_claimed_at", null)
      .select("tx_ref")
      .maybeSingle();
    if (adminClaim) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: fromEmail,
          to: [adminEmail],
          subject: "New Donation Received - TGHF",
          html: `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#334155"><h1 style="color:#063B70">New Donation Received – TGHF</h1><p><strong>Donor:</strong> ${donorName}<br><strong>Email:</strong> ${donorEmail}<br><strong>Donation:</strong> ${symbol}${amount} ${donation.currency}<br><strong>Transaction reference:</strong> ${txRef}<br><strong>Status:</strong> Successful<br><strong>Payment date:</strong> ${paidAt}</p></div>`,
        }),
      });
      if (response.ok) {
        await supabase.from("donation_receipts").update({ admin_email_sent_at: new Date().toISOString() }).eq("tx_ref", txRef);
      } else {
        console.error("Admin donation receipt failed", await response.text());
      }
    }
  }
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
      return new Response(JSON.stringify({ status: "successful", txRef, amount: donation.amount, currency: donation.currency }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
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
        await supabase.from("donations").update({ payment_status: "failed", flutterwave_transaction_id: String(transactionId), payment_method: transaction.payment_type ?? null }).eq("tx_ref", txRef);
        return new Response(JSON.stringify({ status: "failed", txRef }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
      return new Response(JSON.stringify({ status: "pending", txRef }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const paidAt = new Date().toISOString();
    const { data: updated } = await supabase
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

    if (updated) await sendReceiptEmails(supabase, updated);
    else {
      const { data: alreadyUpdated } = await supabase.from("donations").select("*").eq("tx_ref", txRef).maybeSingle();
      if (alreadyUpdated) await sendReceiptEmails(supabase, alreadyUpdated);
    }

    return new Response(JSON.stringify({ status: "successful", txRef, amount: donation.amount, currency: donation.currency }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Donation verification failed", error);
    return new Response(JSON.stringify({ error: "Could not verify donation." }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
