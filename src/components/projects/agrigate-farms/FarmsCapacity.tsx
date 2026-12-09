"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { CapacityItem } from "@/lib/agrigate-farms";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  items: CapacityItem[];
}

export default function FarmsCapacity({
  title,
  description,
  image,
  imageAlt,
  items,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".capacity-header > *",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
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
        ".capacity-image",
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".capacity-grid",
            start: "top 80%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".capacity-stat",
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".capacity-grid",
            start: "top 75%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-[#F9FAF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="capacity-header text-center max-w-4xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-[#1A3E29] mb-4">
            {title}
          </h2>
          <p className="text-[#000000]/70 leading-relaxed text-base md:text-xl">
            {description}
          </p>
        </div>

        <div className="capacity-grid grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="capacity-image relative w-full max-w-lg mx-auto aspect-square">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 80vw, 500px"
            />
          </div>

          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.number}
                className="capacity-stat flex items-center gap-5 bg-white/75 backdrop-blur-sm rounded-[20px] p-5 border border-white/60"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#3D7A36] flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {item.number}
                  </span>
                </div>
                <div>
                  <p className="text-[#000000]/80 text-base md:text-xl">
                    {item.label}
                  </p>
                  <p className="text-2xl md:text-[32px] font-medium text-[#000000] leading-tight">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
