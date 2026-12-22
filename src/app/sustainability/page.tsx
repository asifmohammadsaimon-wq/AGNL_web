import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import SustainabilityHero from "@/components/sustainability/SustainabilityHero";
import CoreFeatures from "@/components/sustainability/CoreFeatures";
import ImpactSection from "@/components/sustainability/ImpactSection";
import SdgGoals from "@/components/sustainability/SdgGoals";
import SustainableFuture from "@/components/sustainability/SustainableFuture";
import { sustainabilityContent } from "@/lib/sustainability";

export const metadata: Metadata = {
  title: "Sustainability | Agrigate",
  description:
    "Discover how Agrigate drives sustainable agriculture through IoT, farmer support, and alignment with UN Sustainable Development Goals.",
};

export default function SustainabilityPage() {
  const { hero, coreFeatures, impact, sdgs, future } = sustainabilityContent;

  return (
    <div className="sustainability-page">
      <style>{`
        .sustainability-page > nav > div:first-child { background-color: #1a3e29; }
        .sustainability-page .sustainability-heading {
          position: relative;
          padding-bottom: 4px;
          font-size: 24px;
          font-weight: 500;
          line-height: 1.5;
        }
        .sustainability-page .sustainability-heading::after {
          position: absolute;
          inset: auto 0 0;
          height: .75px;
          background-color: rgb(32 29 29 / 20%);
          content: "";
        }
        .sustainability-page .sustainability-glass {
          /* Figma gLASS -4: exact fill and shadow; CSS directional reflections approximate refraction. */
          background-color: rgb(255 255 255 / 12%);
          background-image:
            linear-gradient(to top, rgb(255 255 250 / 96%), rgb(255 255 248 / 86%) 4px, rgb(253 255 246 / 62%) 12px, transparent 27px),
            linear-gradient(to left, rgb(255 255 250 / 96%), rgb(255 255 248 / 86%) 4px, rgb(253 255 246 / 62%) 12px, transparent 27px),
            linear-gradient(to bottom, rgb(34 20 42 / 3%), transparent 22px),
            linear-gradient(to right, rgb(34 20 42 / 3%), transparent 22px);
          box-shadow: inset 0 0 0 1px rgb(255 255 253 / 70%), 12px 12px 24px rgb(0 0 0 / 6%);
          -webkit-backdrop-filter: blur(50px);
          backdrop-filter: blur(50px);
        }
        .sustainability-page .sustainability-sdgs .sdg-card { min-height: var(--sdg-height); }
        @media (min-width: 1024px) {
          .sustainability-page .sustainability-heading {
            font-size: 48px;
            font-weight: 400;
          }
          .sustainability-page .sustainability-sdgs .sdg-card { min-height: 211px; }
          .sustainability-page .sustainability-sdgs .sustainability-glass {
            background-image:
              linear-gradient(to top, rgb(255 255 255 / 88%), transparent 25px),
              linear-gradient(to left, rgb(255 255 255 / 90%), transparent 25px),
              linear-gradient(to bottom, rgb(31 37 22 / 3%), transparent 24px),
              linear-gradient(to right, rgb(31 37 22 / 3%), transparent 24px);
          }
        }

        /* Smart Animate timings from the Sustainability prototype. The measured
           spring shapes are sampled so Chromium can use the same curve for each layer. */
        .sustainability-page {
          --sustainability-gentle: linear(0, .12 4%, .39 8%, .7 14%, .91 21%, 1.01 29%, 1.026 39%, 1.008 54%, .999 69%, 1);
          --sustainability-bouncy: linear(0, .14 6%, .52 14%, .89 22%, 1.103 32%, 1.105 42%, 1.015 53%, .972 64%, .985 76%, 1.008 88%, 1);
          --sustainability-slow: linear(0, .04 5%, .18 14%, .4 25%, .67 40%, .87 55%, .96 72%, .993 88%, 1);
        }
        .sustainability-page .sustainability-hero-image,
        .sustainability-page .sustainability-hero-caption {
          animation-duration: 6250.615ms;
          animation-delay: 80ms;
          animation-timing-function: var(--sustainability-slow);
          animation-fill-mode: backwards;
        }
        .sustainability-page .sustainability-hero-image {
          /* The existing cropped raster can only pan within its overscan. */
          animation-name: sustainability-hero-pan;
        }
        .sustainability-page .sustainability-hero-caption {
          --hero-caption-travel: 210px;
          --hero-caption-start-opacity: 1;
          animation-name: sustainability-hero-caption;
        }
        @keyframes sustainability-hero-pan {
          from { transform: translateY(8.333%); }
          to { transform: translateY(0); }
        }
        @keyframes sustainability-hero-caption {
          from { opacity: var(--hero-caption-start-opacity); transform: translateY(var(--hero-caption-travel)); }
          to { opacity: 1; transform: translateY(0); }
        }

        .sustainability-page .core-feature-card {
          transition: flex-grow 1022.094ms var(--sustainability-gentle);
        }
        .sustainability-page .core-feature-detail-track {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          grid-template-rows: 0fr;
          overflow: clip;
          border-radius: inherit;
          opacity: 0;
          visibility: hidden;
          transition: grid-template-rows 1022.094ms var(--sustainability-gentle),
            opacity 1022.094ms var(--sustainability-gentle),
            visibility 0ms linear 1022.094ms;
        }
        .sustainability-page .core-feature-compact {
          transition: opacity 1022.094ms var(--sustainability-gentle),
            visibility 0ms linear;
        }
        .sustainability-page .core-feature-card::after {
          position: absolute;
          inset: 0;
          border-radius: 20px;
          pointer-events: none;
          opacity: 0;
          box-shadow: 12px 12px 24px rgb(0 0 0 / 6%);
          transition: opacity 1022.094ms var(--sustainability-gentle);
          content: "";
        }
        @media (max-width: 1023px) {
          .sustainability-page [data-mobile-wide="true"] > .core-feature-detail-track {
            grid-template-rows: 1fr;
            opacity: 1;
            visibility: visible;
            transition-delay: 0ms;
          }
          .sustainability-page [data-mobile-wide="true"] > .core-feature-compact {
            opacity: 0;
            visibility: hidden;
            transition-delay: 0ms, 1022.094ms;
          }
          .sustainability-page [data-mobile-wide="true"]::after { opacity: 1; }
        }
        @media (min-width: 1024px) {
          .sustainability-page .sustainability-hero-caption {
            --hero-caption-travel: 333px;
            --hero-caption-start-opacity: 0;
          }
          .sustainability-page .core-feature-detail-track {
            position: absolute;
            inset: 0;
            grid-template-rows: 1fr;
          }
          .sustainability-page .core-feature-detail {
            width: min(675px, calc((100vw - 59px) * .55464));
          }
          .sustainability-page [data-desktop-wide="true"] > .core-feature-detail-track {
            opacity: 1;
            visibility: visible;
            transition-delay: 0ms;
          }
          .sustainability-page [data-desktop-wide="true"] > .core-feature-compact {
            opacity: 0;
            visibility: hidden;
            transition-delay: 0ms, 1022.094ms;
          }
          .sustainability-page [data-desktop-wide="true"]::after { opacity: 1; }
        }

        .sustainability-page .future-feature-panel { transform: translateY(-450px); }
        .sustainability-page .future-feature-poster { transform: translateY(290px); }
        .sustainability-page .future-feature-stage[data-revealed="true"] :is(.future-feature-panel, .future-feature-poster) {
          transform: translate(0, 0);
          transition: transform 1437.321ms var(--sustainability-bouncy);
        }
        @media (min-width: 1024px) {
          .sustainability-page .future-feature-panel { transform: translateX(-880px); }
          .sustainability-page .future-feature-poster { transform: translateX(900px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .sustainability-page .sustainability-hero-image,
          .sustainability-page .sustainability-hero-caption { animation: none; }
          .sustainability-page .core-feature-card,
          .sustainability-page .core-feature-card::after,
          .sustainability-page .core-feature-detail-track,
          .sustainability-page .core-feature-compact,
          .sustainability-page .future-feature-panel,
          .sustainability-page .future-feature-poster {
            transition: none !important;
          }
        }
        @media (forced-colors: active) {
          .sustainability-page .sustainability-glass { outline: 1px solid CanvasText; }
        }
      `}</style>
      <Header />
      <main className="bg-[#F8FBF1] pt-[65px] text-[#1A3E29] lg:pt-[79px]">
        <SustainabilityHero data={hero} />
        <div className="relative isolate pt-10 lg:pt-[72px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-[496px] bg-gradient-to-b from-white to-[#F8FBF1] lg:block" />
          <CoreFeatures title={coreFeatures.title} items={coreFeatures.items} />
          <div className="mt-10 lg:mt-[72px]">
            <ImpactSection
              title={impact.title}
              image={impact.image}
              imageAlt={impact.imageAlt}
              accordions={impact.accordions}
            />
          </div>
          <div className="mt-10 lg:mt-[70px] lg:bg-white lg:pt-6 lg:pb-10">
            <SdgGoals title={sdgs.title} items={sdgs.items} />
          </div>
          <div className="mt-10 pb-10 lg:mt-6 lg:pb-[66px]">
            <SustainableFuture title={future.title} items={future.items} featureTitle={future.featureTitle} featurePoster={future.featurePoster} featureVideoUrl={future.featureVideoUrl} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
