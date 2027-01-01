import { useRef } from "react";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import legend from "../assets/optimized/images/legend-supermarket.webp";
import manjat from "../assets/optimized/images/manjat-farms.webp";
import limlim from "../assets/optimized/images/limlim.webp";
import profundis from "../assets/optimized/images/profundis-farms.webp";
import ifgreen from "../assets/optimized/images/ifgreen-foods.webp";
import Reveal from "../components/Reveal";

const partnerLogos = [
  { name: "Legend Supermarket", src: legend, width: 526, height: 180 },
  { name: "Manjat Farms Limited", src: manjat, width: 392, height: 387 },
  { name: "Limlim", src: limlim, width: 834, height: 886 },
  { name: "Profundis Farms Nigeria Limited", src: profundis, width: 972, height: 180 },
  { name: "IfGreen Foods", src: ifgreen, width: 726, height: 421 },
];

// Scrolling logo strip: the list is shown twice and slid by exactly half its width, so the loop never jumps
const marqueeCss = `
@keyframes hopenest-marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.hopenest-track { animation: hopenest-marquee 28s linear infinite; }
.hopenest-marquee:not(.is-visible) .hopenest-track { animation-play-state: paused; }
@media (hover: hover) {
  .hopenest-marquee:hover .hopenest-track { animation-play-state: paused; }
}
@media (prefers-reduced-motion: reduce) {
  .hopenest-track { animation: none; width: auto; flex-wrap: wrap; justify-content: center; row-gap: 1rem; }
  .hopenest-dup { display: none; }
}
`;

const socialPlatforms = [
  // {
  //   name: "Facebook",
  //   icon: (
  //     <path d="M13.2 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.8-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3V10H7v3h2.8v8h3.4Z" />
  //   ),
  // },
  {
    name: "Instagram",
    link: 'https://www.instagram.com/the.georgehopenestfoundation?cnvx=eWloODhqOHpiOTJj',
    icon: (
      <>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="17.5" cy="6.8" r="1.1" />
      </>
    ),
  },
  {
    name: "X",
    link: "https://x.com/tgh_foundation1",
    icon: (
      <path d="M18.9 2.8h3.3L15 10.9l8.5 10.3h-6.7l-5.3-6.6-5.9 6.6H2.3l7.7-8.6L1.9 2.8h6.9l4.8 6.1 5.3-6.1Zm-1.2 16.5h1.8L8.7 4.6H6.8l10.9 14.7Z" />
    ),
  },
  // {
  //   name: "YouTube",
  //   icon: (
  //     <>
  //       <path
  //         d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1a31 31 0 0 0-.5 4.9A31 31 0 0 0 1 17a3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-4.9Z"
  //         fill="none"
  //         stroke="currentColor"
  //         strokeWidth="1.8"
  //       />
  //       <path d="m10 15.5 5.2-3.5L10 8.5v7Z" />
  //     </>
  //   ),
  // },
  {
    name: "LinkedIn",
    link: 'https://www.linkedin.com/company/thegeorge-hopenest-foundation',
    icon: (
      <path d="M20.4 3H3.6A.6.6 0 0 0 3 3.6v16.8a.6.6 0 0 0 .6.6h16.8a.6.6 0 0 0 .6-.6V3.6a.6.6 0 0 0-.6-.6ZM8.3 18H5.4V9.1h2.9V18ZM6.9 7.9a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM18 18h-2.9v-4.3c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V18H9.2V9.1H12v1.2h.1c.4-.7 1.3-1.5 2.7-1.5 2.9 0 3.4 1.9 3.4 4.3V18Z" />
    ),
  },
];

