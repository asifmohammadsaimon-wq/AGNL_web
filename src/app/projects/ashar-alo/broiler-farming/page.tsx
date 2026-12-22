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

const broilerPageClasses = [
  "[&_*:not([data-support-model],[data-support-model]_*)]:animate-none! [&_*:not([data-support-model],[data-support-model]_*)]:transition-none! [&_*:not([data-support-model],[data-support-model]_*)::before]:animate-none! [&_*:not([data-support-model],[data-support-model]_*)::before]:transition-none! [&_*:not([data-support-model],[data-support-model]_*)::after]:animate-none! [&_*:not([data-support-model],[data-support-model]_*)::after]:transition-none!",
  "[&>nav_a:hover_svg]:[translate:none]! [&>footer_a>span.pointer-events-none]:scale-50!",
  "[--broiler-glass-shadow:12px_12px_24px_rgb(0_0_0_/_6%)] [--broiler-glass-halo:0_0_10px_rgb(0_0_0_/_8%)]",
  "[&_:where(.feature-card,_.benefit-card)]:[--glass-edge:255_255_251] [&_:where(.feature-card,_.benefit-card)]:[--glass-mid:253_255_247]",
  "[&_:where(.feature-card,_.benefit-card)]:[--glass-fade:253_255_245]",
  "[&_:where(.feature-card,_.benefit-card)]:[--glass-highlight:rgb(var(--glass-edge)_/_97%)_0_2px,_rgb(var(--glass-edge)_/_90%)_4px,_rgb(var(--glass-mid)_/_89%)_8px,_rgb(var(--glass-mid)_/_69%)_12px,_rgb(var(--glass-fade)_/_47%)_16px,_rgb(var(--glass-fade)_/_13%)_22px,_transparent_27px]",
  "[&_:where(.feature-card,_.benefit-card)]:[--glass-shade:rgb(34_20_42_/_2.9%)_0_2px,_rgb(34_20_42_/_1.9%)_8px,_transparent_22px]",
  "[&_:where(.feature-card,_.benefit-card)]:[--glass-rim:inset_0_0_0_1px_rgb(var(--glass-edge)_/_76%)]",
  "[&_:where(.feature-card,_.benefit-card)]:[background-color:rgb(255_255_255_/_12%)]",
  "[&_:where(.feature-card,_.benefit-card)]:[background-image:linear-gradient(to_right,_var(--glass-left-rim,_transparent)_0_2px,_transparent_3px),_linear-gradient(to_top,_var(--glass-highlight)),_linear-gradient(to_left,_var(--glass-highlight)),_linear-gradient(to_bottom,_var(--glass-shade)),_linear-gradient(to_right,_var(--glass-shade))]",
  "[&_:where(.feature-card,_.benefit-card)]:rounded-[20px] [&_:where(.feature-card,_.benefit-card)]:[box-shadow:var(--glass-rim),_var(--broiler-glass-shadow)]",
  "[&_:where(.feature-card,_.benefit-card)]:[-webkit-backdrop-filter:blur(50px)] [&_:where(.feature-card,_.benefit-card)]:[backdrop-filter:blur(50px)]",
  "[&_.benefit-card]:[--glass-left-rim:rgb(255_255_255_/_43%)] [&_.benefit-card]:[box-shadow:var(--glass-rim),_var(--broiler-glass-shadow),_var(--broiler-glass-halo)]",
  "[&_.benefit-card>div:first-child]:[filter:drop-shadow(0_0_5px_rgb(0_0_0_/_8%))]",
  "[&_.benefit-card:first-child>div:first-child]:[filter:drop-shadow(12px_12px_12px_rgb(0_0_0_/_6%))_drop-shadow(0_0_5px_rgb(0_0_0_/_8%))]",
  "[&_section:has(.benefits-grid)]:bg-transparent",
  "[&_section:has(.benefits-grid)]:lg:[background-color:rgb(255_255_255_/_20%)]",
  "[&_.feature-card]:lg:[--glass-left-rim:rgb(255_255_255_/_62%)]",
  "[&_.benefit-card]:lg:[--glass-left-rim:transparent] [&_.benefit-card]:lg:[--glass-edge:255_255_253] [&_.benefit-card]:lg:[--glass-mid:254_255_249]",
  "[&_.benefit-card]:lg:[--glass-fade:253_255_247]",
  "[&_.stat-item>div:first-child]:[background-color:rgb(255_255_255_/_60%)] [&_.stat-item>div:first-child]:[box-shadow:var(--broiler-glass-halo)]",
  "[&_nav_.rounded-full.border:has(>span+span)]:[background-color:rgb(255_255_255_/_8%)] [&_nav_.rounded-full.border:has(>span+span)]:[border-color:transparent]",
  "[&_nav_.rounded-full.border:has(>span+span)]:[box-shadow:inset_1px_1px_2px_rgb(255_255_255_/_19%),_inset_-1px_-1px_2px_rgb(255_255_255_/_32%)]",
  "[&_footer_[class~='group/pill']]:[box-shadow:var(--broiler-glass-shadow)]",
  "[&_footer_[class~='group/pill']>span:first-child]:[padding:1px]",
  "[&_footer_[class~='group/pill']>span:first-child]:[mask:linear-gradient(#000_0_0)_0px_0px_content-box_exclude,_linear-gradient(#000_0_0)_0px_0px_exclude]",
  "[&_footer_[class~='group/pill']>span:first-child]:opacity-[0.42]",
  "[&_footer_[class~='group/pill']>div]:bg-transparent [&_footer_[class~='group/pill']>div]:[background-image:none]",
  "[&_footer_[class~='group/pill']>div]:[box-shadow:inset_3px_3px_5px_rgb(0_0_0_/_9%),_inset_-2px_-2px_4px_rgb(255_255_255_/_9%)]",
  "[&_footer_[class~='group/pill']>div]:[-webkit-backdrop-filter:blur(50px)] [&_footer_[class~='group/pill']>div]:[backdrop-filter:blur(50px)]",
  "[&_footer_button[aria-label='Back_to_top']]:[background-color:rgb(189_218_116_/_9%)]",
  "[&_footer_button[aria-label='Back_to_top']]:[background-image:linear-gradient(135deg,_rgb(0_0_0_/_5%),_transparent_55%,_rgb(255_255_255_/_18%))]",
  "[&_footer_button[aria-label='Back_to_top']]:[border-color:transparent]",
  "[&_footer_button[aria-label='Back_to_top']]:[box-shadow:var(--broiler-glass-shadow),_inset_-1px_-1px_2px_rgb(255_255_255_/_31%)]",
  "[&_footer_button[aria-label='Back_to_top']]:[-webkit-backdrop-filter:blur(50px)] [&_footer_button[aria-label='Back_to_top']]:[backdrop-filter:blur(50px)]",
  "[&_footer_button[aria-label='Back_to_top']:hover]:[@media(hover:hover)]:[background-color:rgb(255_255_255_/_30%)]",
].join(" ");

export const metadata: Metadata = {
  title: "Ashar Alo Broiler Farming | Agrigate",
  description:
    "Ashar Alo contract farming — risk-free broiler poultry support with chicks, feed, medicine, and market linkage managed by Agrigate.",
};

export default function AsharAloBroilerPage() {
  const { hero, intro, features, supportModel, benefits, testimonials, stats } =
    asharAloContent;

  return (
    <div className={`broiler-page bg-[#F8FBF1] text-[#1A3E29] ${broilerPageClasses}`}>
      <Header />
      <main className="overflow-x-clip [&_h2]:leading-[1.2] lg:[&_h2]:text-[clamp(2.25rem,3.34vw,3rem)] lg:[&_.page-shell]:px-[min(6.6vw,95px)]">
        <ProjectHero
          title={hero.title}
          breadcrumb={hero.breadcrumb}
          bgColor={hero.bgColor}
          animateEntrance={false}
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
      <Footer instantBackToTop />
    </div>
  );
}
