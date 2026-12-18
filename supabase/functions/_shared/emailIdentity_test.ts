import {
  formatTghfSender,
  getTghfAdminRecipient,
  TGHF_CONTACT_EMAIL,
} from "./emailIdentity.ts";

Deno.test("formats the configured contact sender with the foundation display name", () => {
  const sender = formatTghfSender(
    "contact",
    "contact@thegeorgehopenestfoundation.org",
  );
  if (
    sender !==
      "The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>"
  ) {
    throw new Error("Contact sender identity was not formatted correctly.");
  }
});

Deno.test("formats the configured donation sender with the foundation display name", () => {
  const sender = formatTghfSender(
    "donation",
    "TGHF <donation@thegeorgehopenestfoundation.org>",
  );
  if (
    sender !==
      "The George Hopenest Foundation <donation@thegeorgehopenestfoundation.org>"
  ) {
    throw new Error("Donation sender identity was not formatted correctly.");
  }
});

Deno.test("formats the configured administration sender", () => {
  const sender = formatTghfSender(
    "admin",
    "admin@thegeorgehopenestfoundation.org",
  );
  if (
    sender !==
      "TGHF Administration <admin@thegeorgehopenestfoundation.org>"
  ) {
    throw new Error("Administration sender identity was not formatted correctly.");
  }
});

Deno.test("rejects sender addresses outside the configured TGHF identity", () => {
  if (formatTghfSender("contact", "unverified@example.org") !== undefined) {
    throw new Error("Mismatched sender address should be rejected.");
  }
});

Deno.test("routes administrator notifications only to the TGHF contact inbox", () => {
  if (getTghfAdminRecipient(TGHF_CONTACT_EMAIL) !== TGHF_CONTACT_EMAIL) {
    throw new Error("Administrator notifications should use the TGHF contact inbox.");
  }
  if (getTghfAdminRecipient("other@example.org") !== undefined) {
    throw new Error("Unexpected administrator recipients should be rejected.");
  }
});
