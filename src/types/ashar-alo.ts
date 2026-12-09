export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ProjectFeature {
  icon: string;
  title: string;
  description: string;
}

export interface BenefitItem {
  icon?: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  image: string;
  alt: string;
  videoUrl: string;
}

export interface StatItem {
  icon: string;
  value: string;
  label: string;
}

export interface AsharAloContent {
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
  features: ProjectFeature[];
  supportModel: {
    title: string;
    subtitle: string;
    diagram: string;
    diagramAlt: string;
    frames?: string[];
  };
  benefits: {
    title: string;
    subtitle: string;
    graphic?: string;
    graphicAlt?: string;
    items: BenefitItem[];
  };
  testimonials: {
    title: string;
    items: TestimonialItem[];
  };
  stats: StatItem[];
}
