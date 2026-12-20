"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ImpactContent, ImpactStatItem } from "@/lib/impact";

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
    <div className="impact-stat-card agnl-impact-stats-card" data-stat={item.id} style={cards[item.id]}>
      {children}
      <p className="agnl-impact-stats-value">{item.value}</p>
      <p className="agnl-impact-stats-label">{item.label}</p>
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
      <div className="page-shell">
        <div className="agnl-impact-stats-board">
          {items.map((item) => (
            <StatCard key={item.id} item={item}>
              {item.id === "districts" && (
                <Image src={locationIcon} alt="" width={166} height={166} className="agnl-impact-stats-pin" />
              )}
              {item.id === "chickens" && (
                <Image src={chickenIcon} alt="" width={162} height={182} className="agnl-impact-stats-hen-icon" />
              )}
            </StatCard>
          ))}
          <div className="impact-stats-photo agnl-impact-stats-portrait" style={placement("poultry", 743, 131, 500, 674)}>
            <Image src={chickenPortrait} alt={chickenPortraitAlt} width={1028} height={1385}
              sizes="(min-width: 1024px) 35vw, 280px" className="h-full w-full object-contain object-bottom" />
          </div>
          <div className="impact-stats-photo agnl-impact-stats-portrait" style={placement("angler", 9, 1059, 450, 519)}>
            <Image src={fishPortrait} alt={fishPortraitAlt} width={450} height={519}
              sizes="(min-width: 1024px) 32vw, 280px" className="h-full w-full object-contain object-bottom" />
          </div>
          <div aria-hidden="true" className="impact-stats-photo agnl-impact-stats-fish-art" style={placement("fish", 907, 1202, 341, 356)}>
            <Image src={lightFishIcon} alt="" width={292} height={132} className="agnl-impact-stats-light-fish" />
            <Image src={fishIcon} alt="" width={181} height={209} className="agnl-impact-stats-dark-fish" />
          </div>
        </div>
      </div>
    </section>
  );
}
