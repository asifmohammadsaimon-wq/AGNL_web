import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import MarketingHero from "@/components/shared/MarketingHero";
import TeamSection from "@/components/team/TeamSection";
import { teamContent } from "@/lib/team";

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
      <main className="min-h-screen bg-[#F8FBF1]">
        <MarketingHero
          title={hero.title}
          breadcrumb={hero.breadcrumb}
          bgColor={hero.bgColor}
        />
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
