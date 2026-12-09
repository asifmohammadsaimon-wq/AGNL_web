import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import ProjectHero from "@/components/projects/ashar-alo/ProjectHero";
import ImpactStats from "@/components/impact/ImpactStats";
import ImpactMap from "@/components/impact/ImpactMap";
import ImpactStories from "@/components/impact/ImpactStories";
import { impactContent } from "@/lib/impact";

export const metadata: Metadata = {
  title: "Impact & Reach | Agrigate",
  description:
    "Explore Agrigate's nationwide impact — fish, poultry, and egg supply across 26+ districts, supporting 25k+ farmers with tech-enabled traceability.",
};

export default function ImpactPage() {
  const { hero, stats, map, stories } = impactContent;

  return (
    <>
      <Header />
      <main className="bg-[#F9FAF5] min-h-screen">
        <ProjectHero
          title={hero.title}
          breadcrumb={hero.breadcrumb}
          bgColor={hero.bgColor}
        />
        <ImpactStats
          chickenPortrait={stats.chickenPortrait}
          chickenPortraitAlt={stats.chickenPortraitAlt}
          fishPortrait={stats.fishPortrait}
          fishPortraitAlt={stats.fishPortraitAlt}
          chickenIcon={stats.chickenIcon}
          fishIcon={stats.fishIcon}
          locationIcon={stats.locationIcon}
          items={stats.items}
        />
        <ImpactMap
          title={map.title}
          description={map.description}
          image={map.image}
          imageAlt={map.imageAlt}
          mapLinkLabel={map.mapLinkLabel}
          mapLinkHref={map.mapLinkHref}
        />
        <ImpactStories title={stories.title} items={stories.items} />
      </main>
      <Footer />
    </>
  );
}
