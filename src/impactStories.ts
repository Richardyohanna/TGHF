import foodAtRaco from "./assets/optimized/images/13.webp";
import foodAtRacoSmall from "./assets/optimized/images/13-480.webp";
import foodAtRacoMedium from "./assets/optimized/images/13-960.webp";
import secondRacoDelivery from "./assets/optimized/images/13a.webp";
import secondRacoDeliverySmall from "./assets/optimized/images/13a-480.webp";
import secondRacoDeliveryMedium from "./assets/optimized/images/13a-960.webp";
import racoOrphanage from "./assets/optimized/images/5.webp";
import racoOrphanageSmall from "./assets/optimized/images/5-480.webp";
import racoOrphanageMedium from "./assets/optimized/images/5-960.webp";
import classroomLearning from "./assets/optimized/images/42.webp";
import classroomLearningSmall from "./assets/optimized/images/42-480.webp";
import classroomLearningMedium from "./assets/optimized/images/42-960.webp";
import cateringTraining from "./assets/optimized/images/cake.webp";
import cateringTrainingSmall from "./assets/optimized/images/cake-480.webp";
import cateringTrainingMedium from "./assets/optimized/images/cake-960.webp";
import manjatPartnership from "./assets/optimized/images/manjat_partnership.webp";
import manjatFarm1 from "./assets/optimized/images/manjat/manjat1.webp";
import manjatFarm2 from "./assets/optimized/images/manjat/manjat2.webp";
import manjatFarm3 from "./assets/optimized/images/manjat/manjat3.webp";
import manjatFarm4 from "./assets/optimized/images/manjat/manjat4.webp";
import manjatFarm5 from "./assets/optimized/images/manjat/manjat5.webp";
import manjatFarm6 from "./assets/optimized/images/manjat/manjat6.webp";
import manjatFarm7 from "./assets/optimized/images/manjat/manjat7.webp";
import manjatFarm8 from "./assets/optimized/images/manjat/manjat8.webp";
import manjatFarm9 from "./assets/optimized/images/manjat/manjat9.webp";
import manjatFarm10 from "./assets/optimized/images/manjat/manjat10.webp";
import manjatFarm11 from "./assets/optimized/images/manjat/manjat11.webp";
import manjatFarm12 from "./assets/optimized/images/manjat/manjat12.webp";
import manjatFarm13 from "./assets/optimized/images/manjat/manjat13.webp";
import manjatFarm14 from "./assets/optimized/images/manjat/manjat14.webp";
import manjatFarm15 from "./assets/optimized/images/from-farm-to-school.webp";
import manjatFarm15Small from "./assets/optimized/images/from-farm-to-school-480.webp";
import manjatFarm15Medium from "./assets/optimized/images/from-farm-to-school-960.webp";
import communityOutreach from "./assets/optimized/images/22.webp";
import communityOutreachSmall from "./assets/optimized/images/22-480.webp";
import communityOutreachMedium from "./assets/optimized/images/22-960.webp";
import girlsGathering from "./assets/optimized/images/25.webp";
import girlsGatheringSmall from "./assets/optimized/images/girls-gathering-480.webp";
import girlsGatheringMedium from "./assets/optimized/images/girls-gathering-960.webp";
import girlsSchoolVisit from "./assets/optimized/images/27.webp";
import girlsSchoolVisitSmall from "./assets/optimized/images/27-480.webp";
import girlsSchoolVisitMedium from "./assets/optimized/images/27-960.webp";
import girlsEducationSigns from "./assets/optimized/images/28.webp";
import girlsEducationSignsSmall from "./assets/optimized/images/28-480.webp";
import girlsEducationSignsMedium from "./assets/optimized/images/28-960.webp";
import girlsSchoolGroup from "./assets/optimized/images/30.webp";
import girlsSchoolGroupSmall from "./assets/optimized/images/30-480.webp";
import girlsSchoolGroupMedium from "./assets/optimized/images/30-960.webp";
import girlsSchoolActivity from "./assets/optimized/images/31.webp";
import girlsSchoolActivitySmall from "./assets/optimized/images/31-480.webp";
import girlsSchoolActivityMedium from "./assets/optimized/images/31-960.webp";

