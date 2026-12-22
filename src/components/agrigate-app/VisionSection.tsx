"use client";

import Image from "next/image";
import { useState } from "react";

import { visionFigures } from "@/lib/agrigate-app-vision";

const visionButtonClasses = [
  "block w-[231px] h-[42px] [margin:0_auto] [border:0] rounded-[21px] [background:#fff] [box-shadow:0_4px_14px_rgba(30,_30,_30,_0.1)] text-[#696568] cursor-pointer",
  "text-[14px] [transition:box-shadow_0.2s_ease,_transform_0.2s_ease]",
  "[&:hover]:[box-shadow:0_6px_16px_rgba(30,_30,_30,_0.15)] [&:hover]:[transform:translateY(-1px)]",
  "[@media(max-width:767px)]:h-[41px] [@media(max-width:767px)]:w-[184px] [@media(max-width:767px)]:translate-x-5 [@media(max-width:767px)]:rounded-full [@media(max-width:767px)]:bg-white/2 [@media(max-width:767px)]:leading-[1.5] [@media(max-width:767px)]:text-[#0E2207] [@media(max-width:767px)]:shadow-[0_0_7px_#0000000f]",
].join(" ");

const visionCopyClasses = [
  "[margin:10px_auto_0] text-[#6c6c6c] text-[14px] text-center","[@media(max-width:1024px)]:[padding:0_20px]",
  
].join(" ");

const visionSectionClasses = [
  "relative [padding:0_0_264px] overflow-hidden [background:#fff]",
  "[@media(max-width:1024px)]:pb-24",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:pb-16",
  "[@media(max-width:767px)]:pb-0!",
].join(" ");

