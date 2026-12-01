import AboutHero from "../sections/AboutHero";
import AboutTeamSection from "../sections/AboutTeamSection";
import AboutUs from "../sections/AboutUs";
import AboutWhoWeAre from "../sections/AboutWhoWeAre";
import VideoShowcase from "../sections/VideoShowcase";
import MariaImage from "../assets/tghf/images/Maria.jpeg";
import HenryImage from "../assets/tghf/images/Henry N John.jpeg";
import OchanyaImage from "../assets/tghf/images/Ochanya Okoh.jpeg";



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
    image: MariaImage,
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
    image: HenryImage,
  },
  {
    id: "ochanya-okoh",
    name: "Ochanya Okoh",
    image: OchanyaImage,
    bio: `Ochanya Okoh is a faith-driven development professional with experience working at the intersection of policy, people and development. She currently serves as the Technical Adviser to the Executive Governor of Benue State on Agriculture, where she contributes to the development and implementation of programmes and initiatives aimed at advancing agricultural development, promoting inclusive economic opportunities and empowering young people and women.
          Her work spans public-sector development, programme design, stakeholder engagement and strategic partnerships, with a particular interest in building sustainable initiatives that create lasting impact in communities. She is also the convener of the Benue Agripreneurs Community, an initiative supporting young people and women to explore opportunities across the agricultural value chain.
          Ochanya is a Kashim Ibrahim Fellow and holds a Master's degree in International Relations and Diplomacy, with a specialisation in International Development. She is passionate about human capital development, institutional growth and creating opportunities that enable individuals and communities to thrive.`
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