export type ImpactCategoryId =
  | "feed-a-child"
  | "education-support"
  | "women-skills"
  | "community-health"
  | "displaced-communities"
  | "community-outreach";

export type ImpactImage = {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type ImpactSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: {
    columns: [string, string];
    rows: [string, string][];
  };
};

export type ImpactPreview = {
  headline: string;
  period: string;
  description: string;
  image: ImpactImage;
};

export type ImpactActivity = {
  id: string;
  categoryId: ImpactCategoryId;
  title: string;
  period?: string;
  location?: string;
  description: string;
  partners: string[];
  sections?: ImpactSection[];
  gallery: ImpactImage[];
  homepagePreview?: ImpactPreview;
};

export const impactCategories: {
  id: ImpactCategoryId;
  label: string;
  description: string;
}[] = [
  {
    id: "feed-a-child",
    label: "Feed a Child",
    description:
      "Connecting farmers and food businesses with community kitchens caring for children.",
  },
  {
    id: "education-support",
    label: "Education Support",
    description:
      "Education support and outreach shaped with schools and community partners.",
  },
  {
    id: "women-skills",
    label: "Women's Skills Development",
    description:
      "Practical skills and financial learning opportunities developed with women and partners.",
  },
  {
    id: "community-health",
    label: "Community Health",
    description:
      "Health awareness activities that bring useful information into communities.",
  },
  {
    id: "displaced-communities",
    label: "Support for Displaced Communities",
    description:
      "Support for people displaced from their homes and communities.",
  },
  {
    id: "community-outreach",
    label: "Community Outreach",
    description:
      "Documented visits and outreach with local communities.",
  },
];

const foodAtRacoImage: ImpactImage = {
  src: foodAtRaco,
  srcSet: `${foodAtRacoSmall} 480w, ${foodAtRacoMedium} 960w, ${foodAtRaco} 1600w`,
  width: 1600,
  height: 900,
  alt: "Children and food supplies at a RACO Child Orphanage event",
  caption: "Food supplies at a RACO Child Orphanage event.",
};

const racoOrphanageImage: ImpactImage = {
  src: racoOrphanage,
  srcSet: `${racoOrphanageSmall} 480w, ${racoOrphanageMedium} 960w, ${racoOrphanage} 1600w`,
  width: 1600,
  height: 1200,
  alt: "RACO Child Orphanage building with a food supply visible outside",
  caption: "RACO Child Orphanage in Ibeju-Lekki.",
};

const classroomImage: ImpactImage = {
  src: classroomLearning,
  srcSet: `${classroomLearningSmall} 480w, ${classroomLearningMedium} 960w, ${classroomLearning} 1179w`,
  width: 1179,
  height: 879,
  alt: "Pupils seated at desks during a classroom lesson",
  caption: "Pupils learning in a classroom.",
};

const cateringImage: ImpactImage = {
  src: cateringTraining,
  srcSet: `${cateringTrainingSmall} 480w, ${cateringTrainingMedium} 960w, ${cateringTraining} 1280w`,
  width: 1280,
  height: 720,
  alt: "Women taking part in a practical catering activity",
  caption: "Practical catering skills activity.",
};

const manjatPartnershipImage: ImpactImage = {
  src: manjatPartnership,
  width: 810,
  height: 1080,
  alt: "TGHF and Manjat Group representatives at a partnership event",
  caption: "TGHF and Manjat Group representatives at a partnership event.",
};

