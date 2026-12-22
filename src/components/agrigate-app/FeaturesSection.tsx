import Image from "next/image";
import { ChevronLeft, CloudRain, Droplets, Wind } from "lucide-react";

import { images } from "@/lib/agrigate-app-images";
import { featureCopy, weatherSnapshot } from "@/lib/agrigate-app-features";

const featuresSectionClasses = "[padding:0] [background:#fff]";

const featuresButtonClasses = [
  "block w-[235px] h-[42px] [margin:0_auto_55px] [border:0] rounded-[21px] [background:#fff] [box-shadow:0_4px_14px_rgba(30,_30,_30,_0.1)] text-[#696568] cursor-pointer",
  "text-[14px]",
  "[@media(max-width:1024px)]:mb-9",
  "[@media(max-width:767px)]:mb-10! [@media(max-width:767px)]:h-11 [@media(max-width:767px)]:w-[184px] [@media(max-width:767px)]:rounded-full [@media(max-width:767px)]:bg-white/2 [@media(max-width:767px)]:leading-[1.5] [@media(max-width:767px)]:text-[#0E2207] [@media(max-width:767px)]:shadow-[0_0_7px_#0000000f]",
].join(" ");

const featureGridClasses = [
  "grid [grid-template-columns:506fr_185fr_506fr] [gap:42px_24px] [width:min(1245px,_calc(100%_-_96px))] [margin:0_auto]",
  "[@media(max-width:1024px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:1024px)]:[width:calc(100%_-_48px)] [@media(max-width:1024px)]:gap-6",
  "[@media(max-width:767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:767px)]:[width:min(620px,_calc(100%_-_32px))]",
  "[@media(max-width:767px)]:gap-5!",
].join(" ");

const featureCardClasses = [
  "relative h-[540px] overflow-hidden [border:1px_solid_rgba(255,_255,_255,_0.12)] rounded-[40px] [padding:40px_28px_28px] [background-color:rgba(255,_255,_255,_0.12)]",
  "[box-shadow:0_12px_24px_rgba(0,_0,_0,_0.06)] [-webkit-backdrop-filter:blur(24px)] [transition:transform_0.28s_ease,_box-shadow_0.28s_ease]",
  "[&:hover]:[transform:translateY(-5px)] [&:hover]:[box-shadow:0_12px_24px_rgba(0,_0,_0,_0.06)]",
  "focus-within:[transform:translateY(-5px)] focus-within:[box-shadow:0_12px_24px_rgba(0,_0,_0,_0.06)]",
  "[&_h3]:[margin:0_0_8px] [&_h3]:text-[17px] [&_h3]:font-semibold",
  "[&_p]:max-w-[660px] [&_p]:[margin:0] [&_p]:text-[15px] [&_p]:leading-[30px]",
  "[@media(max-width:1024px)]:h-auto [@media(max-width:1024px)]:min-h-[540px] [@media(max-width:1024px)]:[padding:28px_24px]",
  "[@media(max-width:767px)]:flex! [@media(max-width:767px)]:h-auto! [@media(max-width:767px)]:min-h-[491px]! [@media(max-width:767px)]:flex-col [@media(max-width:767px)]:gap-0! [@media(max-width:767px)]:[container-type:inline-size] [@media(max-width:767px)]:rounded-[20px] [@media(max-width:767px)]:border-0! [@media(max-width:767px)]:p-0! [@media(max-width:767px)]:bg-white! [@media(max-width:767px)]:text-[#0E2207] [@media(max-width:767px)]:shadow-[12px_12px_24px_#0000000f]",
  "[&_h3]:[@media(max-width:767px)]:m-0! [&_h3]:[@media(max-width:767px)]:text-lg! [&_h3]:[@media(max-width:767px)]:font-medium! [&_h3]:[@media(max-width:767px)]:leading-[1.5]!",
  "[&_p]:[@media(max-width:767px)]:m-0! [&_p]:[@media(max-width:767px)]:text-lg! [&_p]:[@media(max-width:767px)]:font-light! [&_p]:[@media(max-width:767px)]:leading-[1.5]!",
].join(" ");

