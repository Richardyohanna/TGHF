
import { motion } from "framer-motion";
import { ArrowUpRight, Users } from "lucide-react";

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  image?: string;
  bio?: string;
}

interface AboutTeamSectionProps {
  trustees: TeamMember[];
  advisors: TeamMember[];
}

const AboutTeamSection = ({
  trustees,
  advisors,
}: AboutTeamSectionProps) => {
  const MemberCard = ({
    member,
    index,
  }: {
    member: TeamMember;
    index: number;
  }) => (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group min-w-0"
    >
      {/* Portrait */}
      <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl bg-[#EAF2F9]">

        {member.image ? (
          <img
            src={member.image}
            alt={`Portrait of ${member.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Users
              size={55}
              strokeWidth={1}
              className="text-[#0756A3]/30"
            />
          </div>
        )}

        {/* Hover accent */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#063B70]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white text-[#0756A3] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={19} />
        </div>
      </div>

      {/* Member details */}
      <div className="px-1 pt-5">
        <h4 className="text-lg font-bold leading-snug text-[#063B70] sm:text-xl">
          {member.name}
        </h4>

        <div className="mt-2 flex items-center gap-2">
          <span className="h-1 w-5 rounded-full bg-[#1682C5]" />
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0756A3] sm:text-sm">
            {member.position}
          </p>
        </div>

        {member.bio && (
          <p className="mt-3 text-sm leading-7 text-slate-500">
            {member.bio}
          </p>
        )}
      </div>
    </motion.article>
  );

  const LeadershipGroup = ({
    title,
    subtitle,
    members,
    // icon: Icon,
    // number,
  }: {
    title: string;
    subtitle: string;
    members: TeamMember[];
    // icon: typeof Users;
    // number: string;
  }) => {
    if (!members.length) return null;

    return (
      <div className="first:mt-0">
        {/* Group heading */}
        <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-9 flex flex-col items-center justify-center border-b border-slate-200 pb-7 text-center"
        >
        <div className="w-full">
            <h3 className="mt-5 text-3xl font-extrabold tracking-tight text-[#063B70] sm:text-5xl">
            {title}
            </h3>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
            {subtitle}
            </p>
        </div>
        </motion.div>

        {/* Member grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((member, index) => (
            <MemberCard
              key={member.id}
              member={member}
              index={index}
            />
          ))}
        </div>

      </div>
    );
  };

  return (
    <section
      id="our-team"
      aria-labelledby="team-heading"
      className="overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-18"
    >
      <div className="mx-auto max-w-7xl">

        {/* Main heading */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
   

          <h2
            id="team-heading"
            className="text-3xl font-extrabold leading-tight tracking-tight text-[#063B70] sm:text-4xl lg:text-5xl"
          >
            Meet Our Team
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Behind every meaningful effort is a team of dedicated
            individuals committed to making a difference. Meet the
            people whose leadership, experience, and commitment
            help guide the vision and direction of The George
            Hopenest Foundation.
          </p>
        </motion.div> */}

        {/* Board of Trustees */}
        <div className="mt-16 sm:mt-20">
          <LeadershipGroup
            title="Board of Trustees"
            subtitle="Providing governance, leadership, and strategic direction to advance the Foundation's mission."
            members={trustees}
            // icon={ShieldCheck}
            // number="01"
          />
        </div>

        {/* Advisory Board */}
        <div className="mt-20 sm:mt-24">
          <LeadershipGroup
            title="Advisory Board"
            subtitle="Offering knowledge, professional expertise, and guidance to support the Foundation's vision and long-term development."
            members={advisors}
            // icon={Users}
            // number="02"
          />
        </div>

        {/* Closing statement */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 border-t border-slate-200 pt-10 text-center sm:mt-24"
        >
          <h3 className="text-xl font-bold text-[#063B70] sm:text-2xl">
            United by Purpose. Guided by Commitment.
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
            Together, our leadership and advisory teams remain
            committed to advancing a mission that puts people,
            compassion, and meaningful change at the centre.
          </p>
        </motion.div> */}

      </div>
    </section>
  );
};

export default AboutTeamSection;
