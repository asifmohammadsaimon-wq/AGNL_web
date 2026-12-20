import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import MarketingHero from "@/components/shared/MarketingHero";
import TeamSection from "@/components/team/TeamSection";
import { teamContent } from "@/lib/team";

const agnlTeamPageClasses = [
  "[background:#f8fbf1]",
  "[body:has(&)_nav.fixed>div:first-child]:bg-[#1a3e29]",
  "[body:has(&)_a[aria-label='Chat_on_WhatsApp']]:hidden",
].join(" ");

const agnlTeamHeroClasses = [
  "[&>section]:grid [&>section]:[align-content:center] [&>section]:[margin:0] [&>section]:min-h-[292px] [&>section]:[padding:79px_0_0]",
  "[&_h1]:mb-2",
  "[&_nav]:text-[18px]",
  "[&>section]:[@media(max-width:767px)]:min-h-[228px] [&>section]:[@media(max-width:767px)]:pt-18",
  "[&_nav]:[@media(max-width:767px)]:text-[16px]",
].join(" ");

export const metadata: Metadata = {
  title: "Our Team | Agrigate Network Limited",
  description:
    "Meet the leadership and team behind Agrigate Network Limited — directors, advisors, and heads of department driving agricultural innovation in Bangladesh.",
};

export default function TeamPage() {
  const { hero, tabs, directors, advisors, generalManagers, hod } = teamContent;

  return (
    <>
      <Header />
      <main className={`agnl-team-page ${agnlTeamPageClasses}`}>
        <div className={`agnl-team-hero ${agnlTeamHeroClasses}`}>
          <MarketingHero
            title={hero.title}
            breadcrumb={hero.breadcrumb}
            bgColor={hero.bgColor}
          />
        </div>
        <TeamSection
          tabs={tabs}
          directors={directors}
          advisors={advisors}
          generalManagers={generalManagers}
          hod={hod}
        />
      </main>
      <Footer />
    </>
  );
}
