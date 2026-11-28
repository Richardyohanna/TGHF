import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import Reveal from "../components/Reveal";
import ScrollParallaxImage from "../components/ScrollParallaxImage";
import { homepageImpactStories, impactCategories } from "../impactStories";

const OurImpact = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="impact-preview"
      aria-labelledby="impact-heading"
      className="scroll-mt-20 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">

            <h2
              id="impact-heading"
              className=" text-2xl font-bold leading-tight text-primary-blue sm:text-4xl lg:text-4xl"
            >
              Our Impact
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              A look at practical support delivered with community and
              organisational partners.
            </p>
          </header>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
          {homepageImpactStories.map((story, index) => {
            const preview = story.homepagePreview;
            const category = impactCategories.find(
              (item) => item.id === story.categoryId,
            );

            if (!preview || !category) return null;

            return (
              <Reveal
                key={story.id}
                delay={index * 0.08}
                className="h-full sm:last:col-span-2 sm:last:mx-auto sm:last:w-[calc(50%-0.875rem)] lg:last:col-span-1 lg:last:mx-0 lg:last:w-auto"
              >
                <motion.article
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <ScrollParallaxImage
                      src={preview.image.src}
                      alt={preview.image.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transition-none"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-bold uppercase tracking-[0.13em] text-primary-blue">
                        {category.label}
                      </span>
                      <span className="text-sm text-slate-500">
                        {preview.period}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold leading-snug text-[#0d1b4c] sm:text-2xl">
                      {preview.headline}
                    </h3>
                    <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-slate-600">
                      {preview.description}
                    </p>

                    <Link
                      to={`/impact#${story.id}`}
                      aria-label={`Read more about ${preview.headline}`}
                      className="group/link mt-6 inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-primary-blue transition-colors hover:text-primary-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
                    >
                      Read More
                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                        className="transition-transform group-hover/link:translate-x-1 motion-reduce:transition-none"
                      />
                    </Link>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex justify-center sm:mt-12">
          <Link
            to="/impact"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary-blue px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none"
          >
            Explore All Our Impact
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default OurImpact;
