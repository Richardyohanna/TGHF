import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { supabase } from "../services/supabase";
import { getSubmissionSuccessMessage, submitFormSubmission, type SubmissionType } from "../services/submissions";

import {
  InvolvementContext,
  type InvolvementModalType,
  type InvolvementContext as InvolvementContextType,
} from "./involvementModalContext";

type ModalState = { type: InvolvementModalType; context: InvolvementContextType } | null;


const inputClass = "mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15";
const labelClass = "block text-sm font-semibold text-slate-700";
const required = <span className="text-red-600" aria-hidden="true"> *</span>;

function Honeypot() {
  return <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"><label>Website<input name="website" value="" readOnly tabIndex={-1} autoComplete="off" /></label></div>;
}

async function submit(type: SubmissionType, form: HTMLFormElement) {
  return submitFormSubmission(type, form);
}

function Feedback({ error, success }: { error: string; success: string }) {
  return <><Honeypot />{(error || success) && <div role="status" className={`mt-5 rounded-lg border px-4 py-3 text-sm ${error ? "border-red-200 bg-red-50 text-red-700" : "border-green-200 bg-green-50 text-green-800"}`}>{error || success}</div>}</>;
}

function PartnerForm({ programme }: { programme?: string }) {
  const [partnershipType, setPartnershipType] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setLoading(true); setError(""); setSuccess("");
    try { const result = await submit("partnership", form); setSuccess(getSubmissionSuccessMessage(result.notificationStatus, "Thank you. Your partnership enquiry has been received.")); if (result.notificationStatus === "sent") { form.reset(); setPartnershipType(""); } }
    catch (submitError) { setError(submitError instanceof Error ? submitError.message : "Submission failed."); }
    finally { setLoading(false); }
  };
  return <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
    <input type="hidden" name="programme" value={programme ?? ""} />
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-5"><label className={labelClass}>Full Name{required}<input name="fullName" required className={inputClass} /></label><label className={labelClass}>Email Address{required}<input name="email" type="email" required className={inputClass} /></label></div>
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-5"><label className={labelClass}>Phone / WhatsApp Number{required}<input name="phone" required className={inputClass} /></label><label className={labelClass}>Organisation Name<input name="organisation" className={inputClass} /></label></div>
    <label className={labelClass}>Type of Partnership{required}<select name="partnershipType" required value={partnershipType} onChange={(event) => setPartnershipType(event.target.value)} className={inputClass}><option value="">Select a partnership type</option><option>Food Rescue &amp; Supply</option><option>Transport &amp; Logistics</option><option>Education</option><option>Women &amp; Girls&apos; Skills Development</option><option>Other</option></select></label>
    {partnershipType === "Food Rescue & Supply" && <label className={labelClass}>How would you like to supply food?{required}<select name="foodSupplyMethod" required className={inputClass}><option value="">Select an option</option><option>Donate surplus food.</option><option>Supply food at a discounted price.</option><option>Open to discussing both.</option></select></label>}
    <label className={labelClass}>How would you like to work with us?{required}<textarea name="proposal" required rows={4} className={inputClass} /></label>
    <Feedback error={error} success={success} /><button disabled={loading} type="submit" className="min-h-11 w-full rounded-lg bg-primary-blue px-5 py-2.5 font-bold text-white hover:bg-primary-green disabled:opacity-60">{loading ? "Submitting..." : "SUBMIT PARTNERSHIP ENQUIRY"}</button>
  </form>;
}

