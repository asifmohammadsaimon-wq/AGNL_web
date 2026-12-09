"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { StatItem } from "@/types/ashar-alo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  items: StatItem[];
}

export default function ProjectStats({ items }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".stat-item",
        { y: 30, opacity: 0 },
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

  return (
    <section ref={sectionRef} className="py-12 md:py-16 bg-white">
      <div className="page-shell">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#E2ECBF]">
          {items.map((stat) => (
            <div
              key={stat.label}
              className="stat-item flex flex-col items-center text-center px-4 py-6"
            >
              <div className="w-20 h-20 md:w-28 md:h-28 mb-4 rounded-full bg-[#F7FAF2] flex items-center justify-center">
                <div className="w-12 h-12 md:w-16 md:h-16 relative">
                  <Image
                    src={stat.icon}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="text-3xl md:text-4xl lg:text-[48px] lg:leading-none font-semibold text-[#3D7A36] mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-lg text-[#1A3E29]/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
