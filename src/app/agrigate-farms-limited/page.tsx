import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import FarmsHero from "@/components/projects/agrigate-farms/FarmsHero";
import FarmsIntro from "@/components/projects/agrigate-farms/FarmsIntro";
import FarmsCapacity from "@/components/projects/agrigate-farms/FarmsCapacity";
import FarmsValueChain from "@/components/projects/agrigate-farms/FarmsValueChain";
import FarmsKeyBenefits from "@/components/projects/agrigate-farms/FarmsKeyBenefits";
import SmartFarmingCta from "@/components/projects/smart-farming/SmartFarmingCta";
import { agrigateFarmsContent } from "@/lib/agrigate-farms";

export const metadata: Metadata = {
  title: "Agrigate Farms Limited | Agrigate",
  description:
    "Agrigate Farms Limited breeder and hatchery division — premium day-old chicks, modern hatchery operations, and integrated poultry value chain support.",
};

export default function AgrigateFarmsLimitedPage() {
  const { hero, intro, capacity, valueChain, benefits, cta } =
    agrigateFarmsContent;

  return (
    <>
      <Header />
      <main className="bg-white min-h-screen">
        <FarmsHero
          title={hero.title}
          breadcrumb={hero.breadcrumb}
          bgColor={hero.bgColor}
          image={hero.image}
          imageAlt={hero.imageAlt}
        />
        <FarmsIntro
          title={intro.title}
          description={intro.description}
          image={intro.image}
          imageAlt={intro.imageAlt}
        />
        <FarmsCapacity
          title={capacity.title}
          description={capacity.description}
          image={capacity.image}
          imageAlt={capacity.imageAlt}
          items={capacity.items}
        />
        <FarmsValueChain
          title={valueChain.title}
          description={valueChain.description}
          image={valueChain.image}
          imageAlt={valueChain.imageAlt}
        />
        <FarmsKeyBenefits
          title={benefits.title}
          checkIcon={benefits.checkIcon}
          items={benefits.items}
        />
        <SmartFarmingCta
          title={cta.title}
          description={cta.description}
          buttonLabel={cta.buttonLabel}
          buttonHref={cta.buttonHref}
          backgroundImage={cta.backgroundImage}
        />
      </main>
      <Footer />
    </>
  );
}