function SponsorshipForm({ programme }: { programme?: string }) {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [loading, setLoading] = useState(false); const [error, setError] = useState(""); const [success, setSuccess] = useState("");
  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setLoading(true); setError(""); setSuccess("");
    try { const result = await submit("sponsorship", form); setSuccess(getSubmissionSuccessMessage(result.notificationStatus, "Thank you. Your sponsorship enquiry has been received.")); if (result.notificationStatus === "sent") { form.reset(); setCurrency("NGN"); } }
    catch (submitError) { setError(submitError instanceof Error ? submitError.message : "Submission failed."); }
    finally { setLoading(false); }
  };
  const defaultProgramme = programme === "back-to-school" ? "Supporting Education" : programme === "women-girls-skills" ? "Women and Girls' Skills Development" : programme === "farm-to-school" ? "From Farm to School" : "";
  return <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-5"><label className={labelClass}>Full Name{required}<input name="fullName" required className={inputClass} /></label><label className={labelClass}>Email Address{required}<input name="email" type="email" required className={inputClass} /></label></div>
    <label className={labelClass}>Organisation Name<input name="organisation" className={inputClass} /></label>
    <label className={labelClass}>Programme of Interest{required}<select name="programme" required defaultValue={defaultProgramme} className={inputClass}><option value="">Select a programme</option><option>From Farm to School</option><option>Supporting Education</option><option>Women and Girls&apos; Skills Development</option><option>Help me choose a programme</option></select></label>
    <fieldset><legend className={labelClass}>Type of Support{required}</legend><div className="mt-2 grid grid-cols-2 gap-2"><label className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"><input type="radio" name="supportType" value="One-time support" required /> <span className="ml-2">One-time support</span></label><label className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"><input type="radio" name="supportType" value="Ongoing support" /> <span className="ml-2">Ongoing support</span></label></div></fieldset>
    <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] sm:gap-5">
      <label className={labelClass}>Estimated Sponsorship Amount<input name="estimatedAmount" type="number" min="0.01" step="0.01" inputMode="decimal" placeholder={currency === "NGN" ? "e.g. NGN 500000" : "e.g. USD 1000"} className={inputClass} /></label>
      <label className={labelClass}>Currency{required}<select name="currency" required value={currency} onChange={(event) => { const selectedCurrency = event.currentTarget.value; if (selectedCurrency === "NGN" || selectedCurrency === "USD") setCurrency(selectedCurrency); }} className={inputClass}><option value="NGN">NGN – Nigerian Naira (₦)</option><option value="USD">USD – United States Dollar ($)</option></select></label>
    </div>
    <label className={labelClass}>Message / Notes<textarea name="message" rows={4} className={inputClass} /></label>
    <Feedback error={error} success={success} /><button disabled={loading} type="submit" className="min-h-11 w-full rounded-lg bg-primary-blue px-5 py-2.5 font-bold text-white hover:bg-primary-green disabled:opacity-60">{loading ? "Submitting..." : "SUBMIT SPONSORSHIP ENQUIRY"}</button>
  </form>;
}

