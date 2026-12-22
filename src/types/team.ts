import type { BreadcrumbItem } from "@/types/ashar-alo";

export interface TeamMember {
  id: number;
  name: string;
  title: string;
  description: string;
  image: string;
  linkedin?: string;
  mobileTitle?: string;
  mobileDescription?: string;
  mobileOnly?: boolean;
  desktopOnly?: boolean;
}

export interface TeamTab {
  id: "directors" | "advisors" | "hod";
  label: string;
}

export interface TeamContent {
  hero: {
    title: string;
    breadcrumb: BreadcrumbItem[];
    bgColor: string;
  };
  tabs: TeamTab[];
  directors: TeamMember[];
  advisors: TeamMember[];
  generalManagers: TeamMember[];
  hod: TeamMember[];
}
