import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "./supabase";

export type SubmissionType =
  | "contact"
  | "partnership"
  | "sponsorship"
  | "donation-enquiry"
  | "food-donation"
  | "resource-donation";

type SubmissionResponse = {
  ok: boolean;
  duplicate: boolean;
  notificationSent: boolean;
  notificationStatus: "pending" | "sent" | "failed";
  emailStatuses: {
    visitor: "pending" | "sent" | "failed";
    admin: "pending" | "sent" | "failed";
  };
};

export async function submitFormSubmission(type: SubmissionType, form: HTMLFormElement) {
  if (!supabase) {
    throw new Error("Secure form submissions are not configured. Please contact us by email.");
  }

  const fields: Record<string, string> = {};
  new FormData(form).forEach((value, key) => {
    if (typeof value !== "string") {
      throw new Error("This form contains an unsupported field.");
    }
    fields[key] = value;
  });

  const fingerprint = JSON.stringify([type, fields]);
  if (form.dataset.submissionFingerprint !== fingerprint) {
    form.dataset.submissionFingerprint = fingerprint;
    form.dataset.submissionRequestId = crypto.randomUUID();
  }

  const requestId = form.dataset.submissionRequestId;
  if (!requestId) {
    throw new Error("Could not prepare your submission. Please try again.");
  }

  const submissionFields: Record<string, string | number> = { ...fields };
  if (type === "sponsorship") {
    const rawAmount = fields.estimatedAmount?.trim();
    if (rawAmount) {
      if (!/^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(rawAmount)) {
        throw new Error("Enter a valid sponsorship amount with up to two decimal places.");
      }
      const estimatedAmount = Number(rawAmount);
      if (!Number.isFinite(estimatedAmount) || estimatedAmount <= 0) {
        throw new Error("Enter a valid positive sponsorship amount.");
      }
      submissionFields.estimatedAmount = estimatedAmount;
    } else {
      delete submissionFields.estimatedAmount;
    }
  }

  const { data, error } = await supabase.functions.invoke<SubmissionResponse>("submit-submission", {
    body: { ...submissionFields, type, requestId },
  });

  if (error) {
    if (error instanceof FunctionsHttpError) {
      const body: unknown = await error.context.clone().json().catch(() => null);
      if (body && typeof body === "object" && "error" in body && typeof body.error === "string") {
        throw new Error(body.error);
      }
    }
    throw new Error(error.message || "We could not process your request. Please try again.");
  }

  if (!data?.ok) {
    throw new Error("We could not confirm your submission. Please try again.");
  }

  if (data.notificationStatus === "sent") {
    delete form.dataset.submissionFingerprint;
    delete form.dataset.submissionRequestId;
  }
  return data;
}

export function getSubmissionSuccessMessage(
  notificationStatus: SubmissionResponse["notificationStatus"],
  successMessage: string,
) {
  if (notificationStatus === "sent") return successMessage;
  if (notificationStatus === "pending") {
    return `${successMessage} Our email notification is still processing.`;
  }
  return `${successMessage} It was saved, but we could not confirm the email notification. Please contact us directly if your enquiry is urgent.`;
}
