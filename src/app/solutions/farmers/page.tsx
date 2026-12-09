import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import MarketingHero from "@/components/shared/MarketingHero";
import FarmersChallenges from "@/components/solutions/farmers/FarmersChallenges";
import FarmersSolutions from "@/components/solutions/farmers/FarmersSolutions";
import FarmersAppCta from "@/components/solutions/farmers/FarmersAppCta";
import { farmersContent } from "@/lib/farmers";

export const metadata: Metadata = {
  title: "Solution for Farmers | Agrigate",
  description:
    "Agrigate solutions for farmers — door-to-door support, market access, insurance assistance, and the Agrigate app to help farmers thrive across Bangladesh.",
};

export default function FarmersSolutionsPage() {
  const { hero, challenges, solutions, appCta } = farmersContent;

  return (
    <>
      <Header />
      <main className="bg-white min-h-screen">
        <MarketingHero
          title={hero.title}
          breadcrumb={hero.breadcrumb}
          bgColor={hero.bgColor}
        />
        <FarmersChallenges
          title={challenges.title}
          footnote={challenges.footnote}
          items={challenges.items}
        />
        <FarmersSolutions title={solutions.title} items={solutions.items} />
        <FarmersAppCta
          title={appCta.title}
          description={appCta.description}
          appStoreUrl={appCta.appStoreUrl}
          playStoreUrl={appCta.playStoreUrl}
          phoneImage={appCta.phoneImage}
          phoneAlt={appCta.phoneAlt}
        />
      </main>
      <Footer />
    </>
  );
}
