"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";

import { images } from "@/lib/agrigate-app-images";

gsap.registerPlugin(useGSAP, CustomEase);
const approachEase = CustomEase.create("agrigate-hand-approach", "0,0,0.58,1");
const handPhase = "--hand-approach";

// Mobile positioning uses the scale of the 375 px Figma artwork.
const phoneHeroClasses = [
  "relative h-[967px] overflow-hidden [background:#fff]",
  "[@media(max-width:1024px)]:h-[77.36vw]",
  "[@media(max-width:767px)]:[--phone-unit:min(1vw,4.56px)] [@media(max-width:767px)]:h-[max(620px,calc(var(--phone-unit)*230.02))]!",
].join(" ");

const phoneStageClasses = [
  "relative [height:calc(100%_-_83px)] [perspective:1200px]",
  "[@media(max-width:1024px)]:h-[70.72vw]",
  "[@media(max-width:767px)]:h-full! [@media(max-width:767px)]:motion-reduce:[--hand-approach:1]",
].join(" ");

const heroPhoneClasses = [
  "absolute block will-change-transform z-[2] top-[41px] left-[50%] w-[526px] h-auto aspect-[526/843] object-contain [transform:translateX(-50%)_rotateZ(0deg)_rotateX(0deg)_scale(1)]",
  "[transform-origin:50%_50%] [filter:drop-shadow(0_18px_18px_rgba(0,_0,_0,_0.14))]",
  "[animation:agrigate-app-phone-keyframes_1.2s_cubic-bezier(0.25,_1,_0.5,_1)_1s_forwards]",
  "[@media(max-width:1024px)]:top-[3.28vw] [@media(max-width:1024px)]:w-[42.08vw] [@media(max-width:1024px)]:[animation-name:agrigate-app-phone-keyframes-mobile]",
  "[@media(max-width:767px)]:top-[21.73%]! [@media(max-width:767px)]:left-[calc(50%+var(--phone-unit)*4.53)] [@media(max-width:767px)]:w-[calc(var(--phone-unit)*82.93)]! [@media(max-width:767px)]:animate-none! [@media(max-width:767px)]:filter-none [@media(max-width:767px)]:[transform:translate(calc(-50%_+_var(--phone-unit)*3.47),calc(var(--phone-unit)*-21.6))_rotate(-20.38deg)_scale(.74)]",
].join(" ");

const heroHandClasses = "absolute block will-change-transform z-[3] pointer-events-none opacity-[1] [filter:drop-shadow(0_18px_20px_rgba(0,_0,_0,_0.12))]";

const heroHandTopClasses = [
  "[&.hero-hand-top]:top-[-20px] [&.hero-hand-top]:left-[-89px] [&.hero-hand-top]:w-[980px] [&.hero-hand-top]:[transform:translate3d(-100%,_0,_0)]",
  "[&.hero-hand-top]:[animation:agrigate-app-top-hand-keyframes_1.2s_cubic-bezier(0.25,_1,_0.5,_1)_1s_forwards]",
  "[&.hero-hand-top]:[@media(max-width:1024px)]:top-[-1.6vw] [&.hero-hand-top]:[@media(max-width:1024px)]:left-[-7.12vw]",
  "[&.hero-hand-top]:[@media(max-width:1024px)]:w-[78.4vw]",
  "[&.hero-hand-top]:[@media(max-width:767px)]:top-[calc(var(--phone-unit)*-12.82)]! [&.hero-hand-top]:[@media(max-width:767px)]:left-[calc(50%_-_var(--phone-unit)*71.96)]! [&.hero-hand-top]:[@media(max-width:767px)]:w-[calc(var(--phone-unit)*121.7)]! [&.hero-hand-top]:[@media(max-width:767px)]:filter-none [&.hero-hand-top]:[@media(max-width:767px)]:[transform:translate3d(0,calc(var(--phone-unit)*-14*(1_-_var(--hand-approach,0))),0)_rotate(-18.58deg)] [&.hero-hand-top]:[@media(max-width:767px)]:animate-none!",
].join(" ");

