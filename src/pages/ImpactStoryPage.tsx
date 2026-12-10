import { ArrowLeft, MapPin } from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import ImpactGallery from "../components/ImpactGallery";
import PagePlaceholder from "../components/PagePlaceholder";
import Reveal from "../components/Reveal";
import { impactActivities, impactCategories } from "../impactStories";
import { impactStoryPageContent } from "../impactPageContent";
import type { ImpactSection } from "../impactStories";
import type { ImpactStoryImage } from "../impactPageContent";
import { getPublicImpact } from "../services/impactService";
import { isSupabaseConfigured } from "../services/supabase";
import type { Impact } from "../types/impact";

const StorySection = ({ section }: { section: ImpactSection }) => (
  <section className="border-t border-slate-200 pt-7 sm:pt-8">
    <h2 className="text-xl font-bold text-[#063B70] sm:text-2xl">
      {section.heading}
    </h2>
    {section.paragraphs?.map((paragraph) => (
      <p
        key={paragraph}
        className="mt-4 text-base leading-7 text-slate-600"
      >
        {paragraph}
      </p>
    ))}
    {section.bullets && (
      <ul className="mt-4 space-y-3">
        {section.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex gap-3 text-base leading-7 text-slate-600"
          >
            <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-primary-green" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    )}
  </section>
);

const ImpactStoryPage = () => {
  const { slug } = useParams();
  const location = useLocation();
  const [dynamicImpact, setDynamicImpact] = useState<Impact | null>(null);
  const [dynamicLoading, setDynamicLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured || !slug) return;
    getPublicImpact(slug)
      .then(setDynamicImpact)
      .finally(() => setDynamicLoading(false));
  }, [slug]);

  if (isSupabaseConfigured) {
    if (dynamicLoading) {
      return <main className="flex min-h-[60vh] items-center justify-center bg-white text-sm text-slate-500">Loading impact story...</main>;
    }
    if (!dynamicImpact) return <PagePlaceholder title="Impact not found" />;

    return (
      <main className="bg-white text-slate-700">
        <article>
          <header className="px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10 lg:px-12 lg:pb-20">
            <div className="mx-auto max-w-7xl">
              <Link
                to="/impact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-primary-blue transition-colors hover:bg-blue-50 hover:text-primary-green"
              >
                <ArrowLeft size={18} aria-hidden="true" />
                Back to Our Impact
              </Link>
              <div className={`mt-8 grid items-center gap-8 lg:mt-10 lg:gap-14 ${dynamicImpact.featured_image ? "lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]" : "grid-cols-1"}`}>
                <div>
                  {dynamicImpact.category && <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-blue">{dynamicImpact.category}</p>}
                  <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-[#063B70] sm:text-4xl lg:text-[3.8rem]">
                    {dynamicImpact.title}
                  </h1>
                  {dynamicImpact.excerpt && <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{dynamicImpact.excerpt}</p>}
                  <div className="mt-6 flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:flex-wrap sm:gap-x-6">
                    {dynamicImpact.location && <span className="inline-flex items-start gap-2 leading-6"><MapPin size={16} className="mt-0.5 shrink-0 text-primary-blue" />{dynamicImpact.location}</span>}
                    {dynamicImpact.impact_date && <span>{new Date(`${dynamicImpact.impact_date}T12:00:00`).toLocaleDateString("en-NG", { year: "numeric", month: "long", day: "numeric" })}</span>}
                  </div>
                </div>
                {dynamicImpact.featured_image && (
                  <Reveal className="w-full">
                    <figure className="overflow-hidden rounded-[1.5rem] bg-slate-100 shadow-[0_18px_55px_rgba(15,23,42,0.12)]">
                      <img src={dynamicImpact.featured_image} alt={dynamicImpact.title} fetchPriority="high" className="max-h-[65vh] w-full object-contain" />
                    </figure>
                  </Reveal>
                )}
              </div>
            </div>
          </header>
          <section className="bg-[#F8FAFC] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
            <div className="mx-auto max-w-4xl">
              {dynamicImpact.content ? (
                <div className="prose max-w-none text-slate-600 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#063B70] [&_li]:ml-5 [&_ol]:list-decimal [&_p]:mb-4 [&_p]:leading-8 [&_ul]:list-disc" dangerouslySetInnerHTML={{ __html: dynamicImpact.content }} />
              ) : (
                <p className="text-base leading-8 text-slate-600">{dynamicImpact.excerpt || "This impact story does not have full content yet."}</p>
              )}
            </div>
          </section>
          {dynamicImpact.gallery_images.length > 0 && (
            <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
              <div className="mx-auto max-w-7xl">
                <h2 className="text-3xl font-bold text-[#063B70] sm:text-4xl">Moments from our work</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {dynamicImpact.gallery_images.map((image) => (
                    <img key={image} src={image} alt={`${dynamicImpact.title} gallery`} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
                  ))}
                </div>
              </div>
            </section>
          )}
        </article>
      </main>
    );
  }

  const story = impactActivities.find((activity) => activity.id === slug);
  const returnToHomepage =
    location.state !== null &&
    typeof location.state === "object" &&
    "returnToHomepageImpact" in location.state &&
    location.state.returnToHomepageImpact === true;

  if (!story) return <PagePlaceholder title="Page not found" />;

  const category = impactCategories.find(
    ({ id }) => id === story.categoryId,
  );
  const pageContent = impactStoryPageContent[story.id];
const galleryCover = story.gallery.find(
  (image) => typeof image.src === "string" && image.src.trim() !== "",
);

  const cover: ImpactStoryImage | undefined =
    galleryCover ??
    (pageContent?.cover?.src?.trim()
      ? pageContent.cover
      : story.homepagePreview?.image);
  const narrative =
    pageContent?.narrative ?? story.sections ?? [];
  const intro =
    pageContent?.intro ?? pageContent?.summary ?? story.description;

  return (
    <main className="bg-white text-slate-700">
      <article>
        <header
          className={`px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10 lg:px-12 lg:pb-20 ${
            cover ? "" : "bg-gradient-to-b from-blue-50/70 to-white"
          }`}
        >
          <div className="mx-auto max-w-7xl">
            <Link
              to={returnToHomepage ? "/#impact-preview" : "/impact"}
              state={returnToHomepage ? undefined : { restoreImpactScroll: true }}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-primary-blue transition-colors hover:bg-blue-50 hover:text-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
            >
              <ArrowLeft size={18} aria-hidden="true" />
              {returnToHomepage ? "Back to Home" : "Back to Our Impact"}
            </Link>

          <div
            className={`mt-8 grid items-center gap-8 lg:mt-10 lg:gap-14 ${
              cover
                ? "lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]"
                : "grid-cols-1"
            }`}
          >
            <div
              className={
                cover
                  ? "max-w-2xl"
                  : "mx-auto flex w-full max-w-4xl flex-col items-center text-center"
              }
            >
              {category && (
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-blue">
                  {category.label}
                </p>
              )}

              <h1
                className={`mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-[#063B70] sm:text-4xl lg:text-[3.8rem] ${
                  cover ? "" : "max-w-4xl"
                }`}
              >
                {story.title}
              </h1>

              <p
                className={`mt-6 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 ${
                  cover ? "max-w-xl" : "mx-auto max-w-3xl"
                }`}
              >
                {intro}
              </p>

              <div
                className={`mt-6 flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:flex-wrap sm:gap-x-6 ${
                  cover ? "" : "items-center justify-center"
                }`}
              >
                {story.location && (
                  <span className="inline-flex items-start gap-2 leading-6">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-primary-blue"
                      aria-hidden="true"
                    />
                    {story.location}
                  </span>
                )}

                {story.period && (
                  <span className="font-medium text-slate-600">
                    {story.period}
                  </span>
                )}
              </div>

              {story.partners.length > 0 && (
                <p
                  className={`mt-5 text-sm leading-6 text-slate-600 ${
                    cover ? "max-w-xl" : "mx-auto max-w-2xl"
                  }`}
                >
                  <span className="font-semibold text-[#063B70]">
                    In partnership with{" "}
                  </span>
                  {story.partners.join(" · ")}
                </p>
              )}
            </div>

            {cover && (
              <Reveal className="w-full">
                <figure className="overflow-hidden rounded-[1.5rem] bg-slate-100 shadow-[0_18px_55px_rgba(15,23,42,0.12)]">
                  <img
                    src={cover.src}
                    srcSet={cover.srcSet}
                    sizes="(max-width: 1023px) 92vw, 52vw"
                    alt={cover.alt}
                    width={cover.width}
                    height={cover.height}
                    fetchPriority="high"
                    decoding="async"
                    className="max-h-[65vh] w-full bg-slate-100 object-contain"
                  />
                  {cover.caption && (
                    <figcaption className="bg-[#F8FAFC] px-4 py-3 text-xs leading-relaxed text-slate-500 sm:px-5">
                      {cover.caption}
                    </figcaption>
                  )}
                </figure>
              </Reveal>
            )}
          </div>
          </div>
        </header>

        <section
          aria-labelledby="story-narrative-heading"
          className="bg-[#F8FAFC] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-blue">
                How the work came together
              </p>
              <h2
                id="story-narrative-heading"
                className="mt-3 text-3xl font-bold leading-tight text-[#063B70] sm:text-4xl"
              >
                The story behind the impact
              </h2>
            </Reveal>

            <div className="mt-10 space-y-10 sm:mt-14 sm:space-y-12">
              {narrative.map((section, index) => (
                <Reveal key={section.heading} delay={index * 0.06}>
                  <StorySection section={section} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {story.gallery.length > 0 && (
          <section
            aria-labelledby="story-gallery-heading"
            className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12"
          >
            <div className="mx-auto max-w-7xl">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-blue">
                  In the community
                </p>
                <h2
                  id="story-gallery-heading"
                  className="mt-2 text-3xl font-bold text-[#063B70] sm:text-4xl"
                >
                  Moments from our work
                </h2>
              </Reveal>
              <div className="mt-6">
                <ImpactGallery
                  activityId={story.id}
                  activityTitle={story.title}
                  images={story.gallery}
                />
              </div>
            </div>
          </section>
        )}

        {pageContent?.testimonials &&
          pageContent.testimonials.length > 0 && (
            <section
              aria-labelledby="story-testimonials-heading"
              className="border-t border-slate-100 bg-[#F8FAFC] px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
            >
              <div className="mx-auto max-w-5xl">
                <h2
                  id="story-testimonials-heading"
                  className="text-3xl font-bold text-[#063B70] sm:text-4xl"
                >
                  Voices from the community
                </h2>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  {pageContent.testimonials.map((testimonial, index) => (
                    <blockquote
                      key={`${testimonial.name ?? "testimonial"}-${index}`}
                      className="border-l-4 border-primary-blue bg-white px-6 py-7 shadow-[0_8px_24px_rgba(15,23,42,0.05)] sm:px-8"
                    >
                      <p className="text-lg leading-relaxed text-slate-700">
                        “{testimonial.quote}”
                      </p>
                      {(testimonial.name || testimonial.role) && (
                        <footer className="mt-5 border-t border-slate-100 pt-4 text-sm">
                          {testimonial.name && (
                            <span className="font-bold text-[#063B70]">
                              {testimonial.name}
                            </span>
                          )}
                          {testimonial.role && (
                            <span className="block text-slate-500">
                              {testimonial.role}
                            </span>
                          )}
                        </footer>
                      )}
                    </blockquote>
                  ))}
                </div>
              </div>
            </section>
          )}

        {pageContent?.closing && (
          <section
            aria-labelledby="story-closing-heading"
            className="bg-[#063B70] px-5 py-14 text-white sm:px-8 sm:py-20 lg:px-12"
          >
            <Reveal className="mx-auto max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#BFE6FF]">
                Continuing the work
              </p>
              <h2
                id="story-closing-heading"
                className="mt-3 text-2xl font-bold leading-tight sm:text-3xl"
              >
                Why this work matters
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
                {pageContent.closing}
              </p>
            </Reveal>
          </section>
        )}
      </article>
    </main>
  );
};

export default ImpactStoryPage;
