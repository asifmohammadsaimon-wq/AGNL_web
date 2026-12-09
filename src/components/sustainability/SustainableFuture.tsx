"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { FutureItem } from "@/types/sustainability";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  items: FutureItem[];
}

export default function SustainableFuture({ title, items }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".future-heading",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".future-divider",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".future-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".future-cards",
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-[#F8F9F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="future-heading text-3xl md:text-4xl lg:text-5xl font-normal text-[#1A3E29] mb-6">
          {title}
        </h2>
        <div className="future-divider h-px bg-gray-200 mb-10 md:mb-14 origin-left" />

        <div className="future-cards grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {items.map((item) => (
            <div
              key={item.title}
              className="future-card bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:scale-[1.02] transition-all duration-300"
            >
              <div className="w-14 h-14 mb-6 relative">
                <Image
                  src={item.icon}
                  alt=""
                  width={56}
                  height={56}
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg font-semibold text-[#1D3C34] mb-3">
                {item.title}
              </h3>
              <p className="text-sm md:text-base text-[#5D6D66] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
