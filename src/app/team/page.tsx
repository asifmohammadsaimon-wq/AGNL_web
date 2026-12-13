import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import MarketingHero from "@/components/shared/MarketingHero";
import TeamSection from "@/components/team/TeamSection";
import { teamContent } from "@/lib/team";
import styles from "./team.module.css";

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
      <main className={styles.page}>
        <div className={styles.hero}>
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
