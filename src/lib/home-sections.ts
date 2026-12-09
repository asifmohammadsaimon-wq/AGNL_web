import homeSectionsData from "@/content/home-sections.json";

export interface HomeSectionBadge {
  badge: string;
  title: string;
  description: string;
  image: string;
  poster?: string;
  imageAlt: string;
  href: string;
}

export interface HomeHatcherySection {
  badge: string;
  title: string;
  cardTitle: string;
  cardDescription: string;
  buttonLabel: string;
  image: string;
  inHandChickenImage: string;
  imageAlt: string;
  href: string;
}

export interface HomeSectionsContent {
  poultryMonitoring: HomeSectionBadge;
  hatchery: HomeHatcherySection;
}

export const homeSectionsContent = homeSectionsData as HomeSectionsContent;
