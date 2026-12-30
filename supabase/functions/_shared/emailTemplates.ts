import {
  TGHF_CONTACT_EMAIL,
  TGHF_EMAIL_LOGO_URL,
  TGHF_FOUNDATION_NAME,
} from "./emailIdentity.ts";

export type EmailTemplate = {
  subject: string;
  html: string;
  text: string;
};
type SubmissionType =
  | "contact"
  | "partnership"
  | "sponsorship"
  | "donation-enquiry"
  | "food-donation"
  | "resource-donation";

const foundationName = TGHF_FOUNDATION_NAME;
const contactEmail = TGHF_CONTACT_EMAIL;
const defaultSiteUrl = "https://www.thegeorgehopenestfoundation.org";

const submissionLabels: Record<SubmissionType, string> = {
  contact: "Contact Enquiry",
  partnership: "Partnership Enquiry",
  sponsorship: "Sponsorship Enquiry",
  "donation-enquiry": "Donation Enquiry",
  "food-donation": "Food Donation Offer",
  "resource-donation": "Resource Donation Offer",
};

const adminSubjects: Record<SubmissionType, string> = {
  contact: "New Contact Enquiry – TGHF Website",
  partnership: "New Partnership Enquiry – TGHF Website",
  sponsorship: "New Sponsorship Enquiry – TGHF Website",
  "donation-enquiry": "New Donation Enquiry – TGHF",
  "food-donation": "New Food Donation Offer – TGHF",
  "resource-donation": "New Resource Donation Offer – TGHF",
};

const visitorSubjects: Record<SubmissionType, string> = {
  contact: "We've received your message – The George Hopenest Foundation",
  partnership: "We've received your partnership enquiry – The George Hopenest Foundation",
  sponsorship: "We've received your sponsorship enquiry – The George Hopenest Foundation",
  "donation-enquiry": "We've received your donation enquiry – The George Hopenest Foundation",
  "food-donation": "We've received your food donation offer – The George Hopenest Foundation",
  "resource-donation": "We've received your resource offer – The George Hopenest Foundation",
};

const fieldLabels: Record<string, string> = {
  fullName: "Name",
  email: "Email address",
  subject: "Subject",
  message: "Message",
  phone: "Phone",
  organisation: "Organisation",
  organization: "Organization name",
  partnershipType: "Partnership type",
  foodSupplyMethod: "Food supply method",
  programme: "Programme",
  proposal: "Partnership proposal",
  supportType: "Support type",
  donationType: "Donation type",
  preferredCurrency: "Preferred donation currency",
  proposedAmount: "Proposed donation amount",
  estimatedAmount: "Estimated sponsorship amount",
  currency: "Selected currency",
  amount: "Legacy estimated amount",
  category: "Offer category",
  offering: "Offer details",
  quantity: "Quantity",
  town: "Town or pickup area",
  availability: "Availability",
  logistics: "Logistics preference",
};

function escapeHtml(value: string) {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (character) => entities[character] ?? character);
}

function normalizeSiteUrl(siteUrl: string) {
  try {
    const url = new URL(siteUrl);
    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.origin;
    }
  } catch {
    console.error("Email template received an invalid site URL.");
  }
  return defaultSiteUrl;
}

function normalizeHttpUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    console.error("Email template received an invalid link.");
  }
  return defaultSiteUrl;
}

