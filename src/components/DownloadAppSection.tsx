"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const glassStoreButtonClasses = [
  "relative inline-flex items-center justify-center gap-3.5 min-w-[253px] h-[70px] [padding:0_30px] [border:none] rounded-[9999px]",
  "[background:linear-gradient(_135deg,_rgba(255,_255,_255,_0.14)_0%,_rgba(255,_255,_255,_0.04)_50%,_rgba(255,_255,_255,_0.09)_100%_)] text-[#ffffff]",
  "[box-shadow:0_8px_24px_rgba(0,_0,_0,_0.12),_inset_0_1px_1px_rgba(255,_255,_255,_0.25),_inset_0_-1px_1px_rgba(255,_255,_255,_0.1)]",
  "[-webkit-backdrop-filter:blur(18px)_saturate(140%)] [backdrop-filter:blur(18px)_saturate(140%)] isolate",
  "[transition:transform_0.25s_ease,_background_0.25s_ease,_box-shadow_0.25s_ease]",
  "before:[content:''] before:absolute before:inset-0 before:[border-radius:inherit] before:[padding:1.5px]",
  "before:[background:linear-gradient(_164deg,_rgba(255,_255,_255,_0.85)_0%,_rgba(255,_255,_255,_0.22)_28%,_rgba(255,_255,_255,_0.05)_50%,_rgba(255,_255,_255,_0.22)_72%,_rgba(255,_255,_255,_0.78)_100%_)]",
  "before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,_linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor]",
  "before:[mask:linear-gradient(#fff_0_0)_0px_0px_content-box_exclude,_linear-gradient(#fff_0_0)_0px_0px_exclude] before:pointer-events-none",
  "[&:hover]:[transform:translateY(-1px)]",
  "[&:hover]:[background:linear-gradient(_135deg,_rgba(255,_255,_255,_0.2)_0%,_rgba(255,_255,_255,_0.08)_50%,_rgba(255,_255,_255,_0.14)_100%_)]",
  "[&:hover]:[box-shadow:0_12px_28px_rgba(0,_0,_0,_0.16),_inset_0_1px_1px_rgba(255,_255,_255,_0.35),_inset_0_-1px_1px_rgba(255,_255,_255,_0.15)]",
  "[&>img]:w-[30px] [&>img]:h-[30px] [&>img]:shrink-0 [&>img]:object-contain",
  "[&>span]:flex [&>span]:flex-col [&>span]:items-start [&>span]:leading-[1.05]",
  "[&>span>span:first-child]:text-[12px] [&>span>span:first-child]:font-normal [&>span>span:first-child]:opacity-[0.92]",
  "[&>span>span:last-child]:text-[21px] [&>span>span:last-child]:font-medium",
  "[@media(max-width:639px)]:w-full [@media(max-width:639px)]:min-w-0 [@media(max-width:639px)]:max-w-[253px]",
].join(" ");

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface DownloadAppSectionProps {
  title: string;
  description: string;
  appStoreUrl: string;
  playStoreUrl: string;
  phoneImage: string;
  phoneAlt: string;
  animateOnScroll?: boolean;
  classPrefix?: string;
  /** "glass" = blurred frosted background, shorter section (Solution for Farmers) */
  variant?: "default" | "glass";
}

function GlassStoreButton({
  href,
  icon,
  iconAlt,
  line1,
  line2,
  className,
}: {
  href: string;
  icon: string;
  iconAlt: string;
  line1: string;
  line2: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        className ??
        "inline-flex items-center gap-3 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full bg-black/25 backdrop-blur-md border border-white/30 text-white hover:bg-black/35 transition-colors"
      }
    >
      <Image src={icon} alt={iconAlt} width={28} height={28} className="w-7 h-7 shrink-0" />
      <span className="flex flex-col items-start leading-tight">
        <span className="text-[10px] sm:text-xs font-normal opacity-90">{line1}</span>
        <span className="text-sm font-semibold">{line2}</span>
      </span>
    </Link>
  );
}