const manjatFarmImages: ImpactImage[] = [
  {
    src: manjatFarm1,
    width: 810,
    height: 1080,
    alt: "A TGHF visitor observes crops at Manjat Group's farm",
    caption: "A TGHF visitor observes crops at Manjat Group's farm.",
  },
  {
    src: manjatFarm2,
    width: 810,
    height: 1080,
    alt: "A TGHF visitor observes crops at Manjat Group's farm",
    caption: "A TGHF visitor observes crops at Manjat Group's farm.",
  },
    {
    src: manjatFarm15,
    srcSet: `${manjatFarm15Small} 480w, ${manjatFarm15Medium} 960w, ${manjatFarm15} 1179w`,
    width: 1179,
    height: 1137,
    alt: "A TGHF visitor observes crops at Manjat Group's farm",
    caption: "The TGHF Chaiman with Manjat at Manjat Group's farm.",
  },
  {
    src: manjatFarm3,
    width: 810,
    height: 1080,
    alt: "A TGHF visitor observes crops at Manjat Group's farm",
    caption: "A TGHF visitor observes crops at Manjat Group's farm.",
  },
  {
    src: manjatFarm4,
    width: 810,
    height: 1080,
    alt: "A visit to the growing area at Manjat Group's farm",
    caption: "A visit to the growing area at Manjat Group's farm.",
  },
  {
    src: manjatFarm5,
    width: 810,
    height: 1080,
    alt: "A visit to the growing area at Manjat Group's farm",
    caption: "A visit to the growing area at Manjat Group's farm.",
  },
  {
    src: manjatFarm6,
    width: 810,
    height: 1080,
    alt: "A visit to the growing area at Manjat Group's farm",
    caption: "A visit to the growing area at Manjat Group's farm.",
  },
  {
    src: manjatFarm7,
    width: 810,
    height: 1080,
    alt: "A visit to the growing area at Manjat Group's farm",
    caption: "A visit to the growing area at Manjat Group's farm.",
  },
  {
    src: manjatFarm8,
    width: 810,
    height: 1080,
    alt: "A visit to the growing area at Manjat Group's farm",
    caption: "A visit to the growing area at Manjat Group's farm.",
  },
  {
    src: manjatFarm9,
    width: 810,
    height: 1080,
    alt: "A visit to the growing area at Manjat Group's farm",
    caption: "A visit to the growing area at Manjat Group's farm.",
  },
  {
    src: manjatFarm10,
    width: 810,
    height: 1080,
    alt: "TGHF and a Manjat Group farmer discuss the farm's produce",
    caption: "TGHF and a Manjat Group farmer discuss the farm's produce.",
  },
  {
    src: manjatFarm11,
    width: 810,
    height: 1080,
    alt: "TGHF and a Manjat Group farmer discuss the farm's produce",
    caption: "TGHF and a Manjat Group farmer discuss the farm's produce.",
  },
  {
    src: manjatFarm12,
    width: 810,
    height: 1080,
    alt: "TGHF and Manjat Group representatives at the farm",
    caption: "TGHF and Manjat Group representatives at the farm.",
  },
  {
    src: manjatFarm13,
    width: 810,
    height: 1080,
    alt: "TGHF and Manjat Group representatives at the farm",
    caption: "TGHF and Manjat Group representatives at the farm.",
  },
  {
    src: manjatFarm14,
    width: 810,
    height: 1080,
    alt: "TGHF and Manjat Group representatives at the farm",
    caption: "TGHF and Manjat Group representatives at the farm.",
  },
];

const secondRacoDeliveryImage: ImpactImage = {
  src: secondRacoDelivery,
  srcSet: `${secondRacoDeliverySmall} 480w, ${secondRacoDeliveryMedium} 960w, ${secondRacoDelivery} 1571w`,
  width: 1571,
  height: 848,
  alt: "Children gathered with Manjat rice and food supplies at a RACO event",
  caption: "Children and food supplies at a RACO event; Manjat rice is visible.",
};

const girlsEducationImages: ImpactImage[] = [
  {
    src: girlsGathering,
    srcSet: `${girlsGatheringSmall} 480w, ${girlsGatheringMedium} 960w, ${girlsGathering} 1440w`,
    width: 1440,
    height: 1920,
    alt: "Students gathered in a hall with a community representative",
    caption: "Students and a community representative at a school gathering.",
  },
  {
    src: girlsSchoolVisit,
    srcSet: `${girlsSchoolVisitSmall} 480w, ${girlsSchoolVisitMedium} 960w, ${girlsSchoolVisit} 1536w`,
    width: 1536,
    height: 2048,
    alt: "A community representative with students outside a school",
    caption: "Students and a community representative outside a school.",
  },
  {
    src: girlsEducationSigns,
    srcSet: `${girlsEducationSignsSmall} 480w, ${girlsEducationSignsMedium} 960w, ${girlsEducationSigns} 1152w`,
    width: 1152,
    height: 2048,
    alt: "Students holding signs supporting girls' education and opportunity",
    caption: "Students share messages supporting girls' education and opportunity.",
  },
  {
    src: girlsSchoolGroup,
    srcSet: `${girlsSchoolGroupSmall} 480w, ${girlsSchoolGroupMedium} 960w, ${girlsSchoolGroup} 1596w`,
    width: 1596,
    height: 877,
    alt: "Students gathered with a community representative at an event",
    caption: "Students gather with a community representative.",
  },
  {
    src: girlsSchoolActivity,
    srcSet: `${girlsSchoolActivitySmall} 480w, ${girlsSchoolActivityMedium} 960w, ${girlsSchoolActivity} 1062w`,
    width: 1062,
    height: 573,
    alt: "Students taking part in a gathering with a community representative",
    caption: "Students take part in a school gathering.",
  },
];

