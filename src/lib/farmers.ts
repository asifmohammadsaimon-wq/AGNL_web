import farmersData from "@/content/farmers.json";
import type { BreadcrumbItem } from "@/types/ashar-alo";
import appPhone from "../../public/solutions/farmers/app-phone.png";

export interface FarmersChallengeItem {
  title: string;
  description: string;
  icon: string;
}

export interface FarmersSolutionItem {
  title: string;
  description: string;
  icon: string;
}

export interface FarmersContent {
  hero: {
    title: string;
    breadcrumb: BreadcrumbItem[];
    bgColor: string;
  };
  challenges: {
    title: string;
    footnote: string;
    items: FarmersChallengeItem[];
  };
  solutions: {
    title: string;
    items: FarmersSolutionItem[];
  };
  appCta: {
    title: string;
    description: string;
    appStoreUrl: string;
    playStoreUrl: string;
    appStoreBadge: string;
    playStoreBadge: string;
    phoneImage: string;
    phoneAlt: string;
  };
}

export const farmersContent: FarmersContent = {
  ...farmersData,
  appCta: { ...farmersData.appCta, phoneImage: appPhone.src },
};
