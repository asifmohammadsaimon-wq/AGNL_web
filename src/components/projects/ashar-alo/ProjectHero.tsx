"use client";

import { useRef } from "react";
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
  animateEntrance?: boolean;
}

export default function ProjectHero({ title, breadcrumb, bgColor, animateEntrance = true }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!animateEntrance) return;

      gsap.from(".project-hero-content > *", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      });
    },
    { scope: sectionRef, dependencies: [animateEntrance], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className="pt-[109px] pb-8 md:pb-10 in-[.broiler-page]:md:pb-8"
      style={{ backgroundColor: bgColor }}
    >
      <div className="project-hero-content page-shell text-center">
        <h1 className="text-[32px] md:text-[40px] lg:text-[48px] font-semibold leading-[1.2] text-[#1A3E29] mb-4 in-[.broiler-page]:mb-2 in-[.broiler-page]:mx-auto in-[.broiler-page]:max-w-[11em]">
          {title}
        </h1>
        <nav className="flex flex-wrap items-center justify-center gap-1 text-lg text-[#1A3E29]/80 in-[.broiler-page]:max-sm:text-sm in-[.broiler-page]:max-sm:[&_span]:text-sm in-[.broiler-page]:max-sm:[&_svg]:size-4">
          {breadcrumb.map((item, index) => {
            const isLast = index === breadcrumb.length - 1;
            return (
              <span key={item.label} className="flex items-center gap-1">
                {item.href ? (
                  <Link href={item.href} className="hover:text-[#1A3E29] transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className={`text-[#1A3E29]/80 ${isLast ? "text-xl" : ""}`}>
                    {item.label}
                  </span>
                )}
                {!isLast && <ChevronRight className="w-6 h-6 text-[#1A3E29]/80" />}
              </span>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
