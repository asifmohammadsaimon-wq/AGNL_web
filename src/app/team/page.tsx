import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import TeamSection from "@/components/team/TeamSection";
import { teamContent } from "@/lib/team";

const agnlTeamPageClasses = [
  "bg-[#f8fbf1]",
  "[body:has(&)_nav.fixed>div:first-child]:bg-[#1a3e29]",
  "max-md:[body:has(&)_nav.fixed>div:has(>div>button[aria-controls=agrigate-app-mobile-nav])>div:first-child]:h-[65.283px]",
  "lg:[body:has(&)_nav.fixed>.page-shell>div>div:nth-child(2)]:gap-[clamp(32px,3.35vw,48px)] lg:[body:has(&)_nav.fixed>.page-shell>div>div:nth-child(2)>*]:font-medium",
  "lg:[body:has(&)_nav.fixed>.page-shell>div>div:last-child>div]:h-12 lg:[body:has(&)_nav.fixed>.page-shell>div>div:last-child>div]:w-[179px] lg:[body:has(&)_nav.fixed>.page-shell>div>div:last-child>div]:justify-around lg:[body:has(&)_nav.fixed>.page-shell>div>div:last-child>div]:bg-white/8",
  "[body:has(&)_a[aria-label='Chat_on_WhatsApp']]:hidden",
  "xl:[body:has(&)_footer>.page-shell]:grid xl:[body:has(&)_footer>.page-shell]:min-h-[274px] xl:[body:has(&)_footer>.page-shell]:content-center xl:[body:has(&)_footer>.page-shell]:max-w-[1440px] xl:[body:has(&)_footer>.page-shell]:px-16 xl:[body:has(&)_footer>.page-shell]:py-[27.61px]",
  "xl:[body:has(&)_footer>.page-shell>div]:gap-[65px] xl:[body:has(&)_footer>.page-shell>div>a]:h-[53px] xl:[body:has(&)_footer>.page-shell>div>a]:w-[230px]",
].join(" ");

export const metadata: Metadata = {
  title: "Our Team | Agrigate Network Limited",
  description:
    "Meet the leadership and team behind Agrigate Network Limited - directors, advisors, and heads of department driving agricultural innovation in Bangladesh.",
};

export default function TeamPage() {
  const { hero, tabs, directors, advisors, generalManagers, hod } = teamContent;

  return (
    <>
      <Header appMobile />
      <main className={`agnl-team-page ${agnlTeamPageClasses}`}>
        <div className="pt-[65.283px] md:pt-[79px]">
          <section className="grid h-[147px] content-center justify-items-center gap-2 text-[#1a3e29] md:h-[213px]" style={{ backgroundColor: hero.bgColor }}>
            <h1 className="text-[24px] leading-[1.5] font-semibold md:text-[48px] md:leading-[1.2]">{hero.title}</h1>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[16px] leading-[1.5] text-[#1a3e29]/80 md:text-[18px]">
              {hero.breadcrumb.map((item, index) => (
                <span key={item.label} className="flex items-center gap-1">
                  {item.href ? <Link href={item.href} className="hover:underline">{item.label}</Link> : <span aria-current="page">{item.label}</span>}
                  {index < hero.breadcrumb.length - 1 && <ChevronRight className="size-6 text-[#1a3e29]" aria-hidden="true" />}
                </span>
              ))}
            </nav>
          </section>
        </div>
        <TeamSection tabs={tabs} directors={directors} advisors={advisors} generalManagers={generalManagers} hod={hod} />
      </main>
      <Footer appMobile />
    </>
  );
}
