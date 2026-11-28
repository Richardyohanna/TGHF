import { CalendarDays, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import ImpactGallery from "../components/ImpactGallery";
import Reveal from "../components/Reveal";
import {
  impactAchievements,
  impactActivities,
  impactCategories,
  type ImpactActivity,
  type ImpactSection,
} from "../impactStories";

const ImpactSectionContent = ({ section }: { section: ImpactSection }) => (
  <section className="min-w-0">
    <h4 className="text-base font-bold leading-snug text-[#0d1b4c]">
      {section.heading}
    </h4>
    {section.paragraphs?.map((paragraph) => (
      <p
        key={paragraph}
        className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]"
      >
        {paragraph}
      </p>
    ))}
    {section.bullets && (
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
        {section.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    )}
    {section.table && (
      <div
        className="mt-4 overflow-x-auto rounded-lg border border-slate-200"
        role="region"
        aria-label={`${section.heading} contributions`}
        tabIndex={0}
      >
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-600">
            <tr>
              {section.table.columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="px-4 py-3"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {section.table.rows.map(([partner, contribution]) => (
              <tr key={partner}>
                <th
                  scope="row"
                  className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700"
                >
                  {partner}
                </th>
                <td className="px-4 py-3 leading-relaxed text-slate-600">
                  {contribution}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
);

const ActivityCard = ({
  activity,
  categoryLabel,
}: {
  activity: ImpactActivity;
  categoryLabel: string;
}) => (
  <article
    id={activity.id}
    aria-labelledby={`${activity.id}-title`}
    className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
  >
    <div
      className={`grid ${
        activity.gallery.length > 0
          ? "lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
          : "grid-cols-1"
      }`}
    >
      {activity.gallery.length > 0 && (
        <div className="bg-slate-50 p-4 sm:p-6 lg:p-7">
          <ImpactGallery
            activityId={activity.id}
            activityTitle={activity.title}
            images={activity.gallery}
          />
        </div>
      )}

      <div className="flex flex-col justify-center p-5 sm:p-7 lg:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-blue">
          {categoryLabel}
        </p>
        <h3
          id={`${activity.id}-title`}
          className="mt-3 text-2xl font-bold leading-snug text-[#0d1b4c] sm:text-3xl"
        >
          {activity.title}
        </h3>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
          {activity.period && (
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={15} aria-hidden="true" />
              {activity.period}
            </span>
          )}
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} aria-hidden="true" />
            {activity.location}
          </span>
        </div>

        <p className="mt-5 leading-relaxed text-slate-600">
          {activity.description}
        </p>

        {activity.achievements && (
          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            {activity.achievements.map((achievement) => (
              <div
                key={`${achievement.value}-${achievement.label}`}
                className="rounded-xl bg-[#f3f6fa] p-4"
              >
                <dt className="text-sm font-semibold text-slate-700">
                  {achievement.label}
                </dt>
                <dd className="mt-1 text-2xl font-bold text-primary-blue">
                  {achievement.value}
                </dd>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {achievement.context}
                </p>
              </div>
            ))}
          </dl>
        )}

        {activity.partners.length > 0 && (
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
              Partners
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {activity.partners.map((partner) => (
                <li
                  key={partner}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                >
                  {partner}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>

    {activity.sections && activity.sections.length > 0 && (
      <div className="grid gap-x-8 gap-y-7 border-t border-slate-200 px-5 py-6 sm:grid-cols-2 sm:px-7 sm:py-8 lg:px-9">
        {activity.sections.map((section) => (
          <ImpactSectionContent key={section.heading} section={section} />
        ))}
      </div>
    )}
  </article>
);

const Impact = () => (
  <main className="overflow-x-clip bg-white">
    <header className="px-5 pb-10 pt-16 text-center sm:px-8 sm:pb-14 sm:pt-20 lg:pt-24">
      <Reveal>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-green">
          Documenting our work
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-primary-blue sm:text-4xl lg:text-5xl">
          Our Impact
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          A record of practical support, education and skills development
          carried out with community and organisational partners.
        </p>
      </Reveal>
    </header>

    <section
      aria-label="Documented impact highlights"
      className="border-y border-slate-200 bg-slate-50 px-5 py-8 sm:px-8 sm:py-10 lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {impactAchievements.map((achievement) => (
          <Reveal key={`${achievement.value}-${achievement.label}`}>
            <div className="h-full rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="text-2xl font-bold leading-none text-primary-blue sm:text-3xl">
                {achievement.value}
              </p>
              <p className="mt-2 text-xs font-semibold leading-snug text-slate-700 sm:text-sm">
                {achievement.unit} {achievement.label}
              </p>
              <p className="mt-2 text-[0.7rem] leading-relaxed text-slate-500 sm:text-xs">
                {achievement.context}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <nav
      aria-label="Impact categories"
      className="border-b border-slate-200 bg-white px-5 sm:px-8 lg:px-12"
    >
      <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto py-4">
        {impactCategories.map((category) => (
          <li key={category.id} className="shrink-0">
            <a
              href={`#${category.id}`}
              className="inline-flex min-h-10 items-center rounded-full border border-slate-200 px-4 text-sm font-semibold text-primary-blue transition-colors hover:border-primary-blue hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
            >
              {category.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>

    <div className="mx-auto max-w-7xl space-y-14 px-5 py-12 sm:space-y-16 sm:px-8 sm:py-16 lg:space-y-20 lg:px-12 lg:py-20">
      {impactCategories.map((category, categoryIndex) => {
        const categoryActivities = impactActivities.filter(
          (activity) => activity.categoryId === category.id,
        );

        return (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-heading`}
            className="scroll-mt-24"
          >
            <Reveal>
              <header className="mb-6 flex flex-col gap-3 border-b border-slate-200 pb-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-green">
                    Impact area {String(categoryIndex + 1).padStart(2, "0")}
                  </p>
                  <h2
                    id={`${category.id}-heading`}
                    className="mt-2 text-2xl font-bold text-primary-blue sm:text-3xl"
                  >
                    {category.label}
                  </h2>
                </div>
                <p className="max-w-xl leading-relaxed text-slate-600">
                  {category.description}
                </p>
              </header>
            </Reveal>

            <div className="space-y-6">
              {categoryActivities.map((activity, activityIndex) => (
                <Reveal
                  key={activity.id}
                  direction={activityIndex % 2 === 0 ? "up" : "right"}
                >
                  <ActivityCard
                    activity={activity}
                    categoryLabel={category.label}
                  />
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}
    </div>

    <div className="border-t border-slate-200 px-5 py-8 text-center">
      <Link
        to="/"
        className="font-semibold text-primary-blue transition-colors hover:text-primary-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
      >
        Return to Home
      </Link>
    </div>
  </main>
);

export default Impact;
