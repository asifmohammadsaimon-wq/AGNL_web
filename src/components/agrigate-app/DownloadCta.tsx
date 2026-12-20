import Image from "next/image";
import Link from "next/link";

import { images } from "@/lib/agrigate-app-images";
import { siteConfig } from "@/lib/agrigate-app-site";

const downloadCtaClasses = [
  "relative h-[384px] [background:#fff_url('/images/agrigate-app/cta/background.png?v=3')_center_bottom_/_cover_no-repeat]",
  "[@media(max-width:1024px)]:h-auto [@media(max-width:1024px)]:pt-24",
  "[@media(max-width:767px)]:pt-18",
].join(" ");

const ctaCopyClasses = [
  "relative z-[2] [width:min(1250px,_calc(100%_-_96px))] [margin:0_auto] pt-18",
  "[&_h2]:[margin:0] [&_h2]:text-[#fff] [&_h2]:text-[36px] [&_h2]:font-normal [&_h2]:leading-[60px]",
  "[@media(max-width:1024px)]:[width:calc(100%_-_48px)] [@media(max-width:1024px)]:pt-0 [@media(max-width:1024px)]:text-center",
  "[&_h2]:[@media(max-width:1024px)]:text-[32px] [&_h2]:[@media(max-width:1024px)]:leading-[1.4]",
  "[@media(max-width:767px)]:[width:calc(100%_-_40px)]",
  "[&_h2]:[@media(max-width:767px)]:text-[clamp(26px,_5.8vw,_32px)]",
].join(" ");

const downloadButtonClasses = [
  "inline-flex items-center justify-center w-[228px] h-[50px] mt-[39px] [border:1px_solid_rgba(255,_255,_255,_0.5)] rounded-[8px] [background:rgba(80,_110,_45,_0.45)]",
  "text-[#fff] text-[15px] font-medium [text-decoration:none]",
  "[@media(max-width:1024px)]:mt-7 [@media(max-width:1024px)]:max-w-full",
].join(" ");

const ctaPhonesClasses = [
  "absolute z-[1] right-[112px] bottom-0 w-[662px] h-auto",
  "[@media(max-width:1024px)]:relative [@media(max-width:1024px)]:right-auto [@media(max-width:1024px)]:bottom-auto [@media(max-width:1024px)]:block",
  "[@media(max-width:1024px)]:[width:min(580px,_calc(100%_-_32px))] [@media(max-width:1024px)]:[margin:32px_auto_0]",
  "[@media(max-width:767px)]:[width:min(500px,_100%)] [@media(max-width:767px)]:mt-7",
].join(" ");

export function DownloadCta() {
  return (
    <section className={`download-cta ${downloadCtaClasses}`} aria-labelledby="download-title">
      <div className={`cta-copy ${ctaCopyClasses}`}>
        <h2 id="download-title">
          Farming made easier, faster,and more profitable.
          <br />
          with Agrigate App
        </h2>
        <Link href="#app-title" className={`download-button ${downloadButtonClasses}`}>
          Download Now
        </Link>
      </div>
      <Image
        className={`cta-phones ${ctaPhonesClasses}`}
        {...images.cta.appScreens}
        alt={`${siteConfig.name} app screens`}
        sizes="(max-width: 600px) 410px, min(505px, 52vw)"
      />
    </section>
  );
}
