import { impactCategories } from "../impactStories";
import { programmes } from "../programmes";

export type NavigationLink = {
  label: string;
  to: string;
};

export type NavigationItem = NavigationLink & {
  id: string;
  children?: NavigationLink[];
};

export const programmeLinks: NavigationLink[] = programmes.map(
  ({ id, title }) => ({
    label: title,
    to: `/programmes#${id}`,
  }),
);

export const navigationItems: NavigationItem[] = [
  {
    id: "home",
    label: "Home",
    to: "/",
    children: [
      
      { label: "Who We Are", to: "/#who-we-are" },
      { label: "Our Programmes", to: "/#programmes" },
      { label: "Our Impact", to: "/#impact-preview" },
      {
        label: "Working Together for Greater Impact",
        to: "/#partnership",
      },
      { label: "Contact TGHF", to: "/#contact" },
    ],
  },
  {
    id: "about",
    label: "About Us",
    to: "/about",
    children: [{ label: "About Us", to: "/about#about-overview" }],
  },
  {
    id: "programmes",
    label: "Our Programmes",
    to: "/programmes",
    children: programmeLinks,
  },
  {
    id: "impact",
    label: "Our Impact",
    to: "/impact",
    children: impactCategories.map((category) => ({
      label: category.label,
      to: `/impact#${category.id}`,
    })),
  },
  {
    id: "get-involved",
    label: "Get Involved",
    to: "/get-involved",
  },
  {
    id: "contact",
    label: "Contact Us",
    to: "/contact",
  },
];

export const footerQuickLinks: NavigationLink[] = navigationItems.map(
  ({ label, to }) => ({ label, to }),
);
