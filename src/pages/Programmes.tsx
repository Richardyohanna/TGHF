import { useMemo } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, HeartHandshake, Sprout } from "lucide-react";

import Reveal from "../components/Reveal";
import { impactActivities } from "../impactStories";
import { programmes } from "../programmes";

const programmeDetails = {
  "farm-to-school": {
    eyebrow: "Food recovery · Child nutrition",
    tagline: "Rescuing good food. Nourishing children.",
    introduction:
      "From Farm to School connects food producers and businesses with community kitchens caring for children, helping suitable surplus food reach the people who need it.",
    origin:
      "The programme grew from a simple gap: good food can go unused while children and families need support. TGHF brings these two realities together through practical partnerships and coordinated redistribution.",
    challenge:
      "Children in rural schools and care settings may have difficulty accessing nutritious food. At the same time, farms and food businesses can have suitable surplus produce that might otherwise go to waste.",
    activities: [
      "Build relationships with farms, food businesses and community organisations.",
      "Coordinate suitable donated food and produce when it is available.",
      "Arrange collection and delivery with the organisations that will use the food.",
    ],
    operations:
      "Collections are coordinated around availability. TGHF's usual collection window is the second week of each month, with additional arrangements when farms have produce ready. Contributions are directed to community kitchens where caregivers prepare meals for children.",
    partners:
      "Farmers and food businesses make food donations possible; community organisations help connect those contributions to children. TGHF has worked with Manjat Group, Eden Farms, Limlim Foods, Halim Poultry, Profundis Farm and RACO Child Orphanage.",
    beneficiaries:
      "Children in rural schools and children cared for by community organisations and orphanages.",
    steps: [
      {
        title: "Build partnerships",
        text: "Connect with food suppliers and organisations caring for children.",
      },
      {
        title: "Coordinate available food",
        text: "Identify suitable surplus produce and arrange a collection with the donor.",
      },
      {
        title: "Plan the handover",
        text: "Coordinate collection and delivery with the community organisation.",
      },
      {
        title: "Reach children's kitchens",
        text: "Deliver food to community kitchens where caregivers prepare meals.",
      },
    ],
    example:
      "Recent collections with farm and food-business partners brought produce and other food to RACO Child Orphanage in Ibeju-Lekki.",
    donationLabel: "Donate Food",
    donationPrompt:
      "Help suitable food and produce reach children in community kitchens.",
    icon: Sprout,
    impactIds: ["from-farm-to-school"],
    impactCopy:
      "See how food partnerships help suitable contributions reach community kitchens caring for children.",
  },
  "back-to-school": {
    eyebrow: "Education · Community partnership",
    tagline: "Helping children access the support they need for school.",
    introduction:
      "Back-to-School Support brings education needs identified by community partners to donors and supporters who can help.",
    origin:
      "The programme responds to needs raised by schools and community organisations. TGHF works with partners to make those needs clear and coordinate fundraising and outreach.",
    challenge:
      "School participation can involve expenses such as fees, books, stationery, uniforms, boarding and examinations. These costs can be difficult for families and caregivers to meet.",
    activities: [
      "Listen to schools and community partners about current education needs.",
      "Share specific needs with potential donors and partners.",
      "Coordinate fundraising and support for education initiatives.",
    ],
    operations:
      "The work begins with needs identified by a school or community partner. TGHF helps bring those requirements to potential supporters and coordinates outreach so contributions can respond to practical education costs.",
    partners:
      "The programme is shaped with the schools and community organisations closest to the children. TGHF has supported education outreach with RACO Child Orphanage and Project 100 Initiative.",
    beneficiaries:
      "Children in partner schools and children under the care of community organisations.",
    steps: [
      {
        title: "Listen to partners",
        text: "Understand the education needs identified by a school or community organisation.",
      },
      {
        title: "Make needs visible",
        text: "Share clear, specific requirements with potential donors and supporters.",
      },
      {
        title: "Coordinate support",
        text: "Bring partners and supporters together around education needs.",
      },
    ],
    example:
      "TGHF led donor and partnership outreach for RACO's 2026 Back-to-School Campaign. Separately, Project 100 supported children at LEA Primary School, Zhidu, in 2025.",
    donationLabel: "Donate for Education",
    donationPrompt:
      "Support education needs identified by schools and community partners.",
    icon: BookOpen,
    impactIds: ["raco-back-to-school", "project-100-lea-primary"],
    impactCopy:
      "Explore education support shaped with schools and community partners.",
  },
  "women-girls-skills": {
    eyebrow: "Practical skills · Opportunity",
    tagline: "Practical learning for new possibilities.",
    introduction:
      "This programme works with local partners to create practical skills-development opportunities for women and girls.",
    origin:
      "TGHF's work with communities includes supporting women and girls to access opportunities to learn practical skills and improve their circumstances.",
    challenge:
      "Access to practical training and useful learning opportunities can help women and girls build confidence and pursue ways to earn a living.",
    activities: [
      "Work alongside local partners to facilitate practical skills training.",
      "Support catering and other skills activities included in confirmed programmes.",
      "Include financial literacy where it is part of a community activity.",
    ],
    operations:
      "TGHF collaborates with partners who organise training and learning activities in their communities. The subject matter follows the specific programme—for example, catering skills or vocational learning with financial literacy.",
    partners:
      "Local organisations help shape and deliver learning opportunities. TGHF partnered with Project 100 Initiatives for practical catering skills training and has supported vocational skills and financial literacy learning in Yaba, Abaji.",
    beneficiaries:
      "Women and girls taking part in skills-development initiatives with local partners.",
    steps: [
      {
        title: "Work with local partners",
        text: "Understand community priorities and the learning opportunities partners can support.",
      },
      {
        title: "Create practical learning",
        text: "Facilitate skills activities such as catering or vocational training.",
      },
      {
        title: "Build useful knowledge",
        text: "Include financial literacy where it forms part of the activity.",
      },
    ],
    example:
      "In 2025, TGHF partnered with Project 100 Initiatives to facilitate catering and practical-skills training for women in Makurdi. Women in Yaba, Abaji, have also taken part in vocational skills and financial literacy education.",
    donationLabel: "Support Skills Development",
    donationPrompt:
      "Help create practical learning opportunities with local partners.",
    icon: HeartHandshake,
    impactIds: ["project-100-catering-training", "yaba-skills-and-financial-literacy"],
    impactCopy:
      "Discover practical skills and financial learning activities developed with women and local partners.",
  },
} as const;

