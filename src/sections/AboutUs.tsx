
// import { useRef } from "react";
// import { useInView } from "framer-motion";
// import { ArrowRight } from "lucide-react";
// import { Link } from "react-router-dom";

// import legend from "../assets/optimized/images/legend-supermarket.webp";
// import manjat from "../assets/optimized/images/manjat-farms.webp";
// import limlim from "../assets/optimized/images/limlim.webp";
// import profundis from "../assets/optimized/images/profundis-farms.webp";
// import ifgreen from "../assets/optimized/images/ifgreen-foods.webp";

import Reveal from "../components/Reveal";
// import type About from "../pages/About";

// const partnerLogos = [
//   { name: "Legend Supermarket", src: legend },
//   { name: "Manjat Farms Limited", src: manjat },
//   { name: "Limlim", src: limlim },
//   { name: "Profundis Farms Nigeria Limited", src: profundis },
//   { name: "IfGreen Foods", src: ifgreen },
// ];

const marqueeCss = `
@keyframes hopenest-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.hopenest-track {
  animation: hopenest-marquee 28s linear infinite;
}

.hopenest-marquee:not(.is-visible) .hopenest-track {
  animation-play-state: paused;
}

@media (hover: hover) {
  .hopenest-marquee:hover .hopenest-track {
    animation-play-state: paused;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hopenest-track {
    animation: none;
    width: auto;
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 1rem;
  }

  .hopenest-dup {
    display: none;
  }
}
`;

// const socialPlatforms = [
//   {
//     name: "Facebook",
//     icon: (
//       <path d="M13.2 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.8-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3V10H7v3h2.8v8h3.4Z" />
//     ),
//   },
//   {
//     name: "Instagram",
//     icon: (
//       <>
//         <rect
//           x="3"
//           y="3"
//           width="18"
//           height="18"
//           rx="5"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="1.8"
//         />
//         <circle
//           cx="12"
//           cy="12"
//           r="4"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="1.8"
//         />
//         <circle cx="17.5" cy="6.8" r="1.1" />
//       </>
//     ),
//   },
//   {
//     name: "X",
//     icon: (
//       <path d="M18.9 2.8h3.3L15 10.9l8.5 10.3h-6.7l-5.3-6.6-5.9 6.6H2.3l7.7-8.6L1.9 2.8h6.9l4.8 6.1 5.3-6.1Zm-1.2 16.5h1.8L8.7 4.6H6.8l10.9 14.7Z" />
//     ),
//   },
//   {
//     name: "YouTube",
//     icon: (
//       <>
//         <path
//           d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1a31 31 0 0 0-.5 4.9A31 31 0 0 0 1 17a3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-4.9Z"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="1.8"
//         />
//         <path d="m10 15.5 5.2-3.5L10 8.5v7Z" />
//       </>
//     ),
//   },
//   {
//     name: "LinkedIn",
//     icon: (
//       <path d="M20.4 3H3.6A.6.6 0 0 0 3 3.6v16.8a.6.6 0 0 0 .6.6h16.8a.6.6 0 0 0 .6-.6V3.6a.6.6 0 0 0-.6-.6ZM8.3 18H5.4V9.1h2.9V18ZM6.9 7.9a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM18 18h-2.9v-4.3c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V18H9.2V9.1H12v1.2h.1c.4-.7 1.3-1.5 2.7-1.5 2.9 0 3.4 1.9 3.4 4.3V18Z" />
//     ),
//   },
// ];

