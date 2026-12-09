import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import SustainabilityHero from "@/components/sustainability/SustainabilityHero";
import CoreFeatures from "@/components/sustainability/CoreFeatures";
import ImpactSection from "@/components/sustainability/ImpactSection";
import SdgGoals from "@/components/sustainability/SdgGoals";
import SustainableFuture from "@/components/sustainability/SustainableFuture";
import { sustainabilityContent } from "@/lib/sustainability";

export const metadata: Metadata = {
  title: "Sustainability | Agrigate",
  description:
    "Discover how Agrigate drives sustainable agriculture through IoT, farmer support, and alignment with UN Sustainable Development Goals.",
};

export default function SustainabilityPage() {
  const { hero, coreFeatures, impact, sdgs, future } = sustainabilityContent;

  return (
    <>
      <Header />
      <main className="bg-[#F9FAF5] min-h-screen">
        <SustainabilityHero data={hero} />
        <CoreFeatures title={coreFeatures.title} items={coreFeatures.items} />
        <ImpactSection
          title={impact.title}
          image={impact.image}
          imageAlt={impact.imageAlt}
          accordions={impact.accordions}
        />
        <SdgGoals title={sdgs.title} items={sdgs.items} />
        <SustainableFuture title={future.title} items={future.items} />
      </main>
      <Footer />
    </>
  );
}