function ResourceForm() {
  const [category, setCategory] = useState(""); const [loading, setLoading] = useState(false); const [error, setError] = useState(""); const [success, setSuccess] = useState("");
  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setLoading(true); setError(""); setSuccess("");
    try { const result = await submit(category === "Fresh Produce / Food" ? "food-donation" : "resource-donation", form); setSuccess(getSubmissionSuccessMessage(result.notificationStatus, "Thank you. Your offer has been received. The team must review and confirm whether it can be accepted before arranging collection or delivery.")); if (result.notificationStatus === "sent") { form.reset(); setCategory(""); } }
    catch (submitError) { setError(submitError instanceof Error ? submitError.message : "Submission failed."); }
    finally { setLoading(false); }
  };
  return <form onSubmit={submitForm} className="space-y-3 sm:space-y-4"><div className="grid gap-3 sm:grid-cols-2 sm:gap-5"><label className={labelClass}>Full Name / Farm or Business Name{required}<input name="fullName" required className={inputClass} /></label><label className={labelClass}>Email Address{required}<input name="email" type="email" required className={inputClass} /></label></div><label className={labelClass}>Phone / WhatsApp Number{required}<input name="phone" required className={inputClass} /></label><label className={labelClass}>Donation Category{required}<select name="category" required value={category} onChange={(event) => setCategory(event.target.value)} className={inputClass}><option value="">Select a category</option><option>Fresh Produce / Food</option><option>Goods / Educational Supplies</option><option>Other Resources</option></select></label><label className={labelClass}>What Are You Offering?{required}<textarea name="offering" required rows={3} className={inputClass} /></label><div className="grid gap-3 sm:grid-cols-2 sm:gap-5"><label className={labelClass}>Approximate Quantity{required}<input name="quantity" required className={inputClass} /></label><label className={labelClass}>Town / Pickup Area{required}<input name="town" required className={inputClass} /></label></div>{category === "Fresh Produce / Food" && <label className={labelClass}>When will it be available, and by what date or time would it need to be collected?{required}<input name="availability" required className={inputClass} /></label>}<fieldset><legend className={labelClass}>Logistics Preference{required}</legend><div className="mt-2 grid gap-2 sm:grid-cols-2"><label className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"><input type="radio" name="logistics" value="I can deliver." required /> <span className="ml-2">I can deliver.</span></label><label className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"><input type="radio" name="logistics" value="I need collection." /> <span className="ml-2">I need collection.</span></label></div></fieldset><p className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">Submitting an offer does not mean the donation is accepted. The team will confirm acceptance and arrange collection or delivery.</p><Feedback error={error} success={success} /><button disabled={loading} type="submit" className="min-h-11 w-full rounded-lg bg-primary-blue px-5 py-2.5 font-bold text-white hover:bg-primary-green disabled:opacity-60">{loading ? "Submitting..." : "SUBMIT RESOURCE OFFER"}</button></form>;
}

