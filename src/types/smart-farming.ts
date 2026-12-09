import type { BreadcrumbItem } from "@/types/ashar-alo";

export interface SmartFeatureRow {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: "left" | "right";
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
  };
  valueProposition: {
    title: string;
    highlight: string;
    description: string;
  };
  features: SmartFeatureRow[];
  cta: {
    title: string;
    description?: string;
    buttonLabel: string;
    buttonHref: string;
    backgroundImage: string;
  };
}
