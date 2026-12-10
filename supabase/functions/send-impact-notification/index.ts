import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const adminEmail = Deno.env.get("ADMIN_EMAIL");
    const fromEmail = Deno.env.get("RESEND_FROM_EMAIL");
    const siteUrl = Deno.env.get("SITE_URL") ?? "https://tghf.org";

    if (!supabaseUrl || !serviceRoleKey || !resendApiKey || !adminEmail || !fromEmail) {
      return new Response(
        JSON.stringify({ ok: false, error: "Email integration environment variables are missing." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const authHeader = request.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData.user) {
      return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: admin } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", userData.user.id)
      .maybeSingle();
    if (!admin) {
      return new Response(JSON.stringify({ ok: false, error: "Forbidden" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { action, impact } = await request.json();
    if (!impact?.title || !["published", "updated", "unpublished"].includes(action)) {
      return new Response(JSON.stringify({ ok: false, error: "Invalid notification payload" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const labels = {
      published: "Published",
      updated: "Updated and Republished",
      unpublished: "Unpublished",
    };
    const status = impact.status === "published" ? "Published" : "Draft";
    const sentAt = new Date().toLocaleString("en-NG", { timeZone: "Africa/Lagos" });
    const publicLink = action === "unpublished"
      ? `${siteUrl}/admin/impacts`
      : `${siteUrl}/impact/${impact.slug}`;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [adminEmail],
        subject: `TGHF Impact ${labels[action]}: ${impact.title}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#334155">
            <div style="background:#063B70;padding:24px;color:white">
              <h1 style="margin:0;font-size:22px">The George Hopenest Foundation</h1>
            </div>
            <div style="padding:24px;border:1px solid #e2e8f0">
              <p style="text-transform:uppercase;font-size:12px;font-weight:bold;color:#07549A">${labels[action]}</p>
              <h2 style="color:#063B70">${impact.title}</h2>
              <p><strong>Publication status:</strong> ${status}</p>
              <p><strong>Date and time:</strong> ${sentAt}</p>
              <p><a href="${publicLink}" style="display:inline-block;background:#063B70;color:white;text-decoration:none;padding:12px 18px;border-radius:6px;font-weight:bold">Open in TGHF</a></p>
            </div>
          </div>
        `,
      }),
    });

    if (!resendResponse.ok) {
      const responseText = await resendResponse.text();
      console.error("Resend notification failed", resendResponse.status, responseText);
      return new Response(JSON.stringify({ ok: false, error: "Email delivery failed." }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Notification function failed", error);
    return new Response(JSON.stringify({ ok: false, error: "Notification failed." }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
