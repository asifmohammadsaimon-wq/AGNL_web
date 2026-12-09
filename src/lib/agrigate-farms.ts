import agrigateFarmsData from "@/content/agrigate-farms.json";
import type { BreadcrumbItem } from "@/types/ashar-alo";

export interface CapacityItem {
  number: string;
  label: string;
  value: string;
}

export interface AgrigateFarmsContent {
  hero: {
    title: string;
    breadcrumb: BreadcrumbItem[];
    bgColor: string;
    image: string;
    imageAlt: string;
  };
  intro: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  capacity: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    items: CapacityItem[];
  };
  valueChain: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  benefits: {
    title: string;
    checkIcon: string;
    items: string[];
  };
  cta: {
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
    backgroundImage: string;
  };
}

export const agrigateFarmsContent = agrigateFarmsData as AgrigateFarmsContent;