function DonationEnquiryForm({ programme, onClose }: { programme?: string; onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const defaultProgramme = programme === "farm-to-school"
    ? "From Farm to School: Feed a Child"
    : programme === "back-to-school"
    ? "Education Support"
    : programme === "women-girls-skills"
    ? "Women and Girls Empowerment"
    : "";

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setLoading(true);
    setError("");
    try {
      const result = await submit("donation-enquiry", form);
      if (
        result.notificationStatus !== "sent" ||
        result.emailStatuses.admin !== "sent" ||
        result.emailStatuses.visitor !== "sent"
      ) {
        setError("We could not confirm delivery of your enquiry and acknowledgement emails. Please try again or contact the foundation directly.");
        return;
      }
      form.reset();
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "We could not send your donation enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section aria-live="polite" className="rounded-xl border border-green-200 bg-green-50 p-5 sm:p-7">
        <h3 className="text-xl font-bold text-primary-blue">
          Thank You for Your Interest in Supporting TGHF!
        </h3>
        <p className="mt-4 leading-relaxed text-slate-700">
          Your donation enquiry has been received successfully. Our team will review your message and contact you using the details provided.
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">
          We sincerely appreciate your interest in supporting our work.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 min-h-11 rounded-lg bg-primary-blue px-5 py-2.5 font-bold text-white hover:bg-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
        >
          Close
        </button>
      </section>
    );
  }

  return (
    <>
      <section
        aria-labelledby="donation-platform-update-heading"
        className="mb-5 rounded-xl border border-blue-100 bg-blue-50 p-4 sm:p-5"
      >

        <div>
          <h3
            id="donation-platform-update-heading"
            className="text-lg font-bold text-primary-blue sm:text-xl"
          >
            Support Our Mission Through Bank Transfer
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            Thank you for your interest in supporting The George Hopenest Foundation.
            Your contribution helps us continue our programmes and make a meaningful
            difference in the lives of those we serve.
          </p>

          <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
            While we continue improving our online donation platform, you can make
            a direct bank transfer using the official account details below.
          </p>

          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h4 className="text-base font-bold text-primary-blue">
              Naira Account (NGN)
            </h4>

            <div className="mt-3 space-y-2 text-sm text-slate-700">
              <p>
                <strong>Bank Name:</strong> WEMA Bank
              </p>
              <p>
                <strong>Account Name:</strong> THE GEORGE HOPENEST FOUNDATION
              </p>
              <p className="flex flex-wrap items-center gap-2">
                <strong>Account Number:</strong>
                <span className="font-bold tracking-wide">0128337477</span>
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h4 className="text-base font-bold text-primary-blue">
              Dollar Account (USD)
            </h4>

            <div className="mt-3 space-y-2 text-sm text-slate-700">
              <p>
                <strong>Bank Name:</strong> WEMA Bank
              </p>
              <p>
                <strong>Account Name:</strong> THE GEORGE HOPENEST FOUNDATION
              </p>
              <p className="flex flex-wrap items-center gap-2">
                <strong>Account Number:</strong>
                <span className="font-bold tracking-wide">0622274742</span>
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            After making a transfer, kindly complete the enquiry form below and
            include your payment details so our team can confirm and acknowledge
            your donation.
          </p>

          <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
            If you need assistance or additional information before making a
            donation, please use the enquiry form below.
          </p>

          <p className="mt-3 text-sm font-medium leading-relaxed text-slate-700">
            Thank you for your generosity and for supporting our mission.
          </p>
        </div>

      </section>

      <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
        <Honeypot />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
          <label className={labelClass}>
            Full Name{required}
            <input name="fullName" required maxLength={200} autoComplete="name" className={inputClass} />
          </label>
          <label className={labelClass}>
            Email Address{required}
            <input name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} />
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
          <label className={labelClass}>
            Phone Number (optional)
            <input name="phone" type="tel" maxLength={50} autoComplete="tel" className={inputClass} />
          </label>
          <label className={labelClass}>
            Organization Name (optional)
            <input name="organization" maxLength={300} autoComplete="organization" className={inputClass} />
          </label>
        </div>
        <label className={labelClass}>
          Donation Type{required}
          <select name="donationType" required defaultValue="" className={inputClass}>
            <option value="">Select a donation type</option>
            <option>Individual Donation</option>
            <option>Corporate Sponsorship</option>
            <option>Programme Sponsorship</option>
            <option>General Support</option>
          </select>
        </label>
        <label className={labelClass}>
          Preferred Donation Currency{required}
          <select name="preferredCurrency" required defaultValue="" className={inputClass}>
            <option value="">Select a currency</option>
            <option value="NGN">Nigerian Naira (NGN)</option>
            <option value="USD">US Dollars (USD)</option>
            <option value="OTHER">Other</option>
          </select>
        </label>
        <label className={labelClass}>
          Proposed Donation Amount (optional)
          <input name="proposedAmount" type="number" min="0.01" max="999999999999999" step="0.01" inputMode="decimal" className={inputClass} />
        </label>
        <label className={labelClass}>
          Programme or Cause You Would Like to Support (optional)
          <select name="programme" defaultValue={defaultProgramme} className={inputClass}>
            <option value="">Select a programme or cause</option>
            <option>From Farm to School: Feed a Child</option>
            <option>Education Support</option>
            <option>Women and Girls Empowerment</option>
            <option>General Foundation Support</option>
            <option>Other</option>
          </select>
        </label>
        <label className={labelClass}>
          Additional Message (optional)
          <textarea name="message" rows={4} maxLength={5000} className={inputClass} />
        </label>
        {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <button
          disabled={loading}
          type="submit"
          className="min-h-11 w-full rounded-lg bg-primary-blue px-5 py-2.5 font-bold text-white hover:bg-primary-green disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Sending enquiry..." : "Send Donation Enquiry"}
        </button>
      </form>
    </>
  );
}

