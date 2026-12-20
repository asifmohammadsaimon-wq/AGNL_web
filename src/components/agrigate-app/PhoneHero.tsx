import Image from "next/image";

import { images } from "@/lib/agrigate-app-images";

const phoneHeroClasses = [
  "relative h-[967px] overflow-hidden [background:#fff]",
  "[@media(max-width:1024px)]:h-[77.36vw]",
].join(" ");

const phoneStageClasses = [
  "relative [height:calc(100%_-_83px)] [perspective:1200px]",
  "[@media(max-width:1024px)]:h-[70.72vw]",
].join(" ");

const heroPhoneClasses = [
  "absolute block will-change-transform z-[2] top-[41px] left-[50%] w-[526px] h-auto [transform:translateX(-50%)_rotateZ(0deg)_rotateX(0deg)_scale(1)]",
  "[transform-origin:50%_50%] [filter:drop-shadow(0_18px_18px_rgba(0,_0,_0,_0.14))]",
  "[animation:agrigate-app-phone-keyframes_1.2s_cubic-bezier(0.25,_1,_0.5,_1)_1s_forwards]",
  "[@media(max-width:1024px)]:top-[3.28vw] [@media(max-width:1024px)]:w-[42.08vw] [@media(max-width:1024px)]:[animation-name:agrigate-app-phone-keyframes-mobile]",
].join(" ");

const heroHandClasses = "absolute block will-change-transform z-[3] pointer-events-none opacity-[1] [filter:drop-shadow(0_18px_20px_rgba(0,_0,_0,_0.12))]";

const heroHandTopClasses = [
  "[&.hero-hand-top]:top-[-20px] [&.hero-hand-top]:left-[-89px] [&.hero-hand-top]:w-[980px] [&.hero-hand-top]:[transform:translate3d(-100%,_0,_0)]",
  "[&.hero-hand-top]:[animation:agrigate-app-top-hand-keyframes_1.2s_cubic-bezier(0.25,_1,_0.5,_1)_1s_forwards]",
  "[&.hero-hand-top]:[@media(max-width:1024px)]:top-[-1.6vw] [&.hero-hand-top]:[@media(max-width:1024px)]:left-[-7.12vw]",
  "[&.hero-hand-top]:[@media(max-width:1024px)]:w-[78.4vw]",
].join(" ");

const heroHandBottomClasses = [
  "[&.hero-hand-bottom]:right-[-162px] [&.hero-hand-bottom]:bottom-10 [&.hero-hand-bottom]:w-[1060px]",
  "[&.hero-hand-bottom]:[transform:translate3d(100%,_0,_0)_rotate(35deg)]",
  "[&.hero-hand-bottom]:[animation:agrigate-app-bottom-hand-keyframes_1.2s_cubic-bezier(0.25,_1,_0.5,_1)_1s_forwards]",
  "[&.hero-hand-bottom]:[@media(max-width:1024px)]:right-[-12.96vw] [&.hero-hand-bottom]:[@media(max-width:1024px)]:bottom-[3.2vw]",
  "[&.hero-hand-bottom]:[@media(max-width:1024px)]:w-[84.8vw]",
].join(" ");

export function PhoneHero() {
  return (
    <section className={`phone-hero ${phoneHeroClasses}`} aria-label="Agrigate mobile app preview">
      <div className={`phone-stage ${phoneStageClasses}`}>
        <Image
          className={`hero-hand hero-hand-top ${heroHandClasses} ${heroHandTopClasses}`}
          {...images.hero.handLeft}
          alt=""
          aria-hidden="true"
          sizes="760px"
        />
        <Image
          className={`hero-phone ${heroPhoneClasses}`}
          {...images.hero.phone}
          alt="Agrigate mobile app screen"
          sizes="(max-width: 600px) 300px, 526px"
          priority
        />
        <Image
          className={`hero-hand hero-hand-bottom ${heroHandClasses} ${heroHandBottomClasses}`}
          {...images.hero.handRight}
          alt=""
          aria-hidden="true"
          sizes="820px"
        />
      </div>
    </section>
  );
}