const visionFiguresClasses = [
  "relative [width:min(1250px,_100vw)] h-[620px] [margin:100px_auto_0] overflow-y-clip",
  "after:[content:''] after:absolute after:z-[6] after:bottom-0 after:left-[50%] after:w-screen after:h-10 after:[transform:translateX(-50%)]",
  "after:[background:linear-gradient(#ebebeb,_#fff)] after:pointer-events-none",
  "[@media(max-width:1024px)]:w-full [@media(max-width:1024px)]:h-[49.6vw] [@media(max-width:1024px)]:mt-16",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:grid",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:[align-items:end]",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:[width:min(640px,_calc(100%_-_32px))]",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:h-auto [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:[gap:32px_16px]",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:mt-10 [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:overflow-visible",
  "after:[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:hidden",
  "[@media(max-width:767px)]:@container [@media(max-width:767px)]:block! [@media(max-width:767px)]:aspect-[375/1027] [@media(max-width:767px)]:w-full! [@media(max-width:767px)]:max-w-[375px] [@media(max-width:767px)]:h-auto! [@media(max-width:767px)]:mt-10! [@media(max-width:767px)]:overflow-hidden!",
].join(" ");

const visionFigureClasses = [
  "absolute top-0 bottom-0 left-[var(--fl)] w-[var(--fw)] [outline:none]",
  "after:absolute after:z-[5] after:top-[30px] after:[left:var(--cl,_100%)] after:w-[190px] after:text-[#575757] after:[content:''] after:text-[16px]",
  "after:leading-[1.35] after:opacity-[0] after:[transform:translateY(12px)] after:[transition:opacity_0.3s_ease,_transform_0.3s_ease] after:pointer-events-none",
  "[&:hover::after]:opacity-[1] [&:hover::after]:[transform:translateY(0)]",
  "[&:focus-within::after]:opacity-[1] [&:focus-within::after]:[transform:translateY(0)]",
  "after:[@media(max-width:1024px)]:left-0 after:[@media(max-width:1024px)]:[width:min(190px,_100%)] after:[@media(max-width:1024px)]:text-[14px]",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:relative [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:inset-auto",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:flex [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:flex-col",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:items-center [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:justify-end",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:w-auto [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:min-w-0",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:[padding:0_8px]",
  "after:[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:static after:[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:block",
  "after:[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:w-full after:[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:max-w-[210px]",
  "after:[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:min-h-24 after:[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:mt-4",
  "after:[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:text-center after:[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:opacity-[1]",
  "after:[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:[transform:none]",
  "[@media(max-width:767px)]:absolute! [@media(max-width:767px)]:inset-[auto_var(--figure-right,auto)_auto_var(--figure-left)]! [@media(max-width:767px)]:top-[var(--figure-top)]! [@media(max-width:767px)]:block! [@media(max-width:767px)]:w-[var(--figure-width)]! [@media(max-width:767px)]:p-0! [@media(max-width:767px)]:z-[var(--figure-depth)]",
  "after:[@media(max-width:767px)]:absolute! after:[@media(max-width:767px)]:top-[var(--figure-copy-top)]! after:[@media(max-width:767px)]:left-[var(--figure-copy-left)]! after:[@media(max-width:767px)]:mt-0! after:[@media(max-width:767px)]:w-[var(--figure-copy-width)]! after:[@media(max-width:767px)]:min-h-0! after:[@media(max-width:767px)]:text-[10px]! after:[@media(max-width:767px)]:leading-[var(--figure-copy-leading,1.5)]! after:[@media(max-width:767px)]:text-[var(--figure-copy-color,#6b6b6b)]! after:[@media(max-width:767px)]:[text-align:var(--figure-copy-align)]!",
].join(" ");

const visionPersonClasses = [
  "[.vision-figure:hover_&]:[transform:translateY(-35px)]",
  "[.vision-figure:focus-within_&]:[transform:translateY(-35px)]",
  "absolute z-[2] [top:var(--pt,_0)] left-0 w-full h-auto max-w-none pointer-events-none [transition:transform_0.35s_ease] [transform-origin:center_bottom]",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:relative [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:top-auto",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:left-auto [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:w-auto",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:max-w-full [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:max-h-[240px]",
  "[@media(max-width:767px)]:relative! [@media(max-width:767px)]:inset-0! [@media(max-width:767px)]:block [@media(max-width:767px)]:w-full! [@media(max-width:767px)]:max-h-none! [@media(max-width:767px)]:[scale:var(--figure-flip,1)_1]",
].join(" ");

const figureOneClasses = [
  "[&.figure-one::after]:[--cl:-95px] [&.figure-one::after]:[content:'To_eliminate_middlemen_and_ensure_fair_value_for_producers']",
  "[--fl:110px] [--fw:242px] [--pt:10px]",
  "[@media(max-width:1024px)]:[--fl:8.8%] [@media(max-width:1024px)]:[--fw:19.36%] [@media(max-width:1024px)]:[--pt:0.8vw]",
  "[--figure-left:0.53333%] [--figure-top:0] [--figure-width:37.6%] [--figure-depth:1] [--figure-copy-top:4.8cqw] [--figure-copy-left:28.26667cqw] [--figure-copy-width:30.93333cqw] [--figure-copy-align:right]",
].join(" ");

const figureTwoClasses = [
  "[&.figure-two::after]:[--cl:135px] [&.figure-two::after]:[content:'To_bridge_the_information_gap_between_rural_farmers_and_the_corporate_market']",
  "[--fl:400px] [--fw:220px] [--pt:30px]",
  "[@media(max-width:1024px)]:[--fl:32%] [@media(max-width:1024px)]:[--fw:17.6%] [@media(max-width:1024px)]:[--pt:2.4vw]",
  "[--figure-left:61.86667%] [--figure-top:37.06667cqw] [--figure-width:38.38%] [--figure-depth:3] [--figure-copy-top:4.8cqw] [--figure-copy-left:-19.73333cqw] [--figure-copy-width:29.06667cqw] [--figure-copy-align:left] [--figure-flip:-1]",
].join(" ");

const figureThreeClasses = [
  "[&.figure-three::after]:[--cl:-10px] [&.figure-three::after]:[content:'To_digitalize_agriculture_with_smart_tools_to_save_time_and_reduce_costs']",
  "[--fl:636px] [--fw:322.3px] [--pt:17px]",
  "[@media(max-width:1024px)]:[--fl:50.88%] [@media(max-width:1024px)]:[--fw:25.784%] [@media(max-width:1024px)]:[--pt:1.36vw]",
  "[--figure-left:0.8%] [--figure-top:92.8cqw] [--figure-width:51.82%] [--figure-depth:5] [--figure-copy-top:8cqw] [--figure-copy-left:28.8cqw] [--figure-copy-width:24.26667cqw] [--figure-copy-align:right] [--figure-copy-leading:1.3] [--figure-flip:-1]",
].join(" ");

const figureFourClasses = [
  "[&.figure-four::after]:[--cl:-80px] [&.figure-four::after]:[content:'Empower_the_agri-community_with_real-time,_reliable,_and_actionable_information']",
  "[--fl:966px] [--fw:220px] [--pt:30px]",
  "[@media(max-width:1024px)]:[--fl:77.28%] [@media(max-width:1024px)]:[--fw:17.6%] [@media(max-width:1024px)]:[--pt:2.4vw]",
  "[--figure-left:58.66667%] [--figure-top:153.86667cqw] [--figure-width:40.2%] [--figure-depth:7] [--figure-copy-top:5.86667cqw] [--figure-copy-left:-10.4cqw] [--figure-copy-width:25.6cqw] [--figure-copy-align:left] [--figure-copy-color:#6b6b6f]",
].join(" ");

const figureClasses = {
  "figure-one": figureOneClasses,
  "figure-two": figureTwoClasses,
  "figure-three": figureThreeClasses,
  "figure-four": figureFourClasses,
};

// Each stage fades from its pillar edge into the white canvas.
const visionFades = [
  "left-[-40%] top-[86.66667cqw] z-[2]",
  "left-[50.4%] top-[141.6cqw] z-[4]",
  "left-[-33.06667%] top-[192.8cqw] z-[6]",
  "left-0 top-[250.4cqw] z-[8]",
];

export function VisionSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className={`vision-section ${visionSectionClasses}`} aria-labelledby="vision-title">
      <h2 id="vision-title" className="sr-only">
        Purpose and Vision
      </h2>
      <button
        className={`vision-button ${visionButtonClasses}`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
      >
        Purpose & Vision
      </button>
      {isOpen && (
        <p className={`vision-copy ${visionCopyClasses}`}>Building a smarter, more connected future for farming.</p>
      )}
      <div className={`vision-figures ${visionFiguresClasses}`} aria-hidden="true">
        {visionFigures.map(({ id, className, person }) => (
          <div key={id} className={`vision-figure ${className} ${visionFigureClasses} ${figureClasses[className as keyof typeof figureClasses]}`}>
            <Image
              className={`vision-person ${visionPersonClasses}`}
              {...person}
              alt=""
              sizes="10000px"
              style={{ height: "auto", objectFit: "contain" }}
            />
          </div>
        ))}
        {visionFades.map((placement) => (
          <span
            key={placement}
            className={`pointer-events-none absolute hidden h-[54.93333cqw] w-[100.26667%] bg-[radial-gradient(ellipse_41.36cqw_22.93cqw_at_50%_0%,#e4e4e4,white)] [@media(max-width:767px)]:block ${placement}`}
          />
        ))}
      </div>
    </section>
  );
}