const WhoWeAre = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInView = useInView(marqueeRef, { once: false, amount: 0.1 });

  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="scroll-mt-12 overflow-x-clip bg-white px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <Reveal>
        <h2
          id="who-we-are-heading"
          className="text-center text-2xl font-bold uppercase leading-[1.08] text-primary-blue sm:text-3xl lg:text-4xl"
        >
          Who We Are
        </h2>
      </Reveal>

      <Reveal delay={0.08} direction="left">
        {/*
      Mobile + tablet: one column (text, logos, then social card).
      Desktop (lg+): two columns, both the same height.
    */}
        <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 items-stretch gap-8 sm:mt-10 sm:gap-10 lg:grid-cols-[minmax(0,1.85fr)_minmax(18rem,1fr)] lg:gap-14 xl:gap-20">
          {/* Text + moving logo strip that fills the leftover space */}
          <div className="flex min-w-0 flex-col text-center lg:text-left">
            {/* <h3 className="text-[clamp(1.05rem,4.5vw,1.75rem)] font-bold uppercase leading-[1.15] text-primary-blue">
              The George Hopenest Foundation
            </h3> */}
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#0d1b4c] sm:text-lg lg:mx-0 xl:text-xl">
              
              The George Hopenest Foundation (TGHF) is a nonprofit organisation that helps children access nutritious food and stay in school. 
              We also work with local partners to help women and girls learn practical skills they can use to earn a living.
              
            </p>
            <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-[#0d1b4c] sm:text-lg lg:mx-0 xl:text-xl">
              Our work begins with listening. We hear directly from children in rural and displaced communities and from caregivers at 
              orphanages about what matters most to them. Their priorities guide the support we provide and the partnerships we build.
             
            </p>
            <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-[#0d1b4c] sm:text-lg lg:mx-0 xl:text-xl">
              Through our From Farm to School programme, we work with farmers, food manufacturers and distributors to collect donated 
              produce and rescue surplus food. By delivering this food to kitchens where caregivers prepare meals for children, we help 
              reduce food waste and keep nutritious ingredients on the menu.
             
            </p>

            <Link
              to="/about"
              className="group mt-6 inline-flex min-h-11 items-center justify-center gap-2 self-center rounded-lg bg-primary-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue lg:self-start"
            >
              Read More About Us
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>

            {/* Moving logo strip */}
            <div className="mt-8 flex min-h-36 flex-1 flex-col justify-center rounded-2xl border border-primary-blue/20 bg-primary-blue py-5 shadow-lg sm:min-h-40 sm:py-6">
              <style>{marqueeCss}</style>

              <div className="px-5 text-center lg:text-left">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white sm:text-base">
                  Our Partners
                </p>
                <div className="mt-2 h-1 w-12 rounded-full bg-white/80 mx-auto lg:mx-0" />
              </div>

              <div
                ref={marqueeRef}
                className={`hopenest-marquee mt-4 overflow-hidden sm:mt-5 ${
                  marqueeInView ? "is-visible" : ""
                }`}
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
                  maskImage:
                    "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
                }}
              >
                <div className="hopenest-track flex w-max items-center">
                  {[...partnerLogos, ...partnerLogos].map(
                    ({ name, src, width, height }, i) => {
                    const isCopy = i >= partnerLogos.length;

                    return (
                      <div
                        key={`${name}-${i}`}
                        aria-hidden={isCopy || undefined}
                        className={`mr-4 flex h-16 w-28 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-md transition-all duration-500 hover:scale-105 sm:mr-5 sm:h-20 sm:w-36 sm:p-2 lg:h-24 lg:w-44 ${
                          isCopy ? "hopenest-dup" : ""
                        }`}
                      >
                        <img
                          src={src}
                          alt={isCopy ? "" : name}
                          width={width}
                          height={height}
                          className="h-full w-full object-contain"
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                        />
                      </div>
                    );
                    },
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Social card: icon row on phones, labelled cards on larger screens */}
          <div className="mx-auto w-full max-w-sm self-start rounded-3xl bg-primary-blue p-3 shadow-lg sm:max-w-2xl sm:p-5 lg:mx-0 lg:max-w-sm">
            <p className="px-2 text-lg font-bold text-white">Follow Our Work</p>
            <p className="mt-1 px-2 text-xs leading-relaxed text-white/80 sm:text-sm">
              Official profile links are not available yet.
            </p>

            <ul
              aria-label="Social media platforms"
              className="mt-3 flex items-center lg:items-start justify-between gap-1 sm:mt-4 sm:grid sm:grid-cols-2 sm:gap-2 lg:flex lg:flex-col"
            >
              {socialPlatforms.map(({ name, icon, link }) => (
                <li key={name} className="flex min-w-0 justify-center sm:justify-start">
                  <div onClick={() => window.open(link, "_blank")} className="group flex min-h-11 items-center cursor-pointer justify-center gap-3 rounded-xl border border-transparent px-1.5 py-1.5 text-white transition-colors duration-300 hover:border-white/20 hover:bg-white/10 sm:w-full sm:justify-start sm:rounded-2xl sm:px-3 sm:py-2.5">
                    <span
                      role="img"
                      aria-label={name}
                      
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 transition-colors duration-300 group-hover:bg-white/25 sm:h-11 sm:w-11"
                    >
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

                    <span className="hidden text-base font-semibold sm:inline">
                      {name}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default WhoWeAre;