"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  title: string;
  description?: string;
  buttonLabel: string;
  buttonHref: string;
  animateEntrance?: boolean;
} & (
  | { backgroundVideo: string; backgroundImage?: never }
  | { backgroundImage: string; backgroundVideo?: never }
);

export default function SmartFarmingCta({
  title,
  description,
  buttonLabel,
  buttonHref,
  backgroundImage,
  backgroundVideo,
  animateEntrance = true,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!animateEntrance) return;
      gsap.fromTo(
        ".cta-content > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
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
    { scope: sectionRef, dependencies: [animateEntrance], revertOnUpdate: true }
  );

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-[160px] md:py-[190px] in-[.smart-poultry-page]:grid in-[.smart-poultry-page]:min-h-[281px] in-[.smart-poultry-page]:place-items-center in-[.smart-poultry-page]:py-0 md:in-[.smart-poultry-page]:py-0 lg:in-[.smart-poultry-page]:min-h-[538px]">
      {backgroundVideo !== undefined ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none in-[.smart-poultry-page]:object-[65%_50%] lg:in-[.smart-poultry-page]:object-center"
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={backgroundImage}
          alt=""
          fill
          className="object-cover in-[.smart-poultry-page]:object-[65%_50%] lg:in-[.smart-poultry-page]:object-center"
          sizes="100vw"
        />
      )}
      <div className="absolute inset-0 bg-[#0D401C]/55 in-[.smart-poultry-page]:bg-transparent in-[.smart-poultry-page]:bg-[linear-gradient(180deg,transparent,#1A3E29_131.23%)]" />

      <div className="cta-content relative z-10 mx-auto max-w-[1039px] px-4 text-center sm:px-6 in-[.smart-poultry-page]:w-full in-[.smart-poultry-page]:max-w-[1200px]">
        <h2 className="text-[28px] font-semibold leading-[1.5] text-[#C3D6C1] md:text-[40px] max-lg:in-[.smart-poultry-page]:text-[24px] max-lg:in-[.smart-poultry-page]:font-medium min-[1200px]:in-[.smart-poultry-page]:whitespace-nowrap">
          {title}
        </h2>
        {description ? (
          <p className="mx-auto mt-[10px] max-w-[767px] text-lg leading-[1.5] text-white md:text-2xl max-lg:in-[.smart-poultry-page]:mt-[3.33px] max-lg:in-[.smart-poultry-page]:text-[16px]">
            {description}
          </p>
        ) : null}
        <Link
          href={buttonHref}
          className="mt-8 inline-flex h-14 min-w-[241px] items-center justify-center rounded-2xl bg-white/15 px-10 text-2xl font-medium text-white transition-colors hover:bg-white/25 in-[.smart-poultry-page]:mt-5 in-[.smart-poultry-page]:shadow-[0_0_7px_#0000000f] in-[.smart-poultry-page]:backdrop-blur-[12px] max-lg:in-[.smart-poultry-page]:mt-[6.66px] max-lg:in-[.smart-poultry-page]:relative max-lg:in-[.smart-poultry-page]:h-[18.65px] max-lg:in-[.smart-poultry-page]:before:absolute max-lg:in-[.smart-poultry-page]:before:inset-x-0 max-lg:in-[.smart-poultry-page]:before:-inset-y-3 max-lg:in-[.smart-poultry-page]:min-w-[80.256px] max-lg:in-[.smart-poultry-page]:rounded-[5.33px] max-lg:in-[.smart-poultry-page]:px-2 max-lg:in-[.smart-poultry-page]:text-[7.992px]"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
