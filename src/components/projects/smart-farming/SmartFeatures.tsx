"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { SmartFeatureRow } from "@/types/smart-farming";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  headline: string;
  highlight: string;
  description: string;
  features: SmartFeatureRow[];
}

export default function SmartFeatures({
  headline,
  highlight,
  description,
  features,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".value-prop > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".value-prop", start: "top 80%", once: true },
        }
      );
      gsap.fromTo(
        ".feature-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: { trigger: ".feature-stack", start: "top 85%", once: true },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#040507] pb-16 md:pb-24">
      <div className="value-prop mx-auto max-w-[892px] px-4 pb-10 pt-8 text-center md:px-6 md:pb-14">
        <h2 className="text-[36px] font-semibold leading-[1.28] text-[#9A9A9A] md:text-[56px] lg:text-[79px]">
          {headline}
          <br />
          <span className="text-[#5E8B2F]">{highlight}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[768px] text-base font-light leading-normal text-white md:text-[22px]">
          {description}
        </p>
      </div>

      <div className="feature-stack page-shell flex flex-col gap-8 md:gap-10">
     
      </div>
    </section>
  );
}
