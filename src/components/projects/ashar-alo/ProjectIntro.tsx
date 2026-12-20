"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ProjectFeature } from "@/types/ashar-alo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  cutout?: boolean;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  features: ProjectFeature[];
}

export default function ProjectIntro({
  cutout = false,
  title,
  subtitle,
  description,
  image,
  imageAlt,
  features,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".intro-image",
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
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
        ".intro-text > *",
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
            start: "top 75%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".feature-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".feature-grid",
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className={`py-12 md:py-16 ${cutout ? "" : "bg-white"}`}>
      <div className="page-shell">
        <div className={`grid grid-cols-1 gap-10 ${cutout ? "lg:grid-cols-[40.5%_1fr] items-center" : "lg:grid-cols-[minmax(0,505px)_1fr] items-start"}`}>
          <div className="intro-image relative w-full max-w-[505px] mx-auto lg:mx-0">
            <div className={cutout ? "relative aspect-[1047/1388] mx-auto max-w-[340px] lg:max-w-none" : "relative aspect-square rounded-full overflow-hidden bg-[#BDDA74]"}>
              <Image
                src={image}
                alt={imageAlt}
                fill
                className={cutout ? "object-contain" : "object-cover object-[center_15%]"}
                sizes="(max-width: 1024px) 80vw, 505px"
                priority
              />
            </div>
          </div>

          <div className={`intro-text min-w-0 ${cutout ? "" : "lg:pt-2"}`}>
            <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-normal leading-[1.5] text-[#1A3E29] mb-5">
              {title}
            </h2>
            <div className="mb-6 flex items-center gap-3">
              <p className="shrink-0 text-[#869B52] text-lg md:text-xl leading-[1.5]">
                {subtitle}
              </p>
              <span className="h-px flex-1 bg-[#869B52]/40" />
            </div>
            <p className="text-[#1A3E29]/60 leading-[1.5] text-base md:text-xl mb-8 in-[.broiler-page]:mb-5 in-[.broiler-page]:font-light in-[.broiler-page]:text-[#516c58]">
              {description}
            </p>

            <div className="feature-grid grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className={`feature-card rounded-[20px] px-2.5 py-2.5 text-center min-h-[156px] flex flex-col items-center ${cutout ? "justify-center bg-gradient-to-br from-[#F7FAF1] to-[#FDFEF8] shadow-[6px_10px_22px_#1a3e2918] [&_p]:font-light [&_p]:text-[#516c58]" : "bg-black/[0.02]"}`}
                >
                  <div className="w-[50px] h-[50px] mb-2.5 relative shrink-0 flex items-center justify-center">
                    <Image
                      src={feature.icon}
                      alt=""
                      width={50}
                      height={50}
                      className="object-contain"
                    />
                  </div>
                  <h3 className="font-medium text-[#1A3E29] mb-1 text-base leading-[1.5]">
                    {feature.title}
                  </h3>
                  <p className="text-base text-[#1A3E29]/60 leading-[1.5]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
