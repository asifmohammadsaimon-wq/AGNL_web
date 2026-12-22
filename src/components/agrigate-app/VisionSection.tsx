"use client";

import Image from "next/image";
import { useState } from "react";

import { visionFigures } from "@/lib/agrigate-app-vision";

const figures = [
  {
    copy: "To eliminate middlemen and ensure fair value for producers",
    figure: "left-[5.617978%] top-[6.82183cqw] w-[20.866774%] h-[58.346709cqw] max-md:left-[calc(var(--u)*2)] max-md:top-[calc(var(--u)*0)] max-md:w-[calc(var(--u)*141)] max-md:h-[calc(var(--u)*395)] max-md:z-[1]",
    caption: "left-[21.027287%] top-[6.982343cqw] w-[17.255217%] max-md:left-[calc(var(--u)*108)] max-md:top-[calc(var(--u)*18)] max-md:w-[calc(var(--u)*116)] max-md:z-[1] max-md:text-right",
    image: "",
  },
  {
    copy: "To bridge the information gap between rural farmers and the corporate market",
    figure: "left-[27.972953%] top-[15.710112cqw] w-[17.291894%] h-[50.100482cqw] max-md:left-[calc(var(--u)*232)] max-md:top-[calc(var(--u)*139)] max-md:w-[calc(var(--u)*143.925)] max-md:h-[calc(var(--u)*417)] max-md:z-[3]",
    caption: "left-[39.64687%] top-[12.199037cqw] w-[20.94703%] max-md:left-[calc(var(--u)*158)] max-md:top-[calc(var(--u)*157)] max-md:w-[calc(var(--u)*109)] max-md:z-[3]",
    image: "max-md:-scale-x-100",
  },
  {
    copy: "To digitalize agriculture with smart tools to save time and reduce costs",
    figure: "left-[43.739968%] top-[8.908507cqw] w-[30.016051%] h-[61.476726cqw] max-md:left-[calc(var(--u)*3)] max-md:top-[calc(var(--u)*348)] max-md:w-[calc(var(--u)*194.324)] max-md:h-[calc(var(--u)*398)] max-md:z-[5]",
    caption: "left-[41.41252%] top-[10.272873cqw] w-[18.699839%] max-md:left-[calc(var(--u)*108)] max-md:top-[calc(var(--u)*378)] max-md:w-[calc(var(--u)*91)] max-md:z-[5] max-md:text-right max-md:leading-[1.3]! max-md:tracking-[-0.1px]!",
    image: "max-md:-scale-x-100",
  },
  {
    copy: "Empower the agri-community with real-time, reliable, and actionable information",
    figure: "left-[71.428571%] top-[7.624398cqw] w-[21.749599%] h-[62.760835cqw] max-md:left-[calc(var(--u)*220)] max-md:top-[calc(var(--u)*577)] max-md:w-[calc(var(--u)*150.748)] max-md:h-[calc(var(--u)*429.994)] max-md:z-[7]",
    caption: "left-[64.125201%] top-[8.105939cqw] w-[18.218299%] max-md:left-[calc(var(--u)*181)] max-md:top-[calc(var(--u)*599)] max-md:w-[calc(var(--u)*96)] max-md:z-[7] text-[#6b6b6f]",
    image: "",
  },
];

// Each Figma hover variant moves the whole figure and pillar, not just the statue.
const hoverOffsets = [
  ["md:-translate-y-[2.407705cqw]", "", "", ""],
  ["", "md:-translate-y-[4.012841cqw]", "", ""],
  ["", "md:translate-y-[0.160514cqw]", "md:-translate-y-[3.210273cqw]", ""],
  ["", "md:translate-y-[0.080257cqw]", "md:translate-y-[0.802568cqw]", "md:-translate-y-[2.407705cqw]"],
];

const fades = [
  "left-[calc(var(--u)*-150)] top-[calc(var(--u)*325)] z-[2]",
  "left-[calc(var(--u)*189)] top-[calc(var(--u)*531)] z-[4]",
  "left-[calc(var(--u)*-124)] top-[calc(var(--u)*723)] z-[6]",
  "left-0 top-[calc(var(--u)*939)] z-[8]",
];

const transitionClasses = "md:transition-[translate,opacity] md:duration-[1250ms] md:ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none";

export function VisionSection() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const active = hovered ?? focused;

  return (
    <section
      className="vision-section relative isolate bg-white md:mb-24 max-md:overflow-hidden"
      aria-labelledby="vision-title"
    >
      <h2
        id="vision-title"
        className="vision-button relative z-10 mx-auto flex h-11 w-[236px] items-center justify-center whitespace-nowrap rounded-[22px] bg-[#ffffff1f] p-2.5 text-center text-[16px] font-normal leading-[1.5] text-[#201d1dcc] shadow-[6px_6px_12px_#0000000f] max-md:h-[41px] max-md:w-[184px] max-md:translate-x-5 max-md:rounded-full max-md:bg-[#ffffff05] max-md:text-[14px] max-md:text-[#0e2207] max-md:shadow-[0_0_7px_#0000000f]"
      >
        Purpose &amp; Vision
      </h2>
      <div className="vision-figures @container mx-auto mt-10 w-full max-w-[1246px] max-md:max-w-[375px]">
        <div className="relative aspect-[1246/916] max-md:aspect-[375/1145] max-md:[--u:calc(100cqw/375)]">
          {visionFigures.map(({ id, person }, i) => {
            const figure = figures[i];
            return (
              <div
                key={id}
                className={`vision-figure absolute ${figure.figure}`}
                tabIndex={0}
                aria-describedby={`vision-caption-${id}`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setHovered(i);
                }}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setFocused(i)}
                onBlur={() => setFocused(null)}
              >
                <Image
                  className={`vision-person pointer-events-none absolute inset-0 block w-full object-fill [height:100%]! ${figure.image} ${transitionClasses} ${active === null ? "" : hoverOffsets[active][i]}`}
                  {...person}
                  sizes="(max-width: 375px) 52vw, (max-width: 767px) 195px, (max-width: 1246px) 30vw, 374px"
                  alt=""
                />
              </div>
            );
          })}
          {visionFigures.map(({ id }, i) => (
            <p
              key={id}
              id={`vision-caption-${id}`}
              className={`pointer-events-none absolute z-10 font-normal leading-[1.25] tracking-[-0.16px] text-[#6b6b6b] wrap-break-word text-[clamp(12px,1.28414cqw,16px)] max-md:text-[calc(var(--u)*10)] max-md:leading-[1.5] max-md:tracking-normal ${figures[i].caption} ${transitionClasses} ${active === i ? "md:opacity-100" : "md:opacity-0"}`}
            >
              {figures[i].copy}
            </p>
          ))}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-[56.982343cqw] z-[9] h-[16.532905cqw] w-[99.117175%] bg-[radial-gradient(ellipse_45.715891cqw_6.902087cqw_at_50%_0%,#e4e4e4,#fff)] max-md:hidden"
          />
          {fades.map((placement) => (
            <div
              key={placement}
              aria-hidden="true"
              className={`pointer-events-none absolute h-[calc(var(--u)*206)] w-[calc(var(--u)*376)] bg-[radial-gradient(ellipse_calc(var(--u)*155.09)_calc(var(--u)*86)_at_50%_0%,#e4e4e4,#fff)] md:hidden ${placement}`}
            />
          ))}
        </div>
      </div>
      {/* The next mobile frame starts 118px before this white gradient ends. */}
      <div aria-hidden="true" className="h-0 mb-[max(-118px,calc(100vw*-118/375))] md:hidden" />
    </section>
  );
}
