
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Users, X, ArrowUpRight } from "lucide-react";

export interface TeamMember {
  id: string;
  name: string;
  position?: string;
  displayPosition?: string;
  image?: string;
  imageSrcSet?: string;
  imageWidth?: number;
  imageHeight?: number;
  bio?: string;
}

interface AboutTeamSectionProps {
  trustees: TeamMember[];
  advisors: TeamMember[];
  management: TeamMember[];
}

const LeadershipGroup = ({
  id,
  title,
  members,
  onReadMore,
}: {
  id: string;
  title: string;
  members: TeamMember[];
  onReadMore: (member: TeamMember, group: string) => void;
}) => {
  if (!members.length) return null;

  const roleLabel = title.includes("Trustees")
    ? "trustee"
    : title.includes("Advisory")
      ? "advisor"
      : "team member";

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-9 flex flex-col items-center justify-center border-b border-slate-200 pb-7 text-center"
      >
        <h3
          id={id}
          className="text-2xl font-extrabold uppercase tracking-tight text-[#063B70] sm:text-3xl"
        >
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
                  srcSet={member.imageSrcSet}
                  sizes="(max-width: 639px) 45vw, (max-width: 1023px) 30vw, (max-width: 1279px) 23vw, 220px"
                  alt={`Portrait of ${member.name}`}
                  width={member.imageWidth}
                  height={member.imageHeight}
                  loading="lazy"
                  decoding="async"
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

            <div className="px-1 pt-4">
              <h4 className="text-lg font-bold leading-snug text-[#063B70] sm:text-xl">
                {member.name}
              </h4>

              {/* Short designation on team card */}
              {member.displayPosition && (
                <div className="mt-1.5">
                  <span className="inline-flex items-center rounded-full bg-[#EAF2F9] px-2.5 py-1 text-[10px] font-semibold leading-tight text-[#0756A3] sm:text-xs">
                    {member.displayPosition}
                  </span>
                </div>
              )}

              {member.bio?.trim() && (
                <button
                  type="button"
                  onClick={() => onReadMore(member, roleLabel)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0756A3] transition-colors hover:text-[#063B70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1682C5] focus-visible:ring-offset-2 sm:text-sm"
                  aria-label={`Read about ${member.name}, ${roleLabel}`}
                >
                  Read About {roleLabel}
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>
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
  const [selectedMember, setSelectedMember] = useState<{
    member: TeamMember;
    group: string;
  } | null>(null);

  useEffect(() => {
    if (!selectedMember) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMember(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMember]);

  const openMember = (member: TeamMember, group: string) => {
    setSelectedMember({ member, group });
  };

  return (
    <>
      <section
        id="our-team"
        aria-labelledby="team-heading"
        className="overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mt-12 sm:mt-16">
            <LeadershipGroup
              id="board-of-trustees"
              title="Board of Trustees"
              members={trustees}
              onReadMore={openMember}
            />
          </div>

          <div className="mt-20 sm:mt-24">
            <LeadershipGroup
              id="board-of-advisory"
              title="Board of Advisory"
              members={advisors}
              onReadMore={openMember}
            />
          </div>

          <div className="mt-20 sm:mt-24">
            <LeadershipGroup
              id="management-team"
              title="Management Team"
              members={management}
              onReadMore={openMember}
            />
          </div>
        </div>
      </section>

      {/* Biography Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedMember(null);
              }
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="member-modal-name"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-[85dvh] w-full max-w-[42rem] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:rounded-3xl"
            >
              {/* Modal Header */}
              <div className="relative shrink-0 bg-[#F3F8FC] px-4 pb-4 pt-4 sm:px-9 sm:pb-6 sm:pt-9">
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  aria-label="Close biography"
                  className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition-colors hover:bg-[#EAF2F9] hover:text-[#063B70] sm:right-5 sm:top-5"
                >
                  <X size={20} />
                </button>

                <div className="flex flex-col items-center gap-3 pr-10 text-center sm:flex-row sm:items-center sm:gap-5 sm:pr-12 sm:text-left">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#EAF2F9] sm:h-32 sm:w-32">
                    {selectedMember.member.image ? (
                      <img
                        src={selectedMember.member.image}
                        srcSet={selectedMember.member.imageSrcSet}
                        sizes="(max-width: 640px) 80vw, 128px"
                        alt={`Portrait of ${selectedMember.member.name}`}
                        width={selectedMember.member.imageWidth}
                        height={selectedMember.member.imageHeight}
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Users
                          size={48}
                          className="text-[#0756A3]/30"
                        />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1682C5]">
                      {selectedMember.group}
                    </p>

                    <h3
                      id="member-modal-name"
                      className="text-2xl font-extrabold leading-tight text-[#063B70] sm:text-3xl"
                    >
                      {selectedMember.member.name}
                    </h3>

                    {/* Full professional designation */}
                    {selectedMember.member.position && (
                      <p className="mt-2 text-sm font-semibold leading-relaxed text-[#0756A3] sm:text-base">
                        {selectedMember.member.position}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Biography Content */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-9 sm:py-8">
                <h4 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-[#063B70] sm:mb-4">
                  About {selectedMember.group}
                </h4>

                <p className="whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                  {selectedMember.member.bio}
                </p>
              </div>

              {/* Modal Footer */}
              <div className="shrink-0 border-t border-slate-100 px-4 py-3 text-right sm:px-9 sm:py-4">
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="min-h-11 rounded-full bg-[#063B70] px-7 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0756A3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1682C5] focus-visible:ring-offset-2"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AboutTeamSection;
