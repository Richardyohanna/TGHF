import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import ScrollParallaxImage from "../components/ScrollParallaxImage";
import MobileCardCarousel from "../components/MobileCardCarousel";

import { programmes } from "../programmes";

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const OurProgrammes = ({ isPage = false }: { isPage?: boolean }) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const gridInView = useInView(gridRef, { once: false, amount: 0.12 });

  return (
    <section
      id={isPage ? "programmes-page" : "programmes"}
      aria-labelledby="programmes-heading"
      className="scroll-mt-12 bg-primary-blue px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <header className="mx-auto mb-10 uppercase max-w-3xl text-center sm:mb-14">
            <h2
              id="programmes-heading"
              className="text-2xl font-bold uppercase leading-tight text-white sm:text-3xl lg:text-4xl"
            >
              {isPage ? "Our Programmes" : "What We Do"}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white sm:text-lg">
                  No child should have to learn on an empty stomach. Our primary focus
                  is fighting childhood hunger by rescuing good, surplus food and turning 
                  it into daily, nutritious meals for children in need. We also work alongside 
                  local partners to help children stay in school and empower women and girls 
                  with practical skills to earn a living.
            </p>
          </header>
        </Reveal>

        <motion.div
          ref={gridRef}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion || gridInView ? "visible" : "hidden"}
        >
          <MobileCardCarousel
            ariaLabel="Our programmes"
            indicatorTheme="light"
            className="sm:gap-8"
          >
            {programmes.map((programme) => (
              <motion.article
                id={programme.id}
                key={programme.id}
                variants={cardVariants}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                className="group flex h-full scroll-mt-20 flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow duration-300 hover:shadow-2xl motion-reduce:transform-none motion-reduce:transition-none"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl bg-slate-100">
                  <ScrollParallaxImage
                    src={programme.image}
                    alt={programme.imageAlt}
                    objectPosition={programme.imagePosition}
                    className="h-full w-full scale-[1.08] object-cover transition-transform duration-500 group-hover:scale-[1.12] motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="mb-4 h-1 w-10 rounded-full bg-primary-blue"
                  />
                  <h3 className="text-xl font-bold leading-snug text-[#0d1b4c] sm:text-2xl">
                    {programme.title}
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-slate-600">
                    {programme.description}
                  </p>
                  {!isPage && (
                    <Link
                      to={`/programmes#${programme.id}`}
                      className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-primary-blue transition-colors hover:text-primary-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
                    >
                      Learn More
                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </Link>
                  )}
                </div>
              </motion.article>
            ))}
          </MobileCardCarousel>
        </motion.div>

        {!isPage && (
          <Reveal className="mt-10 flex justify-center sm:mt-12">
            <Link
              to="/programmes"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/80 px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-primary-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none"
            >
              Explore All Programmes
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default OurProgrammes;