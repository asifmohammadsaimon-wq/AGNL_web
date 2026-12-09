"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const FIGMA_BOUNCY = "back.out(2.2)";
const FIGMA_GENTLE = "sine.inOut";

const TRANSITIONS = [
  { duration: 0.24, ease: FIGMA_BOUNCY, hold: 0, scaleIn: true },
  { duration: 0.256, ease: FIGMA_GENTLE, hold: 0.2, scaleIn: true },
  { duration: 1.022, ease: FIGMA_GENTLE, hold: 0.8, scaleIn: false },
  { duration: 1.022, ease: FIGMA_GENTLE, hold: 0.8, scaleIn: false },
  { duration: 1.022, ease: FIGMA_GENTLE, hold: 0.8, scaleIn: false },
  { duration: 1.022, ease: FIGMA_GENTLE, hold: 0.8, scaleIn: false },
  { duration: 1.022, ease: FIGMA_GENTLE, hold: 0.8, scaleIn: false },
];

interface Props {
  frames: string[];
  alt: string;
}

export function FarmModelAnimation({ frames, alt }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const container = containerRef.current;
      if (!container || !contextSafe || frames.length < 2) return;

      const els = gsap.utils.toArray<HTMLElement>("[data-farm-frame]", container);
      if (els.length < 2) return;

      gsap.set(els, { autoAlpha: 0, scale: 1, transformOrigin: "50% 50%" });
      gsap.set(els[0], { autoAlpha: 1 });

      const showLast = () => {
        gsap.set(els, { autoAlpha: 0, scale: 1 });
        gsap.set(els[els.length - 1], { autoAlpha: 1 });
      };

      const tl = gsap.timeline({ paused: true });

      els.slice(1).forEach((incoming, index) => {
        const step = TRANSITIONS[index] ?? TRANSITIONS[TRANSITIONS.length - 1];
        const outgoing = els[index];

        if (step.hold > 0) {
          tl.to({}, { duration: step.hold });
        }

        tl.fromTo(
          incoming,
          { autoAlpha: 0, scale: step.scaleIn ? 0.62 : 1 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: step.duration,
            ease: step.ease,
            immediateRender: false,
          }
        );
        tl.to(
          outgoing,
          { autoAlpha: 0, duration: step.duration, ease: step.ease },
          "<"
        );
      });

      const play = contextSafe(() => {
        if (tl.progress() === 1) return;
        tl.play();
      });

      const mm = gsap.matchMedia();
      mm.add(
        {
          isReduced: "(prefers-reduced-motion: reduce)",
          canHover:
            "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
          noHover: "(hover: none) and (prefers-reduced-motion: no-preference)",
        },
        (media) => {
          if (media.conditions?.isReduced) {
            showLast();
            return;
          }

          if (media.conditions?.canHover) {
            container.addEventListener("mouseenter", play);
            container.addEventListener("focusin", play);
            return () => {
              container.removeEventListener("mouseenter", play);
              container.removeEventListener("focusin", play);
            };
          }

          if (media.conditions?.noHover) {
            ScrollTrigger.create({
              trigger: container,
              start: "top 72%",
              once: true,
              onEnter: play,
            });
          }
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [frames] }
  );

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      aria-label={alt}
      className="relative w-full aspect-[1440/1022] outline-none"
    >
      {frames.map((src, index) => (
        <div
          key={src}
          data-farm-frame
          className={`absolute inset-0 ${index === 0 ? "" : "opacity-0"}`}
        >
          <Image
            src={src}
            alt=""
            fill
            className="object-contain"
            sizes="(max-width: 1280px) 100vw, 1250px"
            priority={index === 0}
          />
        </div>
      ))}
    </div>
  );
}
