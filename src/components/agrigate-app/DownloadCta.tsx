import Image from "next/image";

import { images } from "@/lib/agrigate-app-images";
import { siteConfig } from "@/lib/agrigate-app-site";

const downloadCtaClasses = [
  "relative isolate bg-white max-md:h-[429px] max-md:overflow-hidden",
  "min-[1025px]:-mt-[76px] min-[1025px]:h-[460px]",
  "before:pointer-events-none before:absolute before:inset-x-0 before:bottom-0 before:top-0",
  "before:bg-[url('/images/agrigate-app/cta/background.png?v=3')] before:bg-cover before:bg-bottom before:bg-no-repeat",
  "min-[1025px]:before:top-[76px]",
  "max-md:before:bg-[url('/app/cta-bg.png?v=2')] max-md:before:bg-top",
  "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-[2]",
  "after:h-[185px] after:bg-[linear-gradient(to_bottom,transparent_56.775%,white_153.03%)]",
  "min-[1025px]:after:bottom-[-7px] max-md:after:bottom-[-4px] max-md:after:h-[85px]",
].join(" ");

const ctaCopyClasses = [
  "relative z-[3] mx-auto flex w-[calc(100%-32px)] flex-col items-center gap-7 pt-24 text-center text-white",
  "min-[1025px]:absolute min-[1025px]:left-[6.80556%] min-[1025px]:top-[149px] min-[1025px]:m-0",
  "min-[1025px]:w-[min(426.954px,40%)] min-[1025px]:items-start min-[1025px]:gap-10 min-[1025px]:pt-0 min-[1025px]:text-left",
  "max-md:left-[min(4px,1.067vw)] max-md:w-[min(335px,calc(100%-32px))] max-md:gap-2.5 max-md:pt-[57px]",
].join(" ");

const downloadButtonClasses = [
  "inline-flex h-[51px] w-[229px] max-w-full shrink-0 items-center justify-center rounded-lg bg-white/[.21] p-2",
  "text-base leading-6 font-semibold tracking-normal text-white no-underline backdrop-blur-[1.35px]",
  "shadow-[inset_0_0_0_0.75px_rgba(255,255,255,.53)]",
  "max-md:h-8 max-md:rounded-[10px] max-md:p-[3.644px] max-md:text-sm max-md:leading-[21px]",
  "max-md:backdrop-blur-[.615px] max-md:shadow-[inset_0_0_0_0.342px_rgba(255,255,255,.53)]",
].join(" ");

const ctaPhonesClasses = [
  "pointer-events-none relative z-[1] mx-auto mt-8 block h-auto w-[min(580px,calc(100%-32px))]",
  "min-[1025px]:absolute min-[1025px]:right-[8.1373%] min-[1025px]:bottom-[.318px] min-[1025px]:m-0 min-[1025px]:w-[min(661.144px,45.913%)]",
  "max-md:absolute max-md:bottom-[-11.063px] max-md:left-1/2 max-md:m-0 max-md:w-[min(343.327px,calc(100%-31.67px))] max-md:-translate-x-1/2",
].join(" ");

export function DownloadCta() {
  return (
    <section className={`download-cta ${downloadCtaClasses}`} aria-labelledby="download-title">
      <div className="relative mx-auto max-w-[1440px] max-md:h-full min-[1025px]:h-full">
        <div className={`cta-copy ${ctaCopyClasses}`}>
          <h2 id="download-title" className="m-0 text-[32px] leading-[1.5] font-normal min-[1025px]:text-[clamp(38px,3.2vw,40px)] max-md:text-2xl max-md:font-medium">
            Farming Made Smarter with Agrigate App
          </h2>
          <a href="#app-title" className={`download-button ${downloadButtonClasses}`}>
            Download Now
          </a>
        </div>
        <Image
          className={`cta-phones ${ctaPhonesClasses}`}
          {...images.cta.appScreens}
          alt={`${siteConfig.name} app screens`}
          sizes="(max-width: 375px) calc(100vw - 32px), (max-width: 767px) 344px, (max-width: 1024px) min(580px, calc(100vw - 32px)), (max-width: 1440px) 46vw, 662px"
        />
      </div>
    </section>
  );
}
