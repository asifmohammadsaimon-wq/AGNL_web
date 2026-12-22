"use client";

import { useState } from "react";
import Image from "next/image";
import { usePrototypePointerEnter } from "./ConnectedSection";
import type { SmartFeatureRow } from "@/types/smart-farming";

interface Props {
  label: string;
  title: string;
  highlight: string;
  description: string;
  items: SmartFeatureRow[];
}

export default function SmartFeatures({
  label,
  title,
  highlight,
  description,
  items,
}: Props) {
  const [cardsVisible, setCardsVisible] = useState(false);
  const [highlightVisible, setHighlightVisible] = useState(false);
  const cardsTrigger = usePrototypePointerEnter(cardsVisible, setCardsVisible);
  const highlightTrigger = usePrototypePointerEnter(highlightVisible, setHighlightVisible);

  return (
    <section className="relative pb-12 pt-[357px] text-white lg:pb-[65px] lg:pt-[966px]">
      <div className="value-prop mx-auto w-[calc(100%-32px)] max-w-[892px] text-center">
        <span className="mx-auto mb-[62px] hidden w-fit rounded-[20px] bg-white/15 px-4 py-[6px] text-[16px] leading-[24px] shadow-[0_0_7px_#0000000f] backdrop-blur-[12px] lg:block">
          {label}
        </span>
        <div
          ref={highlightTrigger}
          className="group/title"
          data-highlighted={highlightVisible}
          onMouseEnter={() => setHighlightVisible(true)}
          onFocus={() => setHighlightVisible(true)}
          tabIndex={0}
        >
          <h2 className="text-[32px] font-semibold leading-[1.5] lg:text-[79px] lg:leading-[1.28]">
            <span className="bg-[linear-gradient(188deg,#ffffffb3_20.29%,#ffffff40_100%)] bg-clip-text text-transparent">{title}</span>
            <span className="block text-[#5E8B2F] transition-[color,text-shadow] duration-[1250ms] ease-[var(--prototype-slow)] lg:group-data-[highlighted=true]/title:text-[#34C759] lg:group-data-[highlighted=true]/title:[text-shadow:0_0_16px_#43d869] motion-reduce:transition-none">{highlight}</span>
          </h2>
          <p className="mx-auto mt-[9px] max-w-[768px] text-[20px] font-light leading-[1.5] lg:mt-5 lg:text-[22px] lg:leading-[28px] lg:tracking-[.02em]">
            {description}
          </p>
        </div>
      </div>
      <div
        ref={cardsTrigger}
        className="mt-[34px] lg:mt-[148px]"
        onMouseEnter={() => setCardsVisible(true)}
      >
        <div
          className="feature-stack group/cards mx-auto flex w-[calc(100%-32px)] max-w-[1141px] flex-col gap-5 outline-offset-4 lg:gap-[90px] lg:pt-[101px]"
          tabIndex={0}
          aria-label={label}
          data-revealed={cardsVisible}
          onFocus={() => setCardsVisible(true)}
        >
          {items.map((item, i) => (
            <div key={item.title} className={[
              "lg:transition-[translate] lg:duration-[1600ms] lg:ease-[cubic-bezier(.42,0,.58,1)] lg:group-data-[revealed=true]/cards:translate-x-0 pointer-coarse:lg:translate-x-0 motion-reduce:lg:translate-x-0",
              i === 1 ? "lg:-translate-x-[min(104.86vw,1510px)]" : i === 2 ? "lg:translate-x-[min(105.56vw,1520px)]" : "lg:translate-x-[min(97.917vw,1410px)]",
            ].join(" ")}>
              <article className={[
                "feature-card flex flex-col gap-[10px] lg:items-center lg:gap-10",
                item.imagePosition === "left" ? "min-[1240px]:translate-x-[min(2.82vw,40.5px)] lg:flex-row-reverse" : "min-[1240px]:-translate-x-[min(2.75vw,39.5px)] lg:flex-row",
              ].join(" ")}>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[16px] font-semibold leading-[1.5] lg:text-[24px]">
                    {item.mobileTitle ? <><span className="lg:hidden">{item.mobileTitle}</span><span className="hidden lg:inline">{item.title}</span></> : item.title}
                  </h3>
                  <p className="mt-[10px] text-[14px] font-light leading-[1.5] lg:mt-5 lg:text-[20px]">
                    {item.mobileDescription ? <><span className="lg:hidden">{item.mobileDescription}</span><span className="hidden lg:inline">{item.description}</span></> : item.description}
                  </p>
                </div>
                <div className={["relative w-full overflow-hidden rounded-2xl bg-white lg:h-[296px] lg:flex-1", i === 0 ? "h-[137px]" : "h-[108px]"].join(" ")}>
                  <div className={[
                    "absolute max-w-none min-[500px]:max-lg:!inset-0 min-[500px]:max-lg:!size-full",
                    i === 0
                      ? "left-[-79.2px] top-[-151.8px] h-[355.6px] w-[634.7px] lg:top-[-21.8px]"
                      : i === 1
                        ? "left-[-127px] top-[-176px] h-[610.7px] w-[785.2px] lg:top-[-106px]"
                        : "left-[-127px] top-[-199.5px] h-[458px] w-[587.343px] lg:left-[-23.5px] lg:top-[-68px]",
                  ].join(" ")}>
                    <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 1023px) 635px, 786px" className="object-fill min-[500px]:max-lg:object-cover" />
                    <span aria-hidden className={[
                      "pointer-events-none absolute inset-0",
                      i === 0 ? "bg-[linear-gradient(178.332deg,transparent_46.699%,#34c75900_72.16%)]" :
                        i === 1 ? "bg-[linear-gradient(90deg,#0003,#0003)]" : "bg-transparent",
                    ].join(" ")} />
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
