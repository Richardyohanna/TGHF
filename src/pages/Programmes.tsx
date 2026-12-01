import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, HeartHandshake, Sprout } from "lucide-react";

import Reveal from "../components/Reveal";
// import OurProgrammes from "../sections/OurProgrammes";
import { useInvolvementModal } from "../components/involvementModalContext";
import { impactActivities } from "../impactStories";
import { programmes } from "../programmes";

const programmeDetails = {
  "farm-to-school": {
    eyebrow: "Food recovery · Child nutrition",
    tagline: "Rescuing good food. Nourishing children.",
    introduction:
      "From Farm to School connects farms and food businesses directly with kitchens serving children in rural areas, orphanages, and displaced persons camps turning quality surplus and discounted farm gate staples into daily meals",
    origin:
      "Good food goes unharvested or unsold every month while children in underserved communities face daily hunger. The George Hopenest Foundation bridges that gap through direct farm partnerships, discounted staple purchasing, and coordinated last mile delivery",
    challenge:
      "Every harvest cycle, farms and food producers hold nutritious produce and staples that risk going to waste due to post harvest loss or supply chain gaps. Meanwhile, caregivers in rural areas , orphanages, and displaced persons camps struggle to secure consistent, nutritious meals for the children in their care.",
    activities: [
      "Build relationships with farms, food businesses and community organisations.",
      "Coordinate suitable donated food and produce when it is available.",
      "Arrange collection and delivery with the organisations that will use the food.",
    ],
    operations:
      `Standard collections take place during the second week of each month, with flexible rapid response pickups arranged whenever farms or food businesses have stock ready.
      Through our dual-impact model, partners donate quality surplus while financial gifts fund both deeply discounted bulk food purchases and last-mile transport ensuring every contribution feeds significantly more children.
      `,
    partners:
      "Strong local ecosystems make sustainable child nutrition possible. The George Hopenest Foundation collaborates with trusted agricultural and food partners including Manjat Group, Eden Farms, LimLim Foods, wisefarmPoultry, and Profundis Farm. alongside frontline care institutions like RACO Child Orphanage.",
    beneficiaries:
      "We serve children in rural communities, orphanages, and displaced persons camps by supplying fresh produce, eggs, and pantry staples directly to the community kitchens and caregivers preparing their meals.",
    steps: [
      {
        title: "Build farm & food partnerships",
        text: " Partner with farmers, poultry producers, food manufacturers, and distributors committed to preventing food loss and supporting child nutrition.",
      },
      {
        title: "Rescue & source quality food",
        text: "Coordinate donated surplus produce, eggs, and staples and use financial gifts to purchase additional ingredients at deeply discounted farm gate prices.",
      },
      {
        title: "Plan collection & logistics",
        text: "Schedule reliable pickup, sorting, and transport from farms and suppliers to partner care facilities",
      },
      {
        title: "Deliver to children’s kitchens",
        text: "Hand over fresh produce and staples directly to community kitchens and caregivers in time for daily meal preparation.",
      },
    ],
    example:
      "Recent farm and food business collections delivered fresh produce and essential food supplies directly to 158 children at RACO Child Orphanage in Ibeju-Lekki.",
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

const helpDetails = {
  "farm-to-school": {
    items: [
      {
        title: "Donate Food",
        text: "We welcome fresh produce, eggs, and pantry staples such as rice, beans, and garri. Share what you can offer, the quantity, pickup location, and when it will be ready. Standard collections take place during the second week of each month, with flexible pickups arranged as harvests or stock become available.",
        action: "Donate Food",
        target: "resource",
      },
      {
        title: "Give Financially",
        text: "Your contribution stretches further at the farm gate, funding deeply discounted bulk ingredient purchases for partner kitchens and covering the transport required to deliver meals on time to children in rural areas, orphanages, and displaced persons camps.",
        action: "Give Financially",
        target: "donation",
      },
      {
        title: "Become a Programme Partner",
        text: "Farmers, food manufacturers, and distributors can supply surplus or subsidized food. Logistics and transport providers can support collections and last-mile deliveries. Companies and grantmakers can fund bulk food sourcing, transport, or ongoing programme expansion. Reach out to build a high-impact partnership.",
        action: "Discuss a Partnership",
        target: "partner",
      },
    ],
    headline: "Help turn farm harvests into daily meals for children.",
    body: "Whether you contribute surplus food, fund discounted farm gate purchases, or partner on logistics, your support puts nutritious meals directly onto plates for children in rural areas, orphanages, and displaced persons camps.",
  },
  "back-to-school": {
    items: [
      {
        title: "Support Education",
        text: "Donate educational materials, books, stationery, uniforms, or contribute toward verified school fees and examination needs identified with a partner school or community organisation.",
        action: "Support Education",
        target: "sponsor",
      },
      {
        title: "Give Financially",
        text: "Make a direct contribution to help cover practical education costs for children supported by partner schools and community organisations.",
        action: "Give Financially",
        target: "donation",
      },
      {
        title: "Become an Education Partner",
        text: "Schools, companies, grantmakers, and community organisations can help identify needs, coordinate support, or sponsor access to essential learning resources.",
        action: "Discuss a Partnership",
        target: "partner",
      },
    ],
    headline: "Help a child stay ready to learn.",
    body: "You can respond to practical education needs with learning materials, financial support, or a partnership shaped around the programme.",
  },
  "women-girls-skills": {
    items: [
      {
        title: "Donate Learning Resources",
        text: "Support practical training with suitable catering or vocational learning materials, tools, and resources identified with programme partners.",
        action: "Donate Learning Resources",
        target: "resource",
      },
      {
        title: "Give Financially",
        text: "Fund practical skills sessions and learning opportunities that help women and girls gain confidence and useful vocational knowledge.",
        action: "Give Financially",
        target: "donation",
      },
      {
        title: "Become a Programme Partner",
        text: "Training providers, organisations, businesses, and grantmakers can work with TGHF to deliver, sponsor, or expand practical skills and financial literacy opportunities.",
        action: "Discuss a Partnership",
        target: "partner",
      },
    ],
    headline: "Help turn practical learning into opportunity.",
    body: "Your contribution can provide the resources, funding, or partnership needed for women and girls to build useful skills.",
  },
} as const;

const getImpactPhotos = (activityIds: readonly string[]) =>
  activityIds
    .flatMap(
      (id) => impactActivities.find((activity) => activity.id === id)?.gallery ?? [],
    )
    .slice(0, 2);

const CountUp = ({ to }: { to: number }) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useRef(false);
  const [value, setValue] = useState(reduceMotion ? to : 0);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || inView.current) return;
      inView.current = true;
      observer.disconnect();
      if (reduceMotion) {
        setValue(to);
        return;
      }
      const started = performance.now();
      const duration = 1400;
      const animate = (now: number) => {
        const progress = Math.min((now - started) / duration, 1);
        setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, { threshold: 0.35 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [reduceMotion, to]);

  return <span ref={ref}>{value}</span>;
};

type ImpactSnapshotItem = {
  figure: number | string;
  suffix?: string;
  description: string;
};


const ImpactSnapshot = ({ items }: { items: ImpactSnapshotItem[] }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="impact-snapshot-heading"
      className="bg-white px-3 py-7 sm:px-8 sm:py-10 lg:px-12"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reduceMotion ? 0 : 0.55 }}
        className="mx-auto max-w-7xl"
      >
        <h2 id="impact-snapshot-heading" className="sr-only">
          Impact Snapshot
        </h2>

        <div
          className={`grid overflow-hidden rounded-2xl border border-blue-100 bg-[#F3F8FC] shadow-sm ${
            items.length > 1 ? "grid-cols-3" : "grid-cols-1"
          }`}
        >
          {items.map((item, index) => (
            <div
              key={item.description}
              className={`flex flex-col items-center justify-center px-2 py-5 text-center sm:px-6 sm:py-7 ${
                index > 0
                  ? "border-l border-blue-100"
                  : ""
              }`}
            >
              {typeof item.figure === "number" ? (
                <p className="text-2xl font-extrabold leading-tight text-primary-blue sm:text-4xl lg:text-5xl">
                  <CountUp to={item.figure} />
                  {item.suffix}
                </p>
              ) : (
                <motion.p
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                  }}
                  className="text-xl font-extrabold leading-tight text-primary-blue sm:text-3xl lg:text-4xl"
                >
                  {item.figure}
                </motion.p>
              )}

              <p className="mt-2 max-w-[130px] text-[10px] leading-snug text-slate-600 sm:max-w-none sm:text-sm sm:leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};


const Programmes = () => {
  const { programmeId } = useParams();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const { openModal } = useInvolvementModal();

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

      {programme.id === "farm-to-school" && (
        <ImpactSnapshot items={[
          { figure: 158, suffix: "+", description: "Children nourished in recent orphanage deliveries." },
          { figure: 6, suffix: "+", description: "Active farm, poultry, and food-business partners." },
          { figure: "Monthly", description: "Coordinated harvest rescue and delivery cycles." },
        ]} />
      )}
      {programme.id === "back-to-school" && (
        <ImpactSnapshot items={[
          { figure: 34, suffix: "+", description: "Children supported at LEA Primary School, Zhidu." },
          { figure: "2026", description: "Back-to-school outreach delivered with RACO Child Orphanage." },
          { figure: "Education", description: "Support shaped around school fees, materials, uniforms, and learning needs." },
        ]} />
      )}
      {programme.id === "women-girls-skills" && (
        <ImpactSnapshot items={[
          { figure: 25, suffix: "+", description: "Women recorded at the Project 100 catering and skills training." },
          { figure: "2025", description: "Catering and practical-skills training facilitated in Makurdi." },
          { figure: "Skills + Literacy", description: "Vocational learning combined with financial literacy opportunities." },
        ]} />
      )}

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

          {(() => {
            const help = helpDetails[programme.id as keyof typeof helpDetails];
            return (
              <section aria-labelledby="how-you-can-help-heading" className="mt-12">
                <Reveal>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-blue">Take action</p>
                  <h2 id="how-you-can-help-heading" className="mt-2 text-2xl font-bold text-[#063B70] sm:text-3xl">How You Can Help</h2>
                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {help.items.map((item, index) => (
                      <article key={item.title} className="flex min-h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <span className="text-xs font-bold tracking-[0.16em] text-primary-green">0{index + 1}</span>
                        <h3 className="mt-3 text-lg font-bold text-[#063B70]">{item.title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                        <button
                          type="button"
                          onClick={() => {
                            if (item.target === "resource") openModal("donation", { programme: programme.id, resourceMode: true });
                            else if (item.target === "partner") openModal("partner", { programme: programme.id });
                            else if (item.target === "sponsor") openModal("sponsor", { programme: programme.id });
                            else openModal("donation", { programme: programme.id });
                          }}
                          className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary-blue"
                        >
                          {item.action}
                          <ArrowRight size={16} aria-hidden="true" />
                        </button>
                      </article>
                    ))}
                  </div>

                  <div className="mt-6 overflow-hidden rounded-2xl bg-[#063B70] p-6 text-white shadow-lg sm:p-8">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h3 className="max-w-2xl text-2xl font-bold leading-tight">{help.headline}</h3>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">{help.body}</p>
                      </div>
                      <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
                        <button type="button" onClick={() => openModal("donation", { programme: programme.id })} className="inline-flex min-h-12 items-center justify-center rounded-lg bg-white text-primary-blue px-5 py-3 text-sm font-bol transition-colors hover:bg-primary-blue hover:text-white">DONATE NOW</button>
                        <button type="button" onClick={() => openModal("partner", { programme: programme.id })} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/70 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-primary-blue">PARTNER WITH US</button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </section>
            );
          })()}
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
