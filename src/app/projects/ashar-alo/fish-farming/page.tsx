import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  FishFarmingBenefits,
  FishFarmingHero,
  FishFarmingIntro,
  FishFarmingLanguageMenu,
  FishFarmingStats,
  FishFarmingSupport,
  FishFarmingTestimonials,
} from "@/components/projects/ashar-alo/FishFarmingSections";
import { fishFarmingContent } from "@/lib/ashar-alo-fish";

// Keep shared header and footer overrides local to this route.
const fishPageClasses = [
  "[&_*:not([data-support-model],[data-support-model]_*)]:animate-none! [&_*:not([data-support-model],[data-support-model]_*)]:transition-none! [&_*:not([data-support-model],[data-support-model]_*)::before]:animate-none! [&_*:not([data-support-model],[data-support-model]_*)::before]:transition-none! [&_*:not([data-support-model],[data-support-model]_*)::after]:animate-none! [&_*:not([data-support-model],[data-support-model]_*)::after]:transition-none!",
  "[&>nav_a:hover_svg]:[translate:none]! [&>footer_a>span.pointer-events-none]:scale-50!",
  "overflow-x-clip bg-[#f8fbf1] text-[#1a3e29] [--fish-gutter:15px] min-[1024px]:[--fish-gutter:clamp(15px,6.667vw,96px)]",
  "[&>nav>div:first-child]:bg-[#1a3e29] [@media(max-width:1023px)]:[&>nav]:w-full [@media(max-width:1023px)]:[&>nav>div:nth-child(2)]:min-h-[65px]",
  "[@media(max-width:1023px)]:[&>nav>.page-shell]:w-full [@media(max-width:1023px)]:[&>nav>.page-shell]:px-[15px] min-[1024px]:[&>nav>.page-shell]:w-[min(100%-2*var(--fish-gutter),1248px)] min-[1024px]:[&>nav>.page-shell]:px-0",
  "[@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child]:relative [@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child]:h-[65px] [@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child]:min-h-0 [@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child]:justify-center",
  "[@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child>div:last-child]:pointer-events-none [@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child>div:last-child]:absolute [@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child>div:last-child]:inset-0 [@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child>div:last-child]:justify-between",
  "[@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child>div:last-child>button]:pointer-events-auto [@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child>div:last-child>button]:-order-1 [@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child>div:last-child>button]:p-[5px]",
  "[@media(max-width:1023px)]:[&>nav>.page-shell>div:first-child>div:last-child>div:first-child]:hidden min-[1024px]:[&>nav>.page-shell>div:first-child>div:last-child>div:first-child]:gap-2.5 min-[1024px]:[&>nav>.page-shell>div:first-child>div:last-child>div:first-child]:bg-[#ffffff14] min-[1024px]:[&>nav>.page-shell>div:first-child>div:last-child>div:first-child]:p-2 min-[1024px]:[&>nav>.page-shell>div:first-child>div:last-child>div:first-child>span:first-child]:bg-[#bdda74]",
  "[&>footer>.page-shell>div>a]:h-[53px] [&>footer>.page-shell>div>a]:w-[212px]",
  "[@media(max-width:1023px)]:[&>footer>.page-shell]:w-[min(100%-44px,420px)] [@media(max-width:1023px)]:[&>footer>.page-shell]:px-0 [@media(max-width:1023px)]:[&>footer>.page-shell]:py-[18px] min-[1024px]:[&>footer>.page-shell]:w-[min(100%-60px,1312px)] min-[1024px]:[&>footer>.page-shell]:px-0 min-[1024px]:[&>footer>.page-shell]:py-7",
  "[@media(max-width:1023px)]:[&>footer>.page-shell>div]:min-h-[602px] [@media(max-width:1023px)]:[&>footer>.page-shell>div]:gap-10 min-[1024px]:[&>footer>.page-shell>div]:min-h-[218px]",
  "[@media(max-width:1023px)]:[&>footer>.page-shell>div>div]:relative [@media(max-width:1023px)]:[&>footer>.page-shell>div>div]:flex-1 [@media(max-width:1023px)]:[&>footer>.page-shell>div>div]:gap-5",
  "[@media(max-width:1023px)]:[&>footer_nav]:mr-auto [@media(max-width:1023px)]:[&>footer_nav]:grid [@media(max-width:1023px)]:[&>footer_nav]:min-h-[108px] [@media(max-width:1023px)]:[&>footer_nav]:w-[68%] [@media(max-width:1023px)]:[&>footer_nav]:grid-flow-col [@media(max-width:1023px)]:[&>footer_nav]:[grid-template:repeat(3,auto)/repeat(2,minmax(0,1fr))] [@media(max-width:1023px)]:[&>footer_nav]:content-start [@media(max-width:1023px)]:[&>footer_nav]:justify-items-start [@media(max-width:1023px)]:[&>footer_nav]:gap-x-2.5 [@media(max-width:1023px)]:[&>footer_nav]:gap-y-4 [@media(max-width:1023px)]:[&>footer_nav_a]:text-[14px] [@media(max-width:1023px)]:[&>footer_nav+div]:my-3",
  "[@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(2)]:hidden",
  "[@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(3)]:grid [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(3)]:grid-cols-2 [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(3)]:justify-items-center [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(3)]:gap-x-2 [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(3)]:gap-y-4",
  "[@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(3)>*]:flex-col [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(3)>*]:items-center [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(3)>*]:text-[14px] [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(3)>*]:[overflow-wrap:anywhere] [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:nth-child(3)>div]:col-span-full",
  "[@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child]:static [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child]:mt-auto [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child]:grid [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child]:min-h-[106px] [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child]:grid-cols-[1fr_auto] [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child]:items-end [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child]:gap-3 [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child]:[border-top:1px_solid_#fff8]",
  "[@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child>div:first-child]:absolute [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child>div:first-child]:top-0 [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child>div:first-child]:right-0 [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child>div:first-child]:grid [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child>div:first-child]:gap-4 [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child>div:first-child>a]:text-[14px]",
  "[@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child>p]:text-left [@media(max-width:1023px)]:[&>footer>.page-shell>div>div>div:last-child>p]:text-[11px]",
].join(" ");

export const metadata: Metadata = {
  title: "Ashar Alo Fish Farming | Agrigate",
  description:
    "Ashar Alo contract fish farming - risk-free aquaculture support with feed, medicine, specialist guidance, and market linkage managed by Agrigate.",
};

export default function AsharAloFishFarmingPage() {
  const { hero, intro, features, supportModel, benefits, testimonials, stats } = fishFarmingContent;

  return (
    <div className={fishPageClasses}>
      <Header />
      <FishFarmingLanguageMenu />
      <main className="pt-[65px] min-[1024px]:pt-[79px]">
        <FishFarmingHero hero={hero} />
        <div className="grid gap-10 py-10 min-[1024px]:gap-[90px] min-[1024px]:pt-0 min-[1024px]:pb-[90px]">
          <FishFarmingIntro intro={intro} features={features} />
          <FishFarmingSupport support={supportModel} />
          <FishFarmingBenefits benefits={benefits} />
          <FishFarmingTestimonials testimonials={testimonials} />
          <FishFarmingStats stats={stats} />
        </div>
      </main>
      <Footer instantBackToTop />
    </div>
  );
}
