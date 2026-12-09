import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import ProjectHero from "@/components/projects/ashar-alo/ProjectHero";
import ProjectIntro from "@/components/projects/ashar-alo/ProjectIntro";
import SupportModel from "@/components/projects/ashar-alo/SupportModel";
import FarmerBenefits from "@/components/projects/ashar-alo/FarmerBenefits";
import ProjectTestimonials from "@/components/projects/ashar-alo/ProjectTestimonials";
import ProjectStats from "@/components/projects/ashar-alo/ProjectStats";
import { fishFarmingContent } from "@/lib/ashar-alo-fish";

export const metadata: Metadata = {
  title: "Ashar Alo Fish Farming | Agrigate",
  description:
    "Ashar Alo contract fish farming — risk-free aquaculture support with feed, medicine, specialist guidance, and market linkage managed by Agrigate.",
};

export default function AsharAloFishFarmingPage() {
  const { hero, intro, features, supportModel, benefits, testimonials, stats } =
    fishFarmingContent;

  return (
    <>
      <Header />
      <main className="bg-white min-h-screen">
        <ProjectHero
          title={hero.title}
          breadcrumb={hero.breadcrumb}
          bgColor={hero.bgColor}
        />
        <ProjectIntro
          title={intro.title}
          subtitle={intro.subtitle}
          description={intro.description}
          image={intro.image}
          imageAlt={intro.imageAlt}
          features={features}
        />
        <SupportModel
          title={supportModel.title}
          subtitle={supportModel.subtitle}
          diagram={supportModel.diagram}
          diagramAlt={supportModel.diagramAlt}
          frames={supportModel.frames}
        />
        <FarmerBenefits
          title={benefits.title}
          subtitle={benefits.subtitle}
          graphic={benefits.graphic}
          graphicAlt={benefits.graphicAlt}
          items={benefits.items}
        />
        <ProjectTestimonials
          title={testimonials.title}
          items={testimonials.items}
        />
        <ProjectStats items={stats} />
      </main>
      <Footer />
    </>
  );
}
