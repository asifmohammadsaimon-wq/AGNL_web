"use client";

import Image from "next/image";
import { useState } from "react";

import { visionFigures } from "@/lib/agrigate-app-vision";

const visionButtonClasses = [
  "block w-[231px] h-[42px] [margin:0_auto] [border:0] rounded-[21px] [background:#fff] [box-shadow:0_4px_14px_rgba(30,_30,_30,_0.1)] text-[#696568] cursor-pointer",
  "text-[14px] [transition:box-shadow_0.2s_ease,_transform_0.2s_ease]",
  "[&:hover]:[box-shadow:0_6px_16px_rgba(30,_30,_30,_0.15)] [&:hover]:[transform:translateY(-1px)]",
].join(" ");

const visionCopyClasses = [
  "[margin:10px_auto_0] text-[#6c6c6c] text-[14px] text-center",
  "[@media(max-width:1024px)]:[padding:0_20px]",
].join(" ");

const visionSectionClasses = [
  "relative [padding:0_0_264px] overflow-hidden [background:#fff]",
  "[@media(max-width:1024px)]:pb-24",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:pb-16",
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
].join(" ");

const visionPersonClasses = [
  "[.vision-figure:hover_&]:[transform:translateY(-35px)]",
  "[.vision-figure:focus-within_&]:[transform:translateY(-35px)]",
  "absolute z-[2] [top:var(--pt,_0)] left-0 w-full h-auto max-w-none pointer-events-none [transition:transform_0.35s_ease] [transform-origin:center_bottom]",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:relative [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:top-auto",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:left-auto [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:w-auto",
  "[@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:max-w-full [@media(max-width:767px),_(max-width:1024px)_and_(hover:none)]:max-h-[240px]",
].join(" ");

const figureOneClasses = [
  "[&.figure-one::after]:[--cl:-95px] [&.figure-one::after]:[content:'To_eliminate_middlemen_and_ensure_fair_value_for_producers']",
  "[--fl:110px] [--fw:242px] [--pt:10px]",
  "[@media(max-width:1024px)]:[--fl:8.8%] [@media(max-width:1024px)]:[--fw:19.36%] [@media(max-width:1024px)]:[--pt:0.8vw]",
].join(" ");

const figureTwoClasses = [
  "[&.figure-two::after]:[--cl:135px] [&.figure-two::after]:[content:'To_bridge_the_information_gap_between_rural_farmers_and_the_corporate_market']",
  "[--fl:400px] [--fw:220px] [--pt:30px]",
  "[@media(max-width:1024px)]:[--fl:32%] [@media(max-width:1024px)]:[--fw:17.6%] [@media(max-width:1024px)]:[--pt:2.4vw]",
].join(" ");

const figureThreeClasses = [
  "[&.figure-three::after]:[--cl:-10px] [&.figure-three::after]:[content:'To_digitalize_agriculture_with_smart_tools_to_save_time_and_reduce_costs']",
  "[--fl:636px] [--fw:322.3px] [--pt:17px]",
  "[@media(max-width:1024px)]:[--fl:50.88%] [@media(max-width:1024px)]:[--fw:25.784%] [@media(max-width:1024px)]:[--pt:1.36vw]",
].join(" ");

const figureFourClasses = [
  "[&.figure-four::after]:[--cl:-80px] [&.figure-four::after]:[content:'Empower_the_agri-community_with_real-time,_reliable,_and_actionable_information']",
  "[--fl:966px] [--fw:220px] [--pt:30px]",
  "[@media(max-width:1024px)]:[--fl:77.28%] [@media(max-width:1024px)]:[--fw:17.6%] [@media(max-width:1024px)]:[--pt:2.4vw]",
].join(" ");

const figureClasses = {
  "figure-one": figureOneClasses,
  "figure-two": figureTwoClasses,
  "figure-three": figureThreeClasses,
  "figure-four": figureFourClasses,
};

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
      </div>
    </section>
  );
}
