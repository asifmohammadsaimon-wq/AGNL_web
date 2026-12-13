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
      <main className="min-h-screen bg-[#F8FBF1]">
        <div className="md:[&>section]:flex md:[&>section]:min-h-[292px] md:[&>section]:items-center md:[&>section]:pt-[79px] md:[&>section]:pb-0">
          <ProjectHero
            title={hero.title}
            breadcrumb={hero.breadcrumb}
            bgColor={hero.bgColor}
          />
        </div>
        <ImpactStats
          chickenPortrait={stats.chickenPortrait}
          chickenPortraitAlt={stats.chickenPortraitAlt}
          fishPortrait={stats.fishPortrait}
          fishPortraitAlt={stats.fishPortraitAlt}
          chickenIcon={stats.chickenIcon}
          fishIcon={stats.fishIcon}
          lightFishIcon={stats.lightFishIcon}
          locationIcon={stats.locationIcon}
          items={stats.items}
        />
        <ImpactMap
          title={map.title}
          description={map.description}
          embedSrc={map.embedSrc}
          embedTitle={map.embedTitle}
          mapLinkLabel={map.mapLinkLabel}
          mapLinkHref={map.mapLinkHref}
        />
        <ImpactStories title={stories.title} items={stories.items} />
      </main>
      <Footer />
    </>
  );
}