const phoneFrameClasses = [
  "absolute overflow-hidden [background:#111] [border:5px_solid_#1c1c1c] [box-shadow:0_0_0_1px_#8a8a8a]",
  "[&_img]:block [&_img]:w-full [&_img]:h-auto",
  "before:[content:''] before:absolute before:z-[2] before:top-2 before:left-[50%] before:w-[120px] before:h-[29px] before:rounded-[15px] before:[background:#111]",
  "before:[transform:translateX(-50%)]",
  "[.feature-marketplace_&]:top-[198px] [.feature-marketplace_&]:left-[50%] [.feature-marketplace_&]:w-[358px] [.feature-marketplace_&]:[border-bottom:0]",
  "[.feature-marketplace_&]:[border-radius:40px_40px_0_0] [.feature-marketplace_&]:[transform:translateX(-50%)]",
  "[.feature-prices_&]:top-auto [.feature-prices_&]:bottom-20 [.feature-prices_&]:right-[175px] [.feature-prices_&]:w-[180px] [.feature-prices_&]:h-[390px]",
  "[.feature-prices_&]:[border:0] [.feature-prices_&]:rounded-[30px] [.feature-prices_&]:[box-shadow:none] [.feature-prices_&]:z-[2]",
  "[.feature-prices_&::before]:w-[58px] [.feature-prices_&::before]:h-[15px] [.feature-prices_&::before]:top-[7px]",
  "[.feature-marketplace_&]:[@media(max-width:1024px)]:relative [.feature-marketplace_&]:[@media(max-width:1024px)]:top-auto",
  "[.feature-marketplace_&]:[@media(max-width:1024px)]:left-auto [.feature-marketplace_&]:[@media(max-width:1024px)]:shrink-0",
  "[.feature-marketplace_&]:[@media(max-width:1024px)]:[width:min(300px,_100%)] [.feature-marketplace_&]:[@media(max-width:1024px)]:h-[340px]",
  "[.feature-marketplace_&]:[@media(max-width:1024px)]:[margin:auto_auto_-28px] [.feature-marketplace_&]:[@media(max-width:1024px)]:[transform:none]",
  "[.feature-prices_&]:[@media(max-width:1024px)]:[right:calc(50%_-_125px)] [.feature-prices_&]:[@media(max-width:1024px)]:bottom-8",
  "[.feature-prices_&]:[@media(max-width:1024px)]:w-[150px] [.feature-prices_&]:[@media(max-width:1024px)]:h-[325px]",
  "[.feature-prices_&]:[@media(max-width:1024px)]:rounded-[24px]",
  "[.feature-marketplace_&]:[@media(max-width:767px)]:absolute! [.feature-marketplace_&]:[@media(max-width:767px)]:top-0! [.feature-marketplace_&]:[@media(max-width:767px)]:left-1/2! [.feature-marketplace_&]:[@media(max-width:767px)]:m-0! [.feature-marketplace_&]:[@media(max-width:767px)]:h-auto! [.feature-marketplace_&]:[@media(max-width:767px)]:w-[85%]! [.feature-marketplace_&]:[@media(max-width:767px)]:rounded-t-[46.206px]! [.feature-marketplace_&]:[@media(max-width:767px)]:[transform:translateX(-50%)]! [.feature-marketplace_&]:[@media(max-width:767px)]:shadow-[0_0_0_1px_#1c1c1c,0_0_0_3px_#d8d8dc,0_0_0_4px_#8a8a8a,0_0_0_6px_#ededed]!",
  "[.feature-marketplace_&::before]:[@media(max-width:767px)]:top-0! [.feature-marketplace_&::before]:[@media(max-width:767px)]:h-[27px]! [.feature-marketplace_&::before]:[@media(max-width:767px)]:w-[122px]! [.feature-marketplace_&::before]:[@media(max-width:767px)]:rounded-full",
  "[.feature-prices_&]:[@media(max-width:767px)]:top-[calc(59*var(--price-art-unit))]! [.feature-prices_&]:[@media(max-width:767px)]:bottom-auto! [.feature-prices_&]:[@media(max-width:767px)]:right-auto! [.feature-prices_&]:[@media(max-width:767px)]:left-[calc(50%-70*var(--price-art-unit))] [.feature-prices_&]:[@media(max-width:767px)]:h-[calc(284*var(--price-art-unit))]! [.feature-prices_&]:[@media(max-width:767px)]:w-[calc(132*var(--price-art-unit))]! [.feature-prices_&]:[@media(max-width:767px)]:max-w-none! [.feature-prices_&]:[@media(max-width:767px)]:rounded-[calc(25*var(--price-art-unit))]!",
  "[.feature-prices_&_img]:[@media(max-width:767px)]:h-full! [.feature-prices_&_img]:[@media(max-width:767px)]:object-cover",
  "[.feature-prices_&::before]:[@media(max-width:767px)]:hidden",
].join(" ");

