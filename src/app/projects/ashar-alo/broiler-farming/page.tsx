import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import ProjectHero from "@/components/projects/ashar-alo/ProjectHero";
import ProjectIntro from "@/components/projects/ashar-alo/ProjectIntro";
import SupportModel from "@/components/projects/ashar-alo/SupportModel";
import FarmerBenefits from "@/components/projects/ashar-alo/FarmerBenefits";
import ProjectTestimonials from "@/components/projects/ashar-alo/ProjectTestimonials";
import ProjectStats from "@/components/projects/ashar-alo/ProjectStats";
import { asharAloContent } from "@/lib/ashar-alo";

export const metadata: Metadata = {
  title: "Ashar Alo Broiler Farming | Agrigate",
  description:
    "Ashar Alo contract farming — risk-free broiler poultry support with chicks, feed, medicine, and market linkage managed by Agrigate.",
};

export default function AsharAloBroilerPage() {
  const { hero, intro, features, supportModel, benefits, testimonials, stats } =
    asharAloContent;

  return (
    <div className="broiler-page bg-[#F8FBF1] text-[#1A3E29]">
      <Header />
      <main className="overflow-x-clip [&_h2]:leading-[1.2] lg:[&_h2]:text-[clamp(2.25rem,3.34vw,3rem)] lg:[&_.page-shell]:px-[min(6.6vw,95px)]">
        <ProjectHero
          title={hero.title}
          breadcrumb={hero.breadcrumb}
          bgColor={hero.bgColor}
        />
        <ProjectIntro
          cutout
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
          puzzleCallouts
          title={benefits.title}
          subtitle={benefits.subtitle}
          graphic={benefits.graphic}
          graphicAlt={benefits.graphicAlt}
          items={benefits.items}
        />
        <ProjectTestimonials
          scrollRow
          title={testimonials.title}
          items={testimonials.items}
        />
        <ProjectStats items={stats} />
      </main>
      <Footer />
    </div>
  );
}
