import Image from "next/image";
import Link from "next/link";

import { images } from "@/lib/agrigate-app-images";
import { siteConfig } from "@/lib/agrigate-app-site";

const appDownloadClasses = [
  "relative [width:min(622px,_calc(100vw_-_40px))] h-[202px] [margin:63px_auto_0] isolate",
  "before:absolute before:top-[78px] before:right-0 before:left-0 before:h-[50px] before:rounded-[9999px] before:[background:transparent] before:[content:'']",
  "[@media(max-width:767px)]:grid [@media(max-width:767px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:767px)]:items-center",
  "[@media(max-width:767px)]:justify-items-center [@media(max-width:767px)]:[width:min(390px,_100%)] [@media(max-width:767px)]:h-auto",
  "[@media(max-width:767px)]:[gap:16px_12px] [@media(max-width:767px)]:mt-8",
  "before:[@media(max-width:767px)]:hidden",
].join(" ");

const appDownloadStoreClasses = [
  "absolute z-[6] top-[78px] block h-[51px] overflow-hidden rounded-[9999px] [border:1px_solid_rgba(255,_255,_255,_0.72)] [background:rgba(255,_255,_255,_0.3)]",
  "[box-shadow:inset_0_1px_0_rgba(255,_255,_255,_0.7),0_8px_22px_rgba(31,_41,_55,_0.12)] [-webkit-backdrop-filter:blur(5px)_saturate(200%)]",
  "[backdrop-filter:blur(5px)_saturate(200%)] [transition:transform_0.5s_cubic-bezier(0.22,_1,_0.36,_1),filter_0.25s_ease,box-shadow_0.25s_ease]",
  "[&_img]:block [&_img]:w-[183px] [&_img]:h-[51px]",
  "[@media(max-width:767px)]:relative [@media(max-width:767px)]:inset-auto [@media(max-width:767px)]:flex [@media(max-width:767px)]:items-center",
  "[@media(max-width:767px)]:justify-center [@media(max-width:767px)]:w-full [@media(max-width:767px)]:max-w-[183px] [@media(max-width:767px)]:h-auto",
  "[@media(max-width:767px)]:min-h-11 [@media(max-width:767px)]:[transform:none]",
  "[&_img]:[@media(max-width:767px)]:w-full [&_img]:[@media(max-width:767px)]:h-auto",
].join(" ");

const appDownloadStoreAppleClasses = [
  "[&.app-download-store--apple]:[@media(width_>_767px)]:left-10 [&.app-download-store--apple]:[@media(width_>_767px)]:[transform:translateX(60px)]",
  "[.app-download:hover_&]:[box-shadow:inset_0_1px_0_rgba(255,_255,_255,_0.85),_0_12px_28px_rgba(31,_41,_55,_0.16)] [.app-download:hover_&]:[transform:translateX(0)]",
  "[.app-download:focus-within_&]:[box-shadow:inset_0_1px_0_rgba(255,_255,_255,_0.85),_0_12px_28px_rgba(31,_41,_55,_0.16)]",
  "[.app-download:focus-within_&]:[transform:translateX(0)]",
  "[&.app-download-store--apple]:[@media(max-width:767px)]:[grid-area:2_/_1]",
  "[.app-download:hover_&]:[@media(max-width:767px)]:[transform:none]",
  "[.app-download:focus-within_&]:[@media(max-width:767px)]:[transform:none]",
].join(" ");

const appDownloadStoreGoogleClasses = [
  "[&.app-download-store--google]:[@media(width_>_767px)]:right-10 [&.app-download-store--google]:[@media(width_>_767px)]:[transform:translateX(-60px)]",
  "[.app-download:hover_&]:[box-shadow:inset_0_1px_0_rgba(255,_255,_255,_0.85),_0_12px_28px_rgba(31,_41,_55,_0.16)] [.app-download:hover_&]:[transform:translateX(0)]",
  "[.app-download:focus-within_&]:[box-shadow:inset_0_1px_0_rgba(255,_255,_255,_0.85),_0_12px_28px_rgba(31,_41,_55,_0.16)]",
  "[.app-download:focus-within_&]:[transform:translateX(0)]",
  "[&.app-download-store--google]:[@media(max-width:767px)]:[grid-area:2_/_2]",
  "[.app-download:hover_&]:[@media(max-width:767px)]:[transform:none]",
  "[.app-download:focus-within_&]:[@media(max-width:767px)]:[transform:none]",
].join(" ");

