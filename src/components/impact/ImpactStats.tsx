"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ImpactContent, ImpactStatItem } from "@/lib/impact";

const agnlImpactStatsBoardClasses = [
  "grid [grid-template-columns:repeat(2,_minmax(0,_1fr))]",
  "isolate max-lg:gap-x-[calc(10*var(--impact-u))] max-lg:[grid-template-areas:'poultry_poultry'_'branches_districts'_'employees_farmers'_'eggs_eggs'_'chickens_chickens'_'angler_angler'_'fish_fish'] max-lg:[grid-template-rows:calc(502.666*var(--impact-u))_calc(203*var(--impact-u))_calc(203*var(--impact-u))_calc(120.868*var(--impact-u))_calc(169*var(--impact-u))_calc(466*var(--impact-u))_calc(277.28*var(--impact-u))]",
  "min-[1024px]:relative min-[1024px]:block min-[1024px]:aspect-[1248/1578] min-[1024px]:[container-type:inline-size] min-[1024px]:[clip-path:inset(-40px_0_-48px_-48px)]",
  "[&>*]:min-[1024px]:absolute [&>*]:min-[1024px]:left-[var(--left)] [&>*]:min-[1024px]:top-[var(--top)] [&>*]:min-[1024px]:w-[var(--width)]",
  "[&>*]:min-[1024px]:h-[var(--height)] [&>*]:min-[1024px]:max-w-none",
].join(" ");

const agnlImpactStatsCardClasses = [
  "relative z-[1] flex min-w-0 flex-col items-center justify-center gap-2 [padding:clamp(14px,_3vw,_26px)] rounded-[24px] text-[#3d7a36] text-center",
  "[background:rgb(248_251_242_/_85%)] [-webkit-backdrop-filter:blur(12px)] [backdrop-filter:blur(45px)]",
  "[box-shadow:inset_0_1px_0_rgb(255_255_255_/_90%),_inset_5px_6px_16px_-7px_rgb(57_65_46_/_13%),_inset_-8px_-10px_18px_-6px_rgb(255_255_255_/_85%),_12px_12px_24px_0_rgb(0_0_0_/_6%)]",
  "max-lg:self-start max-lg:items-start max-lg:gap-[calc(10*var(--impact-u))] max-lg:rounded-[calc(20*var(--impact-u))] max-lg:p-[calc(10*var(--impact-u))] max-lg:text-left max-lg:[background:rgb(255_255_255_/_12%)]",
  "max-lg:h-[calc(183*var(--impact-u))] max-lg:w-[calc(164*var(--impact-u))] max-lg:justify-self-end max-lg:[&:is([data-stat=districts],[data-stat=farmers])]:justify-self-start",
  "max-lg:[&[data-stat=eggs]]:z-[2] max-lg:[&[data-stat=eggs]]:h-[calc(92*var(--impact-u))] max-lg:[&[data-stat=eggs]]:w-[calc(271*var(--impact-u))] max-lg:[&[data-stat=eggs]]:justify-self-start",
  "max-lg:[&[data-stat=chickens]]:h-[calc(129*var(--impact-u))] max-lg:[&[data-stat=chickens]]:w-full",
  "max-lg:[&[data-stat=fish]]:mt-[calc(4*var(--impact-u))] max-lg:[&[data-stat=fish]]:h-[calc(156*var(--impact-u))] max-lg:[&[data-stat=fish]]:w-[calc(271*var(--impact-u))] max-lg:[&[data-stat=fish]]:justify-self-start max-lg:[&[data-stat=fish]]:[background:radial-gradient(ellipse_at_72%_0%,#bdda7440,transparent_70%),#ffffff1f]",
  "min-[1024px]:[&[data-stat='fish']]:grid min-[1024px]:[&[data-stat='fish']]:[grid-template-rows:49%_51%] min-[1024px]:[&[data-stat='fish']]:[justify-content:stretch] min-[1024px]:[&[data-stat='fish']]:gap-0",
  "min-[1024px]:[&[data-stat='fish']]:[padding:0] min-[1024px]:[&[data-stat='fish']]:aspect-[583/345] min-[1024px]:[&[data-stat='fish']]:[container-type:inline-size]",
  "min-[1024px]:[&[data-stat='fish']]:[border-radius:8.23%_/_13.91%]",
  "min-[1024px]:[&[data-stat='fish']]:[background-image:radial-gradient(ellipse_28%_38%_at_88%_18%,_rgb(189_218_116_/_22%),_transparent)]",
  "min-[1024px]:[&[data-stat='fish']_.agnl-impact-stats-value]:text-[15.44cqw]",
  "min-[1024px]:[&[data-stat='fish']_.agnl-impact-stats-label]:text-[6.86cqw] min-[1024px]:[&[data-stat='fish']_.agnl-impact-stats-label]:leading-[1.25]",
  "min-[1024px]:[&[data-stat='fish']_.agnl-impact-stats-label]:whitespace-pre-line",
  "min-[1024px]:gap-[1.6cqw] min-[1024px]:[padding:1.6cqw] min-[1024px]:rounded-[3.85cqw]",
  "[&[data-stat='branches']]:min-[1024px]:flex-row [&[data-stat='branches']]:min-[1024px]:justify-start [&[data-stat='branches']]:min-[1024px]:text-left",
  "[&[data-stat='branches']]:min-[1024px]:gap-[3.2cqw] [&[data-stat='branches']]:min-[1024px]:pl-[5.6cqw]",
  "[&[data-stat='chickens']]:min-[1024px]:flex-row [&[data-stat='chickens']]:min-[1024px]:justify-start [&[data-stat='chickens']]:min-[1024px]:text-left",
  "[&[data-stat='chickens']]:min-[1024px]:gap-[1.25cqw] [&[data-stat='chickens']]:min-[1024px]:pl-[2.8cqw]",
  "[&[data-stat='eggs']_.agnl-impact-stats-label]:min-[1024px]:absolute [&[data-stat='eggs']_.agnl-impact-stats-label]:min-[1024px]:w-px",
  "[&[data-stat='eggs']_.agnl-impact-stats-label]:min-[1024px]:h-px [&[data-stat='eggs']_.agnl-impact-stats-label]:min-[1024px]:overflow-hidden",
  "[&[data-stat='eggs']_.agnl-impact-stats-label]:min-[1024px]:[clip-path:inset(50%)]",
].join(" ");

