import AboutHero from "../sections/AboutHero";
import AboutTeamSection from "../sections/AboutTeamSection";
import AboutUs from "../sections/AboutUs";
import AboutWhoWeAre from "../sections/AboutWhoWeAre";
import VideoShowcase from "../sections/VideoShowcase";
import MariaImage from "../assets/optimized/images/Maria.webp";
import HenryImage from "../assets/optimized/images/Henry N John.webp";
import OchanyaImage from "../assets/optimized/images/Ochanya Okoh.webp";
import ChinwenduImage from "../assets/optimized/images/Chinwendu Nweke.webp";
import vera from "../assets/optimized/images/vera.webp";
import queenette from "../assets/optimized/images/tghf/queenette-martins.webp";
import queenetteSmall from "../assets/optimized/images/tghf/queenette-martins-480.webp";
import queenetteMedium from "../assets/optimized/images/tghf/queenette-martins-960.webp";
import kolade from "../assets/optimized/images/tghf/kolade-sofola.webp";
import koladeSmall from "../assets/optimized/images/tghf/kolade-sofola-480.webp";
import koladeMedium from "../assets/optimized/images/tghf/kolade-sofola-960.webp";
import Roy from "../assets/optimized/images/tghf/dr-roy-habib.webp";
import RoySmall from "../assets/optimized/images/tghf/dr-roy-habib-480.webp";
import RoyMedium from "../assets/optimized/images/tghf/dr-roy-habib-960.webp";
import Joshua from "../assets/tghf/images/joshua.jpeg";
import sampson from "../assets/tghf/images/sampson.jpeg";
import david from "../assets/tghf/images/David.jpeg";

import type { TeamMember } from "../sections/AboutTeamSection";

const queenettePortrait = {
  image: queenette,
  imageSrcSet: `${queenetteSmall} 480w, ${queenetteMedium} 960w, ${queenette} 1120w`,
  imageWidth: 1120,
  imageHeight: 1600,
};
const koladePortrait = {
  image: kolade,
  imageSrcSet: `${koladeSmall} 480w, ${koladeMedium} 960w, ${kolade} 1179w`,
  imageWidth: 1179,
  imageHeight: 1454,
};
const royPortrait = {
  image: Roy,
  imageSrcSet: `${RoySmall} 480w, ${RoyMedium} 960w, ${Roy} 1420w`,
  imageWidth: 1420,
  imageHeight: 1408,
};

const trustees: TeamMember[] = [
  
  {
    id: "queenette-martins",
    name: "Queenette Martins",
    position: "Founder",
    ...queenettePortrait,
    displayPosition: "Founder",
    bio: `Queenette Martins is a Nigerian-Canadian strategic partnerships and financial professional with over a decade of experience spanning banking, business development, relationship management and community development across Nigeria and Canada.

          With a professional background at Zenith Bank, TD Bank and FirstOntario Credit Union, she brings a unique blend of commercial acumen, financial expertise and a people-centred approach to addressing social and sustainability challenges.

          Beyond her corporate experience, Queenette is actively involved in nonprofit governance and board leadership. Her board experience includes BLK Owned Hamilton, Dare to Be Youth Charity, where she has served as Finance Committee Chair, and StarCrest for Women in Africa Foundation, contributing to international relations. Her experience includes strategic leadership, financial oversight,  governance and community development.

          Her passion lies at the intersection of business, sustainability and social impact, with a strong belief that cross-sector collaboration can create meaningful and lasting change. This belief inspired her to establish The George Hopenest Foundation, advancing access to nutritious food, education and economic empowerment for underserved communities.

          In recognition of her professional achievements and community contributions, she was named a Hamilton 40 Under Forty honouree in 2025 and received the Young Achievers Community Award amongst others.

          She believes that sustainable impact is not achieved in isolation, but through intentional leadership, shared responsibility and partnerships that turn opportunities into meaningful outcomes for communities.`
  },
  {
    id: "vera-idoko-martins",
    name: "Vera Idoko Martins",
    position: "Member, Board of Trustees \nThe George Hopenest Foundation",
    displayPosition: "Member, Board of Trustees",
    image: vera,
    bio: `Vera Idoko-Martins is an established business owner with more than 20 years of experience in the aviation industry. She combines a talent for building professional relationships and business partnerships with strong marketing and negotiation skills. Throughout her career, these strengths have helped her exceed sales targets and manage competing priorities in fast-paced environments.`
  },
  {
    id: "maria-habib",
    name: "Maria Habib",
    position: "Member, Board of Trustees\nFounder, Maribest Training Hub",
    image: MariaImage,
    displayPosition: "Member, Board of Trustees",
    bio: `Maria Habib is an educator, teacher trainer and certified instructional designer with more than 10 years of experience in teaching and teacher development. She founded Maribest Training Hub to equip teachers with practical classroom strategies. She also founded a reading clinic where she helps children build their reading skills and confidence.

          Maria is the author of In the Hands of a Woman and founder of the Special Preteen Evangelical Club, a Christian initiative that supports preteens as they grow in their faith. She holds a bachelor’s degree in Sociology, a postgraduate diploma in Education and a professional diploma in Early Childhood Education. AMaster of Education in Educational Technology at the National Open University of Nigeria.`
  }
];

