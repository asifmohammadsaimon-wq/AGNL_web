"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import type { SmartFarmingContent } from "@/types/smart-farming";

gsap.registerPlugin(useGSAP);

// The same normalized spring samples drive device travel and the existing heading glow.
const slowStops = [[0, 0], [.03, .0418], [.05, .1012], [.075, .1925], [.10, .2905], [.13, .4057], [.16, .5112], [.20, .6313], [.24, .7271], [.30, .8307], [.36, .8974], [.44, .9488], [.54, .9792], [.66, .9931], [.8, .9982], [1, 1]] as const;
const prototypeSlowEase = "linear(" + slowStops.map(([time, value]) => value + " " + time * 100 + "%").join(", ") + ")";
const deviceEase = (progress: number) => {
  for (let i = 1; i < slowStops.length; i++) {
    const [end, last] = slowStops[i];
    if (progress <= end) {
      const [start, first] = slowStops[i - 1];
      return first + (last - first) * (progress - start) / (end - start);
    }
  }
  return 1;
};

// Bounds and starting X positions are in the Figma frame’s 1440 × 513 coordinate space.
const equipmentGeometry = {
  controller: { fromX: -586.06, x: 462.51, y: 0, w: 512.831, h: 501.32, pngW: 634, pngH: 620, shadow: [426.49, 419, 575.69, 53, 1] },
  ammonia: { fromX: 1548.3, x: 926.3, y: 135.77, w: 213.184, h: 359.066, pngW: 264, pngH: 444, shadow: [878, 462, 315, 29, 0] },
  temperature: { fromX: -2343, x: 283, y: 123.92, w: 213.184, h: 359.066, pngW: 264, pngH: 444, shadow: [226, 448, 315, 29, 0] },
  carbonDioxide: { fromX: 3651.11, x: 1041.11, y: 153.99, w: 213.184, h: 359.066, pngW: 264, pngH: 444, shadow: [990, 477, 315, 29, 0] },
} as const;
const deviceIds = ["controller", "ammonia", "temperature", "carbonDioxide"] as const;

function equipmentRect(left: number, top: number, width: number, height: number) {
  return { left: left / 1440 * 100 + "%", top: top / 513 * 100 + "%", width: width / 1440 * 100 + "%", height: height / 513 * 100 + "%" };
}

// A Figma mouse-enter also fires when scrolling moves a region under the pointer.
export function usePrototypePointerEnter(revealed: boolean, setRevealed: (visible: boolean) => void) {
  const target = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (revealed) return;
    const mouse = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    let cursor: Pick<PointerEvent, "clientX" | "clientY"> | null = null;
    let scheduled: number | null = null;

    const check = () => {
      scheduled = null;
      const element = target.current;
      if (!cursor || !element || !mouse.matches) return;
      const hit = document.elementFromPoint(cursor.clientX, cursor.clientY);
      if (hit && element.contains(hit)) setRevealed(true);
    };
    const schedule = () => {
      if (cursor && scheduled === null && mouse.matches) scheduled = requestAnimationFrame(check);
    };
    const track = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cursor = { clientX: event.clientX, clientY: event.clientY };
      schedule();
    };
    const leave = () => { cursor = null; };
    const pointerOut = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.relatedTarget === null) leave();
    };

    window.addEventListener("pointermove", track, { passive: true });
    window.addEventListener("pointerout", pointerOut, { passive: true });
    window.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("blur", leave);
    return () => {
      window.removeEventListener("pointermove", track);
      window.removeEventListener("pointerout", pointerOut);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("blur", leave);
      if (scheduled !== null) cancelAnimationFrame(scheduled);
    };
  }, [revealed, setRevealed]);

  return target;
}

interface Props {
  title: string;
  highlight: string;
  description?: string;
  image: string;
  imageAlt: string;
  suffix: string;
  equipmentDevices: SmartFarmingContent["connected"]["equipmentDevices"];
  equipmentAlt: string;
  children: ReactNode;
}