const agnlImpactStatsValueClasses = [
  "font-semibold leading-[1.05] whitespace-nowrap max-lg:text-[calc(60*var(--impact-u))] max-lg:leading-[1.2] max-lg:font-bold",
  "min-[1024px]:text-[7.2cqw]",
].join(" ");

const agnlImpactStatsLabelClasses = [
  "font-light leading-[1.3] max-lg:text-[calc(18*var(--impact-u))] max-lg:leading-[1.5] max-lg:font-normal max-lg:whitespace-normal",
  "min-[1024px]:text-[3.2cqw] min-[1024px]:whitespace-pre-line",
].join(" ");

const agnlImpactStatsPinClasses = [
  "w-12 h-auto max-lg:size-[calc(45*var(--impact-u))]",
  "min-[1024px]:w-[13.3cqw]",
].join(" ");

const agnlImpactStatsHenIconClasses = [
  "w-10 h-auto max-lg:absolute max-lg:top-[calc(-120.737*var(--impact-u))] max-lg:right-[calc(2.38*var(--impact-u))] max-lg:w-[calc(89.62*var(--impact-u))]",
  "min-[1024px]:absolute min-[1024px]:left-[-22.55%] min-[1024px]:top-[26.4%] min-[1024px]:w-[24.85%]",
].join(" ");

const agnlImpactStatsPortraitClasses = "z-[2] [width:min(100%,_280px)] self-end justify-self-center max-lg:self-start max-lg:justify-self-start max-lg:max-w-none";

const agnlImpactStatsFishArtClasses = [
  "relative self-center w-full max-w-[260px] aspect-[341/356]",
  "max-lg:z-[2] max-lg:h-full max-lg:max-w-none max-lg:self-start max-lg:aspect-auto max-lg:pointer-events-none",
].join(" ");

const agnlImpactStatsLightFishClasses = "absolute h-auto top-0 left-0 w-[85.63%]";

const agnlImpactStatsDarkFishClasses = "absolute h-auto right-0 bottom-0 w-[53.08%]";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Coordinates on the reference's 1248 × 1578 desktop canvas; small screens use named grid areas.
function placement(area: string, x: number, y: number, w: number, h: number): CSSProperties {
  return {
    gridArea: area,
    "--left": `${x / 1248 * 100}%`,
    "--top": `${y / 1578 * 100}%`,
    "--width": `${w / 1248 * 100}%`,
    "--height": `${h / 1578 * 100}%`,
  } as CSSProperties;
}

