"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { HomepageTechnology } from "@/lib/homepage";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Smooth, fast deceleration. Hover and leave are separate ease-out tweens
// (never a reversed timeline) so both directions feel the same.
const EASE = "power3.out";

/*
  Two layered hover behaviours, taken from the Figma prototype recording.

  "zoom" (card 1 – app)
    bg    – rests zoomed in (corner shapes are cropped out); zooms out on hover
    phone – rests zoomed in + centred; zooms out to its normal spot on hover
    text  – hidden at rest; slides in from the left + fades in on hover

  "reveal" (card 2 – farm)
    bg     – the empty farm, always visible
    text   – live 48px headline "Your Farm, Connected in One Touch." slides in
             from the left
    farmer – slides in from the right edge and back out, NO fade
    icons  – keep their own native size; arrive TOGETHER with the farmer (same
             start), all spinning + popping in around the phone, then a glass shine sweeps over all of them at once
             (there and back) for as long as the pointer stays on the card
    Leaving plays everything back out with its own ease-out.
*/
type HoverEffect = "zoom" | "reveal";

type CardData = {
  image: string;
  alt: string;
  href: string;
  hoverDuration?: number;
  // layers (all optional – card falls back to just `image`)
  phoneImage?: string;
  textImage?: string;
  menImage?: string;
  healthImage?: string;
  humidityImage?: string;
  networkImage?: string;
  waterImage?: string;
  notificationImage?: string;
};

type BannerProps = CardData & { effect: HoverEffect };

/* ========================== APP CARD (zoom) ========================== */
/* Layer placement, in % of the card (artwork is 1250 x 594) */
const PHONE_BOX = { left: "39%", top: "0%", width: "40%", height: "100%" };
const TEXT_BOX = { left: "4.7%", top: "9%", width: "27.8%", height: "15.8%" };

/* Resting (zoomed-in) state; hover returns every layer to normal */
const BG_SCALE = 1.5; // background zoom at rest (hides the corner shapes)
const BG_ORIGIN = "50% 50%";
const PHONE_SCALE = 1.6;
const PHONE_SHIFT = -16; // xPercent that centres the zoomed phone
const TEXT_SHIFT = -35; // xPercent of the hidden headline

/* ========================== FARM CARD (reveal) ========================== */
// Live headline (replaces the old textImage SVG). 48px at the 1250px card
// width; `cqw` makes it scale down with the card on smaller screens.
const FARM_TITLE = ["Your Farm, Connected", "in One Touch."];
const FARM_TITLE_PX = 48;
// soft green halo around the white letters (as in the Figma prototype)
const FARM_TITLE_GLOW =
  "0 0 14px rgba(94,200,120,0.55), 0 0 32px rgba(94,170,80,0.4)";
const FARM_TEXT_POS = { left: "5%", top: "6%" };
const MAN_BOX = { left: "58%", top: "0%", width: "42%", height: "100%" };
const FARM_TEXT_SHIFT = -30; // xPercent the headline starts from
const MAN_SHIFT = 100; // xPercent the farmer starts from (fully outside the card, no fade)

// Icon centres in % of the card. Each icon keeps its own native size: the
// SVG's width/height are measured and scaled against the 1250px card artwork.
// Swap the x/y values if an icon lands on the wrong spot.
const CARD_ART_WIDTH = 1250;
const FARM_ICONS = [
  { key: "notificationImage", reverseShine: false, x: 61.9, y: 45 },
  { key: "healthImage", reverseShine: false, x: 70.9, y: 44 },
  { key: "humidityImage", reverseShine: false, x: 58.5, y: 64.8 },
  { key: "waterImage", reverseShine: false, x: 76, y: 64 },
  { key: "networkImage", reverseShine: true, x: 67.2, y: 80 },
] as const;

const ICON_ROTATE_FROM = -90; // degrees the icons spin in from
const SHINE_DURATION = 1.1; // one pass of the glass sweep (there and back = 2x)
const SHINE_PAUSE = 1.2; // rest between sweeps
const FARM_IN_OUT = 0.5; // share of hoverDuration used by EVERY farm tween, in and out

