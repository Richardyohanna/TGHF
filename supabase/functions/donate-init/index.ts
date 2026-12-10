import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const secretKey = Deno.env.get("FLW_SECRET_KEY");
    const environment = (Deno.env.get("FLW_ENVIRONMENT") ?? "test").toLowerCase();
    const redirectUrl = Deno.env.get("FLW_REDIRECT_URL");

    if (!supabaseUrl || !serviceRoleKey || !secretKey || !redirectUrl) {
      return new Response(JSON.stringify({ error: "Flutterwave configuration is incomplete." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!["test", "live"].includes(environment)) {
      return new Response(JSON.stringify({ error: "FLW_ENVIRONMENT must be test or live." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await request.json();
    const currency = String(body.currency ?? "").toUpperCase();
    const amount = Number(body.amount);
    const donorName = String(body.fullName ?? "").trim();
    const donorEmail = String(body.email ?? "").trim();
    const donorPhone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();
    const isAnonymous = Boolean(body.isAnonymous);

    if (!["NGN", "USD"].includes(currency)) {
      return new Response(JSON.stringify({ error: "Currency must be NGN or USD." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      return new Response(JSON.stringify({ error: "A valid donation amount is required." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if ((currency === "NGN" && amount < 100) || (currency === "USD" && amount < 1)) {
      return new Response(JSON.stringify({ error: "Donation amount is below the allowed minimum." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (amount > (currency === "NGN" ? 100_000_000 : 100_000)) {
      return new Response(JSON.stringify({ error: "Donation amount is above the allowed maximum." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!donorEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail)) {
      return new Response(JSON.stringify({ error: "A valid donor email is required." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!isAnonymous && !donorName) {
      return new Response(JSON.stringify({ error: "Donor name is required unless donating anonymously." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const normalizedAmount = Math.round(amount * 100) / 100;
    const txRef = `TGHF-${crypto.randomUUID()}`;
    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const { error: insertError } = await supabase.from("donations").insert({
      tx_ref: txRef,
      donor_name: isAnonymous ? null : donorName,
      donor_email: donorEmail,
      donor_phone: donorPhone || null,
      amount: normalizedAmount,
      currency,
      message: message || null,
      is_anonymous: isAnonymous,
      payment_status: "pending",
    });
    if (insertError) {
      return new Response(JSON.stringify({ error: "Could not create the pending donation." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const flutterwaveResponse = await fetch("https://api.flutterwave.com/v3/payments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tx_ref: txRef,
        amount: normalizedAmount,
        currency,
        redirect_url: redirectUrl,
        customer: {
          email: donorEmail,
          name: isAnonymous ? "Anonymous donor" : donorName,
          phonenumber: donorPhone || undefined,
        },
        customizations: {
          title: "The George Hopenest Foundation",
          description: "Financial donation",
          logo: `${Deno.env.get("SITE_URL") ?? ""}/logo.png`,
        },
        meta: {
          is_anonymous: isAnonymous,
          tghf_environment: environment,
        },
      }),
    });

    const flutterwaveBody = await flutterwaveResponse.json();
    if (!flutterwaveResponse.ok || flutterwaveBody.status !== "success" || !flutterwaveBody.data?.link) {
      await supabase
        .from("donations")
        .update({ payment_status: "failed" })
        .eq("tx_ref", txRef);
      console.error("Flutterwave checkout initialization failed", flutterwaveResponse.status, flutterwaveBody);
      return new Response(JSON.stringify({ error: "Could not initialize payment." }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({
      checkoutUrl: flutterwaveBody.data.link,
      txRef,
      amount: normalizedAmount,
      currency,
    }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Donation initialization failed", error);
    return new Response(JSON.stringify({ error: "Could not initialize payment." }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