export function DownloadAppSection({
  title,
  description,
  appStoreUrl,
  playStoreUrl,
  phoneImage,
  phoneAlt,
  animateOnScroll = true,
  classPrefix = "download-app",
  variant = "default",
}: DownloadAppSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isGlass = variant === "glass";
  const phoneClass = `${classPrefix}-phone`;
  const textClass = `${classPrefix}-text`;

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!animateOnScroll || !section) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        // A restored scroll position may already show the CTA. Don't move it back.
        if (section.getBoundingClientRect().top < document.documentElement.clientHeight) return;

        const phone = section.querySelector(`.${phoneClass}`);
        const text = section.querySelectorAll(`.${textClass} > *`);
        if (!phone) return;

        gsap.set(phone, { y: 40, force3D: true });
        gsap.set(text, { y: 24, force3D: true });
        gsap.timeline({
          defaults: { y: 0, ease: "power2.out", force3D: true, clearProps: "transform" },
          scrollTrigger: { trigger: section, start: "top 85%", once: true },
        })
          .to(phone, { duration: 0.8 }, 0)
          .to(text, { duration: 0.7, stagger: 0.1 }, 0);
      });

      return () => media.revert();
    },
    { scope: sectionRef, dependencies: [animateOnScroll, phoneClass, textClass], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-hidden ${
        isGlass ? "min-h-[440px] md:min-h-[460px]" : "min-h-[520px] md:min-h-[640px]"
      }`}
    >
      {isGlass ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center scale-125 blur-[36px]"
            style={{ backgroundImage: "url('/app-bg.png')" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(139,142,134,0.92) 0%, rgba(120,128,112,0.85) 45%, rgba(96,128,52,0.78) 100%)",
            }}
          />
          <div className="absolute inset-0 backdrop-blur-xl bg-white/5" />
        </>
      ) : (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{
              backgroundImage: `linear-gradient(
            90deg,
            rgba(37, 83, 2, 0.55) 0%,
            rgba(37, 83, 2, 0.35) 45%,
            rgba(37, 83, 2, 0.15) 100%
          ), url('/app-bg.png')`,
            }}
          />
          <div className="absolute inset-0 backdrop-blur-[2px] bg-[#255302]/20" />
        </>
      )}

      <div
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
          isGlass ? "pt-12 md:pt-0 lg:min-h-[460px] flex" : "py-14 md:py-20 lg:py-24"
        }`}
      >
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 w-full ${
            isGlass ? "items-center" : "items-center"
          }`}
        >
          <div
            className={`${phoneClass} flex justify-center lg:justify-start order-2 lg:order-1 ${
              isGlass ? "self-end" : ""
            }`}
          >
            <div
              className={`relative w-full drop-shadow-2xl ${
                isGlass
                  ? "max-w-[340px] sm:max-w-[400px] lg:max-w-[480px] aspect-[6/5] origin-bottom scale-150"
                  : "max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] aspect-[809/1087]"
              }`}
            >
              <Image
                src={phoneImage}
                alt={phoneAlt}
                fill
                className="object-contain object-bottom"
                sizes={
                  isGlass
                    ? "(min-width: 1024px) 720px, (min-width: 640px) 600px, 510px"
                    : "(max-width: 1024px) 340px, 380px"
                }
                priority={false}
              />
            </div>
          </div>

          <div className={`${textClass} order-1 lg:order-2 lg:pl-4`}>
            <h2 className="text-3xl md:text-4xl lg:text-[48px] lg:leading-[1.15] font-semibold text-white mb-4 md:mb-6">
              {title}
            </h2>
            <p className="text-[#F5F5F5] text-base md:text-lg leading-relaxed mb-8 max-w-xl">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <GlassStoreButton
                href={appStoreUrl}
                icon="/ios.svg"
                iconAlt=""
                line1="Download on the"
                line2="App Store"
                className={isGlass ? `glass-store-button ${glassStoreButtonClasses}` : undefined}
              />
              <GlassStoreButton
                href={playStoreUrl}
                icon="/play2.png"
                iconAlt=""
                line1="GET IT ON"
                line2="Google Play"
                className={isGlass ? `glass-store-button ${glassStoreButtonClasses}` : undefined}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