// File names can contain spaces; encode them so next/image accepts the URL.
const safeSrc = (src: string) => src.replace(/ /g, "%20");
const isSvg = (src: string) => src.toLowerCase().endsWith(".svg");

function Layer({
  src,
  alt = "",
  className = "object-contain",
  sizes,
}: {
  src: string;
  alt?: string;
  className?: string;
  sizes: string;
}) {
  return (
    <Image
      src={safeSrc(src)}
      alt={alt}
      fill
      className={className}
      sizes={sizes}
      unoptimized={isSvg(src)}
    />
  );
}

/*
  One farm icon at its native size. Structure:
    positioned box (centred on x/y, sized from the SVG's own dimensions)
      └─ [data-pop]   spin + scale + fade in (GSAP)
           ├─ <img>
           └─ [data-shine]  glass sweep, masked to the icon's own shape
*/
function FarmIcon({
  src,
  x,
  y,
  reverseShine = false,
}: {
  src: string;
  x: number;
  y: number;
  reverseShine?: boolean;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  const measure = () => {
    const img = imgRef.current;
    if (img && img.naturalWidth && img.naturalHeight) {
      setSize({ w: img.naturalWidth, h: img.naturalHeight });
    }
  };

  useEffect(() => {
    // image may already be cached/complete before hydration
    if (imgRef.current?.complete) measure();
  }, []);

  const url = safeSrc(src);
  const mask = `url("${url}")`;

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size ? `${(size.w / CARD_ART_WIDTH) * 100}%` : 0,
        aspectRatio: size ? `${size.w} / ${size.h}` : undefined,
      }}
    >
      <div data-pop className="relative h-full w-full will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={url}
          alt=""
          onLoad={measure}
          draggable={false}
          className="block h-full w-full select-none"
        />
        <div
          data-shine
          data-reverse={reverseShine ? "1" : undefined}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(255,255,255,0) 48%, rgba(255,255,255,0.95) 50%, rgba(255,255,255,0) 52%)",
            backgroundSize: "300% 300%",
            backgroundPosition: "100% 100%",
            backgroundRepeat: "no-repeat",
            WebkitMaskImage: mask,
            maskImage: mask,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        />
      </div>
    </div>
  );
}

