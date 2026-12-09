"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { CoreFeatureItem } from "@/types/sustainability";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  items: CoreFeatureItem[];
}

export default function CoreFeatures({ title, items }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".core-feature-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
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

  const wideCard = items.find((item) => item.type === "wide");
  const smallCards = items.filter((item) => item.type === "small");

  const renderWideCard = () => {
    if (!wideCard || wideCard.type !== "wide") return null;

    const card = (
      <div className="core-feature-card h-full bg-white rounded-[20px] border border-[#DFDFDF] overflow-hidden flex flex-col sm:flex-row shadow-sm">
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
          <h3 className="text-xl md:text-2xl font-semibold text-[#1A3E29] mb-4">
            {wideCard.title}
          </h3>
          <p className="text-[#201D1D] leading-relaxed text-sm md:text-base">
            {wideCard.description}
          </p>
        </div>
        <div className="relative w-full sm:w-[42%] min-h-[200px] sm:min-h-[260px] m-3 sm:m-4 rounded-xl overflow-hidden">
          <Image
            src={wideCard.image}
            alt={wideCard.imageAlt}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      </div>
    );

    return wideCard.link ? (
      <Link href={wideCard.link} className="block h-full group">
        {card}
      </Link>
    ) : (
      card
    );
  };

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-[#F9FAF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-[#1A3E29] mb-10 md:mb-14">
          {title}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2.5fr)_minmax(0,1fr)_minmax(0,1fr)] gap-5 md:gap-6">
          {renderWideCard()}

          {smallCards.map((card) => {
              if (card.type !== "small") return null;
              const content = (
                <div
                  className="core-feature-card relative rounded-[20px] p-6 md:p-8 min-h-[220px] lg:min-h-[282px] flex flex-col justify-between group transition-shadow hover:shadow-lg h-full"
                  style={{ backgroundColor: card.bgColor }}
                >
                  <div
                    className="absolute inset-0 opacity-[0.35] pointer-events-none rounded-[20px] overflow-hidden"
                    aria-hidden
                  >
                    <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-white/40" />
                    <div className="absolute -top-6 right-8 w-20 h-20 rounded-full bg-white/30" />
                  </div>
                  <h3 className="text-lg md:text-2xl font-semibold text-[#1A3E29] relative z-10 pr-12 leading-snug">
                    {card.title}
                  </h3>
                  <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-[#1A3E29] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              );

              return card.link ? (
                <Link key={card.title} href={card.link} className="block h-full">
                  {content}
                </Link>
              ) : (
                <div key={card.title}>{content}</div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
