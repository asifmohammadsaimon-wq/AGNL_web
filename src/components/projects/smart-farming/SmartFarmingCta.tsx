"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  description?: string;
  buttonLabel: string;
  buttonHref: string;
  backgroundImage: string;
}

export default function SmartFarmingCta({
  title,
  description,
  buttonLabel,
  buttonHref,
  backgroundImage,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".cta-content > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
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
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-[160px] md:py-[190px]">
      <Image
        src={backgroundImage}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#0D401C]/55" />

      <div className="cta-content relative z-10 mx-auto max-w-[1039px] px-4 text-center sm:px-6">
        <h2 className="text-[28px] font-semibold leading-[1.5] text-[#C3D6C1] md:text-[40px]">
          {title}
        </h2>
        {description ? (
          <p className="mx-auto mt-[10px] max-w-[767px] text-lg leading-[1.5] text-white md:text-2xl">
            {description}
          </p>
        ) : null}
        <Link
          href={buttonHref}
          className="mt-8 inline-flex h-14 min-w-[241px] items-center justify-center rounded-2xl bg-white/15 px-10 text-2xl font-medium text-white transition-colors hover:bg-white/25"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
