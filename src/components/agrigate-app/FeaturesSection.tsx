import Image from "next/image";

import { images } from "@/lib/agrigate-app-images";
import { featureCopy, weatherSnapshot } from "@/lib/agrigate-app-features";

const featuresSectionClasses = "[padding:0] [background:#fff]";

const featuresButtonClasses = [
  "block w-[235px] h-[42px] [margin:0_auto_55px] [border:0] rounded-[21px] [background:#fff] [box-shadow:0_4px_14px_rgba(30,_30,_30,_0.1)] text-[#696568] cursor-pointer",
  "text-[14px]",
  "[@media(max-width:1024px)]:mb-9",
].join(" ");

const featureGridClasses = [
  "grid [grid-template-columns:506fr_185fr_506fr] [gap:42px_24px] [width:min(1245px,_calc(100%_-_96px))] [margin:0_auto]",
  "[@media(max-width:1024px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:1024px)]:[width:calc(100%_-_48px)] [@media(max-width:1024px)]:gap-6",
  "[@media(max-width:767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:767px)]:[width:min(620px,_calc(100%_-_32px))]",
].join(" ");

const featureCardClasses = [
  "relative h-[540px] overflow-hidden [border:1px_solid_rgba(255,_255,_255,_0.12)] rounded-[40px] [padding:40px_28px_28px] [background-color:rgba(255,_255,_255,_0.12)]",
  "[box-shadow:0_12px_24px_rgba(0,_0,_0,_0.06)] [-webkit-backdrop-filter:blur(24px)] [transition:transform_0.28s_ease,_box-shadow_0.28s_ease]",
  "[&:hover]:[transform:translateY(-5px)] [&:hover]:[box-shadow:0_12px_24px_rgba(0,_0,_0,_0.06)]",
  "focus-within:[transform:translateY(-5px)] focus-within:[box-shadow:0_12px_24px_rgba(0,_0,_0,_0.06)]",
  "[&_h3]:[margin:0_0_8px] [&_h3]:text-[17px] [&_h3]:font-semibold",
  "[&_p]:max-w-[660px] [&_p]:[margin:0] [&_p]:text-[15px] [&_p]:leading-[30px]",
  "[@media(max-width:1024px)]:h-auto [@media(max-width:1024px)]:min-h-[540px] [@media(max-width:1024px)]:[padding:28px_24px]",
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
].join(" ");

const featureMarketplaceClasses = [
  "[&.feature-marketplace]:[background:#dff2b4] [&.feature-marketplace]:[grid-column:1_/_3]",
  "[&.feature-marketplace]:[@media(max-width:1024px)]:[grid-column:auto] [&.feature-marketplace]:[@media(max-width:1024px)]:flex",
  "[&.feature-marketplace]:[@media(max-width:1024px)]:flex-col [&.feature-marketplace]:[@media(max-width:1024px)]:gap-7",
].join(" ");

const featurePricesClasses = [
  "[&.feature-prices]:[background:#dff2b4] [&.feature-prices]:[grid-column:2_/_4]",
  "[&.feature-prices]:[@media(width_>_1024px)]:pl-[41px]",
  "[&>div]:max-w-[270px] [&>div]:pt-1",
  "[&.feature-prices]:[@media(max-width:1024px)]:[grid-column:auto] [&.feature-prices]:[@media(max-width:1024px)]:min-h-[620px]",
  "[&.feature-prices]:[@media(max-width:1024px)]:pb-[390px]",
  "[&>div]:[@media(max-width:1024px)]:max-w-none [&>div]:[@media(max-width:1024px)]:pt-0",
].join(" ");

const featureCommunityClasses = [
  "[&.feature-community]:[grid-column:3] [&.feature-community]:[padding:0] [&.feature-community]:[background:#fff]",
  "[&.feature-community]:[@media(max-width:1024px)]:[grid-column:auto] [&.feature-community]:[@media(max-width:1024px)]:flex",
  "[&.feature-community]:[@media(max-width:1024px)]:flex-col [&.feature-community]:[@media(max-width:1024px)]:[padding:0]",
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
].join(" ");

const featureCommunityCopyClasses = [
  "absolute right-0 bottom-0 left-0 min-h-[150px] [padding:20px_28px_28px] [background:#fff]",
  "[&_h3]:mb-2",
  "[&_p]:leading-[30px]",
  "[@media(max-width:1024px)]:relative [@media(max-width:1024px)]:inset-auto [@media(max-width:1024px)]:min-h-0 [@media(max-width:1024px)]:mt-auto",
  "[@media(max-width:1024px)]:[padding:24px]",
].join(" ");