function renderEmail(
  subject: string,
  preheader: string,
  heading: string,
  contentHtml: string,
  contentText: string,
  siteUrl: string,
): EmailTemplate {
  const safeSiteUrl = normalizeSiteUrl(siteUrl);
  const logoUrl = escapeHtml(TGHF_EMAIL_LOGO_URL);
  const websiteUrl = escapeHtml(safeSiteUrl);
  const footerHtml = `<p style="margin:0 0 8px;color:#475569;font-size:13px;line-height:20px">${foundationName}</p><p style="margin:0;color:#475569;font-size:13px;line-height:20px"><a href="${websiteUrl}" style="color:#07549A;text-decoration:underline">${websiteUrl}</a><br><a href="mailto:${contactEmail}" style="color:#07549A;text-decoration:underline">${contactEmail}</a></p>`;

  return {
    subject,
    html: `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
  <body style="margin:0;padding:0;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#1e293b">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f1f5f9" style="width:100%;border-collapse:collapse;background-color:#f1f5f9">
      <tr><td align="center" style="padding:24px 12px">
        <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:640px;border-collapse:collapse">
          <tr><td align="center" bgcolor="#ffffff" style="padding:20px 24px 16px;background-color:#ffffff;border-top:4px solid #063B70">
            <img src="${logoUrl}" width="160" alt="The George Hopenest Foundation official logo" style="display:block;width:160px;max-width:100%;height:auto;border:0;outline:none;text-decoration:none">
            <p style="margin:10px 0 0;color:#063B70;font-size:17px;font-weight:bold;line-height:24px">${foundationName}</p>
          </td></tr>
          <tr><td bgcolor="#063B70" style="padding:22px 28px;background-color:#063B70">
            <h1 style="margin:0;color:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:23px;line-height:30px;font-weight:bold">${escapeHtml(heading)}</h1>
          </td></tr>
          <tr><td bgcolor="#ffffff" style="padding:28px;background-color:#ffffff;font-size:15px;line-height:24px;color:#334155">
            ${contentHtml}
          </td></tr>
          <tr><td bgcolor="#eaf0f6" style="padding:20px 28px;background-color:#eaf0f6;border-top:1px solid #dbe4ee">
            ${footerHtml}
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`,
    text: `${foundationName}\n${safeSiteUrl}\n\n${heading}\n\n${contentText}\n\n${foundationName}\n${safeSiteUrl}\n${contactEmail}`,
  };
}

function formatDate(dateValue: string) {
  const date = new Date(dateValue);
  return Number.isNaN(date.getTime())
    ? dateValue
    : date.toLocaleString("en-NG", { timeZone: "Africa/Lagos", dateStyle: "long", timeStyle: "short" });
}

function detailRows(fields: Record<string, string>) {
  return Object.entries(fields).map(([key, value]) => {
    const label = fieldLabels[key] ?? key;
    return `<tr><th align="left" valign="top" style="width:34%;padding:11px 12px;border-bottom:1px solid #e2e8f0;color:#475569;font-size:13px;line-height:19px">${escapeHtml(label)}</th><td valign="top" style="padding:11px 12px;border-bottom:1px solid #e2e8f0;color:#1e293b;font-size:14px;line-height:21px;white-space:pre-wrap;word-break:break-word">${escapeHtml(value)}</td></tr>`;
  }).join("");
}

