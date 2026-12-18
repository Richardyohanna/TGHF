import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const jsonHeaders = { "Content-Type": "application/json" };

Deno.serve(async (request) => {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const secretHash = Deno.env.get("FLW_SECRET_HASH");
    if (!secretHash) {
      console.error("FLW_SECRET_HASH is missing");
      return new Response("Webhook not configured", { status: 500, headers: jsonHeaders });
    }

    const suppliedHash = request.headers.get("verif-hash");
    if (!suppliedHash || suppliedHash !== secretHash) {
      console.error("Rejected Flutterwave webhook with invalid signature");
      return new Response("Invalid signature", { status: 401, headers: jsonHeaders });
    }

    const payload = await request.json();
    const transaction = payload.data;
    const txRef = String(transaction?.tx_ref ?? "");
    const transactionId = String(transaction?.id ?? "");
    if (!txRef || !transactionId) {
      return new Response("Invalid webhook payload", { status: 400, headers: jsonHeaders });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) {
      return new Response("Webhook server is not configured", { status: 500, headers: jsonHeaders });
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const { data: donation } = await supabase
      .from("donations")
      .select("tx_ref")
      .eq("tx_ref", txRef)
      .maybeSingle();
    if (!donation) {
      console.error("Webhook referenced unknown transaction", txRef);
      return new Response("Unknown transaction", { status: 404, headers: jsonHeaders });
    }

    const verificationResponse = await fetch(
      `${supabaseUrl}/functions/v1/verify-donation`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${serviceRoleKey}`,
          "apikey": serviceRoleKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ txRef, transactionId }),
      },
    );
    if (!verificationResponse.ok) {
      console.error("Independent Flutterwave verification failed", verificationResponse.status);
      return new Response(JSON.stringify({ received: false }), {
        status: 502,
        headers: jsonHeaders,
      });
    }

    const verificationResult = await verificationResponse.json();
    if (!["successful", "failed", "pending"].includes(verificationResult.status)) {
      console.error("Donation verification returned an unexpected response.");
      return new Response(JSON.stringify({ received: false }), {
        status: 502,
        headers: jsonHeaders,
      });
    }
    if (
      verificationResult.status === "pending" ||
      (verificationResult.status === "successful" &&
        (verificationResult.emailStatuses?.donor !== "sent" ||
          verificationResult.emailStatuses?.admin !== "sent"))
    ) {
      return new Response(JSON.stringify({ received: false, status: verificationResult.status }), {
        status: 503,
        headers: jsonHeaders,
      });
    }

    return new Response(JSON.stringify({ received: true, status: verificationResult.status }), {
      status: 200,
      headers: jsonHeaders,
    });
  } catch (error) {
    console.error("Flutterwave webhook processing failed", error);
    return new Response("Webhook processing failed", { status: 500, headers: jsonHeaders });
  }
});