const featureWeatherClasses = [
  "[&.feature-weather]:[grid-column:1] [&.feature-weather]:[background:#fff]",
  "[&.feature-weather]:[@media(max-width:1024px)]:[grid-column:auto] [&.feature-weather]:[@media(max-width:1024px)]:flex",
  "[&.feature-weather]:[@media(max-width:1024px)]:flex-col",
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
].join(" ");

const sunClasses = [
  "absolute top-2 left-[30px] w-[167px] h-[167px]",
  "[@media(max-width:1024px)]:top-5 [@media(max-width:1024px)]:left-3 [@media(max-width:1024px)]:w-[40%] [@media(max-width:1024px)]:max-w-[140px]",
  "[@media(max-width:1024px)]:h-auto",
].join(" ");

const weatherNowClasses = [
  "absolute top-5 left-[207px] flex flex-col",
  "[@media(max-width:1024px)]:top-7 [@media(max-width:1024px)]:right-4 [@media(max-width:1024px)]:left-[50%]",
].join(" ");

const tempClasses = [
  "flex [align-items:baseline] gap-1.5 [margin:4px_0_14px]",
  "[@media(max-width:1024px)]:[flex-wrap:wrap] [@media(max-width:1024px)]:gap-1",
].join(" ");

const feelsClasses = [
  "text-[16px]",
  "[@media(max-width:1024px)]:text-[14px]",
].join(" ");

const aloBannerClasses = [
  "[grid-column:1_/_-1] block w-[101.5%] max-w-none h-auto [margin:-0.96%_0_-2.9%_-0.96%] pointer-events-none",
  "[@media(max-width:1024px)]:w-full [@media(max-width:1024px)]:max-w-full [@media(max-width:1024px)]:[margin:0]",
].join(" ");

const handsetClasses = [
  "absolute right-[290px] bottom-[-8px] h-[560px] w-auto max-w-none max-h-none [padding:0] z-[1] pointer-events-none",
  "[&_img]:block [&_img]:h-full [&_img]:w-auto [&_img]:max-w-none",
  "[@media(max-width:1024px)]:[right:calc(50%_-_110px)] [@media(max-width:1024px)]:bottom-[-8px] [@media(max-width:1024px)]:h-[350px]",
  "[@media(max-width:1024px)]:max-w-none [@media(max-width:1024px)]:[padding:0]",
].join(" ");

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
          <div>
            <h3>{marketplace.title}</h3>
            <p>{marketplace.description}</p>
          </div>
          <div className={`phone-frame ${phoneFrameClasses}`}>
            <Image
              {...images.features.marketplace}
              alt="Agrigate marketplace"
              sizes="(max-width: 600px) 260px, 315px"
              unoptimized
            />
          </div>
        </article>

        <article className={`feature-card feature-community ${featureCardClasses} ${featureCommunityClasses}`}>
          <div className={`feature-handset-frame ${featureHandsetFrameClasses}`}>
            <Image
                  {...images.features.communityhub}  
                             
                  alt="Agrigate Community Hub"
                  sizes="(max-width: 600px) 100vw, 411px"
            /> 
          </div>
          
          <div className={`feature-community-copy ${featureCommunityCopyClasses}`}>
            <h3>{community.title}</h3>
            <p>{community.description}</p>
          </div>
        </article>
        

        <article className={`feature-card feature-weather ${featureCardClasses} ${featureWeatherClasses}`}>
          <div>
            <h3>{weather.title}</h3>
            <p>{weather.description}</p>
          </div>
          <div className={`weather-panel ${weatherPanelClasses}`}>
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
              <small>{weatherSnapshot.condition}</small>
            </div>
            <footer>
              {weatherSnapshot.stats.map((stat) => (
                <span key={stat.label}>
                  {stat.value}
                  <br />
                  <small>{stat.label}</small>
                </span>
              ))}
            </footer>
          </div>
        </article>
        <article className={`feature-card feature-prices ${featureCardClasses} ${featurePricesClasses}`}>
          <div>
            <h3>{prices.title}</h3>
            <p>{prices.description}</p>
          </div>
          <div className={`phone-frame ${phoneFrameClasses}`}>
            <Image
              {...images.features.prices}
              alt="Agrigate regional prices"
              sizes="164px"
              unoptimized
            />
          </div>
          <div className={`handset ${handsetClasses}`}>
            <Image
              {...images.features.handset}
              alt="Agrigate handset"
            />

          </div>
        </article>
        <Image
          className={`alo-banner ${aloBannerClasses}`}
          {...images.features.aloBanner}
          alt="Introducing ALO, version 1.01 beta"
          sizes="(max-width: 500px) 80vw, 1100px"          
          style={{ borderRadius:40}}
        />
      </div>
    </section>
  );
}
