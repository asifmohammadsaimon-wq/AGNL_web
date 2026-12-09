"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type {
  HomeHatcherySection,
  HomeSectionBadge,
} from "@/lib/home-sections";
import { LazyPosterImage } from "@/components/lazy-poster-image";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Badge: small white pill with a soft drop shadow, no border (reference style)
function SectionBadge({ label }: { label: string }) {
  return (
    <span className="w-[236px] inline-flex h-8 items-center justify-center whitespace-nowrap rounded-full bg-[#F8FBF2] text-xs md:text-sm leading-none text-[#201D1D]/80 shadow-[4px_4px_12px_rgba(0,0,0,0.08)]">
      {label}
    </span>
  );
}

export function PoultryMonitoringSection({
  badge,
  title,
  description,
  image,
  poster,
  imageAlt,
  href,
}: HomeSectionBadge) {
  const mediaClass =
    "absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]";

  return (
    <div className="pb-16 md:pb-20">
      <div className="page-shell text-center">
        <SectionBadge label={badge} />
        <h2 className="text-[32px] md:text-[42px] lg:text-[48px] font-normal text-[#1A3E29] mt-5 mb-3 leading-[1.5]">
          {title}
        </h2>
        <p className="text-[#201D1D]/80 text-base md:text-xl leading-[1.5] max-w-[920px] mx-auto mb-10 md:mb-12">
          {description}
        </p>

        <Link href={href} className="block group">
          {/* Gradient frame around the video.
              CSS `border-image` ignores border-radius, so the 7px border is the
              gradient painted on the wrapper, with the media inset by 7px. */}
          <div
            className="relative w-full aspect-[1250/594] rounded-[32px] shadow-[0_8px_28px_rgba(26,62,41,0.12)]"
            style={{
              background:
                "linear-gradient(106.78deg, rgba(255, 255, 255, 0.18) 9.23%, rgba(51, 51, 51, 0.18) 53.52%, rgba(161, 161, 161, 0.18) 75.67%, rgba(102, 102, 102, 0.18) 97.82%)",
            }}
          >
            <div className="absolute inset-[7px] overflow-hidden rounded-[25px]">
              {poster ? (
                <LazyPosterImage
                  src={image}
                  poster={poster}
                  alt={imageAlt}
                  className={mediaClass}
                />
              ) : (
                <img
                  src={image}
                  alt={imageAlt}
                  loading="lazy"
                  decoding="async"
                  className={mediaClass}
                />
              )}
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

/* ========================================================================== */
/*  Hatchery card                                                             */
/*                                                                            */
/*  Rest  : hatchery photo fills the card.                                    */
/*  Hover : the photo slides down out of the card, revealing the deep-teal    */
/*          background; the chick-in-hand grows a little and drifts right.    */
/*  Leave : the same tweens play back out, same duration and ease.            */
/* ========================================================================== */

const HATCH_EASE = "power3.out";
const HATCH_DURATION = 0.9; // seconds, used for coming in AND going out
const BG_SLIDE = 102; // yPercent the photo slides down on hover (fully out of the card)
const HAND_SCALE = 1.08;
const HAND_SHIFT_X = 4; // xPercent
const HAND_SHIFT_Y = 3; // yPercent

// Chick-in-hand placement, in % of the card (tune to the exported artwork)
const HAND_BOX = { right: "-2%", top: "6%", width: "42%", height: "88%" };

/* ========================================================================== */
/*  Glass "Learn More" button (timings measured from the Figma recording)     */
/*                                                                            */
/*  Rest  : solid green, label on the left, arrow on the right.               */
/*  Hover : turns dark translucent teal with a light 1px edge, the label      */
/*          slides to the centre and the arrow fades out. A single thin       */
/*          diagonal glass streak crosses the button.                         */
/*  Leave : everything returns, and the streak crosses once more.             */
/*  (The hover is on the BUTTON itself, not the whole card.)                  */
/* ========================================================================== */

const BTN_DURATION = 0.55; // colour / label / arrow, in AND out
const BTN_EASE = "power2.out";
const BTN_SHINE_DURATION = 0.9; // one pass of the streak
const BTN_REST_BG = "rgba(94, 139, 47, 1)";
const BTN_REST_BORDER = "rgba(255, 255, 255, 0.28)";
const BTN_HOVER_BG = "rgba(10, 40, 56, 0.65)";
const BTN_HOVER_BORDER = "rgba(190, 225, 235, 0.6)";
// Thin "/" streak: a very fine bright core inside a faint, narrow glow.
const BTN_SHINE_BG =
  "linear-gradient(115deg, rgba(255,255,255,0) 47%, rgba(255,255,255,0.1) 48.6%, rgba(255,255,255,0.85) 49.8%, rgba(255,255,255,0.85) 50.2%, rgba(255,255,255,0.1) 51.4%, rgba(255,255,255,0) 53%)";

function GlassButton({ label }: { label: string }) {
  const btnRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const shineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const btn = btnRef.current;
      const labelEl = labelRef.current;
      const arrowEl = arrowRef.current;
      const shineEl = shineRef.current;
      if (!btn || !labelEl || !arrowEl || !shineEl || !contextSafe) return;

      const reduced = () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // one pass of the streak, left → right
      const sweep = () => {
        if (reduced()) return;
        gsap.killTweensOf(shineEl);
        gsap.fromTo(
          shineEl,
          { autoAlpha: 1, backgroundPosition: "100% 0" },
          {
            backgroundPosition: "0% 0",
            duration: BTN_SHINE_DURATION,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.set(shineEl, { autoAlpha: 0 });
            },
          },
        );
      };

      const enter = contextSafe(() => {
        const dur = reduced() ? 0 : BTN_DURATION;
        // distance that centres the label once the arrow is gone
        const shift =
          (btn.clientWidth - labelEl.offsetWidth) / 2 - labelEl.offsetLeft;
        gsap.to(btn, {
          backgroundColor: BTN_HOVER_BG,
          borderColor: BTN_HOVER_BORDER,
          duration: dur,
          ease: BTN_EASE,
          overwrite: true,
        });
        gsap.to(labelEl, {
          x: shift,
          duration: dur,
          ease: BTN_EASE,
          overwrite: true,
        });
        gsap.to(arrowEl, {
          autoAlpha: 0,
          x: shift * 0.6,
          duration: dur,
          ease: BTN_EASE,
          overwrite: true,
        });
        sweep();
      });

      const leave = contextSafe(() => {
        const dur = reduced() ? 0 : BTN_DURATION;
        gsap.to(btn, {
          backgroundColor: BTN_REST_BG,
          borderColor: BTN_REST_BORDER,
          duration: dur,
          ease: BTN_EASE,
          overwrite: true,
        });
        gsap.to(labelEl, {
          x: 0,
          duration: dur,
          ease: BTN_EASE,
          overwrite: true,
        });
        gsap.to(arrowEl, {
          autoAlpha: 1,
          x: 0,
          duration: dur,
          ease: BTN_EASE,
          overwrite: true,
        });
        sweep();
      });

      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine)", () => {
        btn.addEventListener("mouseenter", enter);
        btn.addEventListener("mouseleave", leave);
        return () => {
          btn.removeEventListener("mouseenter", enter);
          btn.removeEventListener("mouseleave", leave);
        };
      });

      return () => {
        mm.revert();
        gsap.killTweensOf([btn, labelEl, arrowEl, shineEl]);
      };
    },
    { scope: btnRef },
  );

  return (
    <span
      ref={btnRef}
      className="relative inline-flex items-center overflow-hidden rounded-full border backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
      style={{
        height: "clamp(38px, 3.7cqw, 46px)",
        width: "clamp(140px, 12.4cqw, 156px)",
        paddingLeft: "clamp(16px, 1.9cqw, 24px)",
        fontSize: "clamp(13px, 1.2cqw, 15px)",
        backgroundColor: BTN_REST_BG,
        borderColor: BTN_REST_BORDER,
        backgroundBlendMode: "screen",
      }}
    >
      {/* glass streak (masked by the button's rounded overflow) */}
      <span
        ref={shineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          backgroundImage: BTN_SHINE_BG,
          backgroundSize: "300% 100%",
          backgroundPosition: "100% 0",
          backgroundRepeat: "no-repeat",
        }}
      />
      <span ref={labelRef} className="relative whitespace-nowrap text-white">
        {label}
      </span>
      <span ref={arrowRef} className="relative ml-3 inline-flex text-white">
        <ArrowRight className="h-[1.1em] w-[1.1em]" strokeWidth={1.75} />
      </span>
    </span>
  );
}

