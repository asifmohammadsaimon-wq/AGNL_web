import homepageData from "@/content/homepage.json";

export interface HomepageHero {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  backgroundVideo: string;
  bottomLeftImage: string;
}

export interface HomepageTestimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface HomepageTechCard {
  image: string;
  hoverImage?: string;
  alt: string;
  href: string;
  hoverDuration?: number;
}

export interface HomepageTechnology {
  badge: string;
  title: string;
  description: string;
  appCard: HomepageTechCard;
  farmCard: HomepageTechCard;
}

export interface HomepageTestimonials {
  badge: string;
  title: string;
}

export interface HomepageContent {
  hero: HomepageHero;
  networkModel: {
    badge: string;
    title: string;
    description: string;
  };
  technology: HomepageTechnology;
  testimonials: HomepageTestimonials;
  partners: {
    badge: string;
    title: string;
    items: { src: string; alt: string }[];
  };
}

export const homepageContent = homepageData as HomepageContent;
