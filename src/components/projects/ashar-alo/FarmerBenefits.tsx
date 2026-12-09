"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { BenefitItem } from "@/types/ashar-alo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  subtitle: string;
  graphic?: string;
  graphicAlt?: string;
  items: BenefitItem[];
}

export default function FarmerBenefits({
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
    <section ref={sectionRef} className="py-12 md:py-16 bg-white">
      <div className="page-shell">
        <div className="mb-10 md:mb-12">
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
            hasGraphic ? "lg:grid-cols-2 lg:gap-12 items-center" : "sm:grid-cols-2"
          }`}
        >
          <div
            className={
              hasGraphic
                ? "grid grid-cols-1 sm:grid-cols-2 gap-5"
                : "contents sm:grid sm:grid-cols-2 sm:gap-6"
            }
          >
            {items.map((item) => (
              <div
                key={item.title}
                className="benefit-card text-center px-2 py-2"
              >
                <div className="mx-auto mb-4 w-[90px] h-[90px] relative">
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
                <h3 className="font-normal text-[#1A3E29] mb-2 text-lg leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-[#1A3E29]/60 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {hasGraphic && graphic && (
            <div className="benefits-graphic relative w-full max-w-[562px] mx-auto aspect-[562/609]">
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