type HatcheryProps = Pick<
  HomeHatcherySection,
  "badge" | "title" | "image" | "imageAlt" | "href"
> & {
  cardTitle?: string;
  cardDescription?: string;
  buttonLabel?: string;
  inHandChickenImage?: string;
};

export function HatcherySection({
  badge,
  title,
  image,
  imageAlt,
  href,
  cardTitle,
  cardDescription,
  buttonLabel = "Learn More",
  inHandChickenImage,
}: HatcheryProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const card = cardRef.current;
      const bgEl = bgRef.current;
      const fadeEl = fadeRef.current;
      const skyEl = skyRef.current;
      const handEl = handRef.current;
      if (!card || !bgEl || !fadeEl || !skyEl || !contextSafe) return;

      // Rest state
      gsap.set(bgEl, { yPercent: 0 });
      gsap.set(fadeEl, { autoAlpha: 1 });
      gsap.set(skyEl, { autoAlpha: 1 });
      if (handEl) {
        gsap.set(handEl, {
          scale: 1,
          xPercent: 0,
          yPercent: 0,
          transformOrigin: "100% 50%",
        });
      }

      const play = contextSafe(() => {
        gsap.to(bgEl, {
          yPercent: BG_SLIDE,
          duration: HATCH_DURATION,
          ease: HATCH_EASE,
          overwrite: true,
        });
        // fade the photo out during the second half of the slide so no sliver
        // or hard edge is left behind on the teal background
        gsap.to(fadeEl, {
          autoAlpha: 0,
          duration: HATCH_DURATION * 0.5,
          delay: HATCH_DURATION * 0.5,
          ease: "power1.in",
          overwrite: true,
        });
        // the sky extension (same colours as the photo's top edge) fades out at
        // the same time, leaving only the deep-teal background
        gsap.to(skyEl, {
          autoAlpha: 0,
          duration: HATCH_DURATION * 0.5,
          delay: HATCH_DURATION * 0.5,
          ease: "power1.in",
          overwrite: true,
        });
        if (handEl) {
          gsap.to(handEl, {
            scale: HAND_SCALE,
            xPercent: HAND_SHIFT_X,
            yPercent: HAND_SHIFT_Y,
            duration: HATCH_DURATION,
            ease: HATCH_EASE,
            overwrite: true,
          });
        }
      });

      const reverse = contextSafe(() => {
        gsap.to(bgEl, {
          yPercent: 0,
          duration: HATCH_DURATION,
          ease: HATCH_EASE,
          overwrite: true,
        });
        gsap.to(fadeEl, {
          autoAlpha: 1,
          duration: HATCH_DURATION * 0.5,
          ease: "power1.out",
          overwrite: true,
        });
        gsap.to(skyEl, {
          autoAlpha: 1,
          duration: HATCH_DURATION * 0.5,
          ease: "power1.out",
          overwrite: true,
        });
        if (handEl) {
          gsap.to(handEl, {
            scale: 1,
            xPercent: 0,
            yPercent: 0,
            duration: HATCH_DURATION,
            ease: HATCH_EASE,
            overwrite: true,
          });
        }
      });

      const jumpHover = contextSafe(() => {
        gsap.set(bgEl, { yPercent: BG_SLIDE });
        gsap.set([fadeEl, skyEl], { autoAlpha: 0 });
        if (handEl)
          gsap.set(handEl, {
            scale: HAND_SCALE,
            xPercent: HAND_SHIFT_X,
            yPercent: HAND_SHIFT_Y,
          });
      });
      const jumpRest = contextSafe(() => {
        gsap.set(bgEl, { yPercent: 0 });
        gsap.set([fadeEl, skyEl], { autoAlpha: 1 });
        if (handEl) gsap.set(handEl, { scale: 1, xPercent: 0, yPercent: 0 });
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
            card.addEventListener("mouseenter", jumpHover);
            card.addEventListener("mouseleave", jumpRest);
            card.addEventListener("focusin", jumpHover);
            card.addEventListener("focusout", jumpRest);
            return () => {
              card.removeEventListener("mouseenter", jumpHover);
              card.removeEventListener("mouseleave", jumpRest);
              card.removeEventListener("focusin", jumpHover);
              card.removeEventListener("focusout", jumpRest);
            };
          }

          if (media.conditions?.canHover) {
            card.addEventListener("mouseenter", play);
            card.addEventListener("mouseleave", reverse);
            card.addEventListener("focusin", play);
            card.addEventListener("focusout", reverse);
            return () => {
              card.removeEventListener("mouseenter", play);
              card.removeEventListener("mouseleave", reverse);
              card.removeEventListener("focusin", play);
              card.removeEventListener("focusout", reverse);
            };
          }

          // Touch: play while the card is in the middle of the viewport.
          if (media.conditions?.noHover) {
            const st = ScrollTrigger.create({
              trigger: card,
              start: "top 72%",
              end: "bottom 28%",
              onEnter: play,
              onEnterBack: play,
              onLeave: reverse,
              onLeaveBack: reverse,
            });
            return () => st.kill();
          }
        },
      );

      return () => {
        mm.revert();
        gsap.killTweensOf([bgEl, fadeEl, skyEl, handEl].filter(Boolean));
      };
    },
    { scope: cardRef },
  );

  return (
    // Fills whatever height the parent gives it. With no parent height the card
    // falls back to the 1440 x 409 design ratio (never shorter than 220px).
    <div
      className="flex h-full min-h-0 w-full flex-col"
      style={{
        background: "linear-gradient(180deg, #F8FBF1 0%, #FFFFFF 91.97%)",
      }}
    >
      <div className="page-shell flex h-full min-h-0 flex-col items-center text-center">
        <SectionBadge label={badge} />
        <h2 className="text-[32px] md:text-[42px] lg:text-[48px] font-normal text-[#1A3E29] mt-5 mb-10 md:mb-12 leading-[1.5]">
          {title}
        </h2>

        <Link
          ref={cardRef}
          href={href}
          aria-label={cardTitle ?? imageAlt}
          className="group relative isolate block min-h-[220px] w-full flex-1 aspect-[1440/409] overflow-hidden border border-white/25 text-left [container-type:inline-size] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E8B2F]"
          style={{
            // deep teal revealed when the photo slides away
            background:
              "linear-gradient(180deg, #033C56 0%, #04485F 60%, #0B4A5E 100%)",
          }}
        >
          {/* Sky extension: the photo's own top rows, stretched down and blurred,
              so the colour revealed above the sliding photo is exactly the
              photo's sky colour (no visible seam while it animates). */}
          <div
            ref={skyRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className="absolute inset-[-24px]"
              style={{ filter: "blur(14px)" }}
            >
              <div
                className="absolute inset-0 origin-top"
                style={{
                  clipPath: "inset(0 0 96% 0)", // keep only the top 4% of the photo
                  transform: "scaleY(25)", // …and stretch it over the whole card
                }}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1280px) 100vw, 1250px"
                />
              </div>
            </div>
            {/* same darkening the photo has, so the two match left to right */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-transparent" />
          </div>

          {/* hatchery photo – slides down on hover */}
          <div ref={bgRef} className="absolute inset-0 will-change-transform">
            <div ref={fadeRef} className="absolute inset-0">
              <Image
                src={image}
                alt={imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1280px) 100vw, 1250px"
              />
              {/* keeps the copy readable over the photo */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-transparent" />
            </div>
          </div>

          {/* chick in hand */}
          {inHandChickenImage ? (
            <div
              ref={handRef}
              className="absolute will-change-transform"
              style={HAND_BOX}
            >
              <Image
                src={inHandChickenImage}
                alt=""
                fill
                className="object-contain object-right"
                sizes="(max-width: 1280px) 45vw, 520px"
              />
            </div>
          ) : null}

          {/* copy */}
          <div className="absolute left-[4.2%] top-1/2 flex max-w-[56%] -translate-y-1/2 flex-col items-start gap-[2.2cqw] sm:gap-4">
            {cardTitle ? (
              <h3
                className="m-0 font-medium leading-[1.2] text-white"
                style={{ fontSize: "clamp(20px, 2.88cqw, 36px)" }}
              >
                {cardTitle}
              </h3>
            ) : null}
            {cardDescription ? (
              <p
                className="m-0 text-white/90 leading-[1.5]"
                style={{ fontSize: "clamp(12px, 1.28cqw, 16px)" }}
              >
                {cardDescription}
              </p>
            ) : null}
            <GlassButton label={buttonLabel} />
          </div>
        </Link>
      </div>
    </div>
  );
}
