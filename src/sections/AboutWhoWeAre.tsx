import {
    HeartHandshake,
  Handshake,
  ShieldCheck,

  Sprout,
  Users,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const values = [
  {
    icon: HeartHandshake,
    title: "Compassion",
    text: "We believe everyone deserves dignity, care, and support.",
  },
  {
    icon: Handshake,
    title: "Collaboration",
    text: "We believe meaningful change happens when people and organisations work together.",
  },
  {
    icon: Sprout,
    title: "Responsibility",
    text: "We believe available resources should be used thoughtfully and directed towards genuine needs.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    text: "We value honesty, transparency, and accountability in our work.",
  },
  {
    icon: Users,
    title: "Empowerment",
    text: "We believe support should create opportunities for individuals and communities to improve their circumstances.",
  },
];

const AboutWhoWeAre = () => {
  const reduceMotion = useReducedMotion();
  const hidden = reduceMotion ? false : { opacity: 0, y: 18 };
  const visible = { opacity: 1, y: 0 };
  const reveal = (delay = 0) => ({
    initial: hidden,
    whileInView: visible,
    viewport: { once: true, amount: 0.16 },
    transition: {
      duration: reduceMotion ? 0 : 0.55,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
  });

  return (
    <div id="about-who-we-are" className="overflow-hidden bg-white text-slate-700">



      <section
        aria-labelledby="mission-heading"
        className="relative overflow-hidden bg-[#F3F8FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        {/* Decorative background elements */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#0756A3]/[0.06]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#0756A3]/[0.06]" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#0756A3]/[0.035]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Section heading */}
          <motion.div
            {...reveal()}
            className="mx-auto mb-14 max-w-3xl text-center sm:mb-16"
          >


            <h2
              id="mission-heading"
              className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-primary-blue sm:text-4xl lg:text-5xl"
            >
              Driven by Purpose.
              <span className="block text-[#1682C5]">
                Guided by Vision.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Everything we do is rooted in our commitment to connecting
              resources with genuine needs and creating opportunities
              for stronger, more supported communities.
            </p>
          </motion.div>

          {/* Mission and Vision */}
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">

            {/* OUR MISSION */}
            <motion.article
              {...reveal(0.05)}
              className="group relative flex min-h-[390px] flex-col overflow-hidden rounded-2xl bg-[#063B70] p-8 text-white shadow-xl shadow-[#063B70]/10 transition-all duration-500 hover:-translate-y-1 sm:p-10 lg:p-12"
            >
              {/* Decorative background */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-110" />
              <div className="pointer-events-none absolute -right-5 -top-5 h-40 w-40 rounded-full border border-white/10" />

              <div className="relative flex items-center justify-between">
     
                <div></div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />
                    <path d="m8.5 12 2.3 2.3 4.8-5" />
                  </svg>
                </div>
              </div>

              <div className="relative mt-12 flex-1 sm:mt-16">
                <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Our Mission
                </h3>

                <div className="mt-5 h-1 w-14 rounded-full bg-[#65B8EE]" />

                <p className="mt-7 max-w-xl text-lg font-medium leading-[1.85] text-white/90 sm:text-xl">
                  To bridge the gap between available resources and
                  unmet needs by connecting organisations, businesses,
                  and individuals willing to give with vulnerable
                  children, individuals, and communities in need.
                </p>
              </div>
{/* 
              <div className="relative mt-10 border-t border-white/15 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                  Our purpose • Creating meaningful connections
                </p>
              </div> */}
            </motion.article>

            {/* OUR VISION */}
            <motion.article
              {...reveal(0.12)}
              className="group relative flex min-h-[390px] flex-col overflow-hidden rounded-2xl border border-[#0756A3]/10 bg-white p-8 shadow-lg shadow-[#063B70]/[0.05] transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:p-10 lg:p-12"
            >
              {/* Decorative background */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#0756A3]/[0.07] transition-transform duration-700 group-hover:scale-110" />
              <div className="pointer-events-none absolute -right-5 -top-5 h-40 w-40 rounded-full border border-[#0756A3]/[0.07]" />

              <div className="relative flex items-center justify-between">
                <div></div>

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF4FC] text-[#0756A3]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
              </div>

              <div className="relative mt-12 flex-1 sm:mt-16">
                <h3 className="text-3xl font-extrabold tracking-tight text-[#063B70] sm:text-4xl">
                  Our Vision
                </h3>

                <div className="mt-5 h-1 w-14 rounded-full bg-[#1682C5]" />

                <p className="mt-7 max-w-xl text-lg font-medium leading-[1.85] text-slate-600 sm:text-xl">
                  To create a society where valuable resources are
                  not unnecessarily wasted while people go without
                  basic necessities, and where compassion,
                  collaboration, and responsible giving help build
                  stronger and more supported communities.
                </p>
              </div>

              {/* <div className="relative mt-10 border-t border-slate-200 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0756A3]">
                  Our aspiration • A better future for all
                </p>
              </div> */}
            </motion.article>

          </div>

          {/* Closing statement */}
          <motion.div
            {...reveal(0.18)}
            className="mx-auto mt-14 max-w-3xl text-center sm:mt-16"
          >
            <p className="text-base font-semibold leading-relaxed text-[#063B70] sm:text-lg">
              Together, we can turn available resources into meaningful
              support and create opportunities for communities to thrive.
            </p>
          </motion.div>

        </div>
      </section>


      <section
        aria-labelledby="values-heading"
        className="px-5 mt-20 sm:px-8  lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <motion.header {...reveal()} className="max-w-3xl">

            <h2
              id="values-heading"
              className="mt-3 text-3xl font-extrabold text-[#063B70] sm:text-5xl"
            >
              The Values That Guide Us
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Our values shape how we engage with communities, build partnerships, and remain
              committed to our purpose.
            </p>
          </motion.header>

          <ol className="mt-10 border-t border-slate-200">
            {values.map(({ icon: Icon, title, text }, index) => (
              <motion.li
                key={title}
                {...reveal(index * 0.05)}
                className="grid gap-4 border-b border-slate-200 py-7 sm:grid-cols-[3.25rem_10rem_1fr] sm:items-start sm:gap-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5F3FF] text-[#0756A3]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-[#063B70]">{title}</h3>
                <p className="leading-relaxed text-slate-600">{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* <section
        aria-labelledby="leadership-heading"
        className="bg-[#063B70] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <motion.header {...reveal()} className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#BFE6FF]">
              Leadership
            </p>
            <h2
              id="leadership-heading"
              className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl"
            >
              The People Behind Our Mission
            </h2>
            <p className="mt-5 leading-relaxed text-white/80">
              Behind every meaningful effort is a team of dedicated individuals committed to
              making a difference. Meet the people whose leadership, experience, and
              commitment help guide the vision and direction of The George Hopenest Foundation.
            </p>
          </motion.header>

          <motion.article
            {...reveal(0.08)}
            className="mt-10 grid max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-white md:grid-cols-[16rem_1fr]"
          >
            <img
              src={founderImage}
              alt="Queenette Martins, Founder of The George Hopenest Foundation"
              loading="lazy"
              className="h-72 w-full object-cover object-[center_28%] md:h-full"
            />
            <div className="p-6 text-[#063B70] sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#159447]">
                Founder
              </p>
              <h3 className="mt-2 text-2xl font-extrabold">Queenette Martins</h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                Founder of The George Hopenest Foundation and Feed a Child.
              </p>
            </div>
          </motion.article>
        </div>
      </section> */}

      {/* <section
        aria-labelledby="partner-heading"
        className="bg-[#F8FBFD] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <motion.div
          {...reveal()}
          className="mx-auto max-w-6xl rounded-2xl border border-[#0756A3]/10 bg-white px-6 py-10 text-center shadow-sm sm:px-10 sm:py-12"
        >
          <Eye size={28} className="mx-auto text-[#159447]" aria-hidden="true" />
          <h2
            id="partner-heading"
            className="mt-5 text-3xl font-extrabold leading-tight text-[#063B70] sm:text-4xl"
          >
            Together, We Can Make a Difference.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl leading-relaxed text-slate-600">
            We believe that creating a better society is a collective responsibility.
            Through shared commitment and meaningful collaboration, we can help build a
            future where resources reach those who need them most.
          </p>
          <Link
            to="/contact"
            className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0756A3] px-6 py-3 font-bold text-white transition-colors hover:bg-[#063B70] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0756A3]"
          >
            Partner With Us
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </motion.div>
      </section> */}
    </div>
  );
};

export default AboutWhoWeAre;
