import AboutHero from "../sections/AboutHero";
import AboutTeamSection from "../sections/AboutTeamSection";
import AboutUs from "../sections/AboutUs";
import AboutWhoWeAre from "../sections/AboutWhoWeAre";
import VideoShowcase from "../sections/VideoShowcase";


import type { TeamMember } from "../sections/AboutTeamSection";

export const trustees: TeamMember[] = [
  {
    id: "trustee-1",
    name: "Queenette Martins",
    position: "Founder & Chairperson, Board of Trustees",
    image: "https://i.pravatar.cc/600?img=47",
    bio: "Provides the vision and leadership behind the Foundation, guiding its mission to connect available resources with vulnerable individuals and communities while building meaningful partnerships for humanitarian support."
  },
  {
    id: "trustee-2",
    name: "Mrs. Vera Idoko Martins",
    position: "Member, Board of Trustees",
    image: "https://i.pravatar.cc/600?img=47",
    bio: "Contributes to the Foundation's strategic direction and governance, supporting partnerships and initiatives that make essential resources more accessible to underserved communities."
  },
  {
    id: "trustee-3",
    name: "Mrs. Maria Habib",
    position: "Educational Director, Board of Trustees",
    image: "https://i.pravatar.cc/600?img=47",
    bio: "Provides guidance on the Foundation's educational support efforts, helping advance initiatives that address children's learning needs and create better opportunities for their future."
  },
  {
    id: "trustee-4",
    name: "Dr. Roy Habib",
    position: "Member, Board of Trustees",
    image: "https://i.pravatar.cc/600?img=47",
    bio: "Supports the Foundation's humanitarian objectives through strategic guidance and oversight, helping strengthen its efforts to connect available resources with people and communities in need."
  }
];

export const advisors: TeamMember[] = [
  {
    id: "advisor-1",
    name: "Mr. Samuel Nwankwo",
    position: "Lead Advisory Member",
    image: "https://i.pravatar.cc/600?img=47",
    bio: "Provides professional guidance on organisational growth, partnerships, and strategic development."
  },
  {
    id: "advisor-2",
    name: "Dr. Amina Yusuf",
    position: "Community Development Advisor",
    image: "https://i.pravatar.cc/600?img=47",
    bio: "Offers advisory support on community engagement and sustainable development initiatives."
  },
  {
    id: "advisor-3",
    name: "Mrs. Victoria James",
    position: "Humanitarian Development Advisor",
    image: "https://i.pravatar.cc/600?img=47",
    bio: "Provides guidance on humanitarian engagement and programmes supporting vulnerable communities."
  },
  {
    id: "advisor-4",
    name: "Mr. Michael Eze",
    position: "Partnerships Advisor",
    image: "https://i.pravatar.cc/600?img=47",
    bio: "Supports partnership development and collaboration with organisations and potential donors."
  }
];


const About = () => (
  <main className="bg-white">
    <AboutUs />
    <AboutHero />
    <AboutWhoWeAre />
    <AboutTeamSection
      trustees={trustees}
      advisors={advisors}
    />
    <VideoShowcase />


  </main>
);

export default About;