"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { SdgItem } from "@/types/sustainability";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  items: SdgItem[];
}

export default function SdgGoals({ title, items }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".sdg-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const leftColumn = items.filter((_, i) => i % 2 === 0);
  const rightColumn = items.filter((_, i) => i % 2 === 1);

  const SdgCard = ({ item }: { item: SdgItem }) => (
    <div className="sdg-card bg-white rounded-2xl p-5 md:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.06)] flex gap-4 md:gap-5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.1)] hover:scale-[1.02] transition-all duration-300">
      <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 relative rounded-lg overflow-hidden">
        <Image
          src={item.icon}
          alt={item.title}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-lg md:text-2xl font-medium text-[#1A3E29] mb-2">
          {item.title}
        </h3>
        <p className="text-sm md:text-base text-[#201D1D] leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-[#F9FAF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-[#1A3E29] mb-10 md:mb-14">
          {title}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
          <div className="space-y-5 md:space-y-6">
            {leftColumn.map((item) => (
              <SdgCard key={item.number} item={item} />
            ))}
          </div>
          <div className="space-y-5 md:space-y-6">
            {rightColumn.map((item) => (
              <SdgCard key={item.number} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
