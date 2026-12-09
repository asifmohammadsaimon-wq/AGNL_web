"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { BlogContent } from "@/lib/blog";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  sectionTitle: string;
  featured: BlogContent["featured"];
}

export default function BlogFeatured({ sectionTitle, featured }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".blog-featured-header", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
      });
      gsap.from(".blog-featured-card > *", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: ".blog-featured-card", start: "top 85%" },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="mb-10 md:mb-14">
      <div className="blog-featured-header mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-normal text-[#1A3E29] mb-3">
          {sectionTitle}
        </h2>
        <div className="h-px bg-[#1A3E29]/40 w-full" />
      </div>

      <article className="blog-featured-card flex flex-col lg:flex-row gap-6 lg:gap-10 items-stretch">
        <div className="relative w-full lg:w-[56%] aspect-[701/400] rounded-[20px] overflow-hidden shrink-0">
          <Image
            src={featured.image}
            alt={featured.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 56vw"
            priority
          />
        </div>

        <div className="flex flex-col justify-center flex-1 min-w-0 py-2 lg:py-4">
          <h3 className="text-2xl md:text-3xl lg:text-[40px] lg:leading-[1.2] font-normal text-[#1A3E29] mb-4 md:mb-5">
            {featured.title}
          </h3>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="flex flex-wrap gap-2">
              {featured.categories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 rounded-full border border-[#1A3E29]/20 text-[#1A3E29] text-sm md:text-base"
                >
                  {cat}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-[#1A3E29]/70 text-sm md:text-base">
              <Calendar className="w-4 h-4 shrink-0" />
              <span>{featured.date}</span>
            </div>
          </div>

          <p className="text-[#1A3E29]/80 text-base md:text-lg leading-relaxed mb-6 line-clamp-5">
            {featured.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-5 mt-auto">
            <Link
              href={featured.readMoreHref}
              className="inline-flex items-center gap-2 bg-[#1A3E29] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#1A3E29]/90 transition-colors"
            >
              Read More
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#BDDA74] flex items-center justify-center text-[#1A3E29] text-sm font-medium">
                {featured.author.charAt(0)}
              </div>
              <span className="text-[#1A3E29] text-base">{featured.author}</span>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
