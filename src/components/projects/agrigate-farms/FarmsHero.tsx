"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import type { BreadcrumbItem } from "@/types/ashar-alo";

gsap.registerPlugin(useGSAP);

interface Props {
  title: string;
  breadcrumb: BreadcrumbItem[];
  bgColor: string;
  image: string;
  imageAlt: string;
}

export default function FarmsHero({
  title,
  breadcrumb,
  bgColor,
  image,
  imageAlt,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".farms-hero-content > *", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
      });
      gsap.from(".farms-hero-image", {
        x: 40,
        opacity: 0,
        duration: 0.9,
        delay: 0.2,
        ease: "power2.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 pb-10 md:pb-14 mt-16 overflow-hidden min-h-[200px] md:min-h-[240px]"
      style={{ backgroundColor: bgColor }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="farms-hero-content text-center max-w-2xl mx-auto relative z-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#1A3E29] mb-4 leading-tight">
            {title}
          </h1>
          <nav className="flex flex-wrap items-center justify-center gap-1 text-sm md:text-base text-[#1A3E29]/80">
            {breadcrumb.map((item, index) => (
              <span key={item.label} className="flex items-center gap-1">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="hover:text-[#1A3E29] transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#1A3E29] font-medium">{item.label}</span>
                )}
                {index < breadcrumb.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-[#1A3E29]/60" />
                )}
              </span>
            ))}
          </nav>
        </div>

        <div className="farms-hero-image md:hidden relative mx-auto mt-6 w-[180px] h-[150px]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-contain object-bottom"
            sizes="180px"
            priority
          />
        </div>

        <div className="farms-hero-image hidden md:block absolute right-4 lg:right-8 -top-4 w-[220px] lg:w-[280px] h-[200px] lg:h-[260px]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-contain object-bottom"
            sizes="280px"
            priority
          />
        </div>
      </div>
    </section>
  );
}
