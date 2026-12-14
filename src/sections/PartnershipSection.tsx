import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Handshake, Sprout, Users } from "lucide-react";
import Reveal from "../components/Reveal";
import { useInvolvementModal } from "../components/involvementModalContext";

import backdrop from "../assets/optimized/images/backdrop.webp";
import reading from "../assets/optimized/images/shake.webp";
import readingSmall from "../assets/optimized/images/shake-480.webp";
import readingMedium from "../assets/optimized/images/shake-960.webp";
import handshake from "../assets/optimized/images/manjat_partnership.webp";
import handshakeSmall from "../assets/optimized/images/manjat_partnership-480.webp";
import profundis from "../assets/optimized/images/profundis-partnership.webp";
import profundisSmall from "../assets/optimized/images/profundis-partnership-480.webp";
import profundisMedium from "../assets/optimized/images/profundis-partnership-960.webp";


/**
 * Every photo is cut to the same tilted, rounded frame (drawn from the original
 * reading photo) using an SVG clip-path, so any photo you add to `slides`
 * automatically gets the frame shape. Swap in your own handshake photo by
 * changing the `src` of the second slide.
 */
const slides = [
  {
    src: reading,
    srcSet: `${readingSmall} 480w, ${readingMedium} 960w, ${reading} 1280w`,
    width: 1280,
    height: 854,
    alt: "A TGHF volunteer reading with children in school uniform",
    caption: "Reading with children",
    position: "50% 50%",
  },
  {
    src: handshake,
    srcSet: `${handshakeSmall} 480w, ${handshake} 810w`,
    width: 810,
    height: 1080,
    alt: "Two people shaking hands to seal a partnership agreement",
    caption: "Partnership agreed",
    position: "50% 55%",
  },

  {
    src: profundis,
    srcSet: `${profundisSmall} 480w, ${profundisMedium} 960w, ${profundis} 966w`,
    width: 966,
    height: 1280,
    alt: "A man and a woman standing together outside during a Profundis partnership visit",
    caption: "Profundis partnership visit",
    position: "50% 55%",
  },
];

const benefits = [
  {
    icon: Sprout,
    title: "Feed a Child",
    text: "Partner with us to connect farmers and food businesses with communities and homes caring for children, ensuring food contributions reach the kitchens where they are needed.",
  },
  {
    icon: Users,
    title: "Keep Children Learning",
    text: "Work with us to support children's education through fundraising, educational resources and initiatives that help them continue their schooling",
  },
  {
    icon: Handshake,
    title: "Equip Women and Girls",
    text: "Collaborate with us to create practical skills-training opportunities that help women and girls develop valuable skills and build pathways towards economic independence.",
  },
];

const INTERVAL_MS = 4500;

const benefitVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

function PhotoFrame() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(frameRef, { once: false, amount: 0.2 });
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const backdropY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-8, 8],
  );

  useEffect(() => {
    if (paused || reduceMotion || !isInView) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      INTERVAL_MS
    );
    return () => window.clearInterval(id);
  }, [isInView, paused, reduceMotion]);

  // Cut every photo to the frame outline with an SVG clip-path (no image mask needed)
  const clip = { clipPath: "url(#tghf-photo-frame)" } as const;

  return (
    <div
      ref={frameRef}
      className="relative mx-auto w-full max-w-[460px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Frame outline traced from the original photo, in 0-1 units */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="tghf-photo-frame" clipPathUnits="objectBoundingBox">
            <path d="M0.0700 0.0000 L0.8500 0.0688 C0.8850 0.0640 0.9150 0.0430 0.9380 0.0430 C0.9620 0.0430 0.9760 0.0700 0.9775 0.1000 L0.9959 0.8000 C0.9959 0.8450 0.9650 0.8700 0.9115 0.8866 L0.1461 0.9960 C0.0850 0.9990 0.0300 0.9900 0.0247 0.9050 L0.0000 0.1134 C0.0000 0.0500 0.0120 0.0150 0.0700 0.0000 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Blue backdrop shape, offset behind the photo */}
      <motion.img
        src={backdrop}
        alt=""
        aria-hidden="true"
        style={{ y: backdropY }}
        className="absolute -left-[8%] -top-[8%] h-[96%] w-[88%] select-none object-contain will-change-transform"
      />

      {/* Photo stage */}
      <div
        className="relative aspect-[486/494] w-full"
        style={clip}
        role="group"
        aria-roledescription="carousel"
        aria-label="TGHF partnership photos"
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={slides[index].src}
            src={slides[index].src}
            srcSet={slides[index].srcSet}
            sizes="(max-width: 520px) 90vw, 460px"
            alt={slides[index].alt}
            width={slides[index].width}
            height={slides[index].height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: slides[index].position }}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>

      {/* Caption + manual controls (sit outside the clip so they never clip) */}
      <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-white px-4 py-2 shadow-lg shadow-primary-blue/15">
        {/* <span
          className="min-w-[8.5rem] text-center text-sm font-semibold text-primary-blue"
          aria-live="polite"
        >
          {slides[index].caption}
        </span> */}
        <div className="flex gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.caption}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo: ${s.caption}`}
              aria-current={i === index}
              className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue ${
                i === index ? "w-6 bg-primary-blue" : "w-2.5 bg-primary-blue/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PartnershipSection() {
  const { openModal } = useInvolvementModal();
  const benefitsRef = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();
  const benefitsInView = useInView(benefitsRef, {
    once: false,
    amount: 0.2,
  });

  return (
    <section
      id="partnership"
      className="scroll-mt-20 bg-white px-5 py-16 font-sans text-primary-blue md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <header className="mx-auto max-w-3xl text-center">
          {/* <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-blue">
            Our Partnership
          </p> */}
          <h2 className=" text-center text-2xl font-bold uppercase leading-[1.08] text-primary-blue sm:text-3xl lg:text-4xl">
            Working Together for Greater Impact
          </h2>
          <p className="mx-auto mt-5 text-[#0d1b4c] max-w-2xl text-base leading-relaxed md:text-lg">
            We collaborate with farmers, schools, businesses, donor
            organisations and community groups to reach more families and
            create lasting change.
          </p>
          </header>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-14 grid items-center gap-16 md:mt-20 md:grid-cols-2 md:gap-10">
          <PhotoFrame />

          <div className="md:pl-6">
            <h3 className="text-2xl font-extrabold md:text-3xl">
              Partner With Us
            </h3>
            <p className="mt-3 max-w-md text-[#0d1b4c] text-[15px] leading-relaxed">
                Together, we can put food on tables, keep children learning and
                empower women and girls. Join us!
            </p>

            <motion.ul
              ref={benefitsRef}
              className="mt-7 space-y-5"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1 } },
              }}
              initial={reduceMotion ? false : "hidden"}
              animate={
                reduceMotion || benefitsInView ? "visible" : "hidden"
              }
            >
              {benefits.map(({ icon: Icon, title, text }) => (
                <motion.li
                  key={title}
                  variants={benefitVariants}
                  className="flex items-start gap-4"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EAF4FD]">
                    <Icon className="h-7 w-7 text-primary-blue" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="text-lg font-bold leading-tight">{title}</h4>
                    <p className="mt-0.5 text-[#0d1b4c] text-[15px] leading-snug">
                      {text}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>

            <button
              type="button"
              onClick={() => openModal("partner")}
              className="group mt-9 inline-flex items-center gap-3 rounded-2xl bg-[#0A5FB4] px-8 py-4 text-base font-bold text-white transition-colors hover:bg-[#084c91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5FB4]"
            >
              Become a Partner
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}