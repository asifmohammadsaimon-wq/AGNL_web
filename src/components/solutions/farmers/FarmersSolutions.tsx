"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { FarmersSolutionItem } from "@/lib/farmers";

const farmersGlassCardClasses = [
  "[background-color:rgb(255_252_255_/_15%)] [-webkit-backdrop-filter:blur(10px)] [backdrop-filter:blur(10px)]",
  "[box-shadow:inset_0_0_0_1px_rgb(255_255_255_/_80%),_inset_7px_7px_16px_-6px_rgb(57_65_46_/_7%),_inset_-10px_-10px_22px_-5px_rgb(255_255_252_/_82%),_10px_12px_24px_-5px_rgb(57_65_46_/_10%)]",
].join(" ");

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface Props {
  title: string;
  items: FarmersSolutionItem[];
}

export default function FarmersSolutions({ title, items }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Don't hide content that was already painted, e.g. on a restored scroll position.
      const viewportHeight = document.documentElement.clientHeight;
      const targets = Array.from(
        section.querySelectorAll<HTMLElement>(".farmers-solutions-heading h2, .farmers-solution-card")
      ).filter((element) => element.getBoundingClientRect().top >= viewportHeight);

      for (const element of targets) {
        gsap.fromTo(
          element,
          { y: 12, opacity: element.matches(".farmers-solution-card") ? 0 : 1 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: element, start: "top bottom", once: true },
          }
        );
      }
    });

    return () => media.revert();
  }, { scope: sectionRef, dependencies: [items], revertOnUpdate: true });

  return (
    <section ref={sectionRef} className="pt-6 md:pt-8 pb-16 md:pb-24 bg-[#F8FBF1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="farmers-solutions-heading mb-8 md:mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-[48px] lg:leading-tight font-normal text-[#1A3E29] pb-4 border-b border-[#D6DEC1]">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-x-8 lg:gap-x-10 md:gap-y-8 lg:gap-y-10">
          {items.map((item) => (
            <div
              key={item.title}
              className={`farmers-solution-card farmers-solutions-static-card farmers-glass-card rounded-[20px] px-5 py-5 flex items-center gap-5 ${farmersGlassCardClasses}`}
            >
              <div className="flex-shrink-0 w-[52px] h-[52px] md:w-[58px] md:h-[58px] flex items-center justify-center">
                <Image
                  src={item.icon}
                  alt=""
                  width={58}
                  height={58}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg md:text-xl font-normal text-[#201D1D] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[#61605D] text-base lg:text-lg leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
