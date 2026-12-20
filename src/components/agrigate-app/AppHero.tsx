import { AppDownloadButton } from "@/components/agrigate-app/AppDownloadButton";
import { siteConfig } from "@/lib/agrigate-app-site";

const appTitleClasses = [
  "[scroll-margin-top:88px]",
  "min-[768px]:[scroll-margin-top:95px]",
].join(" ");

const appHeroClasses = [
  "[padding:120px_20px_166px] text-center",
  "[&_h1]:[margin:0] [&_h1]:[color:var(--green)] [&_h1]:text-[79px] [&_h1]:font-semibold [&_h1]:[letter-spacing:-3px] [&_h1]:leading-[87px]",
  "[&_h1_sup]:relative [&_h1_sup]:top-[-0.58em] [&_h1_sup]:ml-0.5 [&_h1_sup]:text-[0.42em] [&_h1_sup]:[letter-spacing:0]",
  "[@media(max-width:1024px)]:[padding:80px_24px_96px]",
  "[&_h1]:[@media(max-width:1024px)]:text-[clamp(48px,_7vw,_72px)] [&_h1]:[@media(max-width:1024px)]:[letter-spacing:-0.04em]",
  "[&_h1]:[@media(max-width:1024px)]:leading-[1.12]",
  "[@media(max-width:767px)]:[padding:56px_20px_72px]",
  "[&_h1]:[@media(max-width:767px)]:text-[clamp(36px,_9vw,_54px)]",
].join(" ");

const appTaglineClasses = [
  "max-w-[880px] [margin:30px_auto_0] text-[44px] font-normal [letter-spacing:-1px] leading-[68px]",
  "[&_strong]:font-bold",
  "[@media(max-width:1024px)]:text-[clamp(28px,_4vw,_40px)] [@media(max-width:1024px)]:leading-[1.45]",
  "[@media(max-width:767px)]:max-w-[580px] [@media(max-width:767px)]:mt-6 [@media(max-width:767px)]:text-[clamp(22px,_5.3vw,_32px)]",
  "[@media(max-width:767px)]:[letter-spacing:-0.02em]",
].join(" ");

const desktopBreakClasses = "[@media(max-width:767px)]:hidden";

export function AppHero() {
  return (
    <section className={`app-hero ${appHeroClasses}`} aria-labelledby="app-title">
      <h1 id="app-title" className={appTitleClasses}>
        {siteConfig.name}
        <sup>®</sup> App
      </h1>
      <p className={`app-tagline ${appTaglineClasses}`}>
        Providing smart agricultural solutions <br className={`desktop-break ${desktopBreakClasses}`} />
        directly into farmers hands—making <br className={`desktop-break ${desktopBreakClasses}`} />
        farming{" "}
        <strong>
          easier, faster, and more <br className={`desktop-break ${desktopBreakClasses}`} />
          profitable
        </strong>
      </p>
      <AppDownloadButton />
    </section>
  );
}