export default function ConnectedSection({
  title,
  highlight,
  description,
  image,
  imageAlt,
  suffix,
  equipmentDevices,
  equipmentAlt,
  children,
}: Props) {
  const [equipmentVisible, setEquipmentVisible] = useState(false);
  const equipmentTrigger = usePrototypePointerEnter(equipmentVisible, setEquipmentVisible);
  const controller = useRef<HTMLDivElement>(null);
  const ammonia = useRef<HTMLDivElement>(null);
  const temperature = useRef<HTMLDivElement>(null);
  const carbonDioxide = useRef<HTMLDivElement>(null);
  const deviceRefs = { controller, ammonia, temperature, carbonDioxide };

  useGSAP(() => {
    if (!equipmentVisible) return;
    const devices = { controller: controller.current, ammonia: ammonia.current, temperature: temperature.current, carbonDioxide: carbonDioxide.current };
    const models = deviceIds.map((id) => {
      const g = equipmentGeometry[id];
      return { id, x: g.fromX - g.x };
    });
    const applyTravel = () => {
      for (const { id, x } of models) {
        devices[id]?.style.setProperty("--travel", x / 1440 * 100 + "%");
      }
    };
    applyTravel();
    const timeline = gsap.timeline({
      delay: .2,
      onUpdate: applyTravel,
    });
    for (const model of models) {
      timeline.to(model, { x: 0, duration: 2.5002458, ease: deviceEase }, 0);
    }
    return () => {
      timeline.kill();
    };
  }, { scope: equipmentTrigger, dependencies: [equipmentVisible] });

  return (
    <section
      className="relative isolate mt-10 overflow-clip lg:mt-[53px] lg:pt-[130px]"
      style={{ "--prototype-slow": prototypeSlowEase } as CSSProperties}
    >
      <div className="connected-heading relative z-10 mx-auto w-[calc(100%-32px)] max-w-[892px] text-center">
        <h2 className="mx-auto max-w-[520px] bg-[linear-gradient(180deg,#686966,#a6a9a1)] bg-clip-text text-[32px] font-semibold leading-[1.5] text-transparent lg:max-w-none lg:text-[79px] lg:leading-[1.28]">
          {title} <span className="text-[#5E8B2F]">{highlight}</span> {suffix}
        </h2>
        {description ? (
          <p className="mx-auto mt-5 max-w-[768px] text-[16px] leading-[1.5] text-[#201D1D] lg:mt-[46px] lg:text-[22px] lg:font-light lg:leading-[28px] lg:tracking-[.02em]">
            {description}
          </p>
        ) : null}
      </div>

      <div className="relative isolate min-h-[1673px] lg:min-h-0">
        {/* Stretch the artwork's outermost pixels, including their alpha, without scaling the rock. */}
        <div className={[
          "connected-visual pointer-events-none absolute left-1/2 top-0 -z-10 h-full min-h-[1673px] w-[max(439px,117%)] -translate-x-1/2 overflow-hidden lg:top-auto lg:bottom-0 lg:h-[calc(100%+434px)] lg:min-h-0 lg:w-[min(127.361vw,1834px)] min-[114.625rem]:w-full",
          "min-[114.625rem]:before:absolute min-[114.625rem]:before:inset-x-0 min-[114.625rem]:before:top-[16.44%] min-[114.625rem]:before:h-[calc(1834px*3186/1536)]",
          "min-[114.625rem]:before:[border-image-source:var(--connected-artwork)] min-[114.625rem]:before:[border-image-slice:0_1] min-[114.625rem]:before:[border-image-width:0_max(0px,calc(50%_-_915px))]",
        ].join(" ")}>
          <Image
            src={image}
            alt={imageAlt}
            onLoad={({ currentTarget }) => {
              currentTarget.parentElement?.style.setProperty("--connected-artwork", `url("${currentTarget.currentSrc}")`);
            }}
            width={1536}
            height={3186}
            sizes="(max-width: 1023px) 117vw, 1834px"
            className="absolute top-0 h-full w-full max-w-none object-cover lg:top-[16.44%] lg:h-auto lg:object-contain min-[114.625rem]:left-1/2 min-[114.625rem]:w-[1834px] min-[114.625rem]:-translate-x-1/2"
          />
        </div>
        <div
          ref={equipmentTrigger}
          className="group/equipment absolute inset-x-0 z-10 top-[46px] h-[158px] overflow-hidden outline-offset-[-4px] lg:top-[83px] lg:h-[min(35.625vw,513px)]"
          tabIndex={0}
          aria-label={equipmentAlt}
          data-revealed={equipmentVisible}
          onMouseEnter={() => setEquipmentVisible(true)}
          onFocus={() => setEquipmentVisible(true)}
        >
          <div className="absolute left-[calc(50%-34.5px)] top-0 aspect-[1440/513] w-[445px] max-w-none -translate-x-1/2 @container lg:left-1/2 lg:w-full lg:max-w-[1440px]">
            {deviceIds.map((id) => {
              const g = equipmentGeometry[id];
              const asset = equipmentDevices[id];
              const [sx, sy, sw, sh, angle] = g.shadow;
              return (
                <div
                  key={id}
                  ref={deviceRefs[id]}
                  className="pointer-events-none absolute inset-0 lg:translate-x-[var(--travel)] pointer-coarse:lg:translate-x-0 motion-reduce:lg:translate-x-0"
                  data-equipment-layer={id}
                  style={{ "--travel": (g.fromX - g.x) / 1440 * 100 + "%" } as CSSProperties}
                >
                  {[0, 1].map((layer) => (
                    <span
                      key={layer}
                      aria-hidden="true"
                      className="absolute rounded-[50%] bg-[radial-gradient(ellipse_closest-side,rgba(0,0,0,.86),transparent)] blur-[.3785cqw]"
                      style={{ ...equipmentRect(sx, sy, sw, sh), rotate: angle + "deg" }}
                    />
                  ))}
                  <Image
                    src={asset.src}
                    loading="eager"
                    fetchPriority="low"
                    alt={asset.alt}
                    width={g.pngW}
                    height={g.pngH}
                    sizes={id === "controller" ? "(max-width: 1023px) 159px, 513px" : "(max-width: 1023px) 66px, 214px"}
                    className="absolute max-w-none object-contain"
                    style={equipmentRect(g.x, g.y, g.w, g.h)}
                  />
                </div>
              );
            })}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