const featureMarketplaceClasses = [
  "[&.feature-marketplace]:[background:#dff2b4] [&.feature-marketplace]:[grid-column:1_/_3]",
  "[&.feature-marketplace]:[@media(max-width:1024px)]:[grid-column:auto] [&.feature-marketplace]:[@media(max-width:1024px)]:flex",
  "[&.feature-marketplace]:[@media(max-width:1024px)]:flex-col [&.feature-marketplace]:[@media(max-width:1024px)]:gap-7",
  "[@media(max-width:767px)]:order-2 [@media(max-width:767px)]:before:pointer-events-none [@media(max-width:767px)]:before:absolute [@media(max-width:767px)]:before:inset-x-0 [@media(max-width:767px)]:before:bottom-0 [@media(max-width:767px)]:before:top-[109px] [@media(max-width:767px)]:before:bg-[radial-gradient(ellipse_90%_34%_at_50%_100%,#e0e0e0,transparent)]",
].join(" ");

const featurePricesClasses = [
  "[&.feature-prices]:[background:#dff2b4] [&.feature-prices]:[grid-column:2_/_4]",
  "[&.feature-prices]:[@media(width_>_1024px)]:pl-[41px]",
  "[&>div]:max-w-[270px] [&>div]:pt-1 [&_.feature-price-art>div]:max-w-[270px] [&_.feature-price-art>div]:pt-1",
  "[&.feature-prices]:[@media(max-width:1024px)]:[grid-column:auto] [&.feature-prices]:[@media(max-width:1024px)]:min-h-[620px]",
  "[&.feature-prices]:[@media(max-width:1024px)]:pb-[390px]",
  "[&>div]:[@media(max-width:1024px)]:max-w-none [&>div]:[@media(max-width:1024px)]:pt-0 [&_.feature-price-art>div]:[@media(max-width:1024px)]:max-w-none [&_.feature-price-art>div]:[@media(max-width:1024px)]:pt-0",
  "[@media(max-width:767px)]:order-4",
].join(" ");

const featureCommunityClasses = [
  "[&.feature-community]:[grid-column:3] [&.feature-community]:[padding:0] [&.feature-community]:[background:#fff]",
  "[&.feature-community]:[@media(max-width:1024px)]:[grid-column:auto] [&.feature-community]:[@media(max-width:1024px)]:flex",
  "[&.feature-community]:[@media(max-width:1024px)]:flex-col [&.feature-community]:[@media(max-width:1024px)]:[padding:0]",
  "[@media(max-width:767px)]:order-1 [@media(max-width:767px)]:before:pointer-events-none [@media(max-width:767px)]:before:absolute [@media(max-width:767px)]:before:inset-x-0 [@media(max-width:767px)]:before:bottom-0 [@media(max-width:767px)]:before:top-[106px] [@media(max-width:767px)]:before:bg-[radial-gradient(ellipse_85%_54%_at_50%_102%,#dddddd,transparent)]",
].join(" ");