// Keep the verified checkout component available for a future payment-gateway re-enable.
export function DonationPaymentForm({ programme }: { programme?: string }) {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [amount, setAmount] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const defaultDesignation = programme === "back-to-school" ? "Supporting Education" : programme === "women-girls-skills" ? "Women and Girls' Skills Development" : programme === "farm-to-school" ? "From Farm to School" : "Where Most Needed";
  const presets = currency === "NGN" ? ["5000", "10000", "20000", "50000"] : ["10", "25", "50", "100"];
  const symbol = currency === "NGN" ? "₦" : "$";
  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const numericAmount = Number(amount);
    if (!amount || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Please select or enter a valid donation amount.");
      return;
    }
    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }
    if (!isAnonymous && !fullName.trim()) {
      setError("Donor name is required unless you donate anonymously.");
      return;
    }
    if (!supabase) {
      setError("Secure payment is not configured yet.");
      return;
    }
    setLoading(true);
    try {
      const { data, error: functionError } = await supabase.functions.invoke("donate-init", {
        body: {
          currency,
          amount: numericAmount,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
          isAnonymous,
          designation: defaultDesignation,
        },
      });
      if (functionError) throw new Error(functionError.message || "Could not initialize payment.");
      const checkoutUrl = (data as { checkoutUrl?: string } | null)?.checkoutUrl;
      if (!checkoutUrl) throw new Error("Flutterwave did not return a checkout URL.");
      window.location.assign(checkoutUrl);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not initialize payment.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
      <fieldset>
        <legend className={labelClass}>Donation Currency{required}</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(["NGN", "USD"] as const).map((item) => (
            <button key={item} type="button" onClick={() => { setCurrency(item); setAmount(""); }} className={`min-h-11 rounded-lg border text-sm font-bold ${currency === item ? "border-primary-blue bg-blue-50 text-primary-blue" : "border-slate-300"}`}>
              {item === "NGN" ? "NGN – ₦" : "USD – $"}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className={labelClass}>Donation Amount{required}</legend>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {presets.map((preset) => (
            <button key={preset} type="button" onClick={() => setAmount(preset)} className={`min-h-11 rounded-lg border text-sm font-semibold ${amount === preset ? "border-primary-blue bg-blue-50 text-primary-blue" : "border-slate-300 hover:border-primary-blue"}`}>
              {symbol}{Number(preset).toLocaleString()}
            </button>
          ))}
        </div>
        <label className={labelClass}><span className="mt-2 block text-xs font-normal text-slate-500">Custom amount</span><input type="number" min={currency === "NGN" ? "100" : "1"} step={currency === "USD" ? "0.01" : "1"} value={amount} onChange={(event) => setAmount(event.target.value)} className={inputClass} /></label>
      </fieldset>
      <label className={labelClass}>Designation<select name="designation" defaultValue={defaultDesignation} className={inputClass}><option>Where Most Needed</option><option>From Farm to School</option><option>Supporting Education</option><option>Women and Girls&apos; Skills Development</option></select></label>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
        <label className={labelClass}>Full Name{!isAnonymous && required}<input value={fullName} onChange={(event) => setFullName(event.target.value)} required={!isAnonymous} disabled={isAnonymous} className={inputClass} /></label>
        <label className={labelClass}>Email Address{required}<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required className={inputClass} /></label>
      </div>
      <label className={labelClass}>Phone Number (optional)<input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className={inputClass} /></label>
      <label className={labelClass}>Message / Reason (optional)<textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={3} className={inputClass} /></label>
      <label className="flex items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" checked={isAnonymous} onChange={(event) => { setIsAnonymous(event.target.checked); if (event.target.checked) setFullName(""); }} />Donate anonymously</label>
      <div className="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-700">
        <div className="flex justify-between"><span>Currency</span><strong>{currency}</strong></div>
        <div className="mt-2 flex justify-between"><span>Donation amount</span><strong>{symbol}{amount ? Number(amount).toLocaleString(undefined, { minimumFractionDigits: currency === "USD" ? 2 : 0, maximumFractionDigits: 2 }) : "0"}</strong></div>
      </div>
      <Feedback error={error} success="" />
      <button disabled={loading} type="submit" className="min-h-11 w-full rounded-lg bg-primary-blue px-5 py-2.5 font-bold text-white hover:bg-primary-green disabled:opacity-60">{loading ? "Preparing secure payment..." : "Proceed to Payment"}</button>
    </form>
  );
}

export function InvolvementModalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ModalState>(null);
  const [resourceMode, setResourceMode] = useState(false);
  const reduceMotion = useReducedMotion();

  const openModal = (type: InvolvementModalType, context: InvolvementContextType = {}) => {
    setResourceMode(Boolean(context.resourceMode));
    setState({ type, context });
  };

  useEffect(() => {
    if (!state) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setState(null);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [state]);

  const titles: Record<InvolvementModalType, [string, string]> = {
    involvement: ["Get Involved", "Choose how to support"],
    partner: ["Partner With Us", "Start a partnership"],
    sponsor: ["Sponsor a Programme", "Support a programme"],
    donation: ["Make a Donation", "Choose how to give"],
  };

  const close = () => setState(null);

  return (
    <InvolvementContext.Provider value={{ openModal }}>
      {children}
      <AnimatePresence>
        {state && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-[3px] sm:p-5"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => event.target === event.currentTarget && close()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="involvement-modal-title"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
              className="flex max-h-[85dvh] w-full max-w-[42rem] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex shrink-0 items-start justify-between border-b border-slate-200 px-4 py-3 sm:px-7 sm:py-4">
                <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-green">{titles[state.type][1]}</p><h2 id="involvement-modal-title" className="mt-1 text-xl font-bold text-primary-blue sm:text-2xl">{titles[state.type][0]}</h2></div>
                <button type="button" onClick={close} aria-label="Close form" className="ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-primary-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-blue"><X size={20} /></button>
              </div>
              <div className="min-h-0 overflow-y-auto overscroll-contain px-4 py-4 sm:px-7 sm:py-5">
                {state.type === "partner" && <PartnerForm programme={state.context.programme} />}
                {state.type === "sponsor" && <SponsorshipForm programme={state.context.programme} />}
                {state.type === "donation" && (
                  <div>
                    <div className="mb-5 grid grid-cols-2 gap-3">
                      <button type="button" onClick={() => setResourceMode(false)} className={`rounded-lg border px-3 py-3 text-sm font-semibold ${!resourceMode ? "border-primary-blue bg-blue-50 text-primary-blue" : "border-slate-300"}`}>Donate Money</button>
                      <button type="button" onClick={() => setResourceMode(true)} className={`rounded-lg border px-3 py-3 text-sm font-semibold ${resourceMode ? "border-primary-blue bg-blue-50 text-primary-blue" : "border-slate-300"}`}>Offer Resources</button>
                    </div>
                    {resourceMode ? <ResourceForm /> : <DonationEnquiryForm programme={state.context.programme} onClose={close} />}
                  </div>
                )}
                {state.type === "involvement" && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    <button type="button" onClick={() => setState({ type: "partner", context: state.context })} className="rounded-xl border border-slate-200 p-5 text-left hover:border-primary-blue hover:bg-blue-50"><strong className="block text-primary-blue">Partner With Us</strong><span className="mt-2 block text-sm text-slate-600">Propose or discuss a partnership.</span></button>
                    <button type="button" onClick={() => setState({ type: "sponsor", context: state.context })} className="rounded-xl border border-slate-200 p-5 text-left hover:border-primary-blue hover:bg-blue-50"><strong className="block text-primary-blue">Sponsor a Programme</strong><span className="mt-2 block text-sm text-slate-600">Support a specific programme.</span></button>
                    <button type="button" onClick={() => setState({ type: "donation", context: state.context })} className="rounded-xl border border-slate-200 p-5 text-left hover:border-primary-blue hover:bg-blue-50"><strong className="block text-primary-blue">Make a Donation</strong><span className="mt-2 block text-sm text-slate-600">Give financially or offer resources.</span></button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </InvolvementContext.Provider>
  );
}
