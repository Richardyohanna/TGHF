import educationImage from "./assets/optimized/images/42.webp";
import bakingImage from "./assets/optimized/images/ai bake.webp";
import foodImage from "./assets/optimized/images/vegetables AI.webp";
import educationImageSmall from "./assets/optimized/images/42-480.webp";
import educationImageMedium from "./assets/optimized/images/42-960.webp";
import bakingImageSmall from "./assets/optimized/images/ai bake-480.webp";
import bakingImageMedium from "./assets/optimized/images/ai bake-960.webp";
import foodImageSmall from "./assets/optimized/images/vegetables AI-480.webp";
import foodImageMedium from "./assets/optimized/images/vegetables AI-960.webp";

export type Programme = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageSrcSet: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imagePosition: string;
};

export const programmes: Programme[] = [
  {
    id: "farm-to-school",
    title: "From Farm to School: Feed a Child",
    description:
      "We connect farmers and food businesses with organisations caring for children, helping safe, suitable fresh produce and other food reach community kitchens through coordinated donation and distribution.",
    image: foodImage,
    imageSrcSet: `${foodImageSmall} 480w, ${foodImageMedium} 960w, ${foodImage} 1280w`,
    imageWidth: 1280,
    imageHeight: 960,
    imageAlt: "Fresh vegetables and produce arranged in baskets and sacks",
    imagePosition: "center 48%",
  },
  {
    id: "back-to-school",
    title: "Back-to-School Support",
    description:
      "Our back-to-school fundraising brings community partners and supporters together to help children at RACO access the support they need for school.",
    image: educationImage,
    imageSrcSet: `${educationImageSmall} 480w, ${educationImageMedium} 960w, ${educationImage} 1179w`,
    imageWidth: 1179,
    imageHeight: 879,
    imageAlt: "Children working at desks in a classroom",
    imagePosition: "center 42%",
  },
  {
    id: "women-girls-skills",
    title: "Women and Girls Skills Development",
    description:
      "With partners including Project 100, we create practical training opportunities, including catering skills development for women.",
    image: bakingImage,
    imageSrcSet: `${bakingImageSmall} 480w, ${bakingImageMedium} 960w, ${bakingImage} 1080w`,
    imageWidth: 1080,
    imageHeight: 720,
    imageAlt: "A chef decorating a layered cake in a kitchen",
    imagePosition: "center 45%",
  },
];