const featureHandsetFrameClasses = [
  "absolute top-0 left-[50%] w-[300px] h-[350px] overflow-hidden [border-left:7px_solid_#1c1c1c] [border-right:7px_solid_#1c1c1c] [border-bottom:7px_solid_#1c1c1c]",
  "[border-top:0] [border-radius:0_0_46px_46px] [background:#fff] [box-shadow:0_0_0_2px_#d8d8dc,_0_0_0_3px_#8a8a8a,_0_12px_24px_rgba(0,_0,_0,_0.08)]",
  "[transform:translateX(-50%)]",
  "[&_img]:block [&_img]:w-full [&_img]:h-full [&_img]:object-cover [&_img]:[object-position:bottom_center] [&_img]:[transform-origin:bottom_center]",
  "[&_img]:[transition:transform_0.35s_ease]",
  "[.feature-community:hover_&_img]:[transform:scale(1.025)]",
  "[@media(max-width:1024px)]:relative [@media(max-width:1024px)]:top-auto [@media(max-width:1024px)]:left-auto [@media(max-width:1024px)]:shrink-0",
  "[@media(max-width:1024px)]:[width:min(300px,_calc(100%_-_48px))] [@media(max-width:1024px)]:[margin:0_auto] [@media(max-width:1024px)]:[transform:none]",
  "[@media(max-width:767px)]:absolute! [@media(max-width:767px)]:top-0! [@media(max-width:767px)]:left-[calc(50%-3.93px)]! [@media(max-width:767px)]:m-0! [@media(max-width:767px)]:h-auto! [@media(max-width:767px)]:w-[73.2%]! [@media(max-width:767px)]:rounded-[39.676px]! [@media(max-width:767px)]:border-4! [@media(max-width:767px)]:border-[#161914]! [@media(max-width:767px)]:[transform:translateX(-50%)]! [@media(max-width:767px)]:shadow-[0_0_0_1px_#1c1c1c,0_0_0_3px_#d8d8dc,0_0_0_4px_#8a8a8a,0_0_0_6px_#ededed]!",
  "[&_img]:[@media(max-width:767px)]:h-auto! [&_img]:[@media(max-width:767px)]:object-top",
].join(" ");

const featureCommunityCopyClasses = [
  "absolute right-0 bottom-0 left-0 min-h-[150px] [padding:20px_28px_28px] [background:#fff]",
  "[&_h3]:mb-2",
  "[&_p]:leading-[30px]",
  "[@media(max-width:1024px)]:relative [@media(max-width:1024px)]:inset-auto [@media(max-width:1024px)]:min-h-0 [@media(max-width:1024px)]:mt-auto",
  "[@media(max-width:1024px)]:[padding:24px]",
  "[@media(max-width:767px)]:relative! [@media(max-width:767px)]:inset-auto! [@media(max-width:767px)]:order-first [@media(max-width:767px)]:[margin:28px_0_0_23px]! [@media(max-width:767px)]:w-[min(320px,calc(100%_-_23px_-_clamp(0px,calc((375px_-_100vw)*.22),12px)))] [@media(max-width:767px)]:p-0! [@media(max-width:767px)]:bg-transparent!",
].join(" ");

const featureWeatherClasses = [
  "[&.feature-weather]:[grid-column:1] [&.feature-weather]:[background:#fff]",
  "[&.feature-weather]:[@media(max-width:1024px)]:[grid-column:auto] [&.feature-weather]:[@media(max-width:1024px)]:flex",
  "[&.feature-weather]:[@media(max-width:1024px)]:flex-col",
  "[@media(max-width:767px)]:order-3",
].join(" ");

