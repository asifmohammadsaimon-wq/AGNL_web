import Image from "next/image";
import Link from "next/link";

import { images } from "@/lib/agrigate-app-images";
import { siteConfig } from "@/lib/agrigate-app-site";

const downloadCtaClasses = [
  "relative h-[384px] [background:#fff_url('/images/agrigate-app/cta/background.png?v=3')_center_bottom_/_cover_no-repeat]",
  "[@media(max-width:1024px)]:h-auto [@media(max-width:1024px)]:pt-24",
  "[@media(max-width:767px)]:h-[429px]! [@media(max-width:767px)]:overflow-hidden [@media(max-width:767px)]:pt-[57px]! [@media(max-width:767px)]:bg-white! [@media(max-width:767px)]:bg-none!",
  "before:[@media(max-width:767px)]:pointer-events-none before:[@media(max-width:767px)]:absolute before:[@media(max-width:767px)]:inset-0 before:[@media(max-width:767px)]:[background:#5e8b2f_url('/images/agrigate-app/cta/background.png?v=3')_center_bottom_/_auto_112%_no-repeat] before:[@media(max-width:767px)]:[clip-path:polygon(0_0,100%_11.2%,100%_100%,0_100%)]",
  "after:[@media(max-width:767px)]:pointer-events-none after:[@media(max-width:767px)]:absolute after:[@media(max-width:767px)]:inset-x-0 after:[@media(max-width:767px)]:bottom-0 after:[@media(max-width:767px)]:z-[2] after:[@media(max-width:767px)]:h-[81px] after:[@media(max-width:767px)]:bg-[linear-gradient(to_bottom,#fff0_56.775%,#fff_153.03%)]",
].join(" ");

const ctaCopyClasses = [
  "relative z-[2] [width:min(1250px,_calc(100%_-_96px))] [margin:0_auto] pt-18",
  "[&_h2]:[margin:0] [&_h2]:text-[#fff] [&_h2]:text-[36px] [&_h2]:font-normal [&_h2]:leading-[60px]",
  "[@media(max-width:1024px)]:[width:calc(100%_-_48px)] [@media(max-width:1024px)]:pt-0 [@media(max-width:1024px)]:text-center",
  "[&_h2]:[@media(max-width:1024px)]:text-[32px] [&_h2]:[@media(max-width:1024px)]:leading-[1.4]",
  "[@media(max-width:767px)]:[width:min(335px,_calc(100%_-_32px))]!",
  "[&_h2]:[@media(max-width:767px)]:text-[clamp(21px,6.685vw,24px)]! [&_h2]:[@media(max-width:767px)]:leading-[1.5]! [&_h2]:[@media(max-width:767px)]:font-medium!",
].join(" ");

const downloadButtonClasses = [
  "inline-flex items-center justify-center w-[228px] h-[50px] mt-[39px] [border:1px_solid_rgba(255,_255,_255,_0.5)] rounded-[8px] [background:rgba(80,_110,_45,_0.45)]",
  "text-[#fff] text-[15px] font-medium [text-decoration:none]",
  "[@media(max-width:1024px)]:mt-7 [@media(max-width:1024px)]:max-w-full",
  "[@media(max-width:767px)]:mt-2.5! [@media(max-width:767px)]:w-[229px] [@media(max-width:767px)]:h-8 [@media(max-width:767px)]:rounded-[10px] [@media(max-width:767px)]:border-[.342px] [@media(max-width:767px)]:border-white/[.53] [@media(max-width:767px)]:bg-white/[.21] [@media(max-width:767px)]:text-[14px] [@media(max-width:767px)]:font-semibold [@media(max-width:767px)]:backdrop-blur-[.615px]",
].join(" ");

const ctaPhonesClasses = [
  "absolute z-[1] right-[112px] bottom-0 w-[662px] h-auto",
  "[@media(max-width:1024px)]:relative [@media(max-width:1024px)]:right-auto [@media(max-width:1024px)]:bottom-auto [@media(max-width:1024px)]:block",
  "[@media(max-width:1024px)]:[width:min(580px,_calc(100%_-_32px))] [@media(max-width:1024px)]:[margin:32px_auto_0]",
  "[@media(max-width:767px)]:[width:min(343.33px,_calc(100%_-_32px))]! [@media(max-width:767px)]:mt-[14px]!",
].join(" ");

export function DownloadCta() {
  return (
    <section className={`download-cta ${downloadCtaClasses}`} aria-labelledby="download-title">
      <div className={`cta-copy ${ctaCopyClasses}`}>
        <h2 id="download-title">
          Farming made easier, faster,and more profitable.
          <br className="[@media(max-width:767px)]:hidden" />{" "}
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
