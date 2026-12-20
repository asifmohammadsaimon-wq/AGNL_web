"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CoreFeatureItem } from "@/types/sustainability";

interface Props {
  title: string;
  items: CoreFeatureItem[];
}

export default function CoreFeatures({ title, items }: Props) {
  const [featured, setFeatured] = useState<number | null>(null);

  return (
    <section className="sustainability-core mx-auto w-[calc(100%-32px)] max-w-[1244px]">
      <h2 className="sustainability-heading mb-6 lg:mb-[14px]">{title}</h2>
      <div className="flex flex-col gap-8 md:max-lg:grid md:max-lg:grid-cols-2 lg:w-[calc(100%+5px)] lg:flex-row lg:gap-4">
        {items.map((card, index) => {
          const defaultMobile = index === 0;
          const defaultDesktop = index === 1;
          const desktopWide = featured === null ? defaultDesktop : featured === index;
          const mobileWide = featured === null ? defaultMobile : featured === index;
          const content = (
            <>
              <h3 className="sr-only">{card.title}</h3>
              <div aria-hidden="true" className="core-feature-compact pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] bg-[#E1EEBF] px-[13px] pt-4 shadow-[0_0_12px_rgb(0_0_0/8%)]">
                <span aria-hidden="true" className="pointer-events-none absolute top-[121px] -left-[81px] size-[242px] rounded-full bg-white/30" />
                <span aria-hidden="true" className="pointer-events-none absolute top-[110px] left-[78px] size-[73px] rounded-full bg-white/30" />
                <p className="relative max-w-[calc(100%-14px)] text-2xl leading-[1.5] font-semibold">{card.title}</p>
                {card.link && (
                  <span className="absolute right-[13px] bottom-7 grid size-10 place-items-center rounded-full bg-[#1A3E29] text-[#E1EEBF]">
                    <ArrowUpRight aria-hidden="true" className="size-6" strokeWidth={3.5} />
                  </span>
                )}
              </div>
              <div className="core-feature-detail-track relative">
                <div className="min-h-0 overflow-clip rounded-[20px]">
                  <div className="core-feature-detail sustainability-glass flex min-h-[538px] flex-col gap-5 rounded-[20px] p-5 md:max-lg:min-h-[282px] md:max-lg:flex-row md:max-lg:items-center lg:min-h-[282px] lg:flex-row lg:items-center lg:gap-2 lg:px-4 lg:py-2">
                <div className="min-w-0 flex-1 space-y-2 lg:min-h-[236px]">
                  <p aria-hidden="true" className="max-w-[310px] text-2xl leading-[1.5] font-semibold">{card.title}</p>
                  <p className="text-lg leading-[1.5] text-[#1A3E29]/60 lg:text-[#404040]">{card.description}</p>
                </div>
                {card.image && (
                  <div className="relative h-[236px] w-full shrink-0 overflow-hidden rounded-[16px] md:w-[44.5%]">
                    <Image src={card.image} alt={card.imageAlt ?? ""} fill className={index === 1 ? "scale-[1.12] object-cover object-[center_65%]" : "object-cover"} sizes="(min-width: 1024px) 286px, (min-width: 640px) 580px, 303px" />
                  </div>
                )}
                  </div>
                </div>
              </div>
            </>
          );
          const className = `core-feature-card relative block min-h-[282px] min-w-0 rounded-[20px] outline-offset-4 focus-visible:outline-2 ${mobileWide ? "md:max-lg:col-span-2" : ""} ${desktopWide ? "lg:flex-[675_1_0%]" : "lg:flex-[271_1_0%]"}`;
          if (!card.link) return <article key={card.title} data-mobile-wide={mobileWide} data-desktop-wide={desktopWide} className={className}>{content}</article>;
          return (
            <Link
              key={card.title}
              href={card.link}
              data-mobile-wide={mobileWide}
              data-desktop-wide={desktopWide}
              className={className}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") setFeatured(index);
              }}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setFeatured(index);
              }}
              onClick={(event) => {
                if (!window.matchMedia("(hover: hover)").matches && !mobileWide && window.innerWidth < 1024 && event.detail > 0) {
                  event.preventDefault();
                  setFeatured(index);
                }
              }}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
