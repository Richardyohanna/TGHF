import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { contactInfo } from "../contactInfo";
import { getSubmissionSuccessMessage, submitFormSubmission } from "../services/submissions";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setLoading(true);
    try {
      const result = await submitFormSubmission("contact", form);
      setSuccess(getSubmissionSuccessMessage(
        result.notificationStatus,
        "Thank you. Your message has been received. We aim to respond within two working days.",
      ));
      if (result.notificationStatus === "sent") form.reset();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "We could not send your message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>


      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div>
            {/* <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-green">Get in touch</p> */}
            <h2 className="mt-2 text-2xl font-bold text-primary-blue sm:text-3xl">Contact Information</h2>
            <p className="mt-4 leading-relaxed text-slate-600">Use the details below or send a direct message using the form.</p>
            <div className="mt-7 space-y-4">
              <a href={`mailto:${contactInfo.email}`} className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 hover:border-primary-blue hover:bg-blue-50"><Mail className="mt-0.5 shrink-0 text-primary-blue" /><span><span className="block font-bold text-primary-blue">Email</span><span className="mt-1 block break-all text-sm text-slate-600">{contactInfo.email}</span></span></a>
              <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 hover:border-primary-blue hover:bg-blue-50"><Phone className="mt-0.5 shrink-0 text-primary-blue" /><span><span className="block font-bold text-primary-blue">Phone</span><span className="mt-1 block text-sm text-slate-600">{contactInfo.phone}</span></span></a>
              <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5"><MapPin className="mt-0.5 shrink-0 text-primary-blue" /><span><span className="block font-bold text-primary-blue">Physical Address</span><span className="mt-1 block text-sm leading-relaxed text-slate-600">{contactInfo.office}</span></span></div>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-2xl border border-slate-200 p-5 shadow-sm sm:p-7">
            <h2 className="text-xl font-bold text-primary-blue">Send a Message</h2>
            <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"><label>Website<input name="website" value="" readOnly tabIndex={-1} autoComplete="off" /></label></div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-slate-700">Full Name <span className="text-red-600">*</span><input name="fullName" required className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15" /></label>
              <label className="block text-sm font-semibold text-slate-700">Email Address <span className="text-red-600">*</span><input name="email" type="email" required className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15" /></label>
            </div>
            <label className="mt-5 block text-sm font-semibold text-slate-700">Subject <span className="text-red-600">*</span><input name="subject" required className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15" /></label>
            <label className="mt-5 block text-sm font-semibold text-slate-700">Message <span className="text-red-600">*</span><textarea name="message" required rows={6} className="mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/15" /></label>
            {(error || success) && <div role="status" className={`mt-5 rounded-lg border px-4 py-3 text-sm ${error ? "border-red-200 bg-red-50 text-red-700" : "border-green-200 bg-green-50 text-green-800"}`}>{error || success}</div>}
            <button type="submit" disabled={loading} className="mt-5 min-h-12 w-full rounded-lg bg-primary-blue px-5 py-3 font-bold text-white hover:bg-primary-green disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">{loading ? "Sending..." : "SEND MESSAGE"}</button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;
