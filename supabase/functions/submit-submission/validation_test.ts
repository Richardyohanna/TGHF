import { validateSubmission } from "./validation.ts";

const requestId = "d9428888-122b-4c15-9b1f-6f7a8b9c0d12";

function assertEquals(actual: unknown, expected: unknown) {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, received ${String(actual)}.`);
  }
}

Deno.test("accepts a complete contact enquiry and trims its values", () => {
  const result = validateSubmission({
    type: "contact",
    requestId,
    fullName: "  Ada Example ",
    email: " ada@example.org ",
    subject: " Food support ",
    message: " Please contact me. ",
  });

  assertEquals(result.ok, true);
  if (result.ok) {
    assertEquals(result.value.fields.fullName, "Ada Example");
    assertEquals(result.value.fields.email, "ada@example.org");
  }
});

Deno.test("rejects malformed, empty, and invalid-email submissions", () => {
  assertEquals(validateSubmission(null).ok, false);
  assertEquals(validateSubmission({ type: "contact", requestId }).ok, false);
  assertEquals(validateSubmission({
    type: "contact",
    requestId,
    fullName: "Ada",
    email: "not-an-email",
    subject: "Hello",
    message: "Message",
  }).ok, false);
});

Deno.test("validates the distinct required fields of resource offers", () => {
  const base = {
    type: "food-donation",
    requestId,
    fullName: "Ada Example",
    email: "ada@example.org",
    phone: "08000000000",
    category: "Fresh Produce / Food",
    offering: "Vegetables",
    quantity: "10 crates",
    town: "Abuja",
    logistics: "I can deliver.",
  };

  assertEquals(validateSubmission(base).ok, false);
  assertEquals(validateSubmission({ ...base, availability: "Tomorrow" }).ok, true);
});

Deno.test("accepts the partnership and sponsorship form payloads", () => {
  const partnership = validateSubmission({
    type: "partnership",
    requestId,
    fullName: "Ada Example",
    email: "ada@example.org",
    phone: "08000000000",
    partnershipType: "Education",
    proposal: "We would like to partner.",
  });
  const sponsorship = validateSubmission({
    type: "sponsorship",
    requestId,
    fullName: "Ada Example",
    email: "ada@example.org",
    programme: "Supporting Education",
    supportType: "Ongoing support",
    currency: "NGN",
  });

  assertEquals(partnership.ok, true);
  assertEquals(sponsorship.ok, true);
});

Deno.test("validates donation enquiry choices and optional amount", () => {
  const base = {
    type: "donation-enquiry",
    requestId,
    fullName: "Ada Example",
    email: "ada@example.org",
    donationType: "Corporate Sponsorship",
    preferredCurrency: "OTHER",
    organization: "Example Company",
    programme: "From Farm to School: Feed a Child",
    proposedAmount: "250.50",
    message: "Please share more information.",
  };
  const valid = validateSubmission(base);
  assertEquals(valid.ok, true);
  if (valid.ok) {
    assertEquals(valid.value.fields.fullName, "Ada Example");
    assertEquals(valid.value.fields.proposedAmount, "250.50");
  }

  for (const donationType of [
    "Individual Donation",
    "Corporate Sponsorship",
    "Programme Sponsorship",
    "General Support",
  ]) {
    assertEquals(validateSubmission({ ...base, donationType }).ok, true);
  }
  for (const preferredCurrency of ["NGN", "USD", "OTHER"]) {
    assertEquals(validateSubmission({ ...base, preferredCurrency }).ok, true);
  }
  for (const programme of [
    "From Farm to School: Feed a Child",
    "Education Support",
    "Women and Girls Empowerment",
    "General Foundation Support",
    "Other",
  ]) {
    assertEquals(validateSubmission({ ...base, programme }).ok, true);
  }

  assertEquals(validateSubmission({ ...base, donationType: "Unlisted option" }).ok, false);
  assertEquals(validateSubmission({ ...base, preferredCurrency: "EUR" }).ok, false);
  assertEquals(validateSubmission({ ...base, programme: "Unlisted programme" }).ok, false);
  for (const proposedAmount of ["0", "-1", "1.234", "1e3", "1000000000000000"]) {
    assertEquals(validateSubmission({ ...base, proposedAmount }).ok, false);
  }
});

Deno.test("accepts numeric NGN and USD sponsorship amounts and an empty optional amount", () => {
  const base = {
    type: "sponsorship",
    requestId,
    fullName: "Ada Example",
    email: "ada@example.org",
    programme: "Supporting Education",
    supportType: "One-time support",
  };
  const naira = validateSubmission({ ...base, estimatedAmount: 500000, currency: "NGN" });
  const dollars = validateSubmission({ ...base, estimatedAmount: 1000.5, currency: "USD" });
  const noAmount = validateSubmission({ ...base, currency: "NGN" });
  const emptyAmount = validateSubmission({ ...base, estimatedAmount: "", currency: "NGN" });

  assertEquals(naira.ok, true);
  if (naira.ok) assertEquals(naira.value.numericFields.estimatedAmount, 500000);
  assertEquals(dollars.ok, true);
  if (dollars.ok) assertEquals(dollars.value.numericFields.estimatedAmount, 1000.5);
  assertEquals(noAmount.ok, true);
  if (noAmount.ok) assertEquals(noAmount.value.numericFields.estimatedAmount, undefined);
  assertEquals(emptyAmount.ok, true);
});

Deno.test("rejects invalid sponsorship amounts and unsupported currencies", () => {
  const base = {
    type: "sponsorship",
    requestId,
    fullName: "Ada Example",
    email: "ada@example.org",
    programme: "Supporting Education",
    supportType: "One-time support",
    currency: "NGN",
  };
  for (const estimatedAmount of [-500, 0, "500abc", 100.123]) {
    assertEquals(validateSubmission({ ...base, estimatedAmount }).ok, false);
  }
  assertEquals(validateSubmission({ ...base, currency: "EUR", estimatedAmount: 100 }).ok, false);
});

Deno.test("rejects honeypot and unsupported fields", () => {
  const valid = {
    type: "contact",
    requestId,
    fullName: "Ada",
    email: "ada@example.org",
    subject: "Hello",
    message: "Message",
  };
  assertEquals(validateSubmission({ ...valid, website: "spam" }).ok, false);
  assertEquals(validateSubmission({ ...valid, admin: true }).ok, false);
});