const AboutUs = () => {
//   const marqueeRef = useRef<HTMLDivElement>(null);
//   const marqueeInView = useInView(marqueeRef, {
//     once: false,
//     amount: 0.1,
//   });

  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="overflow-x-clip bg-white px-4 py-14 sm:px-8 sm:py-10 lg:px-12 lg:py-14 mb-15"
    >
      <style>{marqueeCss}</style>

      <div className="mx-auto max-w-7xl">

        {/* WHO WE ARE */}
        <Reveal>
          <div className="mx-auto max-w-5xl text-center">



            <h2
              id="who-we-are-heading"
              className="text-2xl font-bold uppercase leading-tight text-primary-blue sm:text-4xl "
            >
              Who We Are
            </h2>

            {/* <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-primary-blue" /> */}

            {/* <h3 className="mt-8 text-xl font-bold leading-snug text-[#0d1b4c] sm:text-2xl lg:text-3xl">
              The George Hopenest Foundation
            </h3> */}

            <div className="mx-auto mt-6 max-w-4xl space-y-5 text-base leading-[1.9] text-slate-600 sm:text-lg">

            <p >
              
              The George Hopenest Foundation (TGHF) is a nonprofit organisation that helps children access nutritious food and stay in school. 
              We also work with local partners to help women and girls learn practical skills they can use to earn a living.
              
            </p>
            <p >
              Our work begins with listening. We hear directly from children in rural and displaced communities and from caregivers at 
              orphanages about what matters most to them. Their priorities guide the support we provide and the partnerships we build.
             
            </p>
            <p >
              Through our From Farm to School programme, we work with farmers, food manufacturers and distributors to collect donated 
              produce and rescue surplus food. By delivering this food to kitchens where caregivers prepare meals for children, we help 
              reduce food waste and keep nutritious ingredients on the menu.
             
            </p>
            </div>

            <section
              aria-labelledby="organization-information-heading"
              className="mx-auto mt-8 max-w-4xl rounded-2xl border border-primary-blue/15 bg-[#F3F8FC] p-5 text-left sm:p-7"
            >
              <h3
                id="organization-information-heading"
                className="text-lg font-bold text-primary-blue sm:text-xl"
              >
                Organization Information
              </h3>
              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 sm:text-base">
                <div>
                  <dt className="font-semibold text-slate-700">Organization</dt>
                  <dd className="mt-1 text-slate-600">
                    THE GEORGE HOPENEST FOUNDATION
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-700">
                    Google for Nonprofits Charity ID
                  </dt>
                  <dd className="mt-1 font-bold text-primary-blue">8215579</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-700">
                    Registration authority
                  </dt>
                  <dd className="mt-1 text-slate-600">
                    Corporate Affairs Commission (CAC), Nigeria
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-700">
                    Official website
                  </dt>
                  <dd className="mt-1">
                    <a
                      href="https://thegeorgehopenestfoundation.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary-blue underline underline-offset-2 hover:text-primary-green"
                    >
                      thegeorgehopenestfoundation.org
                    </a>
                  </dd>
                </div>
              </dl>
            </section>


          </div>
        </Reveal>

        {/* OUR PARTNERS */}
        {/* <Reveal delay={0.12}>
          <div className="mt-16 sm:mt-20">

            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary-blue">
                Working Together
              </p>

              <h3 className="mt-3 text-2xl font-bold text-[#0d1b4c] sm:text-3xl">
                Our Partners
              </h3>

              <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-primary-blue" />

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                We value the organisations and businesses that support
                our mission. Through collaboration and shared commitment,
                we can connect more resources with people who need them.
              </p>
            </div>

            <div className="mt-9 overflow-hidden rounded-2xl border border-primary-blue/15 bg-primary-blue py-8 shadow-lg sm:py-10">

              <div
                ref={marqueeRef}
                className={`hopenest-marquee ${
                  marqueeInView ? "is-visible" : ""
                }`}
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
                  maskImage:
                    "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
                }}
              >
                <div className="hopenest-track flex w-max items-center">

                  {[...partnerLogos, ...partnerLogos].map(
                    ({ name, src }, i) => {
                      const isCopy = i >= partnerLogos.length;

                      return (
                        <div
                          key={`${name}-${i}`}
                          aria-hidden={isCopy || undefined}
                          className={`mr-5 flex h-20 w-32 shrink-0 items-center justify-center rounded-xl bg-white p-3 shadow-md transition-transform duration-300 hover:scale-105 sm:mr-7 sm:h-24 sm:w-40 lg:h-28 lg:w-48 ${
                            isCopy ? "hopenest-dup" : ""
                          }`}
                        >
                          <img
                            src={src}
                            alt={isCopy ? "" : name}
                            className="h-full w-full object-contain"
                            loading="lazy"
                            draggable={false}
                          />
                        </div>
                      );
                    }
                  )}

                </div>
              </div>

            </div>

          </div>
        </Reveal> */}

        {/* SOCIAL MEDIA */}
        {/* <Reveal delay={0.16}>
          <div className="mx-auto mt-16 max-w-4xl text-center sm:mt-20">

            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary-blue">
              Stay Connected
            </p>

            <h3 className="mt-3 text-2xl font-bold text-[#0d1b4c] sm:text-3xl">
              Follow Our Work
            </h3>

            <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-primary-blue" />

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Stay connected with The George Hopenest Foundation.
              Follow our platforms to learn more about our mission,
              activities, community engagements, and opportunities
              to support our work.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

              {socialPlatforms.map(({ name, icon }) => (
                <div
                  key={name}
                  className="group flex min-h-16 items-center justify-center gap-4 rounded-xl border border-primary-blue/15 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-blue hover:bg-primary-blue hover:text-white hover:shadow-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-blue/10 text-primary-blue transition-colors group-hover:bg-white/15 group-hover:text-white">

                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="currentColor"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {icon}
                    </svg>

                  </span>

                  <span className="text-base font-semibold text-[#0d1b4c] transition-colors group-hover:text-white">
                    {name}
                  </span>
                </div>
              ))}

            </div>

            <p className="mt-5 text-sm text-slate-400">
              Our official social media profile links will be available here.
            </p>

          </div>
        </Reveal> */}

      </div>
    </section>
  );
};

export default AboutUs;