const weatherPanelClasses = [
  "absolute right-0 bottom-0 left-0 h-[340px] [padding:28px_30px] [background:#1a5b00] text-[#fff] rounded-[5%]",
  "[&_small]:[color:rgba(255,_255,_255,_0.8)] [&_small]:text-[13px]",
  "[&_strong]:text-[60px] [&_strong]:font-medium [&_strong]:leading-[1.05]",
  "[&_footer]:absolute [&_footer]:right-[30px] [&_footer]:bottom-[26px] [&_footer]:left-[30px] [&_footer]:flex [&_footer]:justify-between [&_footer]:text-[17px]",
  "[&_footer]:font-semibold [&_footer]:text-center [&_footer]:leading-[1.5]",
  "[&_footer_small]:text-[12px] [&_footer_small]:font-normal",
  "[@media(max-width:1024px)]:relative [@media(max-width:1024px)]:inset-auto [@media(max-width:1024px)]:[flex:1] [@media(max-width:1024px)]:h-auto",
  "[@media(max-width:1024px)]:min-h-[300px] [@media(max-width:1024px)]:[margin:28px_-24px_-28px] [@media(max-width:1024px)]:[padding:24px_20px]",
  "[&_strong]:[@media(max-width:1024px)]:text-[48px]",
  "[&_footer]:[@media(max-width:1024px)]:right-[18px] [&_footer]:[@media(max-width:1024px)]:bottom-6 [&_footer]:[@media(max-width:1024px)]:left-[18px]",
  "[&_footer]:[@media(max-width:1024px)]:gap-2 [&_footer]:[@media(max-width:1024px)]:text-[15px]",
  "[&_footer>span]:[@media(max-width:1024px)]:min-w-0",
  "[@media(max-width:767px)]:absolute! [@media(max-width:767px)]:top-0! [@media(max-width:767px)]:left-[14px]! [@media(max-width:767px)]:right-auto! [@media(max-width:767px)]:bottom-auto! [@media(max-width:767px)]:h-full! [@media(max-width:767px)]:min-h-0! [@media(max-width:767px)]:w-[calc(100%-30.653px)] [@media(max-width:767px)]:m-0! [@media(max-width:767px)]:rounded-[20.952px]! [@media(max-width:767px)]:bg-[#244e08]! [@media(max-width:767px)]:p-0!",
  "[&_strong]:[@media(max-width:767px)]:text-[44px]!",
  "[&_footer]:[@media(max-width:767px)]:inset-x-5! [&_footer]:[@media(max-width:767px)]:top-[235px] [&_footer]:[@media(max-width:767px)]:bottom-auto! [&_footer]:[@media(max-width:767px)]:justify-between [&_footer]:[@media(max-width:767px)]:leading-[1.15] [&_footer]:[@media(max-width:767px)]:text-[12px]!",
  "[&_footer_small]:[@media(max-width:767px)]:text-[9px]!",
].join(" ");

const sunClasses = [
  "absolute top-2 left-[30px] w-[167px] h-[167px]",
  "[@media(max-width:1024px)]:top-5 [@media(max-width:1024px)]:left-3 [@media(max-width:1024px)]:w-[40%] [@media(max-width:1024px)]:max-w-[140px]",
  "[@media(max-width:1024px)]:h-auto",
  "[@media(max-width:767px)]:top-[96px]! [@media(max-width:767px)]:left-5! [@media(max-width:767px)]:w-[min(104px,34%)]! [@media(max-width:767px)]:max-w-none!",
].join(" ");

const weatherNowClasses = [
  "absolute top-5 left-[207px] flex flex-col",
  "[@media(max-width:1024px)]:top-7 [@media(max-width:1024px)]:right-4 [@media(max-width:1024px)]:left-[50%]",
  "[@media(max-width:767px)]:top-[111px]! [@media(max-width:767px)]:left-[45%]! [@media(max-width:767px)]:right-2! [@media(max-width:767px)]:[&_small]:text-[11px]!",
].join(" ");

const tempClasses = [
  "flex [align-items:baseline] gap-1.5 [margin:4px_0_14px]",
  "[@media(max-width:1024px)]:[flex-wrap:wrap] [@media(max-width:1024px)]:gap-1",
  "[@media(max-width:767px)]:m-0! [@media(max-width:767px)]:flex-nowrap!",
].join(" ");

const feelsClasses = [
  "text-[16px]",
  "[@media(max-width:1024px)]:text-[14px]",
  "[@media(max-width:767px)]:whitespace-nowrap [@media(max-width:767px)]:text-[10px]!",
].join(" ");

const aloBannerClasses = [
  "[grid-column:1_/_-1] block w-[101.5%] max-w-none h-auto [margin:-0.96%_0_-2.9%_-0.96%] pointer-events-none",
  "[@media(max-width:1024px)]:w-full [@media(max-width:1024px)]:max-w-full [@media(max-width:1024px)]:[margin:0]",
  "[@media(max-width:767px)]:absolute [@media(max-width:767px)]:top-[6px] [@media(max-width:767px)]:left-1/2 [@media(max-width:767px)]:h-[197px]! [@media(max-width:767px)]:w-[350.267px]! [@media(max-width:767px)]:max-w-none! [@media(max-width:767px)]:-translate-x-1/2 [@media(max-width:767px)]:object-cover [@media(max-width:767px)]:rounded-none!",
].join(" ");

