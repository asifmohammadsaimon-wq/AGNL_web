"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FarmModelAnimation } from "@/components/projects/ashar-alo/FarmModelAnimation";
import { IotSystemDiagram } from "@/components/projects/smart-farming/IotSystemDiagram";
import type { IotDiagramNode } from "@/types/smart-farming";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  subtitle?: string;
  diagram: string;
  diagramAlt: string;
  frames?: string[];
  iotNodes?: IotDiagramNode[];
}

export default function SupportModel({
  title,
  subtitle,
  diagram,
  diagramAlt,
  frames,
  iotNodes,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".support-heading > *",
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
            start: "top 85%",
            once: true,
          },
        }
      );

      if (diagramRef.current) {
        gsap.fromTo(
          diagramRef.current,
          { scale: 0.92 },
          {
            scale: 1,
            duration: 1,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: diagramRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} data-support-model={frames?.length ? "" : undefined} className="bg-white py-10 md:py-12 in-[.broiler-page]:bg-transparent">
      <div className="page-shell">
        <div className="support-heading mb-6 md:mb-8">
          <h2 className="mb-5 text-[32px] font-normal leading-[1.5] text-[#1A3E29] md:text-[40px] lg:text-[48px]">
            {title}
          </h2>
          {subtitle ? (
            <div className="flex items-center gap-3">
              <p className="shrink-0 text-lg leading-[1.5] text-[#869B52] md:text-xl">
                {subtitle}
              </p>
              <span className="h-px flex-1 bg-[#869B52]/40" />
            </div>
          ) : (
            <span className="block h-px w-full bg-[#869B52]/40" />
          )}
        </div>

        {iotNodes && iotNodes.length > 0 ? (
          <IotSystemDiagram
            defaultSrc={diagram}
            alt={diagramAlt}
            nodes={iotNodes}
          />
        ) : frames && frames.length > 1 ? (
          <FarmModelAnimation frames={frames} alt={diagramAlt} />
        ) : (
          <div
            ref={diagramRef}
            className="relative w-full max-w-[1166px] mx-auto aspect-[1166/1022]"
          >
            <Image
              src={diagram}
              alt={diagramAlt}
              fill
              className="object-contain"
              sizes="(max-width: 1280px) 100vw, 1166px"
            />
          </div>
        )}
      </div>
    </section>
  );
}
