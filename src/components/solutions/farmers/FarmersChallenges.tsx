"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { FarmersChallengeItem } from "@/lib/farmers";

const farmersGlassCardClasses = [
  "[background-color:rgb(255_252_255_/_15%)] [-webkit-backdrop-filter:blur(10px)] [backdrop-filter:blur(10px)]",
  "[box-shadow:inset_0_0_0_1px_rgb(255_255_255_/_80%),_inset_7px_7px_16px_-6px_rgb(57_65_46_/_7%),_inset_-10px_-10px_22px_-5px_rgb(255_255_252_/_82%),_10px_12px_24px_-5px_rgb(57_65_46_/_10%)]",
].join(" ");

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  footnote: string;
  items: FarmersChallengeItem[];
}

// Bolds the figure in the footnote (e.g. "17 million")
function renderFootnote(text: string) {
  return text.split(/(\d[\d,.]*\s+(?:million|billion))/i).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export default function FarmersChallenges({ title, footnote, items }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".farmers-challenges-heading > *",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true },
        }
      );
      gsap.fromTo(
        ".farmers-challenge-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="pt-16 md:pt-24 pb-10 md:pb-14 bg-[#F8FBF1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="farmers-challenges-heading mb-8 md:mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-[48px] lg:leading-tight font-normal text-[#1A3E29] pb-4 border-b border-[#D6DEC1]">
            {title}
          </h2>
          <p className="mt-5 text-[#1A3E29] text-lg md:text-xl lg:text-2xl leading-relaxed font-light">
            {renderFootnote(footnote)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-x-8 lg:gap-x-10 md:gap-y-8 lg:gap-y-10">
          {items.map((item) => (
            <div
              key={item.title}
              className={`farmers-challenge-card farmers-glass-card rounded-[20px] px-5 py-5 flex items-center gap-5 ${farmersGlassCardClasses}`}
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
