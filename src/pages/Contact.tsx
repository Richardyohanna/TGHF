// import { Mail, MapPin, Phone } from "lucide-react";
// import { Link } from "react-router-dom";
// import { contactInfo } from "../contactInfo";

const Contact = () => (
  <main>
    {/* <section
      id="contact-us"
      aria-labelledby="contact-heading"
      className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-green">
          Get in touch
        </p>
        <h1
          id="contact-heading"
          className="mt-3 text-3xl font-bold text-primary-blue sm:text-4xl"
        >
          Contact The George Hopenest Foundation
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Discuss a food donation, recurring partnership, logistics support or
          another way to get involved using the details below.
        </p>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          <a
            href={`mailto:${contactInfo.email}`}
            className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 text-slate-700 transition-colors hover:border-primary-blue hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
          >
            <Mail className="mt-1 shrink-0 text-primary-blue" aria-hidden="true" />
            <span className="break-all">
              <span className="block font-semibold text-primary-blue">Email</span>
              {contactInfo.email}
            </span>
          </a>
          <a
            href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
            className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 text-slate-700 transition-colors hover:border-primary-blue hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
          >
            <Phone className="mt-1 shrink-0 text-primary-blue" aria-hidden="true" />
            <span>
              <span className="block font-semibold text-primary-blue">
                Telephone
              </span>
              {contactInfo.phone}
            </span>
          </a>
          <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 text-slate-700">
            <MapPin className="mt-1 shrink-0 text-primary-blue" aria-hidden="true" />
            <span>
              <span className="block font-semibold text-primary-blue">Office</span>
              {contactInfo.office}
            </span>
          </div>
        </div>
        <Link
          to="/get-involved"
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary-blue px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
        >
          Explore Ways to Get Involved
        </Link>
      </div>
    </section> */}
  </main>
);

export default Contact;