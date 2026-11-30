import foodAtRaco from "./assets/optimized/images/13.webp";
import foodAtRacoSmall from "./assets/optimized/images/13-480.webp";
import foodAtRacoMedium from "./assets/optimized/images/13-960.webp";
import racoOrphanage from "./assets/optimized/images/5.webp";
import racoOrphanageSmall from "./assets/optimized/images/5-480.webp";
import racoOrphanageMedium from "./assets/optimized/images/5-960.webp";
import classroomLearning from "./assets/optimized/images/42.webp";
import classroomLearningSmall from "./assets/optimized/images/42-480.webp";
import classroomLearningMedium from "./assets/optimized/images/42-960.webp";
import cateringTraining from "./assets/optimized/images/cake.webp";
import cateringTrainingSmall from "./assets/optimized/images/cake-480.webp";
import cateringTrainingMedium from "./assets/optimized/images/cake-960.webp";
import bakingTraining from "./assets/optimized/images/ai bake.webp";
import bakingTrainingSmall from "./assets/optimized/images/ai bake-480.webp";
import bakingTrainingMedium from "./assets/optimized/images/ai bake-960.webp";

export type ImpactCategoryId =
  | "feed-a-child"
  | "education-support"
  | "women-skills"
  | "community-health"
  | "displaced-communities";

export type ImpactImage = {
  src: string;
  srcSet: string;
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
  location: string;
  description: string;
  partners: string[];
  achievements?: {
    value: string;
    label: string;
    context: string;
  }[];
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

const bakingImage: ImpactImage = {
  src: bakingTraining,
  srcSet: `${bakingTrainingSmall} 480w, ${bakingTrainingMedium} 960w, ${bakingTraining} 1080w`,
  width: 1080,
  height: 720,
  alt: "A woman practicing cake decorating",
  caption: "A participant practicing baking and cake decorating.",
};

export const impactActivities: ImpactActivity[] = [
  {
    id: "from-farm-to-school",
    categoryId: "feed-a-child",
    title: "From Farm to School: Nourishing Kids. Rescuing Food.",
    period: "27 October & 12 November 2026",
    location: "RACO Child Orphanage, Ibeju-Lekki, Lagos State",
    description:
      "TGHF connects farmers and food businesses with community organisations caring for children. In 2026, the foundation established a partnership with Manjat Group and formalised its partnership with RACO Child Orphanage, helping food contributions reach the home's kitchen.",
    partners: [
      "Manjat Group",
      "RACO Child Orphanage",
      "Eden Farms",
      "Limlim Foods",
      "Halim Poultry",
      "Profundis Farm",
    ],
    achievements: [
      {
        value: "50 tubers",
        label: "of yam delivered to RACO",
        context: "27 October 2026",
      },
    ],
    sections: [
      {
        heading: "27 October 2026 · Manjat Group delivery",
        paragraphs: [
          "The delivery to RACO Child Orphanage included:",
        ],
        bullets: [
          "50 tubers of yam",
          "5 bags of rice",
          "5 bags of beans",
        ],
      },
      {
        heading: "12 November 2026 · Food collection partners",
        paragraphs: [
          "A further collection brought food products and agricultural produce to RACO.",
        ],
        table: {
          columns: ["Contributing partner", "Food contributed"],
          rows: [
            ["Eden Farms", "5 crates of tomatoes"],
            [
              "Limlim Foods",
              "4 large sacks of garri, 2 sacks of sweet potatoes and 2 sacks of onions",
            ],
            ["Halim Poultry", "20 crates of eggs"],
            ["Profundis Farm", "20 crates of eggs"],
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
        heading: "Supporting a home caring for children",
        paragraphs: [
          "The deliveries supported a home caring for 158 children. RACO reported that the children in its care were aged 1–18 at the time.",
        ],
      },
    ],
    gallery: [foodAtRacoImage, racoOrphanageImage],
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
      "Through the Project 100 Initiative, 34 children at LEA Primary School, Zhidu, received support in 2025.",
    partners: ["Project 100 Initiative"],
    achievements: [
      {
        value: "34",
        label: "children supported",
        context: "LEA Primary School, Zhidu · 2025",
      },
    ],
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
          "55 nursery and primary pupils",
          "40 secondary students, including 21 boarding students",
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
          "On 16 November 2026, TGHF prepared a bank instruction for ₦400,000 in education support funding for RACO. The campaign helped bring specific education needs to donors and mobilise support.",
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
      "In 2025, TGHF partnered with Project 100 Initiatives to facilitate catering and practical skills training for women. The activity aimed to help participants develop useful skills for work or enterprise and recorded 25 participants.",
    partners: ["Project 100 Initiatives"],
    achievements: [
      {
        value: "25",
        label: "women participated",
        context: "Catering skills training · Makurdi · 2025",
      },
    ],
    gallery: [cateringImage, bakingImage],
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
];

const hasHomepagePreview = (
  activity: ImpactActivity,
): activity is ImpactActivity & { homepagePreview: ImpactPreview } =>
  activity.homepagePreview !== undefined;

export const homepageImpactStories = impactActivities.filter(hasHomepagePreview);

export const impactAchievements = [
  {
    value: "50",
    unit: "tubers of yam",
    label: "delivered to RACO",
    context: "27 October 2026",
  },
  {
    value: "34",
    unit: "children",
    label: "supported through Project 100",
    context: "LEA Primary School, Zhidu · 2025",
  },
  {
    value: "25",
    unit: "women",
    label: "participated in catering skills training",
    context: "Project 100 Initiatives · 2025",
  },
  {
    value: "158",
    unit: "children",
    label: "in RACO's care when reported",
    context: "RACO Child Orphanage · Ibeju-Lekki",
  },
];
