import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { submissionDefinitions, validateSubmission } from "./validation.ts";
import {
  createSubmissionAdminEmail,
  createSubmissionVisitorEmail,
  type SubmissionType,
} from "../_shared/emailTemplates.ts";
import {
  formatTghfSender,
  getTghfAdminRecipient,
  TGHF_CONTACT_EMAIL,
} from "../_shared/emailIdentity.ts";
import { sendResendEmail } from "../_shared/sendResendEmail.ts";

const defaultAllowedOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
  "https://thegeorgehopenestfoundation.org",
  "https://www.thegeorgehopenestfoundation.org",
]);

function getAllowedOrigins() {
  const origins = new Set(defaultAllowedOrigins);
  const siteUrl = Deno.env.get("SITE_URL");
  if (siteUrl) {
    try {
      origins.add(new URL(siteUrl).origin);
    } catch {
      console.error("SITE_URL is not a valid URL.");
    }
  }
  return origins;
}

function responseHeaders(request: Request) {
  const headers = new Headers({
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  });
  const origin = request.headers.get("Origin");
  if (origin && getAllowedOrigins().has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "authorization, apikey, x-client-info, content-type");
    headers.set("Access-Control-Max-Age", "86400");
  }
  return headers;
}

function jsonResponse(request: Request, body: Record<string, unknown>, status: number) {
  return new Response(JSON.stringify(body), { status, headers: responseHeaders(request) });
}

function getClientIp(request: Request) {
  const cloudflareIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cloudflareIp) return cloudflareIp;
  const forwardedIps = request.headers.get("x-forwarded-for")?.split(",").map((ip) => ip.trim()).filter(Boolean);
  return forwardedIps?.at(-1);
}

async function hashIp(ip: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

type EmailDeliveryStatus = "pending" | "sent" | "failed";
type SubmissionRecipient = "visitor" | "admin";
type PersistedSubmission = {
  id: string;
  submission_type: string;
  full_name: string;
  email: string;
  form_data: unknown;
  submitted_at: string;
};

const emailClaimLeaseMs = 5 * 60 * 1000;

function stringFields(value: unknown): Record<string, string> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  const fields: Record<string, string> = {};
  for (const [key, field] of Object.entries(value)) {
    if (typeof field === "string") fields[key] = field;
    else if (typeof field === "number" && Number.isFinite(field)) fields[key] = String(field);
  }
  return fields;
}

async function getSubmissionEmailStatus(
  supabase: ReturnType<typeof createClient>,
  submissionId: string,
  recipient: SubmissionRecipient,
): Promise<EmailDeliveryStatus> {
  const prefix = recipient === "visitor" ? "visitor" : "admin";
  const { data, error } = await supabase
    .from("submissions")
    .select(`${prefix}_email_sent_at, ${prefix}_email_claimed_at, ${prefix}_email_last_error`)
    .eq("id", submissionId)
    .maybeSingle();
  if (error || !data) {
    console.error("Could not read submission email status.", { recipient, error: error?.message });
    return "pending";
  }
  if (data[`${prefix}_email_sent_at`]) return "sent";

  const claimedAt = data[`${prefix}_email_claimed_at`];
  if (claimedAt && Date.parse(claimedAt) > Date.now() - emailClaimLeaseMs) return "pending";
  return data[`${prefix}_email_last_error`] ? "failed" : "pending";
}

async function sendTrackedSubmissionEmail(
  supabase: ReturnType<typeof createClient>,
  submission: PersistedSubmission,
  type: SubmissionType,
  fields: Record<string, string>,
  recipient: SubmissionRecipient,
): Promise<EmailDeliveryStatus> {
  const prefix = recipient === "visitor" ? "visitor" : "admin";
  const sentColumn = `${prefix}_email_sent_at`;
  const claimedColumn = `${prefix}_email_claimed_at`;
  const errorColumn = `${prefix}_email_last_error`;
  const claimTime = new Date().toISOString();
  const staleClaimBefore = new Date(Date.now() - emailClaimLeaseMs).toISOString();
  const sender = recipient === "admin"
    ? formatTghfSender("admin", Deno.env.get("ADMIN_RESEND_FROM_EMAIL"))
    : formatTghfSender(
      "contact",
      Deno.env.get("CONTACT_RESEND_FROM_EMAIL") ?? Deno.env.get("RESEND_FROM_EMAIL"),
    );
  const to = recipient === "visitor"
    ? submission.email
    : getTghfAdminRecipient(Deno.env.get("ADMIN_EMAIL"));
  const siteUrl = Deno.env.get("SITE_URL") ?? "https://www.thegeorgehopenestfoundation.org";
  const template = recipient === "visitor"
    ? createSubmissionVisitorEmail(type, submission.full_name, siteUrl, fields)
    : createSubmissionAdminEmail(
      type,
      submission.full_name,
      submission.email,
      fields,
      submission.submitted_at,
      siteUrl,
    );

  const { data: claim, error: claimError } = await supabase
    .from("submissions")
    .update({ [claimedColumn]: claimTime, [errorColumn]: null })
    .eq("id", submission.id)
    .is(sentColumn, null)
    .or(`${claimedColumn}.is.null,${claimedColumn}.lt.${staleClaimBefore}`)
    .select("id")
    .maybeSingle();

  if (claimError) {
    console.error("Could not claim submission email delivery.", { recipient, error: claimError.message });
    return "pending";
  }
  if (!claim) {
    return getSubmissionEmailStatus(supabase, submission.id, recipient);
  }

  const result = await sendResendEmail({
    from: sender,
    to,
    subject: template.subject,
    html: template.html,
    text: template.text,
    replyTo: recipient === "admin" ? submission.email : TGHF_CONTACT_EMAIL,
    idempotencyKey: `tghf-submission-${submission.id}-${recipient}`,
  });
  const { error: updateError } = await supabase
    .from("submissions")
    .update({
      [sentColumn]: result.sent ? new Date().toISOString() : null,
      [claimedColumn]: null,
      [errorColumn]: result.sent ? null : result.errorCode,
    })
    .eq("id", submission.id);

  if (updateError) {
    console.error("Could not persist submission email outcome.", { recipient, error: updateError.message });
    return "pending";
  }
  return result.sent ? "sent" : "failed";
}

