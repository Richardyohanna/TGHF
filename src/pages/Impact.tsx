import { useEffect } from "react";
import type { MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Activity,
  BookOpen,
  HeartHandshake,
  MapPin,
  Sprout,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../components/Reveal";
import { impactActivities, impactCategories } from "../impactStories";
import {
  impactListScrollKey,
  impactStoryPageContent,
  type ImpactStoryImage,
} from "../impactPageContent";
import { usePublicImpacts } from "../hooks/usePublicImpacts";

const categoryIcons = {
  "feed-a-child": Sprout,
  "education-support": BookOpen,
  "women-skills": HeartHandshake,
  "community-health": Activity,
  "displaced-communities": Users,
  "community-outreach": Users,
};

const categoryIdFor = (category: string | null): keyof typeof categoryIcons => {
  if (!category) return "community-outreach";
  if (category.includes("Feed")) return "feed-a-child";
  if (category.includes("Education")) return "education-support";
  if (category.includes("Women's")) return "women-skills";
  if (category.includes("Health")) return "community-health";
  if (category.includes("Displaced")) return "displaced-communities";
  return "community-outreach";
};

const Impact = () => {
  const reduceMotion = useReducedMotion();
  const { impacts, loading, isConfigured } = usePublicImpacts();
  const dynamicActivities = isConfigured
    ? impacts.map((impact) => ({
        id: impact.slug,
        categoryId: categoryIdFor(impact.category),
        title: impact.title,
        period: impact.impact_date ?? undefined,
        location: impact.location ?? undefined,
        description: impact.excerpt ?? "",
        partners: [],
        gallery: impact.featured_image
          ? [{
              src: impact.featured_image,
              width: 1200,
              height: 800,
              alt: impact.title,
              caption: impact.title,
            }]
          : [],
      }))
    : null;

  useEffect(() => {
    const savedScroll = window.sessionStorage.getItem(impactListScrollKey);
    if (savedScroll === null) return;

    const scrollY = Number(savedScroll);
    if (!Number.isFinite(scrollY)) {
      window.sessionStorage.removeItem(impactListScrollKey);
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: scrollY, behavior: "instant" });
      window.sessionStorage.removeItem(impactListScrollKey);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const rememberListPosition = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    window.sessionStorage.setItem(impactListScrollKey, String(window.scrollY));
  };

  return (
    <main className="bg-white text-slate-700">
      <section
        aria-labelledby="impact-page-heading"
        className="relative isolate overflow-hidden bg-[#063B70] text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_15%,rgba(61,161,219,0.42),transparent_38%),linear-gradient(125deg,#063B70_15%,#0A4B83_100%)]"
        />
        <Reveal>
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#BFE6FF] sm:text-sm">
              Stories from our communities
            </p>
            <h1
              id="impact-page-heading"
              className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              Our Impact
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
              Explore documented activities, partnerships and community work
              supported by The George Hopenest Foundation. Each story shares
              what is known about the work and its reach.
            </p>
          </div>
        </Reveal>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-green" />
      </section>

      <section
        aria-labelledby="impact-stories-heading"
        className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-blue">
              Field notes and stories
            </p>
            <h2
              id="impact-stories-heading"
              className="mt-2 text-2xl font-bold text-[#063B70] sm:text-3xl"
            >
              Work across communities
            </h2>
          </div>

          {isConfigured && loading ? (
            <p className="text-sm text-slate-500">Loading published impacts...</p>
          ) : isConfigured && dynamicActivities?.length === 0 ? (
            <p className="rounded-2xl border border-slate-200 bg-slate-50 py-10 text-center text-sm text-slate-500">
              No published impact stories are available yet.
            </p>
          ) : (
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {(dynamicActivities ?? impactActivities).map((story, index) => {
              const category = impactCategories.find(
                ({ id }) => id === story.categoryId,
              );
              const Icon = categoryIcons[story.categoryId];
              const cover: ImpactStoryImage | undefined =
                story.gallery[0] ??
                impactStoryPageContent[story.id]?.cover;
              const summary =
                impactStoryPageContent[story.id]?.summary ??
                story.description;
              const storyUrl = `/impact/${story.id}`;

              return (
                <Reveal
                  key={story.id}
                  delay={Math.min(index * 0.06, 0.3)}
                  className="h-full"
                >
                  <motion.article
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.06)] transition-[border-color,box-shadow] duration-300 hover:border-blue-200 hover:shadow-[0_12px_30px_rgba(15,23,42,0.11)]"
                  >
                    {cover ? (
                      <Link
                        to={storyUrl}
                        onClick={rememberListPosition}
                        aria-label={`Read ${story.title}`}
                        className="relative block overflow-hidden bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary-blue"
                      >
                        <img
                          src={cover.src}
                          srcSet={cover.srcSet}
                          sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 31vw"
                          alt={cover.alt}
                          width={cover.width}
                          height={cover.height}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
                        />
                      </Link>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-blue-50 via-[#eaf4fb] to-blue-100 text-primary-blue"
                      >
                        <Icon size={42} strokeWidth={1.5} />
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary-blue">
                          <Icon size={14} aria-hidden="true" />
                          {category?.label}
                        </span>
                        {story.period && (
                          <span className="text-xs font-medium text-slate-500">
                            {story.period}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 text-xl font-bold leading-snug text-[#102A56] transition-colors duration-300 group-hover:text-primary-blue sm:text-[1.35rem]">
                        <Link
                          to={storyUrl}
                          onClick={rememberListPosition}
                          className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
                        >
                          {story.title}
                        </Link>
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 sm:text-[0.95rem]">
                        {summary}
                      </p>

                      {story.location && (
                        <div className="mt-4 flex items-start gap-2 text-sm text-slate-500">
                          <MapPin
                            size={16}
                            className="mt-0.5 shrink-0 text-primary-blue"
                            aria-hidden="true"
                          />
                          <span>{story.location}</span>
                        </div>
                      )}

                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <Link
                          to={storyUrl}
                          onClick={rememberListPosition}
                          className="group/read inline-flex min-h-10 items-center gap-2 text-sm font-bold text-primary-blue transition-colors hover:text-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
                        >
                          Read Full Story
                          <ArrowRight
                            size={17}
                            aria-hidden="true"
                            className="transition-transform group-hover/read:translate-x-1"
                          />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Impact;
