import type { ImpactSection } from "./impactStories";

export const impactListScrollKey = "tghf-impact-list-scroll";

export type ImpactStoryImage = {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type ImpactTestimonial = {
  quote: string;
  name?: string;
  role?: string;
};

export type ImpactStoryPageContent = {
  cover?: ImpactStoryImage;
  summary?: string;
  intro?: string;
  narrative?: ImpactSection[];
  testimonials?: ImpactTestimonial[];
  closing?: string;
};

export const impactStoryPageContent: Partial<
  Record<string, ImpactStoryPageContent>
> = {
  "from-farm-to-school": {
    summary:
      "TGHF partnered with Manjat Group and RACO Child Orphanage to coordinate farm produce and other food contributions for the home's kitchen.",
    intro:
      "TGHF's partnership with Manjat Group connected farm produce with RACO Child Orphanage, while other food businesses contributed pantry staples and produce for the home's kitchen.",
    narrative: [
      {
        heading: "A partnership from farm to community",
        paragraphs: [
          "TGHF partnered with Manjat Group and RACO Child Orphanage to connect food contributions with a home caring for children. Photographs document the partnership and a visit to Manjat Group's farm.",
          "The collaboration brought together a farm partner, food businesses and a community organisation so that produce and pantry staples could reach RACO's kitchen.",
        ],
      },
      {
        heading: "Food contributions for RACO",
        paragraphs: [
          "A delivery arranged with Manjat Group included yam, rice and beans. A later collection brought tomatoes, garri, sweet potatoes, onions and eggs from Eden Farms, Limlim Foods, Halim Poultry and Profundis Farm.",
        ],
      },
      {
        heading: "Making food contributions useful",
        paragraphs: [
          "TGHF coordinates regular collections with its partners and can arrange additional collections when produce is available. This helps suitable food contributions reach a community kitchen caring for children.",
        ],
      },
    ],
    closing:
      "By connecting food partners with a home caring for children, this work reflects TGHF's commitment to improving access to nutritious food through practical community partnerships.",
  },
  "project-100-lea-primary": {
    summary:
      "Children at LEA Primary School in Zhidu received educational support through the Project 100 Initiative.",
    intro:
      "The Project 100 Initiative connected education support with children at LEA Primary School in Zhidu.",
    narrative: [
      {
        heading: "Support at LEA Primary School",
        paragraphs: [
          "Through the Project 100 Initiative, children at LEA Primary School in Zhidu received support during 2025. The available record does not describe the specific assistance provided.",
        ],
      },
      {
        heading: "What is known",
        paragraphs: [
          "The project record confirms the school and the educational support, but does not include further details about the intervention or follow-up learning outcomes.",
        ],
      },
    ],
    closing:
      "This documented partnership forms part of TGHF's work to support children's access to education. More detail about the assistance and its follow-up can be added when verified information is available.",
  },
  "raco-back-to-school": {
    summary:
      "TGHF worked with RACO Child Orphanage to bring children's education needs to donors and partners.",
    intro:
      "Working with RACO Child Orphanage, TGHF helped bring education needs to donors and partners ahead of a new school session.",
    narrative: [
      {
        heading: "Understanding the education needs",
        paragraphs: [
          "RACO identified school-related needs for children in its care. These included fees, books, stationery, uniforms, boarding expenses and examination costs.",
        ],
      },
      {
        heading: "Bringing needs to donors",
        paragraphs: [
          "TGHF led donor and partnership outreach to help communicate those needs and mobilise support. The project record notes that an instruction for education support funding was prepared, but does not confirm that the funds were disbursed.",
        ],
      },
    ],
    closing:
      "By bringing community-identified education needs to potential supporters, the campaign reflects TGHF's work to help children access learning opportunities through partnership.",
  },
  "yaba-skills-and-financial-literacy": {
    summary:
      "Women in Yaba, Abaji, took part in vocational skills training alongside financial literacy education.",
    intro:
      "In Yaba, Abaji, women took part in practical learning alongside financial literacy education.",
    narrative: [
      {
        heading: "Practical learning in the community",
        paragraphs: [
          "Rural women in Yaba, Abaji, took part in vocational skills training alongside financial literacy education.",
        ],
      },
      {
        heading: "What the record describes",
        paragraphs: [
          "The available project information does not specify the training subjects or include follow-up outcomes.",
        ],
      },
    ],
    closing:
      "Bringing practical skills and financial learning together reflects TGHF's commitment to creating opportunities with women and girls in their communities.",
  },
  "diabetes-awareness-area-1": {
    summary:
      "TGHF brought diabetes awareness to women at Area 1 IDP Camp in Abuja.",
    intro:
      "A diabetes-awareness activity brought health education to women at Area 1 IDP Camp in Abuja.",
    narrative: [
      {
        heading: "Health awareness in the camp community",
        paragraphs: [
          "TGHF held a diabetes-awareness activity for women at Area 1 IDP Camp in Abuja during 2025.",
        ],
      },
      {
        heading: "What is documented",
        paragraphs: [
          "The available project information does not describe the session in further detail or include follow-up outcomes.",
        ],
      },
    ],
    closing:
      "Taking health awareness into a camp community reflects TGHF's commitment to working alongside people and community partners.",
  },
  "yelewata-displaced-support": {
    summary:
      "TGHF provided support to people displaced from Yelewata, Benue State.",
    intro:
      "The available account records TGHF's support for people displaced from Yelewata, Benue State.",
    narrative: [
      {
        heading: "Support during displacement",
        paragraphs: [
          "TGHF provided support to people displaced from Yelewata, Benue State.",
        ],
      },
      {
        heading: "What is documented",
        paragraphs: [
          "The available record does not specify what the support included, when it took place or what follow-up was recorded.",
        ],
      },
    ],
    closing:
      "This work reflects TGHF's commitment to standing alongside communities facing difficult circumstances. Further details can be shared as verified information becomes available.",
  },
  "project-100-catering-training": {
    summary:
      "TGHF partnered with Project 100 Initiatives to provide practical catering skills training for women in Makurdi.",
    intro:
      "A partnership with Project 100 Initiatives brought practical catering skills training to women in Makurdi.",
    narrative: [
      {
        heading: "Learning through practice",
        paragraphs: [
          "The partnership brought women together for catering and practical-skills training in Makurdi during 2025. The activity aimed to help participants develop useful skills for work or enterprise.",
        ],
      },
      {
        heading: "Looking beyond the training",
        paragraphs: [
          "The available information does not include follow-up details about employment or income outcomes.",
        ],
      },
    ],
    closing:
      "Practical training can create a starting point for future opportunities. This partnership reflects TGHF's commitment to skills development for women and girls.",
  },
  "girls-education-outreach": {
    summary:
      "Photographs document a school gathering with messages supporting girls' education and opportunity.",
    intro:
      "Students and a community representative gathered around messages affirming girls' education and opportunity.",
    narrative: [
      {
        heading: "Messages about education and opportunity",
        paragraphs: [
          "Project photographs show students gathered with a community representative. Some students hold signs carrying messages including “Girls Deserve Education Too” and “Girls Deserve Opportunities Too.”",
        ],
      },
      {
        heading: "What the record documents",
        paragraphs: [
          "The available materials do not identify the school or date, describe the specific activities, or record any follow-up outcomes. This account is limited to what the photographs show.",
        ],
      },
    ],
    closing:
      "The messages captured in these photographs reflect TGHF's commitment to supporting girls' access to education and opportunity. Further details can be added when confirmed.",
  },
  "community-outreach-visit": {
    summary:
      "A project photograph records a TGHF volunteer with a carton among community members at a gathering.",
    intro:
      "The available project record offers a glimpse of a TGHF volunteer alongside community members, without further details about the visit.",
    narrative: [
      {
        heading: "A community gathering",
        paragraphs: [
          "A photograph shows a TGHF volunteer holding a carton among community members gathered indoors.",
        ],
      },
      {
        heading: "What remains unconfirmed",
        paragraphs: [
          "No accompanying note identifies the location or date, explains what the carton contained, or describes the purpose and follow-up of the visit. The story is limited to the details visible in the photograph.",
        ],
      },
    ],
    closing:
      "Additional context about the visit can be added when verified details are available.",
  },
};