const appDownloadSphereClasses = [
  "absolute z-[5] top-[35px] left-[50%] grid w-[150px] h-[150px] [padding:0] overflow-hidden [border:0] rounded-[100%] [background:transparent] [box-shadow:none]",
  "cursor-pointer place-items-center [transform:translateX(-50%)] [transition:transform_0.5s_cubic-bezier(0.22,_1,_0.36,_1),_box-shadow_0.35s_ease]",
  "[&_img]:relative [&_img]:z-[3] [&_img]:block [&_img]:w-full [&_img]:h-full [&_img]:rounded-[50%] [&_img]:object-cover [&_img]:[mix-blend-mode:normal]",
  "[.app-download:hover_&]:[filter:url('#app-download-water-ripple')] [.app-download:hover_&]:[transform:translateX(-50%)_scale(1.04)]",
  "[.app-download:focus-within_&]:[filter:url('#app-download-water-ripple')] [.app-download:focus-within_&]:[transform:translateX(-50%)_scale(1.04)]",
  "[@media(max-width:767px)]:relative [@media(max-width:767px)]:top-auto [@media(max-width:767px)]:left-auto [@media(max-width:767px)]:[grid-area:1_/_1_/_2_/_-1]",
  "[@media(max-width:767px)]:w-[112px] [@media(max-width:767px)]:h-[112px] [@media(max-width:767px)]:[transform:none]",
  "[.app-download:hover_&]:[@media(max-width:767px)]:[transform:scale(1.04)]",
  "[.app-download:focus-within_&]:[@media(max-width:767px)]:[transform:scale(1.04)]",
].join(" ");

const appDownloadSphereRippleClasses = [
  "absolute z-[1] inset-2 [border-radius:47%_53%_52%_48%_/_53%_47%_54%_46%] opacity-[0] [transform:scale(0.72)]",
  "[transition:opacity_0.25s_ease,_transform_0.65s_cubic-bezier(0.22,_1,_0.36,_1),_border-radius_0.9s_ease]",
  "[.app-download:hover_&]:opacity-[0.8] [.app-download:hover_&]:[transform:scale(1.06)] [.app-download:hover_&]:[border-radius:54%_46%_44%_56%_/_45%_56%_44%_55%]",
  "[.app-download:focus-within_&]:opacity-[0.8] [.app-download:focus-within_&]:[transform:scale(1.06)]",
  "[.app-download:focus-within_&]:[border-radius:54%_46%_44%_56%_/_45%_56%_44%_55%]",
].join(" ");

const appDownloadSphereGlowClasses = [
  "absolute z-[2] top-3.5 left-[25px] w-[34px] h-[13px] rounded-[50%] [background:rgba(255,_255,_255,_0.7)] [filter:blur(3px)] [transform:rotate(-28deg)]",
].join(" ");

const appDownloadFiltersClasses = "[@media(max-width:767px)]:absolute [@media(max-width:767px)]:w-0 [@media(max-width:767px)]:h-0 [@media(max-width:767px)]:overflow-hidden";

export function AppDownloadButton() {
  return (
    <div className={`app-download ${appDownloadClasses}`} aria-label={`Download the ${siteConfig.name} app`}>
      <svg className={`app-download-filters ${appDownloadFiltersClasses}`} aria-hidden="true" focusable="false">
        <defs>
          <filter id="app-download-water-ripple" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence baseFrequency="0.018 0.04" numOctaves="2" seed="7" result="water-noise">
              <animate
                attributeName="baseFrequency"
                dur="1.8s"
                repeatCount="indefinite"
                values="0.018 0.04;0.04 0.018;0.018 0.04"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="water-noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            >
              <animate
                attributeName="scale"
                dur="1.1s"
                repeatCount="indefinite"
                values="0;8;3;8;0"
              />
            </feDisplacementMap>
          </filter>
        </defs>
      </svg>
      <Link className={`app-download-store app-download-store--apple ${appDownloadStoreClasses} ${appDownloadStoreAppleClasses}`} href={siteConfig.links.appStore}>
        <Image {...images.badges.appStore} alt="Download on the App Store" sizes="183px" />
      </Link>
      <Link
        className={`app-download-store app-download-store--google ${appDownloadStoreClasses} ${appDownloadStoreGoogleClasses}`}
        href={siteConfig.links.googlePlay}
      >
        <Image {...images.badges.googlePlay} alt="Get it on Google Play" sizes="183px" />
      </Link>
      <button className={`app-download-sphere ${appDownloadSphereClasses}`} type="button" aria-label="Show app download options">
        <span className={`app-download-sphere-ripple ${appDownloadSphereRippleClasses}`} aria-hidden="true" />
        <span className={`app-download-sphere-glow ${appDownloadSphereGlowClasses}`} aria-hidden="true" />
        <Image {...images.badges.sphere} alt="" aria-hidden="true" sizes="100px" />
      </button>
    </div>
  );
}
