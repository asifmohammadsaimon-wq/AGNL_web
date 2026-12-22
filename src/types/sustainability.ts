import type { BreadcrumbItem } from "@/types/ashar-alo";

export interface SustainabilityHero {
  image: string;
  alt: string;
  tagline: string;
  breadcrumb: BreadcrumbItem[];
}

export interface CoreFeatureItem {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  link?: string;
}

export interface ImpactAccordion {
  id: string;
  title: string;
  defaultOpen: boolean;
  desktopDefaultOpen?: boolean;
  image?: string;
  imageAlt?: string;
  desktopPoints?: string[];
  points: string[];
}

export interface SdgItem {
  number: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  mobileMinHeight: number;
}

export interface FutureItem {
  icon: string;
  title: string;
  description: string;
}

export interface SustainabilityContent {
  hero: SustainabilityHero;
  coreFeatures: {
    title: string;
    items: CoreFeatureItem[];
  };
  impact: {
    title: string;
    image: string;
    imageAlt: string;
    accordions: ImpactAccordion[];
  };
  sdgs: {
    title: string;
    items: SdgItem[];
  };
  future: {
    title: string;
    items: FutureItem[];
    featureTitle: string;
    featurePoster: { src: string; alt: string };
    featureVideoUrl: string;
  };
}