const getImpactPhotos = (activityIds: readonly string[]) =>
  activityIds
    .flatMap(
      (id) => impactActivities.find((activity) => activity.id === id)?.gallery ?? [],
    )
    .slice(0, 2);

const Programmes = () => {
  const { programmeId } = useParams();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const selectedId =
    programmeId ??
    (programmes.some(({ id }) => id === hash.slice(1))
      ? hash.slice(1)
      : programmes[0].id);
  const programme = programmes.find(({ id }) => id === selectedId);

  const details =
    programme && programme.id in programmeDetails
      ? programmeDetails[programme.id as keyof typeof programmeDetails]
      : null;
  const impactPhotos = useMemo(
    () => (details ? getImpactPhotos(details.impactIds) : []),
    [details],
  );

  if (!programme || !details) {
    return <Navigate to={`/programmes/${programmes[0].id}`} replace />;
  }

  const Icon = details.icon;

  return (
    <main className="bg-white text-slate-700">
      <section
        aria-labelledby="programme-heading"
        className="relative isolate overflow-hidden bg-[#063B70] text-white"
      >
        <img
          src={programme.image}
          srcSet={programme.imageSrcSet}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          style={{ objectPosition: programme.imagePosition }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#063B70]/95 via-[#063B70]/75 to-[#063B70]/30"
        />
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
          className="mx-auto flex min-h-[350px] max-w-7xl flex-col justify-center px-5 py-14 sm:min-h-[390px] sm:px-8 sm:py-16 lg:min-h-[420px] lg:px-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#BFE6FF] sm:text-sm">
            {details.eyebrow}
          </p>
          <h1
            id="programme-heading"
            className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            {programme.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg font-semibold leading-relaxed text-white sm:text-xl">
            {details.tagline}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {details.introduction}
          </p>
        </motion.div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-green" />
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14 lg:px-12 lg:py-16">
        <aside aria-label="Programme navigation" className="min-w-0">
          <label
            htmlFor="programme-selector"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-slate-500 lg:hidden"
          >
            Explore programmes
          </label>
          <select
            id="programme-selector"
            value={programme.id}
            onChange={(event) =>
              navigate(`/programmes/${event.currentTarget.value}`)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#063B70] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue lg:hidden"
          >
            {programmes.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>

          <nav
            aria-label="All programmes"
            className="hidden lg:sticky lg:top-16 lg:block"
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
              Programmes
            </p>
            <ol className="space-y-1 border-l border-slate-200">
              {programmes.map((item, index) => {
                const isActive = item.id === programme.id;
                return (
                  <li key={item.id} className="-ml-px">
                    <Link
                      to={`/programmes/${item.id}`}
                      aria-current={isActive ? "page" : undefined}
                      className={`group flex gap-3 border-l-2 px-4 py-3 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue ${
                        isActive
                          ? "border-primary-blue bg-blue-50/70 font-semibold text-primary-blue"
                          : "border-transparent text-slate-600 hover:border-primary-blue/40 hover:text-primary-blue"
                      }`}
                    >
                      <span className="font-mono text-xs text-slate-400">
                        0{index + 1}
                      </span>
                      <span>{item.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-blue">
              The programme
            </p>
            <p className="mt-3 max-w-3xl text-xl font-medium leading-relaxed text-[#063B70] sm:text-2xl">
              {details.origin}
            </p>
          </Reveal>

          <div className="mt-9 grid gap-8 border-t border-slate-200 pt-8 md:grid-cols-2 md:gap-10">
            <Reveal>
              <h2 className="text-lg font-bold text-[#063B70]">
                The need we respond to
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {details.challenge}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-lg font-bold text-[#063B70]">
                Who the programme supports
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {details.beneficiaries}
              </p>
            </Reveal>
          </div>

          <section aria-labelledby="programme-activities-heading" className="mt-10">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E3F1FC] text-primary-blue">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h2
                  id="programme-activities-heading"
                  className="text-xl font-bold text-[#063B70] sm:text-2xl"
                >
                  What we do
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {details.activities.map((activity) => (
                  <li
                    key={activity}
                    className="flex gap-3 text-sm leading-relaxed text-slate-600 sm:text-base"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary-green" />
                    {activity}
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          <section
            aria-labelledby="programme-process-heading"
            className="mt-12 rounded-2xl bg-[#F3F8FC] p-5 sm:p-7"
          >
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-blue">
                A practical approach
              </p>
              <h2
                id="programme-process-heading"
                className="mt-2 text-xl font-bold text-[#063B70] sm:text-2xl"
              >
                How the programme works
              </h2>
              <ol className="mt-6 grid gap-5 sm:grid-cols-2">
                {details.steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-mono text-sm font-bold text-primary-blue shadow-sm">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[#063B70]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </section>

          <div className="mt-9 grid gap-7 md:grid-cols-2">
            <Reveal>
              <h2 className="text-lg font-bold text-[#063B70]">
                How it operates
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {details.operations}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-lg font-bold text-[#063B70]">
                Working in partnership
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {details.partners}
              </p>
            </Reveal>
          </div>

          <Reveal>
            <p className="mt-8 border-l-2 border-primary-green pl-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {details.example}
            </p>
          </Reveal>

          <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50/70 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
            <p className="text-sm leading-relaxed text-slate-600 sm:max-w-xl sm:text-base">
              {details.donationPrompt}
            </p>
            <Link
              to={`/get-involved?programme=${programme.id}`}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue sm:mt-0 sm:w-auto sm:shrink-0"
            >
              {details.donationLabel}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>

      <section
        aria-labelledby="programme-impact-heading"
        className="border-t border-slate-100 bg-[#F8FAFC] px-5 py-12 sm:px-8 sm:py-16 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.9fr)] lg:gap-14">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-blue">
              Stories from the work
            </p>
            <h2
              id="programme-impact-heading"
              className="mt-2 text-2xl font-bold text-[#063B70] sm:text-3xl"
            >
              Making a Difference
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-slate-600">
              {details.impactCopy}
            </p>
            <Link
              to="/impact"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
            >
              Explore Our Impact
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {impactPhotos.length > 0 ? (
              impactPhotos.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded-xl bg-slate-200"
                >
                  <img
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes="(max-width: 640px) 90vw, 40vw"
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </figure>
              ))
            ) : (
              <figure className="overflow-hidden rounded-xl bg-slate-200 sm:col-span-2">
                <img
                  src={programme.image}
                  srcSet={programme.imageSrcSet}
                  sizes="(max-width: 640px) 90vw, 40vw"
                  alt={programme.imageAlt}
                  width={programme.imageWidth}
                  height={programme.imageHeight}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: programme.imagePosition }}
                  className="aspect-[4/3] w-full object-cover"
                />
              </figure>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Programmes;
