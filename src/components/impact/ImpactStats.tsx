"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ImpactContent, ImpactStatItem } from "@/lib/impact";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = ImpactContent["stats"];

const CARD =
  "impact-stat-card flex h-full w-full flex-col justify-center rounded-[32px] md:rounded-[48px] bg-white shadow-[0_8px_32px_rgba(26,62,41,0.06)]";
const VALUE =
  "font-semibold text-[#3D7A36] leading-none";
const LABEL =
  "font-light text-[#3D7A36] leading-[1.3] whitespace-pre-line";

function byId(items: ImpactStatItem[], id: string) {
  return items.find((item) => item.id === id)!;
}

export default function ImpactStats({
  chickenPortrait,
  chickenPortraitAlt,
  fishPortrait,
  fishPortraitAlt,
  chickenIcon,
  fishIcon,
  locationIcon,
  items,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const districts = byId(items, "districts");
  const branches = byId(items, "branches");
  const employees = byId(items, "employees");
  const farmers = byId(items, "farmers");
  const eggs = byId(items, "eggs");
  const chickens = byId(items, "chickens");
  const fish = byId(items, "fish");

  useGSAP(
    () => {
      gsap.fromTo(
        ".impact-stat-card, .impact-stats-photo",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#F9FAF5] py-10 md:py-14">
      <div className="page-shell">
        <div className="relative hidden aspect-[1248/1578] overflow-visible lg:block">
          <div className={`${CARD} absolute items-center p-5 text-center`} style={box(0, 2, 343, 409)}>
            <Image
              src={locationIcon}
              alt=""
              width={96}
              height={96}
              className="mb-1 h-[90px] w-[90px] object-contain xl:h-[120px] xl:w-[120px]"
            />
            <p className={`${VALUE} text-[56px] xl:text-[90px]`}>{districts.value}</p>
            <p className={`${LABEL} mt-1 text-2xl xl:text-[40px]`}>{districts.label}</p>
          </div>

          <div
            className={`${CARD} absolute flex-row items-center gap-6 px-10 py-5`}
            style={box(383, 2, 896, 175)}
          >
            <p className={`${VALUE} shrink-0 text-[56px] xl:text-[90px]`}>{branches.value}</p>
            <p className={`${LABEL} text-left text-2xl xl:text-[40px]`}>{branches.label}</p>
          </div>

          <div className={`${CARD} absolute items-center p-5 text-center`} style={box(2, 475, 341, 355)}>
            <p className={`${VALUE} text-[56px] xl:text-[90px]`}>{employees.value}</p>
            <p className={`${LABEL} mt-3 text-2xl xl:text-[40px]`}>{employees.label}</p>
          </div>

          <div className={`${CARD} absolute items-center p-5 text-center`} style={box(383, 314, 342, 415)}>
            <p className={`${VALUE} text-[56px] xl:text-[90px]`}>{farmers.value}</p>
            <p className={`${LABEL} mt-3 text-2xl xl:text-[40px]`}>{farmers.label}</p>
          </div>

          <div
            className="impact-stats-photo pointer-events-none absolute z-10"
            style={box(743, 131, 500, 674)}
          >
            <Image
              src={chickenPortrait}
              alt={chickenPortraitAlt}
              fill
              className="object-contain object-bottom"
              sizes="500px"
            />
          </div>

          <div className={`${CARD} absolute items-center px-8 py-6`} style={box(0, 902, 490, 189)}>
            <p className={`${VALUE} text-[56px] xl:text-[90px]`}>{eggs.value}</p>
          </div>

          <div
            className="impact-stats-photo pointer-events-none absolute z-10"
            style={box(449, 928, 162, 182)}
          >
            <Image src={chickenIcon} alt="" fill className="object-contain" sizes="162px" />
          </div>

          <div
            className={`${CARD} absolute flex-row items-center gap-4 px-8 py-8`}
            style={box(596, 866, 652, 235)}
          >
            <p className={`${VALUE} shrink-0 text-[56px] xl:text-[90px]`}>{chickens.value}</p>
            <p className={`${LABEL} text-left text-2xl xl:text-[40px]`}>{chickens.label}</p>
          </div>

          <div
            className="impact-stats-photo pointer-events-none absolute z-10"
            style={box(9, 1059, 428, 580)}
          >
            <Image
              src={fishPortrait}
              alt={fishPortraitAlt}
              fill
              className="object-contain object-bottom"
              sizes="428px"
            />
          </div>

          <div className={`${CARD} absolute items-center p-5 text-center`} style={box(459, 1186, 583, 345)}>
            <p className={`${VALUE} text-[56px] xl:text-[90px]`}>{fish.value}</p>
            <p className={`${LABEL} mt-3 text-2xl xl:text-[40px]`}>{fish.label}</p>
          </div>

          <div
            className="impact-stats-photo pointer-events-none absolute z-10"
            style={box(1040, 1320, 280, 180)}
          >
            <Image src={fishIcon} alt="" fill className="object-contain object-right" sizes="280px" />
          </div>
        </div>

        <div className="lg:hidden">
          <div className="impact-stats-photo relative mx-auto mb-6 aspect-square w-[72%] max-w-[280px]">
            <Image
              src={chickenPortrait}
              alt={chickenPortraitAlt}
              fill
              className="object-contain"
              sizes="280px"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className={`${CARD} min-h-[140px] flex-row items-center gap-2 px-4 py-5`}>
              <p className={`${VALUE} text-[32px]`}>{branches.value}</p>
              <p className={`${LABEL} text-left text-xs`}>{branches.label}</p>
            </div>
            <div className={`${CARD} min-h-[140px] items-center px-3 py-5 text-center`}>
              <Image
                src={locationIcon}
                alt=""
                width={36}
                height={36}
                className="mb-1 h-9 w-9 object-contain"
              />
              <p className={`${VALUE} text-[32px]`}>{districts.value}</p>
              <p className={`${LABEL} mt-1 text-xs`}>Active District</p>
            </div>
            <div className={`${CARD} min-h-[140px] items-center px-3 py-5 text-center`}>
              <p className={`${VALUE} text-[32px]`}>{employees.value}</p>
              <p className={`${LABEL} mt-2 text-xs`}>{employees.label}</p>
            </div>
            <div className={`${CARD} min-h-[140px] items-center px-3 py-5 text-center`}>
              <p className={`${VALUE} text-[32px]`}>{farmers.value}</p>
              <p className={`${LABEL} mt-2 text-xs`}>Registered Farmers & growing Everyday</p>
            </div>
          </div>

          <div className={`${CARD} relative mt-3 min-h-[150px] flex-row items-center justify-between px-5 py-6`}>
            <div>
              <p className={`${VALUE} text-[40px] sm:text-[48px]`}>
                {eggs.value}{" "}
                <span className="ml-2">{chickens.value}</span>
              </p>
              <p className={`${LABEL} mt-2 text-sm`}>Chicken Supplied Every Week</p>
            </div>
            <Image
              src={chickenIcon}
              alt=""
              width={88}
              height={88}
              className="h-[72px] w-[72px] object-contain"
            />
          </div>

          <div className="impact-stats-photo relative mx-auto mt-8 aspect-square w-[72%] max-w-[280px]">
            <Image
              src={fishPortrait}
              alt={fishPortraitAlt}
              fill
              className="object-contain"
              sizes="280px"
            />
          </div>

          <div className={`${CARD} relative mt-3 min-h-[180px] items-center px-5 py-6 text-center`}>
            <p className={`${VALUE} text-[40px] sm:text-[48px]`}>{fish.value}</p>
            <p className={`${LABEL} mt-3 text-sm`}>
              Fishes are supplied every month all over Bangladesh
            </p>
            <Image
              src={fishIcon}
              alt=""
              width={160}
              height={72}
              className="mx-auto mt-4 h-16 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function box(x: number, y: number, w: number, h: number) {
  return {
    left: `${(x / 1248) * 100}%`,
    top: `${(y / 1578) * 100}%`,
    width: `${(w / 1248) * 100}%`,
    height: `${(h / 1578) * 100}%`,
  };
}