function TechnologyBanner(props: BannerProps) {
  const { image, alt, href, effect } = props;
  const hoverDuration =
    props.hoverDuration ?? (effect === "reveal" ? 2.08 : 0.7);

  const containerRef = useRef<HTMLAnchorElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const manRef = useRef<HTMLDivElement>(null);

  const appLayered =
    effect === "zoom" && !!props.phoneImage && !!props.textImage;
  const farmLayered = effect === "reveal" && !!props.menImage;

  useGSAP(
    (_context, contextSafe) => {
      const container = containerRef.current;
      if (!container || !contextSafe) return;

      let play: (() => void) | undefined;
      let reverse: (() => void) | undefined;
      let showHover: (() => void) | undefined;
      let showDefault: (() => void) | undefined;
      let cleanup: (() => void) | undefined;
      const D = hoverDuration;

      /* ------------------------------ APP CARD ------------------------------ */
      if (appLayered) {
        const bgEl = bgRef.current;
        const phoneEl = phoneRef.current;
        const textEl = textRef.current;
        if (!bgEl || !phoneEl || !textEl) return;

        // Resting state: everything zoomed in, headline hidden.
        gsap.set(bgEl, { scale: BG_SCALE, transformOrigin: BG_ORIGIN });
        gsap.set(phoneEl, {
          scale: PHONE_SCALE,
          xPercent: PHONE_SHIFT,
          transformOrigin: "50% 0%",
        });
        gsap.set(textEl, { autoAlpha: 0, xPercent: TEXT_SHIFT });

        play = contextSafe(() => {
          gsap.to(bgEl, { scale: 1, duration: D, ease: EASE, overwrite: true });
          gsap.to(phoneEl, {
            scale: 1,
            xPercent: 0,
            duration: D,
            ease: EASE,
            overwrite: true,
          });
          gsap.to(textEl, {
            autoAlpha: 1,
            xPercent: 0,
            duration: D * 0.8,
            delay: D * 0.1,
            ease: EASE,
            overwrite: true,
          });
        });

        reverse = contextSafe(() => {
          gsap.to(bgEl, {
            scale: BG_SCALE,
            duration: D,
            ease: EASE,
            overwrite: true,
          });
          gsap.to(phoneEl, {
            scale: PHONE_SCALE,
            xPercent: PHONE_SHIFT,
            duration: D,
            ease: EASE,
            overwrite: true,
          });
          gsap.to(textEl, {
            autoAlpha: 0,
            xPercent: TEXT_SHIFT,
            duration: D * 0.5,
            ease: EASE,
            overwrite: true,
          });
        });

        showDefault = contextSafe(() => {
          gsap.set(bgEl, { scale: BG_SCALE });
          gsap.set(phoneEl, { scale: PHONE_SCALE, xPercent: PHONE_SHIFT });
          gsap.set(textEl, { autoAlpha: 0, xPercent: TEXT_SHIFT });
        });
        showHover = contextSafe(() => {
          gsap.set(bgEl, { scale: 1 });
          gsap.set(phoneEl, { scale: 1, xPercent: 0 });
          gsap.set(textEl, { autoAlpha: 1, xPercent: 0 });
        });

        cleanup = () => gsap.killTweensOf([bgEl, phoneEl, textEl]);
      }

      /* ------------------------------ FARM CARD ------------------------------ */
      if (farmLayered) {
        const textEl = textRef.current;
        const manEl = manRef.current;
        if (!textEl || !manEl) return;

        const pops = gsap.utils.toArray<HTMLElement>("[data-pop]", container);
        const shines = gsap.utils.toArray<HTMLElement>(
          "[data-shine]",
          container,
        );
        let shineTweens: gsap.core.Tween[] = [];
        // Diagonal glass sweep. background-position 100% 100% = band parked past
        // the bottom-right corner, 0% 0% = past the top-left corner.
        const normalShines = shines.filter((el) => !el.dataset.reverse);
        const reverseShines = shines.filter((el) => el.dataset.reverse);
        const stopShine = () => {
          shineTweens.forEach((t) => t.kill());
          shineTweens = [];
          gsap.set(shines, { autoAlpha: 0, backgroundPosition: "100% 100%" });
        };
        // All icons sweep together, there and back. Normal icons start at the
        // top-left and travel to the bottom-right; the network icon is reversed
        // (bottom-right → top-left). Same duration/ease so they stay in sync.
        const startShines = () => {
          const sweep = {
            duration: SHINE_DURATION,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            repeatDelay: SHINE_PAUSE,
          };
          gsap.set(normalShines, {
            autoAlpha: 1,
            backgroundPosition: "100% 100%",
          });
          gsap.set(reverseShines, {
            autoAlpha: 1,
            backgroundPosition: "0% 0%",
          });
          shineTweens.push(
            gsap.to(normalShines, { ...sweep, backgroundPosition: "0% 0%" }),
            gsap.to(reverseShines, {
              ...sweep,
              backgroundPosition: "100% 100%",
            }),
          );
        };

        // Resting state: only the empty farm is visible.
        gsap.set(textEl, { autoAlpha: 0, xPercent: FARM_TEXT_SHIFT });
        gsap.set(manEl, { xPercent: MAN_SHIFT });
        gsap.set(pops, {
          autoAlpha: 0,
          scale: 0.4,
          rotation: ICON_ROTATE_FROM,
          transformOrigin: "50% 50%",
        });
        gsap.set(shines, { autoAlpha: 0 });

        const T = D * FARM_IN_OUT; // identical duration for coming in and going out

        play = contextSafe(() => {
          stopShine();
          gsap.to(textEl, {
            autoAlpha: 1,
            xPercent: 0,
            duration: T,
            ease: EASE,
            overwrite: true,
          });
          // farmer slides in (no fade) while the icons spin in at the same time
          gsap.to(manEl, {
            xPercent: 0,
            duration: T,
            ease: EASE,
            overwrite: true,
          });
          gsap.to(pops, {
            autoAlpha: 1,
            scale: 1,
            rotation: 0,
            duration: T,
            ease: EASE,
            overwrite: true,
            onComplete: startShines, // shine starts once the spin has finished
          });
        });

        reverse = contextSafe(() => {
          stopShine();
          gsap.to(pops, {
            autoAlpha: 0,
            scale: 0.4,
            rotation: ICON_ROTATE_FROM,
            duration: T,
            ease: EASE,
            overwrite: true,
          });
          gsap.to(textEl, {
            autoAlpha: 0,
            xPercent: FARM_TEXT_SHIFT,
            duration: T,
            ease: EASE,
            overwrite: true,
          });
          // farmer slides back out (no fade), together with the icons
          gsap.to(manEl, {
            xPercent: MAN_SHIFT,
            duration: T,
            ease: EASE,
            overwrite: true,
          });
        });

        showDefault = contextSafe(() => {
          stopShine();
          gsap.set(textEl, { autoAlpha: 0, xPercent: FARM_TEXT_SHIFT });
          gsap.set(manEl, { xPercent: MAN_SHIFT });
          gsap.set(pops, {
            autoAlpha: 0,
            scale: 0.4,
            rotation: ICON_ROTATE_FROM,
          });
        });
        showHover = contextSafe(() => {
          stopShine();
          gsap.set(textEl, { autoAlpha: 1, xPercent: 0 });
          gsap.set(manEl, { xPercent: 0 });
          gsap.set(pops, { autoAlpha: 1, scale: 1, rotation: 0 });
        });

        cleanup = () => {
          stopShine();
          gsap.killTweensOf([textEl, manEl, ...pops]);
        };
      }

      if (!play || !reverse || !showHover || !showDefault) return;
      const _play = play;
      const _reverse = reverse;
      const _showHover = showHover;
      const _showDefault = showDefault;

      /* ---------- when to trigger ---------- */
      const mm = gsap.matchMedia();

      mm.add(
        {
          isReduced: "(prefers-reduced-motion: reduce)",
          canHover:
            "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
          noHover: "(hover: none) and (prefers-reduced-motion: no-preference)",
        },
        (media) => {
          // Reduced motion: jump between states, no tween.
          if (media.conditions?.isReduced) {
            container.addEventListener("mouseenter", _showHover);
            container.addEventListener("mouseleave", _showDefault);
            container.addEventListener("focusin", _showHover);
            container.addEventListener("focusout", _showDefault);
            return () => {
              container.removeEventListener("mouseenter", _showHover);
              container.removeEventListener("mouseleave", _showDefault);
              container.removeEventListener("focusin", _showHover);
              container.removeEventListener("focusout", _showDefault);
            };
          }

          // Desktop: hover / keyboard focus.
          if (media.conditions?.canHover) {
            container.addEventListener("mouseenter", _play);
            container.addEventListener("mouseleave", _reverse);
            container.addEventListener("focusin", _play);
            container.addEventListener("focusout", _reverse);
            return () => {
              container.removeEventListener("mouseenter", _play);
              container.removeEventListener("mouseleave", _reverse);
              container.removeEventListener("focusin", _play);
              container.removeEventListener("focusout", _reverse);
            };
          }

          // Touch: play while the card is in the middle of the viewport.
          if (media.conditions?.noHover) {
            const st = ScrollTrigger.create({
              trigger: container,
              start: "top 72%",
              end: "bottom 28%",
              onEnter: _play,
              onEnterBack: _play,
              onLeave: _reverse,
              onLeaveBack: _reverse,
            });
            return () => st.kill();
          }
        },
      );

      return () => {
        mm.revert();
        cleanup?.();
      };
    },
    {
      scope: containerRef,
      dependencies: [hoverDuration, effect, appLayered, farmLayered],
    },
  );

  return (
    <Link
      ref={containerRef}
      href={href}
      className="group relative block w-full aspect-[1250/594] [container-type:inline-size] rounded-[20px] md:rounded-[30px] overflow-hidden isolate focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E8B2F]"
    >
      {/* background */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Layer
          src={image}
          alt={appLayered || farmLayered ? "" : alt}
          className="object-cover"
          sizes="(max-width: 1280px) 100vw, 1250px"
        />
      </div>

      {/* ---------------- app card layers ---------------- */}
      {appLayered ? (
        <>
          <div
            ref={textRef}
            className="absolute will-change-transform"
            style={TEXT_BOX}
          >
            <Layer
              src={props.textImage!}
              className="object-contain object-left-top"
              sizes="(max-width: 1280px) 30vw, 350px"
            />
          </div>
          <div
            ref={phoneRef}
            className="absolute will-change-transform"
            style={PHONE_BOX}
          >
            <Layer
              src={props.phoneImage!}
              alt={alt}
              className="object-contain object-top"
              sizes="(max-width: 1280px) 42vw, 500px"
            />
          </div>
        </>
      ) : null}

      {/* ---------------- farm card layers ---------------- */}
      {farmLayered ? (
        <>
          <div
            ref={textRef}
            className="absolute will-change-transform"
            style={FARM_TEXT_POS}
          >
            <h3
              className="m-0 whitespace-nowrap font-medium text-white"
              style={{
                fontSize: `${(FARM_TITLE_PX / CARD_ART_WIDTH) * 100}cqw`,
                lineHeight: 1.15,
                textShadow: FARM_TITLE_GLOW,
              }}
            >
              {FARM_TITLE.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h3>
          </div>

          <div
            ref={manRef}
            className="absolute will-change-transform"
            style={MAN_BOX}
          >
            <Layer
              src={props.menImage!}
              alt={alt}
              className="object-contain object-right-bottom"
              sizes="(max-width: 1280px) 45vw, 540px"
            />
          </div>

          {FARM_ICONS.map(({ key, x, y, reverseShine }) => {
            const src = props[key];
            return src ? (
              <FarmIcon
                key={key}
                src={src}
                x={x}
                y={y}
                reverseShine={reverseShine}
              />
            ) : null;
          })}
        </>
      ) : null}
    </Link>
  );
}

export function TechnologySection({
  badge,
  title,
  description,
  appCard,
  farmCard,
}: HomepageTechnology) {
  return (
    <section className="bg-[#F8FBF2] py-12 md:py-[60px]">
      <div className="page-shell">
        <div className="mb-8 md:mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-12">
          <div className="max-w-[575px]">
            <span className="inline-flex items-center rounded-full bg-white/[0.12] w-[236px] px-4 h-8 py-1.5 text-xs md:text-sm text-[#201D1D]/80 shadow-[6px_6px_12px_rgba(0,0,0,0.06)]">
              {badge}
            </span>
            <h2 className="mt-3 text-[28px] sm:text-[36px] md:text-[42px] lg:text-[48px] font-normal leading-[1.4] md:leading-[1.5] text-[#1A3E29]">
              {title}
            </h2>
          </div>

          <div className="flex max-w-[540px] items-start gap-4 lg:gap-6">
            <span className="w-1 self-stretch min-h-[56px] lg:min-h-[78px] rounded-full bg-[#C1D06D]" />
            <p className="text-[#201D1D]/80 text-sm md:text-lg leading-[22px] md:leading-[26px] tracking-tight">
              {description}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 md:gap-10">
          <TechnologyBanner {...(appCard as CardData)} effect="zoom" />
          <TechnologyBanner {...(farmCard as CardData)} effect="reveal" />
        </div>
      </div>
    </section>
  );
}
