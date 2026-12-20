"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { BenefitItem } from "@/types/ashar-alo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  puzzleCallouts?: boolean;
  title: string;
  subtitle: string;
  graphic?: string;
  graphicAlt?: string;
  items: BenefitItem[];
}

export default function FarmerBenefits({
  puzzleCallouts = false,
  title,
  subtitle,
  graphic,
  graphicAlt,
  items,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const hasGraphic = Boolean(graphic);

  useGSAP(
    () => {
      gsap.fromTo(
        ".benefit-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".benefits-grid",
            start: "top 80%",
            once: true,
          },
        }
      );
      if (hasGraphic) {
        gsap.fromTo(
          ".benefits-graphic",
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: ".benefits-grid",
              start: "top 75%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className={puzzleCallouts ? "bg-[#F9FCF4] py-8" : "py-12 md:py-16 bg-white"}>
      <div className="page-shell">
        <div className={puzzleCallouts ? "mb-4" : "mb-10 md:mb-12"}>
          <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-normal leading-[1.5] text-[#1A3E29] mb-5">
            {title}
          </h2>
          <div className="flex items-center gap-3">
            <p className="shrink-0 text-[#869B52] text-lg md:text-xl leading-[1.5]">
              {subtitle}
            </p>
            <span className="h-px flex-1 bg-[#869B52]/40" />
          </div>
        </div>

        <div
          className={`benefits-grid grid grid-cols-1 gap-8 ${
            puzzleCallouts ? "lg:grid-cols-[1.1fr_1fr] items-center" : hasGraphic ? "lg:grid-cols-2 lg:gap-12 items-center" : "sm:grid-cols-2"
          }`}
        >
          <div
            className={
              puzzleCallouts
                ? "grid sm:grid-cols-2 gap-x-5 gap-y-20 pt-14 lg:gap-y-24"
                : hasGraphic
                ? "grid grid-cols-1 sm:grid-cols-2 gap-5"
                : "contents sm:grid sm:grid-cols-2 sm:gap-6"
            }
          >
            {items.map((item) => (
              <div
                key={item.title}
                className={`benefit-card text-center ${puzzleCallouts ? "relative rounded-[22px] bg-gradient-to-br from-[#F6F9F0] to-[#FEFFF9] px-4 pb-5 pt-11 shadow-[4px_7px_20px_#1a3e2924] flex flex-col items-center justify-center" : "px-2 py-2"}`}
              >
                <div className={`w-[90px] h-[90px] ${puzzleCallouts ? "absolute left-1/2 -translate-x-1/2 -top-[60px] overflow-hidden rounded-full" : "relative mx-auto mb-4"}`}>
                  {item.icon ? (
                    <Image
                      src={item.icon}
                      alt=""
                      width={90}
                      height={90}
                      className="object-contain"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-[#5E8B2F] flex items-center justify-center text-white text-2xl font-bold">
                      #
                    </div>
                  )}
                </div>
                <h3 className="font-normal text-[#1A3E29] mb-2 text-lg leading-snug in-[.broiler-page]:max-w-[14em] in-[.broiler-page]:text-balance in-[.broiler-page]:mb-4">
                  {item.title}
                </h3>
                <p className={puzzleCallouts ? "text-sm leading-normal text-[#516c58] font-light" : "text-sm md:text-base text-[#1A3E29]/60 leading-relaxed"}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {hasGraphic && graphic && (
            <div className={`benefits-graphic relative w-full mx-auto ${puzzleCallouts ? "max-w-[585px] aspect-[1170/1260]" : "max-w-[562px] aspect-[562/609]"}`}>
              <Image
                src={graphic}
                alt={graphicAlt ?? ""}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 562px"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
