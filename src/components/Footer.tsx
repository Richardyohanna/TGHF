import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { contactInfo } from "../contactInfo";
import { footerQuickLinks, programmeLinks } from "./navigationConfig";
import { useInvolvementModal } from "./involvementModalContext";

const linkClass =
  "text-sm leading-relaxed text-white/80 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const Footer = () => {
  const { openModal } = useInvolvementModal();
  return (
  <footer className="relative isolate overflow-hidden bg-primary-blue text-white">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full border-[48px] border-primary-green/10"
    />

    <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
        <div>
          <Link
            to="/"
            className="inline-flex rounded-xl bg-white p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img
              src="/logo.webp"
              alt="The George Hopenest Foundation"
              className="h-auto w-44"
              width="512"
              height="445"
              loading="lazy"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/85">
            The George Hopenest Foundation works alongside communities and
            partners to improve children&apos;s access to nutritious food and
            education while creating practical skills opportunities for women
            and girls.
          </p>
          <div className="mt-5 border-t border-white/20 pt-4">
            <h2 className="text-sm font-bold">Organization Information</h2>
            <dl className="mt-3 space-y-2 text-sm leading-relaxed text-white/85">
              <div>
                <dt className="font-semibold text-white">Organization</dt>
                <dd>THE GEORGE HOPENEST FOUNDATION</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Google for Nonprofits Charity ID</dt>
                <dd>8215579</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Registration authority</dt>
                <dd>Corporate Affairs Commission (CAC), Nigeria</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Official website</dt>
                <dd>
                  <a
                    href="https://thegeorgehopenestfoundation.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    thegeorgehopenestfoundation.org
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className="text-base font-bold">Quick Links</h2>
          <ul className="mt-4 space-y-2.5">
            {footerQuickLinks.map(({ label, to }) => (
              <li key={label}>
                <Link className={linkClass} to={to}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer programme links">
          <h2 className="text-base font-bold">Our Programmes</h2>
          <ul className="mt-4 space-y-2.5">
            {programmeLinks.map(({ label, to }) => (
              <li key={label}>
                <Link className={linkClass} to={to}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-base font-bold">Get Involved</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/85">
            Be part of the change. Your support can help put food on tables,
            keep children learning and create opportunities for women and girls.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openModal("partner")}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/60 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]"
            >
              Become a Partner
            </button>
            <button
              type="button"
              onClick={() => openModal("donation")}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-semibold text-primary-blue transition-colors hover:bg-primary-green hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]"
            >
              Donate Now
            </button>
          </div>
          <div className="mt-7">
            <h3 className="text-sm font-bold">Follow TGHF</h3>
            <p className="mt-2 text-xs leading-relaxed text-white/70">
              We are verifying our official social media profile links before
              publishing them here.
            </p>
          </div>
        </div>
      </div>

      <section
        id="contact"
        aria-labelledby="footer-contact-heading"
        className="mt-12 scroll-mt-16 border-t border-white/20 pt-8"
      >
        <h2 id="footer-contact-heading" className="text-base font-bold">
          Contact TGHF
        </h2>
        <p className="mt-2 text-sm text-white/85">
          Contact us to learn how to support the foundation&apos;s work.
        </p>
        <div className="mt-5 grid gap-5 text-sm sm:grid-cols-3 sm:gap-8">
          <a
            href={`mailto:${contactInfo.email}`}
            className="flex items-start gap-3 text-white/85 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Mail
              size={18}
              className="mt-0.5 shrink-0 text-white"
              aria-hidden="true"
            />
            <span>
              <span className="block font-semibold text-white">Email</span>
              {contactInfo.email}
            </span>
          </a>
          <a
            href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
            className="flex items-start gap-3 text-white/85 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Phone
              size={18}
              className="mt-0.5 shrink-0 text-white"
              aria-hidden="true"
            />
            <span>
              <span className="block font-semibold text-white">Telephone</span>
              {contactInfo.phone}
            </span>
          </a>
          <address className="flex items-start gap-3 not-italic text-white/85">
            <MapPin
              size={18}
              className="mt-0.5 shrink-0 text-white"
              aria-hidden="true"
            />
            <span>
              <span className="block font-semibold text-white">Office</span>
              {contactInfo.office}
            </span>
          </address>
        </div>
      </section>

      <div className="mt-10 flex flex-col gap-2 border-t border-white/20 pt-5 text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Copyright © {new Date().getFullYear()} The George Hopenest Foundation.
          All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
  );
};

export default Footer;