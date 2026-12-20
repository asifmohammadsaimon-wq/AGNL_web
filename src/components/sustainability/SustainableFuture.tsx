"use client";

import { useState } from "react";
import Image from "next/image";
import type { FutureItem } from "@/types/sustainability";

interface Props {
  title: string;
  items: FutureItem[];
  featureTitle: string;
  featurePoster: { src: string; alt: string };
}

export default function SustainableFuture({ title, items, featureTitle, featurePoster }: Props) {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="sustainability-future">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1248px]">
        <div className="mb-10 lg:mb-[22px]">
          <h2 className="future-heading text-2xl leading-[1.5] font-medium lg:text-5xl lg:font-normal">{title}</h2>
          <div className="future-divider mt-[3.25px] h-[.75px] origin-left bg-[#201D1D]/20" />
        </div>
        <div className="future-cards grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {items.map((item) => (
            <article
              key={item.title}
              className="future-card sustainability-glass flex min-h-[155px] gap-5 rounded-[20px] p-5 lg:min-h-[134px]"
            >
              <Image src={item.icon} alt="" width={60} height={60} className="size-[60px] shrink-0 object-contain" />
              <div className="min-w-0 space-y-1">
                <h3 className="text-lg leading-[1.5]">{item.title}</h3>
                <p className="text-sm leading-[1.5] text-[#1A3E29]/60 lg:text-[#201D1D]/60">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div
        className="future-feature-stage mt-10 overflow-clip lg:mt-8"
        data-revealed={revealed}
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") setRevealed(true);
        }}
        onPointerDown={(event) => {
          if (event.pointerType === "touch") setRevealed(true);
        }}
        onFocus={() => setRevealed(true)}
        tabIndex={0}
        aria-label={featureTitle.replace(/\n/g, " ")}
      >
        <div className="future-feature relative mx-auto flex min-h-[531px] w-[calc(100%-32px)] max-w-[1258px] justify-center pt-5 lg:justify-start lg:pt-[94px]">
          <div className="future-feature-panel min-h-[418px] w-full max-w-[295px] self-start rounded-[50px] bg-[#BDDA74] px-5 py-[57px] text-center lg:w-[60.254%] lg:max-w-[758px] lg:px-[6.598%] lg:text-left">
            <h3 className="whitespace-pre-line text-[30px] leading-[1.5] font-medium lg:text-[clamp(28px,2.778vw,40px)]">{featureTitle}</h3>
          </div>
          <figure className="future-feature-poster absolute inset-x-0 top-[254px] mx-auto aspect-[343/257] w-full max-w-[343px] overflow-hidden rounded-[20px] lg:right-0 lg:left-auto lg:top-5 lg:mx-0 lg:aspect-[800/418] lg:w-[63.593%] lg:max-w-[800px] lg:rounded-[50px]">
            <div className="absolute inset-0 lg:inset-auto lg:top-[-1.77%] lg:left-[-1.8125%] lg:h-[106.08%] lg:w-[101.5%]">
              <Image
                src={featurePoster.src}
                loading="eager"
                fetchPriority="low"
                alt={featurePoster.alt}
                fill
                sizes="(min-width: 1280px) 800px, (min-width: 1024px) 64vw, 343px"
                className="object-cover"
              />
            </div>
            <span aria-hidden="true" className="pointer-events-none absolute top-[45.136%] left-1/2 size-20 -translate-1/2 rounded-full bg-[#DB2B42] opacity-[.65] lg:top-1/2">
              <span className="absolute top-[23px] left-[29px] h-[33px] w-[31px] bg-white [clip-path:polygon(0_0,100%_50%,0_100%)]" />
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border-[5px] border-white" />
          </figure>
        </div>
      </div>
    </section>
  );
}