function formatSponsorshipAmount(fields: Record<string, string>) {
  const currency = fields.currency;
  const rawAmount = fields.estimatedAmount;
  if (!rawAmount || (currency !== "NGN" && currency !== "USD")) return undefined;

  const amount = Number(rawAmount);
  if (!Number.isFinite(amount) || amount <= 0) return undefined;

  const symbol = currency === "NGN" ? "₦" : "$";
  const formattedAmount = amount.toLocaleString("en-NG", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${symbol}${formattedAmount} ${currency}`;
}

export function createSubmissionVisitorEmail(
  type: SubmissionType,
  fullName: string,
  siteUrl: string,
  fields: Record<string, string> = {},
): EmailTemplate {
  const label = submissionLabels[type].toLowerCase();
  const escapedName = escapeHtml(fullName);
  const subject = visitorSubjects[type];
  const heading = type === "contact"
    ? "Thank you for contacting TGHF"
    : type === "donation-enquiry"
    ? "Thank you for your donation enquiry"
    : type === "sponsorship"
    ? "Thank you for your sponsorship enquiry"
    : "Thank you for supporting TGHF";
  const message = type === "donation-enquiry"
    ? "Your donation enquiry has been received. Our team will review your message and contact you using the details provided. This is an enquiry only; no payment has been taken."
    : type === "contact"
    ? "Your message has been received. The appropriate team will review your enquiry and respond as soon as possible."
    : `Your ${label} has been received. Thank you for your interest in supporting the work of The George Hopenest Foundation. The appropriate team will review your enquiry and respond as soon as possible.`;
  const estimatedAmount = type === "sponsorship"
    ? formatSponsorshipAmount(fields)
    : undefined;
  const sponsorshipNotice = type === "sponsorship"
    ? `${estimatedAmount ? `We have noted your proposed sponsorship amount of ${estimatedAmount}. ` : ""}This is an enquiry only; it is not a payment or a confirmed sponsorship commitment.`
    : "";
  const contentText = `Dear ${fullName},\n\n${message}${sponsorshipNotice ? `\n\n${sponsorshipNotice}` : ""}\n\nThe TGHF Support Team`;
  const contentHtml = `<p style="margin:0 0 16px">Dear ${escapedName},</p><p style="margin:0 0 20px">${escapeHtml(message)}</p>${sponsorshipNotice ? `<p style="margin:0 0 20px">${escapeHtml(sponsorshipNotice)}</p>` : ""}<p style="margin:0">With appreciation,<br><strong style="color:#063B70">The TGHF Support Team</strong></p>`;
  return renderEmail(
    subject,
    `We have received your ${label}.`,
    heading,
    contentHtml,
    contentText,
    siteUrl,
  );
}

export function createSubmissionAdminEmail(
  type: SubmissionType,
  fullName: string,
  email: string,
  fields: Record<string, string>,
  submittedAt: string,
  siteUrl: string,
): EmailTemplate {
  const subject = adminSubjects[type];
  const heading = `New ${submissionLabels[type]}`;
  const displayFields = { ...fields };
  if (type === "sponsorship") {
    const estimatedAmount = formatSponsorshipAmount(fields);
    delete displayFields.estimatedAmount;
    delete displayFields.amount;
    if (estimatedAmount) {
      displayFields.estimatedAmount = estimatedAmount;
      delete displayFields.currency;
    }
  }
  const textRows = Object.entries(displayFields).map(([key, value]) => `${fieldLabels[key] ?? key}: ${value}`).join("\n");
  const contentText = `A new website enquiry has been submitted.\n\nName: ${fullName}\nEmail: ${email}\nSubmission date: ${formatDate(submittedAt)}\n\n${textRows}`;
  const contentHtml = `<p style="margin:0 0 16px">A new website enquiry has been submitted and is ready for review.</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:0 0 20px;border-collapse:collapse"><tr><th align="left" style="width:34%;padding:11px 12px;border-bottom:1px solid #e2e8f0;color:#475569;font-size:13px">Name</th><td style="padding:11px 12px;border-bottom:1px solid #e2e8f0;color:#1e293b">${escapeHtml(fullName)}</td></tr><tr><th align="left" style="padding:11px 12px;border-bottom:1px solid #e2e8f0;color:#475569;font-size:13px">Email</th><td style="padding:11px 12px;border-bottom:1px solid #e2e8f0"><a href="mailto:${escapeHtml(email)}" style="color:#07549A">${escapeHtml(email)}</a></td></tr><tr><th align="left" style="padding:11px 12px;border-bottom:1px solid #e2e8f0;color:#475569;font-size:13px">Submission date</th><td style="padding:11px 12px;border-bottom:1px solid #e2e8f0;color:#1e293b">${escapeHtml(formatDate(submittedAt))}</td></tr></table><h2 style="margin:22px 0 8px;color:#063B70;font-size:17px;line-height:24px">Submitted information</h2><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:collapse">${detailRows(displayFields)}</table>`;
  return renderEmail(subject, `New ${submissionLabels[type].toLowerCase()} received from ${fullName}.`, heading, contentHtml, contentText, siteUrl);
}

function donationAmount(amount: number, currency: string) {
  const symbol = currency === "NGN" ? "₦" : "$";
  const decimalPlaces = currency === "USD" ? 2 : 0;
  return `${symbol}${amount.toLocaleString("en-NG", { minimumFractionDigits: decimalPlaces, maximumFractionDigits: 2 })} ${currency}`;
}

export type DonationEmailData = {
  donorName: string;
  donorEmail: string;
  amount: number;
  currency: string;
  transactionReference: string;
  donationDate: string;
  siteUrl: string;
};

export function createDonationDonorEmail(data: DonationEmailData): EmailTemplate {
  const amount = donationAmount(data.amount, data.currency);
  const date = formatDate(data.donationDate);
  const contentText = `Dear ${data.donorName},\n\nThank you sincerely for your generous donation of ${amount}. Your contribution helps TGHF provide nutritious food and support education for children and families in underserved communities.\n\nDonor: ${data.donorName}\nAmount: ${amount}\nTransaction reference: ${data.transactionReference}\nDonation date: ${date}\n\nWith gratitude,\nThe TGHF Donations Team`;
  const contentHtml = `<p style="margin:0 0 16px">Dear ${escapeHtml(data.donorName)},</p><p style="margin:0 0 18px">Thank you sincerely for your generous donation of <strong>${escapeHtml(amount)}</strong>. Your contribution helps TGHF provide nutritious food and support education for children and families in underserved communities.</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:collapse;background-color:#f8fafc"><tr><th align="left" style="padding:10px 12px;color:#475569;font-size:13px">Donor</th><td style="padding:10px 12px;color:#1e293b">${escapeHtml(data.donorName)}</td></tr><tr><th align="left" style="padding:10px 12px;color:#475569;font-size:13px">Amount</th><td style="padding:10px 12px;color:#1e293b;font-weight:bold">${escapeHtml(amount)}</td></tr><tr><th align="left" style="padding:10px 12px;color:#475569;font-size:13px">Transaction reference</th><td style="padding:10px 12px;color:#1e293b;word-break:break-word">${escapeHtml(data.transactionReference)}</td></tr><tr><th align="left" style="padding:10px 12px;color:#475569;font-size:13px">Donation date</th><td style="padding:10px 12px;color:#1e293b">${escapeHtml(date)}</td></tr></table><p style="margin:22px 0 0">With gratitude,<br><strong style="color:#063B70">The TGHF Donations Team</strong></p>`;
  return renderEmail(
    "Thank You for Your Donation – TGHF",
    `Thank you for your donation of ${amount}.`,
    "Thank you for your generosity",
    contentHtml,
    contentText,
    data.siteUrl,
  );
}

export function createDonationAdminEmail(data: DonationEmailData): EmailTemplate {
  const amount = donationAmount(data.amount, data.currency);
  const date = formatDate(data.donationDate);
  const contentText = `A new donation has been successfully verified.\n\nDonor: ${data.donorName}\nEmail: ${data.donorEmail}\nAmount: ${amount}\nTransaction reference: ${data.transactionReference}\nPayment status: Successful\nTransaction date: ${date}`;
  const contentHtml = `<p style="margin:0 0 16px">A new financial donation has been successfully verified by Flutterwave.</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:collapse">${detailRows({ fullName: data.donorName, email: data.donorEmail, amount, transactionReference: data.transactionReference, paymentStatus: "Successful", donationDate: date })}</table>`;
  return renderEmail(
    "New Donation Received – TGHF",
    `A donation of ${amount} has been successfully verified.`,
    "New donation received",
    contentHtml,
    contentText,
    data.siteUrl,
  );
}

export function createImpactNotificationEmail(
  action: string,
  title: string,
  status: string,
  sentAt: string,
  publicLink: string,
  siteUrl: string,
): EmailTemplate {
  const safePublicLink = normalizeHttpUrl(publicLink);
  const heading = `Impact ${action}`;
  const contentText = `${title}\n\nPublication status: ${status}\nDate and time: ${sentAt}\n\nOpen in TGHF: ${safePublicLink}`;
  const contentHtml = `<p style="margin:0 0 16px;text-transform:uppercase;font-size:12px;font-weight:bold;color:#07549A">${escapeHtml(action)}</p><h2 style="margin:0 0 14px;color:#063B70;font-size:20px;line-height:28px">${escapeHtml(title)}</h2><p style="margin:0 0 20px"><strong>Publication status:</strong> ${escapeHtml(status)}<br><strong>Date and time:</strong> ${escapeHtml(sentAt)}</p><p style="margin:0"><a href="${escapeHtml(safePublicLink)}" style="display:inline-block;background-color:#063B70;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:4px;font-weight:bold">Open in TGHF</a></p>`;
  const safeSubjectTitle = title.replace(/[\r\n]+/g, " ").slice(0, 200);
  return renderEmail(`TGHF Impact ${action}: ${safeSubjectTitle}`, `Impact update: ${title}`, heading, contentHtml, contentText, siteUrl);
}
