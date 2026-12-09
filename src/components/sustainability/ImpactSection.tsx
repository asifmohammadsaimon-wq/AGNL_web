"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ImpactAccordion } from "@/types/sustainability";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  image: string;
  imageAlt: string;
  accordions: ImpactAccordion[];
}

export default function ImpactSection({ title, image, imageAlt, accordions }: Props) {
  const defaultId =
    accordions.find((a) => a.defaultOpen)?.id ?? accordions[0]?.id ?? "";
  const [activeId, setActiveId] = useState(defaultId);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useGSAP(
    () => {
      gsap.fromTo(
        ".impact-col",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const toggleAccordion = (id: string) => {
    const prevId = activeId;
    const nextId = activeId === id ? "" : id;

    if (prevId && contentRefs.current[prevId]) {
      gsap.to(contentRefs.current[prevId], {
        height: 0,
        opacity: 0,
        duration: 0.35,
        ease: "power2.inOut",
      });
    }

    if (nextId && contentRefs.current[nextId]) {
      const el = contentRefs.current[nextId];
      gsap.set(el, { height: "auto", opacity: 1 });
      const height = el.scrollHeight;
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        { height, opacity: 1, duration: 0.4, ease: "power2.out" }
      );

      const points = el.querySelectorAll(".impact-point");
      gsap.from(points, {
        x: -12,
        opacity: 0,
        duration: 0.3,
        stagger: 0.08,
        delay: 0.15,
        ease: "power2.out",
      });
    }

    setActiveId(nextId);
  };

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-[#F9FAF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-[#1A3E29] mb-10 md:mb-14">
          {title}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div className="impact-col space-y-3">
            {accordions.map((item) => {
              const isOpen = activeId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-lg overflow-hidden transition-colors border ${
                    isOpen
                      ? "bg-white/80 border-[#DFDFDF]"
                      : "bg-white/60 border-[#201D1D]/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full flex items-center justify-between px-4 py-4 md:px-5 md:py-5 text-left"
                  >
                    <span className="text-lg md:text-2xl font-medium text-[#1A3E29]">
                      {item.title}
                    </span>
                    {isOpen ? (
                      <ChevronDown className="w-5 h-5 text-[#8E8E8E] flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-[#8E8E8E] flex-shrink-0" />
                    )}
                  </button>

                  <div
                    ref={(el) => {
                      contentRefs.current[item.id] = el;
                    }}
                    className="overflow-hidden"
                    style={{
                      height: item.defaultOpen ? "auto" : 0,
                      opacity: item.defaultOpen ? 1 : 0,
                    }}
                  >
                    <ul className="px-4 pb-5 md:px-5 md:pb-6 space-y-3">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="impact-point text-base md:text-xl font-light text-[#201D1D] leading-relaxed"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="impact-col relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.1)]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
