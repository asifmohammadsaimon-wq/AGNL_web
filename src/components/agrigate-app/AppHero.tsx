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
  "[@media(max-width:767px)]:relative [@media(max-width:767px)]:[padding:50px_0_60px]!",
  "[&_h1_sup]:[@media(max-width:767px)]:hidden",
  "before:[@media(max-width:767px)]:absolute before:[@media(max-width:767px)]:inset-x-0 before:[@media(max-width:767px)]:top-0 before:[@media(max-width:767px)]:h-[206px] before:[@media(max-width:767px)]:pointer-events-none before:[@media(max-width:767px)]:bg-[radial-gradient(ellipse_155px_86px_at_50%_0%,#e4e4e4,#fff)]",
  "[&_h1]:[@media(max-width:767px)]:relative [&_h1]:[@media(max-width:767px)]:text-[clamp(37px,11.73vw,44px)]! [&_h1]:[@media(max-width:767px)]:leading-[1.57]! [&_h1]:[@media(max-width:767px)]:tracking-normal! [&_h1]:[@media(max-width:767px)]:text-[#5E8B2F]!",
].join(" ");

const appTaglineClasses = [
  "max-w-[880px] [margin:30px_auto_0] text-[44px] font-normal [letter-spacing:-1px] leading-[68px]",
  "[&_strong]:font-bold",
  "[@media(max-width:1024px)]:text-[clamp(28px,_4vw,_40px)] [@media(max-width:1024px)]:leading-[1.45]",
  "[@media(max-width:767px)]:relative [@media(max-width:767px)]:w-[calc(100%-32px)] [@media(max-width:767px)]:max-w-[292px] [@media(max-width:767px)]:[margin:20px_auto_0]! [@media(max-width:767px)]:text-[18px]! [@media(max-width:767px)]:leading-[27px]! [@media(max-width:767px)]:tracking-normal! [@media(max-width:767px)]:text-[#201D1D]",
  "[&_strong]:[@media(max-width:767px)]:font-semibold!",
].join(" ");

const desktopBreakClasses = "[@media(max-width:767px)]:hidden";

export function AppHero() {
  return (
    <section className={`app-hero ${appHeroClasses}`} aria-labelledby="app-title">
      <h1 id="app-title" className={appTitleClasses}>
        {siteConfig.name}
        <sup>&reg;</sup><span className="hidden [@media(max-width:767px)]:inline">&reg;</span> App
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
