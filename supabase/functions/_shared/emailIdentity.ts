export const TGHF_FOUNDATION_NAME = "The George Hopenest Foundation";
export const TGHF_CONTACT_EMAIL = "contact@thegeorgehopenestfoundation.org";
export const TGHF_DONATION_EMAIL = "donation@thegeorgehopenestfoundation.org";
export const TGHF_ADMIN_SENDER_EMAIL = "admin@thegeorgehopenestfoundation.org";
export const TGHF_EMAIL_LOGO_URL =
  "https://frjyiiehejrwscroykna.supabase.co/storage/v1/object/public/tghf-impacts/email/tghf-logo.png";

type TghfSenderType = "contact" | "donation" | "admin";

const senderAddresses: Record<TghfSenderType, string> = {
  contact: TGHF_CONTACT_EMAIL,
  donation: TGHF_DONATION_EMAIL,
  admin: TGHF_ADMIN_SENDER_EMAIL,
};

const senderNames: Record<TghfSenderType, string> = {
  contact: TGHF_FOUNDATION_NAME,
  donation: TGHF_FOUNDATION_NAME,
  admin: "TGHF Administration",
};

export function formatTghfSender(type: TghfSenderType, configuredFrom?: string) {
  if (!configuredFrom?.trim()) return undefined;

  const configuredAddress =
    configuredFrom.trim().match(/<([^<>]+)>$/)?.[1]?.trim() ?? configuredFrom.trim();
  const expectedAddress = senderAddresses[type];
  if (configuredAddress.toLowerCase() !== expectedAddress) {
    console.error("Configured Resend sender does not match the TGHF sender identity.", { type });
    return undefined;
  }

  return `${senderNames[type]} <${expectedAddress}>`;
}

export function getTghfAdminRecipient(configuredRecipient?: string) {
  if (configuredRecipient?.trim().toLowerCase() !== TGHF_CONTACT_EMAIL) {
    console.error("ADMIN_EMAIL must be the configured TGHF contact inbox.");
    return undefined;
  }

  return TGHF_CONTACT_EMAIL;
}
