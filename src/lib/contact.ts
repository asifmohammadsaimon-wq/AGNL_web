import contactData from "@/content/contact.json";
import type { BreadcrumbItem } from "@/types/ashar-alo";

export interface ContactInfoItem {
  label: string;
  value: string;
  href?: string;
  icon: "phone" | "mail" | "globe" | "map-pin";
}

export interface ContactContent {
  hero: {
    title: string;
    breadcrumb: BreadcrumbItem[];
    bgColor: string;
  };
  info: {
    heading: string;
    items: ContactInfoItem[];
    hours: {
      visiting: { label: string; value: string };
      calling: { label: string; value: string };
    };
  };
  form: {
    heading: string;
    fields: {
      fullName: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      subject: { label: string; placeholder: string };
      message: { label: string; placeholder: string };
    };
    submitLabel: string;
  };
  map: {
    embedUrl: string;
    title: string;
    address: {
      title: string;
      company: string;
      lines: string[];
    };
  };
}

export const contactContent = contactData as ContactContent;
