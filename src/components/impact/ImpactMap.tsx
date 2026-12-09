"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  mapLinkLabel: string;
  mapLinkHref: string;
}

export default function ImpactMap({
  title,
  description,
  image,
  imageAlt,
  mapLinkLabel,
  mapLinkHref,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".impact-map-header > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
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
      gsap.fromTo(
        ".impact-map-image",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".impact-map-image",
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#F9FAF5] py-12 md:py-16">
      <div className="page-shell">
        <div className="impact-map-header mb-8 md:mb-10 max-w-[1138px]">
          <h2 className="text-[28px] md:text-[36px] lg:text-[40px] font-medium leading-[1.5] text-[#5E8B2F] mb-4">
            {title}
          </h2>
          <p className="text-[#1A3E29]/80 text-base md:text-xl lg:text-2xl font-light leading-[1.5]">
            {description}
          </p>
        </div>

        <div className="impact-map-image relative mx-auto w-full max-w-[1211px] aspect-[1211/691]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-contain"
            sizes="(max-width: 1280px) 100vw, 1211px"
          />
        </div>

        <div className="mt-6 md:mt-8 text-center">
          <Link
            href={mapLinkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-lg font-light text-black shadow-[0_4px_16px_rgba(26,62,41,0.08)] hover:bg-[#F9FAF5] transition-colors"
          >
            <Search className="h-5 w-5 text-[#201D1D]" strokeWidth={1.75} />
            {mapLinkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