const handsetClasses = [
  "absolute right-[290px] bottom-[-8px] h-[560px] w-auto max-w-none max-h-none [padding:0] z-[1] pointer-events-none",
  "[&_img]:block [&_img]:h-full [&_img]:w-auto [&_img]:max-w-none",
  "[@media(max-width:1024px)]:[right:calc(50%_-_110px)] [@media(max-width:1024px)]:bottom-[-8px] [@media(max-width:1024px)]:h-[350px]",
  "[@media(max-width:1024px)]:max-w-none [@media(max-width:1024px)]:[padding:0]",
  "[@media(max-width:767px)]:top-0 [@media(max-width:767px)]:bottom-auto! [@media(max-width:767px)]:right-auto! [@media(max-width:767px)]:left-[calc(50%-5*var(--price-art-unit))] [@media(max-width:767px)]:aspect-[432/409] [@media(max-width:767px)]:h-auto! [@media(max-width:767px)]:w-[calc(432*var(--price-art-unit))]! [@media(max-width:767px)]:-translate-x-1/2",
  "[&_img]:[@media(max-width:767px)]:w-full! [&_img]:[@media(max-width:767px)]:h-auto! [&_img]:[@media(max-width:767px)]:object-contain",
].join(" ");

const mobileArt = "contents [@media(max-width:767px)]:relative [@media(max-width:767px)]:block [@media(max-width:767px)]:w-full! [@media(max-width:767px)]:max-w-none! [@media(max-width:767px)]:flex-1";
const mobileCopy = "[@media(max-width:767px)]:relative [@media(max-width:767px)]:z-[3] [@media(max-width:767px)]:flex [@media(max-width:767px)]:flex-col [@media(max-width:767px)]:gap-[10px]";
const mobileWeatherChrome = "hidden [@media(max-width:767px)]:block";
const weatherStatIcons = [Wind, CloudRain, Droplets];

