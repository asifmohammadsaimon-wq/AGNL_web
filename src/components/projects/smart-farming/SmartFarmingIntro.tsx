"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export default function SmartFarmingIntro({
  title,
  subtitle,
  description,
  image,
  imageAlt,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".smart-intro-text > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
        }
      );
      gsap.fromTo(
        ".smart-intro-image",
        { x: 32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-white py-12 md:py-16">
      <div className="page-shell">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[568px_minmax(0,1fr)] lg:gap-8">
          <div className="smart-intro-text">
            <h2 className="mb-5 text-[32px] font-normal leading-[1.5] text-[#1A3E29] md:text-[40px] lg:text-[48px]">
              {title}
            </h2>
            <div className="mb-6">
              <p className="text-lg leading-[1.5] text-[#869B52]">{subtitle}</p>
              <span className="mt-2 block h-px max-w-[345px] bg-[#869B52]/84" />
            </div>
            <p className="text-base leading-[1.5] text-[#1A3E29]/60 md:text-xl">
              {description}
            </p>
          </div>

          <div className="smart-intro-image relative mx-auto aspect-[682/389] w-full max-w-[682px]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 682px"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
