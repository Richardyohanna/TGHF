import {
  createDonationAdminEmail,
  createDonationDonorEmail,
  createImpactNotificationEmail,
  createSubmissionAdminEmail,
  createSubmissionVisitorEmail,
} from "./emailTemplates.ts";
import { TGHF_EMAIL_LOGO_URL } from "./emailIdentity.ts";

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

Deno.test("submission emails include the TGHF brand and plain-text fallback", () => {
  const visitor = createSubmissionVisitorEmail("contact", "Ada", "https://tghf.example");
  const admin = createSubmissionAdminEmail(
    "contact",
    "Ada",
    "ada@example.org",
    { subject: "Food support", message: "Please contact me." },
    "2026-12-18T12:00:00.000Z",
    "https://tghf.example",
  );

  assert(visitor.subject === "We've received your message – The George Hopenest Foundation", "Contact confirmation subject should be specific.");
  assert(visitor.html.includes(`src="${TGHF_EMAIL_LOGO_URL}"`), "Email should use the permanent public TGHF logo.");
  const logo = visitor.html.match(/<img\b[^>]*>/)?.[0] ?? "";
  assert(logo.includes('width="160"'), "Email logo should have an email-appropriate width.");
  assert(logo.includes("height:auto"), "Email logo should preserve its aspect ratio.");
  assert(logo.includes('alt="The George Hopenest Foundation official logo"'), "Email logo should have descriptive alternative text.");
  assert(visitor.html.includes("The TGHF Support Team"), "Visitor message should include the support team sign-off.");
  assert(visitor.text.includes("The TGHF Support Team"), "Visitor email should include a text fallback.");
  assert(admin.subject === "New Contact Enquiry – TGHF Website", "Admin subject should identify a contact enquiry.");
  assert(admin.html.includes("Please contact me."), "Admin email should include submitted details.");
  assert(admin.text.includes("Submission date:"), "Admin email should include a text fallback and date.");
});

Deno.test("sponsorship emails include the selected currency and clarify the enquiry is not a payment", () => {
  for (const [currency, estimatedAmount, expectedAmount] of [
    ["NGN", "500000", "₦500,000 NGN"],
    ["USD", "1000", "$1,000 USD"],
  ]) {
    const fields = {
      programme: "From Farm to School",
      supportType: "One-time support",
      estimatedAmount,
      currency,
      message: "Please share more information.",
    };
    const admin = createSubmissionAdminEmail(
      "sponsorship",
      "Ada",
      "ada@example.org",
      fields,
      "2026-12-18T12:00:00.000Z",
      "https://tghf.example",
    );
    const visitor = createSubmissionVisitorEmail(
      "sponsorship",
      "Ada",
      "https://tghf.example",
      fields,
    );

    assert(admin.html.includes(expectedAmount), `Admin email should show ${expectedAmount}.`);
    assert(admin.text.includes(expectedAmount), `Admin text should show ${expectedAmount}.`);
    assert(admin.html.includes("From Farm to School"), "Admin email should include the selected programme.");
    assert(admin.html.includes("One-time support"), "Admin email should include the support type.");
    assert(visitor.text.includes(expectedAmount), "Visitor acknowledgement should mention the proposed amount.");
    assert(visitor.text.includes("not a payment or a confirmed sponsorship commitment"), "Visitor acknowledgement must clarify this is only an enquiry.");
  }
});

Deno.test("donation enquiry emails include all submitted details and TGHF acknowledgement", () => {
  const fields = {
    fullName: "Ada Example",
    email: "ada@example.org",
    phone: "08000000000",
    organization: "Example Company",
    donationType: "Corporate Sponsorship",
    preferredCurrency: "USD",
    proposedAmount: "250.50",
    programme: "Education Support",
    message: "<Please contact me.>",
  };
  const admin = createSubmissionAdminEmail(
    "donation-enquiry",
    fields.fullName,
    fields.email,
    fields,
    "2026-12-30T12:00:00.000Z",
    "https://tghf.example",
  );
  const visitor = createSubmissionVisitorEmail(
    "donation-enquiry",
    fields.fullName,
    "https://tghf.example",
    fields,
  );

  assert(admin.subject === "New Donation Enquiry – TGHF", "Admin subject should identify a donation enquiry.");
  assert(admin.text.includes("Organization name: Example Company"), "Admin email should include the organization.");
  assert(admin.text.includes("Preferred donation currency: USD"), "Admin email should include currency.");
  assert(admin.text.includes("Proposed donation amount: 250.50"), "Admin email should include the proposed amount.");
  assert(admin.html.includes("&lt;Please contact me.&gt;"), "Submitted message must be escaped in HTML.");
  assert(visitor.subject.includes("donation enquiry"), "Donor acknowledgement subject should identify the enquiry.");
  assert(visitor.text.includes("no payment has been taken"), "Acknowledgement must clarify that no payment was taken.");
});