const heroHandBottomClasses = [
  "[&.hero-hand-bottom]:right-[-162px] [&.hero-hand-bottom]:bottom-10 [&.hero-hand-bottom]:w-[1060px]",
  "[&.hero-hand-bottom]:[transform:translate3d(100%,_0,_0)_rotate(35deg)]",
  "[&.hero-hand-bottom]:[animation:agrigate-app-bottom-hand-keyframes_1.2s_cubic-bezier(0.25,_1,_0.5,_1)_1s_forwards]",
  "[&.hero-hand-bottom]:[@media(max-width:1024px)]:right-[-12.96vw] [&.hero-hand-bottom]:[@media(max-width:1024px)]:bottom-[3.2vw]",
  "[&.hero-hand-bottom]:[@media(max-width:1024px)]:w-[84.8vw]",
  "[&.hero-hand-bottom]:[@media(max-width:767px)]:top-[calc(var(--phone-unit)*147.53)] [&.hero-hand-bottom]:[@media(max-width:767px)]:bottom-auto! [&.hero-hand-bottom]:[@media(max-width:767px)]:right-auto! [&.hero-hand-bottom]:[@media(max-width:767px)]:left-[calc(50%_-_var(--phone-unit)*40.71)] [&.hero-hand-bottom]:[@media(max-width:767px)]:w-[calc(var(--phone-unit)*142.82)]! [&.hero-hand-bottom]:[@media(max-width:767px)]:filter-none [&.hero-hand-bottom]:[@media(max-width:767px)]:[transform:translate3d(0,calc(var(--phone-unit)*14*(1_-_var(--hand-approach,0))),0)_rotate(70.99deg)] [&.hero-hand-bottom]:[@media(max-width:767px)]:animate-none!",
].join(" ");

export function PhoneHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const hasPlayed = useRef(false);

  useGSAP((_, contextSafe) => {
    const stage = stageRef.current;
    if (!stage || !contextSafe) return;

    const media = gsap.matchMedia();
    media.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      // Returning to the mobile breakpoint must not replay the entrance.
      if (hasPlayed.current) {
        gsap.set(stage, { [handPhase]: 1 });
        return;
      }

      let cancelled = false;
      const hands = stage.querySelectorAll<HTMLImageElement>(".hero-hand");
      // One shared tween reaches the closest pose and leaves both hands there.
      const entrance = gsap.fromTo(stage, { [handPhase]: 0 }, {
        [handPhase]: 1,
        duration: 1.25,
        ease: approachEase,
        paused: true,
      });

      // Decode both images before playback so a cold cache cannot stagger their entrance.
      const ready = Array.from(hands, (hand) => {
        hand.loading = "eager";
        return hand.decode().catch(() => undefined);
      });
      void Promise.all(ready).then(contextSafe(() => {
        if (cancelled) return;
        hasPlayed.current = true;
        entrance.play(0);
      }));

      return () => { cancelled = true; };
    });
    return () => media.revert();
  }, { scope: stageRef });

  return (
    <section
      className={`phone-hero ${phoneHeroClasses}`}
      aria-label="Agrigate mobile app preview"
    >
      <div ref={stageRef} className={`phone-stage ${phoneStageClasses}`}>
        <Image
          className={`hero-hand hero-hand-top ${heroHandClasses} ${heroHandTopClasses}`}
          {...images.hero.handLeft}
          alt=""
          aria-hidden="true"
          sizes="(max-width: 456px) 122vw, (max-width: 767px) 555px, 760px"
        />
        <Image
          className={`hero-phone ${heroPhoneClasses}`}
          {...images.hero.phone}
          alt="Agrigate mobile app screen"
          sizes="(max-width: 456px) 83vw, (max-width: 767px) 379px, 526px"
          priority
        />
        <Image
          className={`hero-hand hero-hand-bottom ${heroHandClasses} ${heroHandBottomClasses}`}
          {...images.hero.handRight}
          alt=""
          aria-hidden="true"
          sizes="(max-width: 456px) 143vw, (max-width: 767px) 652px, 820px"
        />
      </div>
    </section>
  );
}
