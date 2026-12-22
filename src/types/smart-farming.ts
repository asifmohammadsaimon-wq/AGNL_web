import type { BreadcrumbItem } from "@/types/ashar-alo";

export interface SmartFeatureRow {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: "left" | "right";
  mobileTitle?: string;
  mobileDescription?: string;
}

export interface IotDiagramNode {
  id: string;
  src: string;
  label: string;
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface SmartFarmingContent {
  hero: {
    title: string;
    breadcrumb: BreadcrumbItem[];
    bgColor: string;
  };
  intro: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  supportModel: {
    title: string;
    subtitle?: string;
    diagram: string;
    diagramAlt: string;
    iotNodes?: IotDiagramNode[];
  };
  connected: {
    title: string;
    highlight: string;
    description?: string;
    image: string;
    imageAlt: string;
    suffix: string;
    equipmentDevices: Record<"controller" | "temperature" | "ammonia" | "carbonDioxide", { src: string; alt: string }>;
    equipmentAlt: string;
  };
  valueProposition: {
    label: string;
    title: string;
    highlight: string;
    description: string;
  };
  features?: SmartFeatureRow[];
  cta: {
    title: string;
    description?: string;
    buttonLabel: string;
    buttonHref: string;
    backgroundVideo: string;
  };
}
