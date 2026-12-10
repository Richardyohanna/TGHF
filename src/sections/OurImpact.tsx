
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import Reveal from "../components/Reveal";
import MobileCardCarousel from "../components/MobileCardCarousel";
import { homepageImpactStories } from "../impactStories";
import { usePublicImpacts } from "../hooks/usePublicImpacts";

const OurImpact = () => {
  const reduceMotion = useReducedMotion();
  const { impacts, loading, isConfigured } = usePublicImpacts();
  const dynamicStories = isConfigured
    ? impacts
        .slice(0, 3)
        .map((impact) => ({
          id: impact.slug,
          title: impact.title,
          description: impact.excerpt || "",
          period: impact.impact_date
            ? new Date(`${impact.impact_date}T12:00:00`).toLocaleDateString("en-NG", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : "Published impact",
        }))
    : null;

  return (
    <section
      id="impact-preview"
      aria-labelledby="impact-heading"
      className="scroll-mt-20 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <Reveal>
          <header className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">



            <h2
              id="impact-heading"
              className="text-center text-2xl font-bold uppercase leading-[1.08] text-primary-blue sm:text-3xl lg:text-4xl"
            >
              Our Impact
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Through meaningful partnerships and dedicated action, we
              continue to create opportunities and make a difference
              in the lives of children and communities.
            </p>

          </header>
        </Reveal>

        {/* Impact Stories */}
        <MobileCardCarousel
          ariaLabel="Impact stories"
          className="sm:gap-8  lg:gap-12"
        >
          {isConfigured && loading ? (
            <div className="col-span-full py-10 text-center text-sm text-slate-500">
              Loading published impacts...
            </div>
          ) : isConfigured && dynamicStories?.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-slate-200 bg-slate-50 py-10 text-center text-sm text-slate-500">
              No published impact stories are available yet.
            </div>
          ) : (
          (dynamicStories
            ? dynamicStories.map((story) => ({
                id: story.id,
                homepagePreview: {
                  headline: story.title,
                  period: story.period,
                  description: story.description,
                },
              }))
            : homepageImpactStories
          ).map((story, index) => {
            const preview = story.homepagePreview;
            if (!preview) return null;

            return (
              <Reveal
                key={story.id}
                delay={index * 0.08}
                className="h-full"
              >
                <Link
                  to={`/impact/${story.id}`}
                  state={{ returnToHomepageImpact: true }}
                  aria-label={`Read full story: ${preview.headline}`}
                  className="block h-full cursor-pointer rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
                >
                  <motion.article
                    whileHover={reduceMotion ? undefined : { y: -5 }}
                    className="group relative mt-2 flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_18px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-blue-200 hover:shadow-[0_12px_30px_rgba(15,23,42,0.10)] sm:p-7"
                  >


                  {/* Category and Period */}
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">

                    {/* <span className="inline-flex rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-blue">
                      {category.label}
                    </span> */}

                    <span className="text-xs font-medium text-slate-400">
                      {preview.period}
                    </span>

                  </div>

                  {/* Story Content */}
                  <div className="mt-7 flex flex-1 flex-col">

                    <h3 className="text-xl font-bold leading-snug text-[#102A56] transition-colors duration-300 group-hover:text-primary-green sm:text-2xl">
                      {preview.headline}
                    </h3>

                    <p className="mt-4 flex-1 text-[0.95rem] leading-7 text-slate-600">
                      {preview.description}
                    </p>

                    {/* Read More */}
                    <div className="mt-7 border-t border-slate-100 pt-5">
                      <span className="group/read inline-flex min-h-10 items-center gap-2 text-sm font-bold text-primary-blue transition-colors duration-300 group-hover:text-primary-green">
                        Read Full Story

                        <ArrowUpRight
                          size={17}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </span>
                    </div>

                  </div>
                  </motion.article>
                </Link>
              </Reveal>
            );

          })
          )}

        </MobileCardCarousel>

        {/* Explore All Impact */}
        <Reveal className="mt-14 sm:mt-16">
          <div className="relative overflow-hidden rounded-2xl bg-primary-blue px-6 py-10 text-center sm:px-12 sm:py-14">

            <div className="relative mx-auto max-w-2xl">

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
                Be Part of the Difference
              </span>

              <h3 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                There's More to Every Story.
              </h3>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-blue-100 sm:text-base">
                Explore the work we do, the partnerships we build and the
                difference we're making in communities.
              </p>

              <Link
                to="/impact"
                className="group mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-white px-7 py-3 text-sm font-bold text-primary-blue transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Explore All Our Impact

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default OurImpact;
