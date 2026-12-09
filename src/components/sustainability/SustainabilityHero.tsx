"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { SustainabilityHero } from "@/types/sustainability";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  data: SustainabilityHero;
}

export default function SustainabilityHero({ data }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!imageRef.current) return;

      gsap.from(imageRef.current, {
        scale: 1.08,
        opacity: 0,
        duration: 1.4,
        ease: "power2.out",
      });

      if (contentRef.current) {
        gsap.from(contentRef.current.children, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          delay: 0.35,
          ease: "power2.out",
        });
      }

      gsap.to(imageRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[320px] sm:h-[400px] md:h-[480px] lg:h-[560px] overflow-hidden mt-16"
    >
      <div ref={imageRef} className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <Image
          src={data.image}
          alt={data.alt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      </div>

      <div
        ref={contentRef}
        className="absolute inset-x-0 bottom-0 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:pb-12"
      >
        <div className="max-w-3xl ml-auto text-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-4">
            {data.tagline}
          </h1>
          <nav className="flex flex-wrap items-center gap-1 text-sm md:text-base text-white/90">
            {data.breadcrumb.map((item, index) => (
              <span key={item.label} className="flex items-center gap-1">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{item.label}</span>
                )}
                {index < data.breadcrumb.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-white/70" />
                )}
              </span>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