const cards: Record<ImpactStatItem["id"], CSSProperties> = {
  districts: placement("districts", 0, 2, 343, 409),
  branches: placement("branches", 383, 2, 896, 175),
  employees: placement("employees", 2, 475, 341, 355),
  farmers: placement("farmers", 383, 314, 342, 415),
  eggs: placement("eggs", 0, 902, 490, 189),
  chickens: placement("chickens", 596, 866, 652, 235),
  fish: placement("fish", 459, 1186, 583, 345),
};

function StatCard({ item, children }: { item: ImpactStatItem; children?: ReactNode }) {
  return (
    <div className={`impact-stat-card agnl-impact-stats-card ${agnlImpactStatsCardClasses}`} data-stat={item.id} style={cards[item.id]}>
      {children}
      <p className={`agnl-impact-stats-value ${agnlImpactStatsValueClasses}`}>{item.value}</p>
      <p className={`agnl-impact-stats-label ${agnlImpactStatsLabelClasses} ${item.id === "eggs" ? "max-lg:sr-only" : item.id === "farmers" ? "max-lg:tracking-[-0.03em]" : ""}`}>{item.label}</p>
    </div>
  );
}

export default function ImpactStats({
  chickenPortrait, chickenPortraitAlt, fishPortrait, fishPortraitAlt,
  chickenIcon, fishIcon, lightFishIcon, locationIcon, items,
}: ImpactContent["stats"]) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".impact-stat-card, .impact-stats-photo",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} aria-label="Impact at a glance" className="pt-10 lg:pt-20">
      <div className="page-shell max-lg:mx-auto max-lg:w-[calc(100%_-_30px)] max-lg:max-w-[480px] max-lg:px-0 max-lg:[container-type:inline-size]">
        <div className={`agnl-impact-stats-board ${agnlImpactStatsBoardClasses} max-lg:[--impact-u:calc(100cqw/345)]`}>
          {items.map((item) => (
            <StatCard key={item.id} item={item}>
              {item.id === "districts" && (
                <Image src={locationIcon} alt="" width={166} height={166} className={`agnl-impact-stats-pin ${agnlImpactStatsPinClasses}`} />
              )}
              {item.id === "chickens" && (
                <Image src={chickenIcon} alt="" width={162} height={182} className={`agnl-impact-stats-hen-icon ${agnlImpactStatsHenIconClasses}`} />
              )}
            </StatCard>
          ))}
          <div className={`impact-stats-photo agnl-impact-stats-portrait ${agnlImpactStatsPortraitClasses} max-lg:w-[calc(343*var(--impact-u))] max-lg:h-[calc(462.666*var(--impact-u))] max-lg:[&_img]:object-fill`} style={placement("poultry", 743, 131, 500, 674)}>
            <Image src={chickenPortrait} alt={chickenPortraitAlt} width={1028} height={1385}
              sizes="(min-width: 1024px) 35vw, (min-width: 510px) 480px, calc(100vw - 30px)" className="h-full w-full object-contain object-bottom" />
          </div>
          <div className={`impact-stats-photo agnl-impact-stats-portrait ${agnlImpactStatsPortraitClasses} max-lg:w-[calc(343.658*var(--impact-u))] max-lg:h-[calc(415.28*var(--impact-u))] max-lg:[&_img]:object-fill`} style={placement("angler", 9, 1059, 450, 519)}>
            <Image src={fishPortrait} alt={fishPortraitAlt} width={450} height={519}
              sizes="(min-width: 1024px) 32vw, (min-width: 510px) 480px, calc(100vw - 30px)" className="h-full w-full object-contain object-bottom" />
          </div>
          <div aria-hidden="true" className={`impact-stats-photo agnl-impact-stats-fish-art ${agnlImpactStatsFishArtClasses}`} style={placement("fish", 907, 1202, 341, 356)}>
            <Image src={lightFishIcon} alt="" width={292} height={132} className={`agnl-impact-stats-light-fish ${agnlImpactStatsLightFishClasses} max-lg:top-0 max-lg:left-[30%] max-lg:w-[40.65%] max-lg:[clip-path:inset(0_0_calc(100%_-_5*var(--impact-u))_0)]`} />
            <Image src={lightFishIcon} alt="" width={292} height={132} className="absolute right-0 bottom-0 h-[55.42%] w-[59.96%] origin-bottom -scale-x-100 scale-y-[1.65] object-contain object-bottom contrast-[1.45] saturate-[1.5] brightness-[.46] lg:hidden" />
            <Image src={fishIcon} alt="" width={181} height={209} className={`agnl-impact-stats-dark-fish ${agnlImpactStatsDarkFishClasses} max-lg:hidden`} />
          </div>
        </div>
      </div>
    </section>
  );
}
