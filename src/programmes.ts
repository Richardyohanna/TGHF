import educationImage from "./assets/42.jpeg";
import bakingImage from "./assets/ai bake.jpeg";
import foodImage from "./assets/vegetables AI.jpeg";

export type Programme = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
};

export const programmes: Programme[] = [
  {
    id: "farm-to-school",
    title: "From Farm to School: Feed a Child",
    description:
      "We connect farmers and food businesses with organisations caring for children, helping fresh produce and other food reach community kitchens. We also help find ways for surplus produce to reach kitchens that can use it.",
    image: foodImage,
    imageAlt: "Fresh vegetables and produce arranged in baskets and sacks",
    imagePosition: "center 48%",
  },
  {
    id: "back-to-school",
    title: "Back-to-School Support",
    description:
      "Our back-to-school fundraising brings community partners and supporters together to help children at RACO access the support they need for school.",
    image: educationImage,
    imageAlt: "Children working at desks in a classroom",
    imagePosition: "center 42%",
  },
  {
    id: "women-girls-skills",
    title: "Women and Girls Skills Development",
    description:
      "With partners including Project 100, we create practical training opportunities, including catering skills development for women.",
    image: bakingImage,
    imageAlt: "A chef decorating a layered cake in a kitchen",
    imagePosition: "center 45%",
  },
];
