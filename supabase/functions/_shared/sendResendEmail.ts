export type ResendEmail = {
  from?: string;
  to?: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  idempotencyKey: string;
};

export type ResendResult =
  | { sent: true }
  | { sent: false; errorCode: string };

export async function sendResendEmail(email: ResendEmail): Promise<ResendResult> {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) {
    console.error("Resend delivery not configured: RESEND_API_KEY is missing.");
    return { sent: false, errorCode: "RESEND_API_KEY_MISSING" };
  }
  if (!email.from || !email.to) {
    console.error("Resend delivery not configured: sender or recipient is missing.");
    return { sent: false, errorCode: "RESEND_ADDRESS_MISSING" };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": email.idempotencyKey,
      },
      body: JSON.stringify({
        from: email.from,
        to: [email.to],
        subject: email.subject,
        html: email.html,
        text: email.text,
        ...(email.replyTo ? { reply_to: email.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(15_000),
    });

    if (!response.ok) {
      console.error("Resend delivery failed.", { status: response.status });
      return { sent: false, errorCode: `RESEND_HTTP_${response.status}` };
    }
    return { sent: true };
  } catch {
    console.error("Resend delivery failed due to a network or timeout error.");
    return { sent: false, errorCode: "RESEND_NETWORK_ERROR" };
  }
}
