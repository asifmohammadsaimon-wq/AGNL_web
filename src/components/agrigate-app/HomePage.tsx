import { AppHero } from "@/components/agrigate-app/AppHero";
import { BrandVideoSection } from "@/components/agrigate-app/BrandVideoSection";
import { DownloadCta } from "@/components/agrigate-app/DownloadCta";
import { FeaturesSection } from "@/components/agrigate-app/FeaturesSection";
import { PhoneHero } from "@/components/agrigate-app/PhoneHero";
import { ServicesSection } from "@/components/agrigate-app/ServicesSection";
import { VisionSection } from "@/components/agrigate-app/VisionSection";

const appLandingClasses = "min-h-[100vh] overflow-hidden [background:#fff]";

export function HomePage() {
  return (
    <div className={`app-landing ${appLandingClasses}`}>
      <PhoneHero />
      <AppHero />
      <VisionSection />
      <FeaturesSection />
      <ServicesSection />
      <BrandVideoSection />
      <DownloadCta />
    </div>
  );
}
