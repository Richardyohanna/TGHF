
import { motion } from "framer-motion";
import { Users } from "lucide-react";

export interface TeamMember {
  id: string;
  name: string;
  position?: string;
  image?: string;
  bio?: string;
}

interface AboutTeamSectionProps {
  trustees: TeamMember[];
  advisors: TeamMember[];
  management: TeamMember[];
}

const LeadershipGroup = ({
  title,
  members,
}: {
  title: string;
  members: TeamMember[];
}) => {
  if (!members.length) return null;

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-9 flex flex-col items-center justify-center border-b border-slate-200 pb-7 text-center"
      >
        <h3 className="text-2xl uppercase font-extrabold tracking-tight text-[#063B70] sm:text-3xl">
          {title}
        </h3>
      </motion.div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
        {members.map((member, index) => (
          <motion.article
            key={member.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="group min-w-0"
          >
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
                    aria-hidden="true"
                  />
                </div>
              )}
            </div>

            <div className="px-1 pt-5">
              <h4 className="text-lg font-bold leading-snug text-[#063B70] sm:text-xl">
                {member.name}
              </h4>

              {member.position && (
                <div className="mt-2 flex items-center gap-2">
                  <span className="h-1 w-5 shrink-0 rounded-full bg-[#1682C5]" />
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0756A3] sm:text-sm">
                    {member.position}
                  </p>
                </div>
              )}

              {member.bio && (
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {member.bio}
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

const AboutTeamSection = ({
  trustees,
  advisors,
  management,
}: AboutTeamSectionProps) => {

  return (
    <section
      id="our-team"
      aria-labelledby="team-heading"
      className="overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-18"
    >
      <div className="mx-auto max-w-7xl">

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
            Our Team
          </h2>
        </motion.div> */}

        {/* Board of Trustees */}
        <div className="mt-12 sm:mt-16">
          <LeadershipGroup
            title="Board of Trustees"
            members={trustees}
          />
        </div>

        {/* Board of Advisory */}
        <div className="mt-20 sm:mt-24">
          <LeadershipGroup
            title="Board of Advisory"
            members={advisors}
          />
        </div>

        {/* Management Team */}
        <div className="mt-20 sm:mt-24">
          <LeadershipGroup
            title="Management Team"
            members={management}
          />
        </div>

      </div>
    </section>
  );
};

export default AboutTeamSection;
