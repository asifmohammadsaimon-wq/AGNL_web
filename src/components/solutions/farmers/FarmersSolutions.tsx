"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { FarmersSolutionItem } from "@/lib/farmers";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  items: FarmersSolutionItem[];
}

export default function FarmersSolutions({ title, items }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".farmers-solutions-heading > *",
        { y: 30 },
        {
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true },
        }
      );
      gsap.fromTo(
        ".farmers-solution-card",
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
              className="farmers-solution-card farmers-glass-card rounded-[20px] px-5 py-5 flex items-center gap-5"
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
