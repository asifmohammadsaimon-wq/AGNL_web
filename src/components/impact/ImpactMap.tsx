"use client";

import { useRef } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
interface Props {
  title: string;
  description: string;
  embedSrc: string;
  embedTitle: string;
  mapLinkLabel: string;
  mapLinkHref: string;
}
export default function ImpactMap({
  title,
  description,
  embedSrc,
  embedTitle,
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
    <section ref={sectionRef} className="max-lg:pt-5 lg:pt-24">
      <div className="page-shell max-lg:mx-auto max-lg:w-[calc(100%_-_30px)] max-lg:max-w-[480px] max-lg:px-0 max-lg:[container-type:inline-size]">
        <div className="impact-map-header mx-auto mb-6 max-w-[1120px] max-lg:mx-0 max-lg:mb-5 max-lg:w-[99.42%]">
          <h2 className="mb-4 text-[40px] font-medium leading-[1.5] text-[#5E8B2F] max-lg:mb-5 max-lg:text-[clamp(30px,11.594cqw,40px)] max-lg:text-[#869b52]">
            {title}
          </h2>
          <p className="text-[#1A3E29]/80 text-2xl font-light leading-[1.5] max-lg:mb-[-5px] max-lg:text-justify max-lg:text-[clamp(19px,6.9565cqw,24px)] max-lg:text-[#666]">
            {description}
          </p>
        </div>
        <div className="impact-map-image relative mx-auto aspect-[1211/691] w-full max-w-[1211px] max-lg:min-h-[clamp(390px,65dvh,540px)]">
          <iframe
            id="impact-network-map"
            src={embedSrc}
            title={embedTitle}
            loading="lazy"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0 rounded-[20px]"
          />
        </div>
        <div className="mt-12 text-center max-lg:mt-4">
          <Link
            href={mapLinkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white/30 px-4 text-base font-light text-black shadow-[4px_6px_16px_rgba(26,62,41,0.09)] transition-colors hover:bg-white/70"
  >
            <Search className="h-5 w-5 text-[#201D1D]" strokeWidth={1.75} />
            {mapLinkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
