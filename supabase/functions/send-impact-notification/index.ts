import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { createImpactNotificationEmail } from "../_shared/emailTemplates.ts";
import {
  formatTghfSender,
  getTghfAdminRecipient,
  TGHF_CONTACT_EMAIL,
} from "../_shared/emailIdentity.ts";
import { sendResendEmail } from "../_shared/sendResendEmail.ts";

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
    const adminEmail = getTghfAdminRecipient(Deno.env.get("ADMIN_EMAIL"));
    const fromEmail = formatTghfSender("admin", Deno.env.get("ADMIN_RESEND_FROM_EMAIL"));
    const siteUrl = Deno.env.get("SITE_URL") ?? "https://www.thegeorgehopenestfoundation.org";

    if (!supabaseUrl || !serviceRoleKey || !adminEmail || !fromEmail || !Deno.env.get("RESEND_API_KEY")) {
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
      : `${siteUrl}/impact/${encodeURIComponent(String(impact.slug ?? ""))}`;
    const template = createImpactNotificationEmail(
      labels[action],
      String(impact.title),
      status,
      sentAt,
      publicLink,
      siteUrl,
    );
    const result = await sendResendEmail({
      from: fromEmail,
      to: adminEmail,
      subject: template.subject,
      html: template.html,
      text: template.text,
      replyTo: TGHF_CONTACT_EMAIL,
      idempotencyKey: `tghf-impact-${String(impact.id)}-${action}-${String(impact.updated_at)}`,
    });

    if (!result.sent) {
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