const advisors: TeamMember[] = [
  {
    id: "dr-roy-habib",
    name: "Dr Roy Habib",
    displayPosition: "Advisory Board Member",
    ...royPortrait,
    position: "Advisory Board Member \nWing Commander, Nigerian Air Force Chief Consultant Obstetrician and Gynaecologist, MBBS, FWACS, FMCOG",
    bio: `Dr. Roy Habib is a medical specialist and senior officer of the Nigerian Air Force with 16 years of military service. His professional experience spans specialist healthcare, military leadership and administration, with a strong commitment to maternal and reproductive health.

          He holds a medical degree from the University of Benin and is a Fellow of both the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, specialising in Obstetrics and Gynaecology.

          Dr. Habib also distinguished himself at the Armed Forces Command and Staff College, Jaji, where he graduated as the third-best participant overall in the Senior Course.

          His career reflects a commitment to healthcare, leadership, professional excellence and national service.`
  },
  {
    id: "henry-n-john",
    name: "Henry N John",
    displayPosition: "Advisory Board Member",
    position: "Advisory Board Member | Agriculture and Food Security Chairman and CEO, Manjat Group of Companies",
    bio: `Henry N. John grew up farming alongside his parents in Plateau State, Nigeria. His own experience of food insecurity during the COVID-19 lockdown inspired him to establish Manjat Agro Investment Nigeria Limited. Today, he leads the Manjat Group, whose operations include greenhouse farms in Jos and Lagos, rice and yam production, and agricultural logistics.`,
    image: HenryImage,
  },
  {
    id: "ochanya-okoh",
    name: "Ochanya Okoh",
    displayPosition: "Advisory Board Member",
    image: OchanyaImage,
    position: "Advisory Board Member | Agricultural Policy and Community Development\nTechnical Adviser to the Executive Governor of Benue State on Agriculture",
    bio: `Ochanya Okoh is a faith-driven development professional with experience working at the intersection of policy, people and development. She currently serves as the Technical Adviser to the Executive Governor of Benue State on Agriculture, where she contributes to the development and implementation of programmes and initiatives aimed at advancing agricultural development, promoting inclusive economic opportunities and empowering young people and women.
          Her work spans public-sector development, programme design, stakeholder engagement and strategic partnerships, with a particular interest in building sustainable initiatives that create lasting impact in communities. She is also the convener of the Benue Agripreneurs Community, an initiative supporting young people and women to explore opportunities across the agricultural value chain.
          Ochanya is a Kashim Ibrahim Fellow and holds a Master's degree in International Relations and Diplomacy, with a specialisation in International Development. She is passionate about human capital development, institutional growth and creating opportunities that enable individuals and communities to thrive.`
  },
  {
    id: "chinwendu-nweke",
    name: "Chinwendu Nweke",
    position: "Advisory Board Member | Agribusiness and Food Supply Chains\nFounder and CEO, Bridge Merchant Enterprise",
    displayPosition: "Advisory Board Member",
    bio: `Chinwendu Nweke leads Bridge Merchant Enterprise, an agritech company that uses technology to reduce post-harvest losses and improve farmers’ incomes. She has more than eight years of agribusiness leadership experience. Since 2020, she has engaged over 1,300 young people, facilitated the supply of more than 20,000 tons of grain and supported the export of over 2,000 tons of agricultural products. She is a U.S. TechWomen Fellow and a recipient of the Acumen Angel Award.`,
    image: ChinwenduImage,
  },
  {
    id: "kolade-sofola",
    name: "Kolade Sofola",
    displayPosition: "Advisory Board Member",
    position: "Advisory Board Member \nManaging Partner, Kayode Sofola & Associates (KS Legal)",
    ...koladePortrait,
    bio: `Kolade Sofola is the Managing Partner of Kayode Sofola & Associates (KS Legal), a fullservice Nigerian law firm with over seven decades of legal heritage. He has extensive experience in infrastructure law, public-private partnerships (PPP), project finance and regulatory reform, combining legal practice with a strong understanding of policy and infrastructure development. Mr. Sofola has also served in a senior government advisory capacity as Special Assistant to the President on Infrastructure, giving him valuable experience at the intersection of law, policy, investment and infrastructure. He holds an LL.B from the University of Nottingham and an LL.M from Cardiff University, where he specialised in Competition Law, Intellectual Property Law and International Sale of Goods Law. His experience positions him to contribute practical perspectives on the legal, regulatory and commercial considerations relevant to investment, international trade and strategic economic partnerships. `
  }
];

