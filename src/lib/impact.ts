import impactData from "@/content/impact.json";
import type { BreadcrumbItem } from "@/types/ashar-alo";

export interface ImpactStatItem {
  id: "districts" | "branches" | "employees" | "farmers" | "eggs" | "chickens" | "fish";
  value: string;
  label: string;
  icon?: "location";
}

export interface ImpactStoryItem {
  image: string;
  alt: string;
  videoUrl: string;
}

export interface ImpactContent {
  hero: {
    title: string;
    breadcrumb: BreadcrumbItem[];
    bgColor: string;
  };
  stats: {
    chickenPortrait: string;
    chickenPortraitAlt: string;
    fishPortrait: string;
    fishPortraitAlt: string;
    chickenIcon: string;
    fishIcon: string;
    lightFishIcon: string;
    locationIcon: string;
    items: ImpactStatItem[];
  };
  map: {
    title: string;
    description: string;
    embedSrc: string;
    embedTitle: string;
    mapLinkLabel: string;
    mapLinkHref: string;
  };
  stories: {
    title: string;
    items: ImpactStoryItem[];
  };
}

export const impactContent = impactData as ImpactContent;