Deno.test("sponsorship emails omit an amount when the optional field is empty", () => {
  const fields = {
    programme: "Supporting Education",
    supportType: "Ongoing support",
    currency: "NGN",
  };
  const admin = createSubmissionAdminEmail(
    "sponsorship",
    "Ada",
    "ada@example.org",
    fields,
    "2026-12-18T12:00:00.000Z",
    "https://tghf.example",
  );
  const visitor = createSubmissionVisitorEmail(
    "sponsorship",
    "Ada",
    "https://tghf.example",
    fields,
  );

  assert(admin.text.includes("Selected currency: NGN"), "Admin email should preserve the selected currency.");
  assert(!admin.text.includes("Estimated sponsorship amount:"), "Admin email should not fabricate an empty amount.");
  assert(!visitor.text.includes("proposed sponsorship amount"), "Visitor acknowledgement should omit an empty amount.");
  assert(visitor.text.includes("not a payment or a confirmed sponsorship commitment"), "Visitor acknowledgement must clarify this is only an enquiry.");
});

Deno.test("all transactional email types use the shared public logo URL", () => {
  const submissions = ["contact", "partnership", "sponsorship", "donation-enquiry", "food-donation", "resource-donation"] as const;
  const templates = submissions.flatMap((type) => [
    createSubmissionVisitorEmail(type, "Ada", "https://tghf.example"),
    createSubmissionAdminEmail(type, "Ada", "ada@example.org", { message: "Hello" }, "2026-12-18T12:00:00.000Z", "https://tghf.example"),
  ]);
  const donationData = {
    donorName: "Ada",
    donorEmail: "ada@example.org",
    amount: 125,
    currency: "USD",
    transactionReference: "TGHF-123",
    donationDate: "2026-12-18T12:00:00.000Z",
    siteUrl: "https://tghf.example",
  };
  templates.push(
    createDonationDonorEmail(donationData),
    createDonationAdminEmail(donationData),
    createImpactNotificationEmail("Published", "Impact story", "Published", "Today", "https://tghf.example/impact/story", "https://tghf.example"),
  );
  for (const template of templates) {
    assert(template.html.includes(`src="${TGHF_EMAIL_LOGO_URL}"`), "Every email should use the shared public logo URL.");
  }
});

Deno.test("dynamic submission content is escaped in HTML", () => {
  const admin = createSubmissionAdminEmail(
    "partnership",
    "<img src=x onerror=alert(1)>",
    "ada@example.org",
    { proposal: "<script>alert(1)</script>" },
    "2026-12-18T12:00:00.000Z",
    "https://tghf.example",
  );

  assert(admin.html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"), "Submitted markup must be escaped.");
  assert(!admin.html.includes("<script>alert(1)</script>"), "Submitted scripts must not be emitted as markup.");
});

Deno.test("donation templates contain receipt details and verified status", () => {
  const data = {
    donorName: "Ada",
    donorEmail: "ada@example.org",
    amount: 125,
    currency: "USD",
    transactionReference: "TGHF-123",
    donationDate: "2026-12-18T12:00:00.000Z",
    siteUrl: "https://tghf.example",
  };
  const donor = createDonationDonorEmail(data);
  const admin = createDonationAdminEmail(data);

  assert(donor.subject === "Thank You for Your Donation – TGHF", "Donor receipt subject should be correct.");
  assert(donor.text.includes("$125.00 USD"), "Donor receipt should include amount and currency.");
  assert(donor.text.includes("TGHF-123"), "Donor receipt should include the transaction reference.");
  assert(admin.subject === "New Donation Received – TGHF", "Admin donation subject should be correct.");
  assert(admin.text.includes("Payment status: Successful"), "Admin notice should identify verified payment status.");
});
