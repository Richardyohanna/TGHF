import AboutHero from "../sections/AboutHero";
import AboutTeamSection from "../sections/AboutTeamSection";
import AboutUs from "../sections/AboutUs";
import AboutWhoWeAre from "../sections/AboutWhoWeAre";
import VideoShowcase from "../sections/VideoShowcase";


import type { TeamMember } from "../sections/AboutTeamSection";

const trustees: TeamMember[] = [
  {
    id: "vera-idoko-martins",
    name: "Vera Idoko Martins",
    position: "Trustee",
  },
  {
    id: "maria-habib",
    name: "Maria Habib",
    position: "Trustee",
  }
];

const advisors: TeamMember[] = [
  {
    id: "dr-roy-habib",
    name: "Dr Roy Habib",
  },
  {
    id: "henry-n-john",
    name: "Henry N John",
  },
  {
    id: "chinwendu-nweke",
    name: "Chinwendu Nweke",
  },
  {
    id: "kolade-sofola",
    name: "Kolade Sofola",
  }
];

const management: TeamMember[] = [
  {
    id: "founder",
    name: "Founder",
    position: "Founder / Head of Partnership and Impact",
  },
  {
    id: "vera",
    name: "Vera",
    position: "Executive Director",
  },
  {
    id: "dave",
    name: "Dave",
    position: "Logistics Manager",
  },
  {
    id: "joshua-nwake",
    name: "Joshua Nwake",
    position: "RACO Representative",
  },
];

const About = () => (
  <main className="bg-white">

    <AboutUs />
    <AboutHero />    
    <AboutWhoWeAre />
    <AboutTeamSection
      trustees={trustees}
      advisors={advisors}
      management={management}
    />
    <VideoShowcase />


  </main>
);

export default About;