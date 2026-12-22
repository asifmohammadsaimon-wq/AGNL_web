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
      <Header appMobile />
      <main className="min-h-screen bg-[#F8FBF1] max-md:[body:has(&)_nav.fixed>div:has(>div>button[aria-controls=agrigate-app-mobile-nav])>div:first-child]:h-[65.283px] max-lg:[body:has(&)_a[aria-label='Chat_on_WhatsApp']]:hidden">
        <div className="max-lg:[&>section]:grid max-lg:[&>section]:min-h-[212.283px] max-lg:[&>section]:content-center max-lg:[&>section]:pt-[65.283px] max-lg:[&>section]:pb-0 max-lg:[&_h1]:mb-2 max-lg:[&_h1]:text-[24px] max-lg:[&_h1]:leading-[36px] max-lg:[&_nav]:text-[16px] max-lg:[&_nav_span]:text-[16px] max-lg:[&_nav_span]:leading-6 md:max-lg:[&>section]:min-h-[226px] md:max-lg:[&>section]:pt-[79px] lg:[&>section]:flex lg:[&>section]:min-h-[292px] lg:[&>section]:items-center lg:[&>section]:pt-[79px] lg:[&>section]:pb-0">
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
      <Footer appMobile />
    </>
  );
}
