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
      <main className="smart-poultry-page min-h-screen overflow-x-clip bg-[#F8FBF1]">
        <div className="[&>section]:flex [&>section]:h-[213px] [&>section]:items-center [&>section]:pt-[65px] [&>section]:pb-0 lg:[&>section]:h-[292px] lg:[&>section]:pt-[79px] [&_h1]:mx-auto [&_h1]:mb-2 [&_h1]:max-w-[10em] [&_h1]:text-[24px] [&_h1]:leading-[1.5] lg:[&_h1]:max-w-[523px] lg:[&_h1]:text-[48px] lg:[&_h1]:leading-[1.2] [&_nav]:text-[16px] [&_nav_span]:text-[16px] max-[359px]:[&_nav]:gap-0 max-[359px]:[&_nav_span]:text-[14px] lg:[&_nav_span]:text-[18px] lg:[&_nav>span:last-child>span]:text-[20px]">
          <ProjectHero title={hero.title} breadcrumb={hero.breadcrumb} bgColor={hero.bgColor} />
        </div>
        <SmartFarmingIntro
          title={intro.title}
          subtitle={intro.subtitle}
          description={intro.description}
          image={intro.image}
          imageAlt={intro.imageAlt}
        />
        <div className="[&>section]:bg-transparent [&>section]:pt-10 [&>section]:pb-0 lg:[&>section]:pt-[66px] [&_.page-shell]:max-w-[1280px] [&_.page-shell]:px-4 [&_.support-heading]:mb-8 lg:[&_.support-heading]:mb-10 lg:[&_.support-heading]:relative lg:[&_.support-heading]:h-[92px] lg:[&_.support-heading>div]:absolute lg:[&_.support-heading>div]:inset-x-0 lg:[&_.support-heading>div]:top-[92px] [&_.support-heading_h2]:mb-5 [&_.support-heading_h2]:text-[24px] [&_.support-heading_h2]:font-medium lg:[&_.support-heading_h2]:mb-0 lg:[&_.support-heading_h2]:text-[48px] lg:[&_.support-heading_h2]:font-normal [&_.support-heading_p]:text-[16px] lg:[&_.support-heading_p]:invisible lg:[&_.support-heading_p]:w-[86px] [&_.support-heading_span]:max-w-[120px] lg:[&_.support-heading_span]:max-w-[1023px]">
          <SupportModel
            title={supportModel.title}
            subtitle={supportModel.subtitle}
            diagram={supportModel.diagram}
            diagramAlt={supportModel.diagramAlt}
            iotNodes={supportModel.iotNodes}
          />
        </div>
        <ConnectedSection {...connected}>
          <SmartFeatures {...valueProposition} items={features ?? []} />
        </ConnectedSection>
        <SmartFarmingCta
          animateEntrance={false}
          title={cta.title}
          description={cta.description}
          buttonLabel={cta.buttonLabel}
          buttonHref={cta.buttonHref}
          backgroundVideo={cta.backgroundVideo}
        />
      </main>
      <Footer />
    </>
  );
}