async function sendSubmissionNotifications(
  supabase: ReturnType<typeof createClient>,
  submission: PersistedSubmission,
  type: SubmissionType,
  fields: Record<string, string>,
) {
  const [visitor, admin] = await Promise.all([
    sendTrackedSubmissionEmail(supabase, submission, type, fields, "visitor"),
    sendTrackedSubmissionEmail(supabase, submission, type, fields, "admin"),
  ]);
  const notificationStatus: EmailDeliveryStatus = visitor === "sent" && admin === "sent"
    ? "sent"
    : visitor === "pending" || admin === "pending"
    ? "pending"
    : "failed";
  const { error } = await supabase
    .from("submissions")
    .update({ notification_status: notificationStatus })
    .eq("id", submission.id);
  if (error) {
    console.error("Could not persist submission notification status.", error.message);
    return { visitor: "pending" as const, admin: "pending" as const, notificationStatus: "pending" as const };
  }
  return { visitor, admin, notificationStatus };
}

Deno.serve(async (request) => {
  const origin = request.headers.get("Origin");
  if (origin && !getAllowedOrigins().has(origin)) {
    return jsonResponse(request, { ok: false, error: "Origin is not allowed." }, 403);
  }
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: responseHeaders(request) });
  }
  if (request.method !== "POST") {
    return jsonResponse(request, { ok: false, error: "Method not allowed." }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const rateLimitSecret = Deno.env.get("SUBMISSION_RATE_LIMIT_SECRET");
    if (!supabaseUrl || !serviceRoleKey || !rateLimitSecret || rateLimitSecret.length < 32) {
      console.error("Submission function configuration is incomplete.");
      return jsonResponse(request, { ok: false, error: "Form submissions are temporarily unavailable." }, 500);
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 16_384) {
      return jsonResponse(request, { ok: false, error: "The submission is too large." }, 413);
    }

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse(request, { ok: false, error: "The request body must be valid JSON." }, 400);
    }

    const validation = validateSubmission(body);
    if (!validation.ok) {
      return jsonResponse(request, { ok: false, error: validation.error }, 400);
    }

    const clientIp = getClientIp(request);
    if (!clientIp || clientIp.length > 128) {
      return jsonResponse(request, { ok: false, error: "Could not verify the request source. Please try again." }, 400);
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const ipHash = await hashIp(clientIp, rateLimitSecret);
    const { data: withinLimit, error: rateLimitError } = await supabase.rpc("consume_submission_rate_limit", {
      p_key_hash: ipHash,
      p_limit: 5,
      p_window_seconds: 60,
    });
    if (rateLimitError) {
      console.error("Submission rate limit check failed:", rateLimitError.message);
      return jsonResponse(request, { ok: false, error: "Form submissions are temporarily unavailable." }, 500);
    }
    if (!withinLimit) {
      return jsonResponse(request, { ok: false, error: "Too many submissions. Please wait a minute and try again." }, 429);
    }

    const { type, requestId, fields, numericFields } = validation.value;
    const { data: inserted, error: saveError } = await supabase
      .from("submissions")
      .insert({
        request_id: requestId,
        submission_type: type,
        full_name: fields.fullName,
        email: fields.email,
        phone: fields.phone || null,
        subject: fields.subject || fields.partnershipType || fields.programme || fields.category || null,
        message: fields.message || fields.proposal || fields.offering || null,
        form_data: { ...fields, ...numericFields },
      })
      .select("id, submission_type, full_name, email, form_data, submitted_at")
      .single();

    let saved = inserted as PersistedSubmission | null;
    let duplicate = false;
    if (saveError?.code === "23505") {
      const { data: existing, error: lookupError } = await supabase
        .from("submissions")
        .select("id, submission_type, full_name, email, form_data, submitted_at")
        .eq("request_id", requestId)
        .maybeSingle();
      if (!lookupError && existing) {
        saved = existing as PersistedSubmission;
        duplicate = true;
      }
    }
    if ((saveError && !duplicate) || !saved) {
      console.error("Submission save failed:", saveError?.message ?? "No submission record was returned.");
      return jsonResponse(request, { ok: false, error: "We could not save your submission. Please try again." }, 500);
    }

    if (!Object.hasOwn(submissionDefinitions, saved.submission_type)) {
      console.error("Saved submission has an unsupported type.", saved.id);
      return jsonResponse(request, { ok: false, error: "We could not process your submission." }, 500);
    }
    const savedType = saved.submission_type as SubmissionType;
    const savedFields = stringFields(saved.form_data);
    const emailStatuses = await sendSubmissionNotifications(supabase, saved, savedType, savedFields);
    return jsonResponse(request, {
      ok: true,
      duplicate,
      notificationSent: emailStatuses.notificationStatus === "sent",
      notificationStatus: emailStatuses.notificationStatus,
      emailStatuses: { visitor: emailStatuses.visitor, admin: emailStatuses.admin },
    }, duplicate ? 200 : 201);
  } catch (error) {
    console.error("Submission function failed:", error);
    return jsonResponse(request, { ok: false, error: "We could not process your submission. Please try again." }, 500);
  }
});