export function FeaturesSection() {
  const { marketplace, community, weather, prices } = featureCopy;

  return (
    <section className={`features-section ${featuresSectionClasses}`} aria-labelledby="features-title">
      <h2 id="features-title" className="sr-only">
        Explore Features
      </h2>
      <button className={`features-button ${featuresButtonClasses}`} type="button">
        Explore Features
      </button>
      <div className={`feature-grid ${featureGridClasses}`}>
        <article className={`feature-card feature-marketplace ${featureCardClasses} ${featureMarketplaceClasses}`}>
          <div className={`${mobileCopy} [@media(max-width:767px)]:mt-[28.5px] [@media(max-width:767px)]:ml-[22px] [@media(max-width:767px)]:w-[min(300px,calc(100%-43px))]`}>
            <h3>{marketplace.title}</h3>
            <p>{marketplace.description}</p>
          </div>
          <div className={mobileArt + " [@media(max-width:767px)]:mt-[46.5px] [@media(max-width:767px)]:min-h-[271px]"}>
            <div className={`phone-frame ${phoneFrameClasses}`}>
              <picture>
                <source media="(max-width: 767px)" srcSet={images.features.prices.src} />
                <Image
                  {...images.features.marketplace}
                  alt="Agrigate marketplace"
                  sizes="(max-width: 600px) 260px, 315px"
                  unoptimized
                />
              </picture>
            </div>
          </div>
        </article>

        <article className={`feature-card feature-community ${featureCardClasses} ${featureCommunityClasses}`}>
          <div className={mobileArt + " [@media(max-width:767px)]:mt-[24.92px] [@media(max-width:767px)]:min-h-[320.08px]"}>
            <div className={`feature-handset-frame ${featureHandsetFrameClasses}`}>
              <Image
                {...images.features.communityhub}
                alt="Agrigate Community Hub"
                sizes="(max-width: 600px) 100vw, 411px"
              />
            </div>
          </div>
          <div className={`feature-community-copy ${featureCommunityCopyClasses} ${mobileCopy}`}>
            <h3>{community.title}</h3>
            <p>{community.description}</p>
          </div>
        </article>


        <article className={`feature-card feature-weather ${featureCardClasses} ${featureWeatherClasses}`}>
          <div className={`${mobileCopy} [@media(max-width:767px)]:mt-[21px] [@media(max-width:767px)]:ml-[14px] [@media(max-width:767px)]:w-[min(299px,calc(100%-28px))]`}>
            <h3>{weather.title}</h3>
            <p>{weather.description}</p>
          </div>
          <div className={mobileArt + " [@media(max-width:767px)]:mt-[32.58px] [@media(max-width:767px)]:min-h-[292.42px]"}>
            <div className={`weather-panel ${weatherPanelClasses}`}>
              <div className={mobileWeatherChrome} aria-hidden="true">
                <span className="absolute left-4 top-3 text-[9px] font-medium tabular-nums">2:30 ▪▪▪</span>
                <span className="absolute right-4 top-3 text-[9px]">● ▮</span>
                <span className="absolute left-4 top-11 grid size-9 place-items-center rounded-full bg-white text-[#244e08]"><ChevronLeft size={19} /></span>
                <span className="absolute inset-x-16 top-12 text-center text-[13px] font-medium">7 Days</span>
              </div>
              <svg className={`sun ${sunClasses}`} viewBox="0 0 152 152" aria-hidden="true">
                <circle cx="76" cy="76" r="33" fill="#ffd23f" />
                {Array.from({ length: 12 }, (_, i) => (
                  <line
                    key={i}
                    x1="76"
                    y1="8"
                    x2="76"
                    y2="26"
                    stroke="#ffd23f"
                    strokeWidth="2"
                    transform={`rotate(${i * 30} 76 76)`}
                  />
                ))}
              </svg>
              <div className={`weather-now ${weatherNowClasses}`}>
                <small>{weatherSnapshot.date}</small>
                <div className={`temp ${tempClasses}`}>
                  <strong>{weatherSnapshot.temperature}</strong>
                  <span className={`feels ${feelsClasses}`}>{weatherSnapshot.feelsLike}</span>
                </div>
                <small className="[@media(max-width:767px)]:mt-1">{weatherSnapshot.condition}</small>
              </div>
              <footer>
                {weatherSnapshot.stats.map((stat, index) => {
                  const Icon = weatherStatIcons[index];
                  return (
                    <span key={stat.label}>
                      {Icon && <Icon aria-hidden="true" size={14} className="mx-auto mb-1.5 hidden [@media(max-width:767px)]:block" />}
                      {stat.value}
                      <br />
                      <small>{stat.label}</small>
                    </span>
                  );
                })}
              </footer>
            </div>
          </div>
        </article>
        <article className={`feature-card feature-prices ${featureCardClasses} ${featurePricesClasses}`}>
          <div className={`${mobileCopy} [@media(max-width:767px)]:mt-[25px] [@media(max-width:767px)]:ml-3 [@media(max-width:767px)]:w-[min(310px,calc(100%-24px))]`}>
            <h3>{prices.title}</h3>
            <p>{prices.description}</p>
          </div>
          {/* Use the original handset PNG pixels as the coordinate space for both layers. */}
          <div className={mobileArt + " feature-price-art [@media(max-width:767px)]:[--price-art-unit:calc(132.65cqw/432)] [@media(max-width:767px)]:mt-[6px] [@media(max-width:767px)]:min-h-[117.785cqw]"}>
            <div className={`phone-frame ${phoneFrameClasses}`}>
              <picture>
                <source media="(max-width: 767px)" srcSet={images.features.marketplace.src} />
                <Image
                  {...images.features.prices}
                  alt="Agrigate regional prices"
                  sizes="164px"
                  unoptimized
                />
              </picture>
            </div>
            <div className={`handset ${handsetClasses}`}>
              <Image
                {...images.features.handset}
                alt="Agrigate handset"
              />

            </div>
          </div>
        </article>
        <div className="contents [@media(max-width:767px)]:relative [@media(max-width:767px)]:order-5 [@media(max-width:767px)]:block [@media(max-width:767px)]:h-[209px] [@media(max-width:767px)]:overflow-hidden [@media(max-width:767px)]:rounded-[20px] [@media(max-width:767px)]:bg-black [@media(max-width:767px)]:shadow-[3.436px_3.436px_6.871px_#0000000f]">
          <Image
            className={`alo-banner ${aloBannerClasses}`}
            {...images.features.aloBanner}
            alt="Introducing ALO, version 1.01 beta"
            sizes="(max-width: 500px) 80vw, 1100px"
            style={{ borderRadius:40}}
          />
        </div>
      </div>
    </section>
  );
}
