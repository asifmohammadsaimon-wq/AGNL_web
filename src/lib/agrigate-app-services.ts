import { images } from "@/lib/agrigate-app-images";
import type { ServiceItem } from "@/types/agrigate-app";

export const serviceDescription =
  "Farmers can list their products and sell directly to retailers, eliminating middlemen and ensuring better prices.";

export const services: ServiceItem[] = [
  { title: "Consultation", icon: images.services.consultation },
  { title: "Banking Service", icon: images.services.banking },
  { title: "Insurance Service", icon: images.services.insurance },
  { title: "Blogs", icon: images.services.blogs },
  { title: "Quiz", icon: images.services.technical },
  { title: "Technical Service", icon: images.services.quiz },
];