const communityOutreachImage: ImpactImage = {
  src: communityOutreach,
  srcSet: `${communityOutreachSmall} 480w, ${communityOutreachMedium} 960w, ${communityOutreach} 963w`,
  width: 963,
  height: 1280,
  alt: "A TGHF volunteer holding a carton among community members at a gathering",
  caption:
    "A TGHF volunteer holds a carton among community members at a gathering.",
};

export const impactActivities: ImpactActivity[] = [
  {
    id: "from-farm-to-school",
    categoryId: "feed-a-child",
    title: "From Farm to School: Nourishing Kids. Rescuing Food.",
    period: "27 October & 12 November 2026",
    location: "RACO Child Orphanage, Ibeju-Lekki, Lagos State",
    description:
      "In 2026, TGHF partnered with Manjat Group and RACO Child Orphanage to coordinate farm produce and pantry staples for the home's kitchen, alongside contributions from other food businesses.",
    partners: [
      "Manjat Group",
      "RACO Child Orphanage",
      "Eden Farms",
      "Limlim Foods",
      "Halim Poultry",
      "Profundis Farm",
    ],
    sections: [
      {
        heading: "Working with Manjat Group",
        paragraphs: [
          "TGHF's partnership with Manjat Group connected farm produce with RACO Child Orphanage. A delivery to the home included yam, rice and beans.",
          "Photographs document the partnership and a visit to Manjat Group's growing operation.",
        ],
      },
      {
        heading: "12 November 2026 · Food collection partners",
        paragraphs: [
          "A further collection brought food products and agricultural produce to RACO from partner businesses.",
        ],
        table: {
          columns: ["Contributing partner", "Food contributed"],
          rows: [
            ["Eden Farms", "Tomatoes"],
            [
              "Limlim Foods",
              "Garri, sweet potatoes and onions",
            ],
            ["Halim Poultry", "Eggs"],
            ["Profundis Farm", "Eggs"],
          ],
        },
      },
      {
        heading: "Coordinating regular collections",
        paragraphs: [
          "TGHF's usual collection window is the second week of each month. Collections can also be arranged when farms have produce available, helping surplus food reach kitchens that can use it.",
        ],
      },
      {
        heading: "Supporting RACO's kitchen",
        paragraphs: [
          "The deliveries supported the kitchen at RACO Child Orphanage, a home caring for children.",
        ],
      },
    ],
    gallery: [
      manjatPartnershipImage,
      ...manjatFarmImages,
      foodAtRacoImage,
      secondRacoDeliveryImage,
      racoOrphanageImage,
    ],
    homepagePreview: {
      headline: "Delivering Food Support to Children in Lagos",
      period: "October & November 2026",
      description:
        "Manjat Group delivered yam, rice and beans to RACO in October. In November, four food businesses contributed tomatoes, garri, sweet potatoes, onions and eggs.",
      image: foodAtRacoImage,
    },
  },
  {
    id: "project-100-lea-primary",
    categoryId: "education-support",
    title: "Project 100 Initiative at LEA Primary School",
    period: "2025",
    location: "LEA Primary School, Zhidu",
    description:
      "Through the Project 100 Initiative, children at LEA Primary School in Zhidu received educational support during 2025.",
    partners: ["Project 100 Initiative"],
    gallery: [classroomImage],
    homepagePreview: {
      headline: "Supporting Children's Education",
      period: "2025 · LEA Primary School, Zhidu",
      description:
        "Project 100 supported 34 children at LEA Primary School, Zhidu, in 2025. Separately, TGHF led donor outreach for RACO's 2026 Back-to-School Campaign.",
      image: classroomImage,
    },
  },
  {
    id: "raco-back-to-school",
    categoryId: "education-support",
    title: "RACO Back-to-School Campaign",
    period: "2026",
    location: "Ibeju-Lekki, Lagos State",
    description:
      "TGHF led donor and partnership outreach to support the education of children under the care of RACO Child Orphanage.",
    partners: ["RACO Child Orphanage"],
    sections: [
      {
        heading: "Education needs identified by RACO",
        paragraphs: [
          "Ahead of the school session that began on 7 September 2026, RACO identified education needs for:",
        ],
        bullets: [
          "Nursery and primary pupils, as well as secondary students, including those in boarding.",
        ],
      },
      {
        heading: "What the campaign highlighted",
        paragraphs: [
          "The sponsorship appeal explained the different expenses faced by families and caregivers, including school fees, books, stationery, uniforms, boarding expenses and examination costs.",
        ],
      },
      {
        heading: "Education support funding",
        paragraphs: [
          "On 16 November 2026, TGHF prepared a bank instruction for education support funding for RACO. The campaign helped bring specific education needs to donors and mobilise support.",
        ],
      },
    ],
    gallery: [],
  },
  {
    id: "yaba-skills-and-financial-literacy",
    categoryId: "women-skills",
    title: "Vocational Skills and Financial Literacy in Yaba",
    location: "Yaba, Abaji, Federal Capital Territory",
    description:
      "Rural women in Yaba, Abaji, participated in vocational skills training and financial literacy education, bringing practical learning and financial knowledge together in the community.",
    partners: [],
    gallery: [],
  },
  {
    id: "project-100-catering-training",
    categoryId: "women-skills",
    title: "Catering and Skills Acquisition with Project 100 Initiatives",
    period: "2025",
    location: "Makurdi, Benue State",
    description:
      "In 2025, TGHF partnered with Project 100 Initiatives to facilitate catering and practical skills training for women in Makurdi.",
    partners: ["Project 100 Initiatives"],
    gallery: [],
    homepagePreview: {
      headline: "Women Gain Practical Skills for Economic Opportunities",
      period: "2025 · Makurdi, Benue State",
      description:
        "TGHF partnered with Project 100 Initiatives to deliver catering and practical-skills training for women in Makurdi. The activity recorded 25 participants.",
      image: cateringImage,
    },
  },
  {
    id: "diabetes-awareness-area-1",
    categoryId: "community-health",
    title: "Diabetes Awareness for Women",
    period: "2025",
    location: "Area 1 IDP Camp, Abuja",
    description:
      "TGHF held a diabetes awareness activity for women at Area 1 IDP Camp in Abuja, bringing health education into the camp community.",
    partners: [],
    gallery: [],
  },
  {
    id: "yelewata-displaced-support",
    categoryId: "displaced-communities",
    title: "Support for People Displaced from Yelewata",
    location: "Yelewata, Benue State",
    description:
      "TGHF provided support to people displaced from Yelewata, Benue State.",
    partners: [],
    gallery: [],
  },
  {
    id: "girls-education-outreach",
    categoryId: "education-support",
    title: "Girls' Education and Opportunity Outreach",
    description:
      "Photographs document a school gathering with messages supporting girls' education and opportunity. The available record does not identify the school, date or follow-up.",
    partners: [],
    gallery: girlsEducationImages,
  },
  {
    id: "community-outreach-visit",
    categoryId: "community-outreach",
    title: "Community Outreach Visit",
    description:
      "A project photograph records a TGHF volunteer with a carton among community members. The available material does not identify the location, date or contents.",
    partners: [],
    gallery: [communityOutreachImage],
  },
];

const hasHomepagePreview = (
  activity: ImpactActivity,
): activity is ImpactActivity & { homepagePreview: ImpactPreview } =>
  activity.homepagePreview !== undefined;

export const homepageImpactStories = impactActivities.filter(hasHomepagePreview);
