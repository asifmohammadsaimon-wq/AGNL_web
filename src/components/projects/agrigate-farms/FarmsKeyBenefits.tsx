"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  checkIcon: string;
  items: string[];
}

export default function FarmsKeyBenefits({ title, checkIcon, items }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".benefit-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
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
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-[#F9FAF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-[#1A3E29] mb-10 md:mb-14 text-center">
          {title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <div key={item} className="benefit-card relative pt-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 w-[82px] h-[85px]">
                <Image
                  src={checkIcon}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="82px"
                />
              </div>
              <div className="bg-white/20 rounded-[20px] pt-12 pb-6 px-4 min-h-[134px] flex items-end justify-center border border-white/40">
                <p className="text-[#1A3E29] text-center text-base md:text-xl leading-relaxed">
                  {item}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
