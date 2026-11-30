import { motion, useReducedMotion } from "framer-motion";
import teamPhoto from "../assets/optimized/images/tghf working team.webp";
import teamPhotoSmall from "../assets/optimized/images/tghf working team-480.webp";

const AboutHero = () => {
  const reduceMotion = useReducedMotion();
  const entrance = reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 };
  const t = (duration: number, delay: number) => ({
    duration: reduceMotion ? 0 : duration,
    delay: reduceMotion ? 0 : delay,
    ease: "easeOut" as const,
  });

  return (
    <section
      id="about-overview"
      aria-labelledby="about-hero-heading"
      className="relative isolate flex min-h-[400px] items-center justify-center overflow-hidden bg-[#063B70] px-5 py-10 text-center text-white sm:px-8 md:h-[400px] md:min-h-0 md:py-8"
    >
      <img
        src={teamPhoto}
        srcSet={`${teamPhotoSmall} 480w, ${teamPhoto} 915w`}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        width={915}
        height={472}
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_35%]"
      />

      {/* Light overlay so the photo stays vivid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#063B70]/45 via-[#063B70]/55 to-[#063B70]/75"
      />

      <div className="mx-auto w-full max-w-3xl">
        <motion.h1
          id="about-hero-heading"
          initial={entrance}
          animate={{ opacity: 1, y: 0 }}
          transition={t(0.65, 0.08)}
          className="text-2xl uppercase sm:text-4xl font-extrabold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.6),0_1px_3px_rgba(0,0,0,0.5)]"
        >
          The Story Behind{" "}
          Feed a Child
        </motion.h1>

        <motion.p
          initial={entrance}
          animate={{ opacity: 1, y: 0 }}
          transition={t(0.6, 0.16)}
          className="mx-auto mt-3 max-w-2xl lg:text-[clamp(0.8rem,1.5vw,1.5rem)] leading-relaxed text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.65),0_1px_3px_rgba(0,0,0,0.5)] sm:text-base"
        >
          I once asked a child, <span className="font-bold">“What do you want to be when you grow up?”</span> The
          child had a question for me, too.
        </motion.p>

        <motion.blockquote
          initial={entrance}
          animate={{ opacity: 1, y: 0 }}
          transition={t(0.65, 0.24)}
          className="mx-auto mt-4 w-fit max-w-full border-y border-white/70 px-4 py-2.5 text-lg font-bold leading-snug text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.6),0_1px_3px_rgba(0,0,0,0.5)] sm:px-6 sm:text-2xl"
        >
          “How will I grow up when I haven’t eaten?”
        </motion.blockquote>

        <motion.div
          initial={entrance}
          animate={{ opacity: 1, y: 0 }}
          transition={t(0.6, 0.34)}
          className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.65),0_1px_3px_rgba(0,0,0,0.5)] sm:text-base"
        >
          <p>
            That question has stayed with me. It’s part of what inspired Feed a
            Child.
          </p>
          <p className="mt-2 text-white">
            <span className="font-bold text-white">Queenette Martins</span>
            <span aria-hidden="true"> · </span>
            Founder
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;