const management: TeamMember[] = [
  {
    id: "queenette-martins",
    name: "Queenette Martins",
    position: "Founder",
    displayPosition: "Founder",
    ...queenettePortrait,
    bio: `Queenette Martins is a Nigerian-Canadian strategic partnerships and financial professional with over a decade of experience spanning banking, business development, relationship management and community development across Nigeria and Canada.

          With a professional background at Zenith Bank, TD Bank and FirstOntario Credit Union, she brings a unique blend of commercial acumen, financial expertise and a people-centred approach to addressing social and sustainability challenges.

          Beyond her corporate experience, Queenette is actively involved in nonprofit governance and board leadership. Her board experience includes BLK Owned Hamilton, Dare to Be Youth Charity, where she has served as Finance Committee Chair, and StarCrest for Women in Africa Foundation, contributing to international relations. Her experience includes strategic leadership, financial oversight,  governance and community development.

          Her passion lies at the intersection of business, sustainability and social impact, with a strong belief that cross-sector collaboration can create meaningful and lasting change. This belief inspired her to establish The George Hopenest Foundation, advancing access to nutritious food, education and economic empowerment for underserved communities.

          In recognition of her professional achievements and community contributions, she was named a Hamilton 40 Under Forty honouree in 2025 and received the Young Achievers Community Award amongst others.

          She believes that sustainable impact is not achieved in isolation, but through intentional leadership, shared responsibility and partnerships that turn opportunities into meaningful outcomes for communities.`
  },
  {
    id: "vera-idoko-martins",
    name: "Vera Idoko Martins",
    position: "Executive Director, The George Hopenest Foundation",
    displayPosition: "Executive Director",
    image: vera,
    bio: `Vera Idoko-Martins is an established business owner with more than 20 years of experience in the aviation industry. She combines a talent for building professional relationships and business partnerships with strong marketing and negotiation skills. Throughout her career, these strengths have helped her exceed sales targets and manage competing priorities in fast-paced environments.`
  },
  {
    id: "dave",
    name: "David Olokor",
    image: david,
    position: "Logistics Manager",
    displayPosition: "Logistics Manager",
  },
    {
    id: "sampson-enejo",
    name: "Sampson Enejo",
    position: "Head of Grants & Resource Mobilization, The George Hopenest Foundation",
    displayPosition: "Head of Grants & Resource Mobilization",
    image: sampson,
    bio: `Sampson brings over 13 years of professional experience spanning oil and gas, real estate, and business development, with expertise in grant development, donor engagement, and sustainable resource mobilization.

          At The George Hopenest Foundation, he leads funding initiatives, develops compelling grant proposals, and strengthens donor relationships to support the Foundation’s long-term sustainability and programme delivery.

          He is passionate about ethical fundraising, financial accountability, and translating ambitious programme goals into meaningful, measurable community impact.`
  },
  {
    id: "joshua-nwake",
    name: "Joshua Nwake",
    position: "RACO Representative",
    displayPosition: "RACO Representative",
    image: Joshua,
    bio: `Joshua Nwake is a representative of the RACO partnership, contributing to the foundation's initiatives and programs. His role involves coordinating efforts between RACO and The George Hopenest Foundation to enhance community support and development.`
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