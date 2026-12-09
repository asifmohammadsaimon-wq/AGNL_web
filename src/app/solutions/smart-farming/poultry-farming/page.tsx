import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import ProjectHero from "@/components/projects/ashar-alo/ProjectHero";
import SupportModel from "@/components/projects/ashar-alo/SupportModel";
import SmartFarmingIntro from "@/components/projects/smart-farming/SmartFarmingIntro";
import ConnectedSection from "@/components/projects/smart-farming/ConnectedSection";
import SmartFeatures from "@/components/projects/smart-farming/SmartFeatures";
import SmartFarmingCta from "@/components/projects/smart-farming/SmartFarmingCta";
import { smartPoultryContent } from "@/lib/smart-poultry";

export const metadata: Metadata = {
  title: "Smart Poultry Farming | Agrigate",
  description:
    "IoT-powered smart poultry farming — real-time monitoring, automated remote control, and AI-driven health detection through the Agrigate IoT Connect App.",
};

export default function SmartPoultryFarmingPage() {
  const { hero, intro, supportModel, connected, valueProposition, features, cta } =
    smartPoultryContent;

  return (
    <>
      <Header />
      <main className="bg-white min-h-screen">
        <ProjectHero
          title={hero.title}
          breadcrumb={hero.breadcrumb}
          bgColor={hero.bgColor}
        />
        <SmartFarmingIntro
          title={intro.title}
          subtitle={intro.subtitle}
          description={intro.description}
          image={intro.image}
          imageAlt={intro.imageAlt}
        />
        <SupportModel
          title={supportModel.title}
          subtitle={supportModel.subtitle}
          diagram={supportModel.diagram}
          diagramAlt={supportModel.diagramAlt}
          iotNodes={supportModel.iotNodes}
        />
        <ConnectedSection
          title={connected.title}
          highlight={connected.highlight}
          description={connected.description}
          image={connected.image}
          imageAlt={connected.imageAlt}
        />
        <SmartFeatures
          headline={valueProposition.title}
          highlight={valueProposition.highlight}
          description={valueProposition.description}
          features={features}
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
