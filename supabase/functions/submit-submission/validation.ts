export const submissionDefinitions = {
  contact: {
    label: "Contact enquiry",
    fields: ["fullName", "email", "subject", "message"],
    required: ["fullName", "email", "subject", "message"],
  },
  partnership: {
    label: "Partnership enquiry",
    fields: ["fullName", "email", "phone", "organisation", "partnershipType", "foodSupplyMethod", "programme", "proposal"],
    required: ["fullName", "email", "phone", "partnershipType", "proposal"],
  },
  sponsorship: {
    label: "Sponsorship enquiry",
    fields: ["fullName", "email", "organisation", "programme", "supportType", "estimatedAmount", "currency", "message"],
    required: ["fullName", "email", "programme", "supportType", "currency"],
  },
  "donation-enquiry": {
    label: "Donation enquiry",
    fields: ["fullName", "email", "phone", "organization", "donationType", "preferredCurrency", "proposedAmount", "programme", "message"],
    required: ["fullName", "email", "donationType", "preferredCurrency"],
  },
  "food-donation": {
    label: "Food donation offer",
    fields: ["fullName", "email", "phone", "category", "offering", "quantity", "town", "availability", "logistics"],
    required: ["fullName", "email", "phone", "category", "offering", "quantity", "town", "logistics"],
  },
  "resource-donation": {
    label: "Resource donation offer",
    fields: ["fullName", "email", "phone", "category", "offering", "quantity", "town", "availability", "logistics"],
    required: ["fullName", "email", "phone", "category", "offering", "quantity", "town", "logistics"],
  },
} as const;

export type SubmissionType = keyof typeof submissionDefinitions;

export type ValidatedSubmission = {
  type: SubmissionType;
  requestId: string;
  fields: Record<string, string>;
  numericFields: { estimatedAmount?: number };
};

export type ValidationResult =
  | { ok: true; value: ValidatedSubmission }
  | { ok: false; error: string };

const fieldLimits: Record<string, number> = {
  fullName: 200,
  email: 254,
  phone: 50,
  organization: 300,
  subject: 300,
  message: 5000,
  organisation: 300,
  partnershipType: 100,
  foodSupplyMethod: 100,
  programme: 200,
  proposal: 5000,
  supportType: 100,
  currency: 3,
  donationType: 100,
  preferredCurrency: 64,
  proposedAmount: 30,
  category: 100,
  offering: 5000,
  quantity: 200,
  town: 200,
  availability: 300,
  logistics: 100,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOneOf(value: string, allowed: string[]) {
  return allowed.includes(value);
}

function isValidEstimatedAmount(value: unknown): value is number {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return false;
  const cents = Math.round(value * 100);
  return Number.isSafeInteger(cents) &&
    cents > 0 &&
    Math.abs(value * 100 - cents) < 1e-7;
}

export function validateSubmission(body: unknown): ValidationResult {
  if (!isRecord(body)) {
    return { ok: false, error: "A valid submission object is required." };
  }

  if (typeof body.type !== "string" || !Object.hasOwn(submissionDefinitions, body.type)) {
    return { ok: false, error: "A supported submission type is required." };
  }

  const type = body.type as SubmissionType;
  const definition = submissionDefinitions[type];
  if (typeof body.requestId !== "string" || !uuidPattern.test(body.requestId)) {
    return { ok: false, error: "A valid request identifier is required." };
  }

  if (body.website !== undefined) {
    if (typeof body.website !== "string") {
      return { ok: false, error: "The website field must be text." };
    }
    if (body.website.trim()) {
      return { ok: false, error: "This submission could not be accepted." };
    }
  }

  const acceptedKeys = new Set(["type", "requestId", "website", ...definition.fields]);
  if (Object.keys(body).some((key) => !acceptedKeys.has(key))) {
    return { ok: false, error: "The submission contains unsupported fields." };
  }

  const fields: Record<string, string> = {};
  const numericFields: { estimatedAmount?: number } = {};
  for (const key of definition.fields) {
    const raw = body[key];
    if (raw === undefined) continue;
    if (key === "estimatedAmount") {
      if (raw === "") continue;
      if (!isValidEstimatedAmount(raw)) {
        return { ok: false, error: "Enter a valid positive sponsorship amount with up to two decimal places." };
      }
      numericFields.estimatedAmount = raw;
      continue;
    }
    if (typeof raw !== "string") {
      return { ok: false, error: `The ${key} field must be text.` };
    }

    const value = raw.trim();
    if (value.length > (fieldLimits[key] ?? 500)) {
      return { ok: false, error: `The ${key} field is too long.` };
    }
    if (value) fields[key] = value;
  }

  for (const key of definition.required) {
    if (!fields[key]) {
      return { ok: false, error: `${key} is required.` };
    }
  }

  if (!emailPattern.test(fields.email) || fields.email.length > 254) {
    return { ok: false, error: "Enter a valid email address." };
  }

  if (type === "partnership") {
    const partnershipTypes = ["Food Rescue & Supply", "Transport & Logistics", "Education", "Women & Girls' Skills Development", "Other"];
    if (!isOneOf(fields.partnershipType, partnershipTypes)) {
      return { ok: false, error: "Select a valid partnership type." };
    }
    if (fields.partnershipType === "Food Rescue & Supply" &&
      !isOneOf(fields.foodSupplyMethod ?? "", ["Donate surplus food.", "Supply food at a discounted price.", "Open to discussing both."])) {
      return { ok: false, error: "Select how you would like to supply food." };
    }
  }

  if (type === "sponsorship" &&
    !isOneOf(fields.supportType, ["One-time support", "Ongoing support"])) {
    return { ok: false, error: "Select a valid sponsorship support type." };
  }
  if (type === "donation-enquiry") {
    if (!isOneOf(fields.donationType ?? "", [
      "Individual Donation",
      "Corporate Sponsorship",
      "Programme Sponsorship",
      "General Support",
    ])) {
      return { ok: false, error: "Select a valid donation type." };
    }
    if (!isOneOf(fields.preferredCurrency ?? "", ["NGN", "USD", "OTHER"])) {
      return { ok: false, error: "Select a valid preferred donation currency." };
    }
    if (fields.programme && !isOneOf(fields.programme, [
      "From Farm to School: Feed a Child",
      "Education Support",
      "Women and Girls Empowerment",
      "General Foundation Support",
      "Other",
    ])) {
      return { ok: false, error: "Select a valid programme or cause." };
    }
    if (fields.proposedAmount &&
      (!/^\d{1,15}(?:\.\d{1,2})?$/.test(fields.proposedAmount) ||
        !Number.isFinite(Number(fields.proposedAmount)) ||
        Number(fields.proposedAmount) <= 0)) {
      return { ok: false, error: "Enter a valid positive proposed donation amount with up to two decimal places." };
    }
  }
  if (type === "sponsorship" && !isOneOf(String(fields.currency ?? ""), ["NGN", "USD"])) {
    return { ok: false, error: "Select NGN or USD as the sponsorship currency." };
  }

  if (type === "food-donation" || type === "resource-donation") {
    if (!isOneOf(fields.category, ["Fresh Produce / Food", "Goods / Educational Supplies", "Other Resources"])) {
      return { ok: false, error: "Select a valid donation category." };
    }
    if (!isOneOf(fields.logistics, ["I can deliver.", "I need collection."])) {
      return { ok: false, error: "Select a valid logistics preference." };
    }
    if (fields.category === "Fresh Produce / Food" && !fields.availability) {
      return { ok: false, error: "Availability is required for food donations." };
    }
  }

  return {
    ok: true,
    value: { type, requestId: body.requestId, fields, numericFields },
  };
}
