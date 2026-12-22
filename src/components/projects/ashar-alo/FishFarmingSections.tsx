import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Fragment } from "react";
import { FarmModelAnimation } from "./FarmModelAnimation";
import { FishFarmingReviews } from "./FishFarmingReviews";
import { fishFarmingContent } from "@/lib/ashar-alo-fish";

type FishContent = typeof fishFarmingContent;

const fishSectionWidth = "mx-auto w-[min(100%_-_2_*_var(--fish-gutter),1248px)] min-w-0";

// Separate directional reflections keep the Figma glass tint and depth.
const fishGlass = [
  "relative isolate rounded-[20px] [background-color:rgb(255_255_255/12%)] backdrop-blur-[50px]",
  "[--glass-edge:255_255_249] [--glass-mid:253_255_247] [--glass-fade:253_255_245]",
  "before:pointer-events-none before:absolute before:inset-0 before:z-[-1] before:rounded-[inherit]",
  "before:[--glass-highlight:rgb(var(--glass-edge)/97%)_0_2px,rgb(var(--glass-edge)/90%)_4px,rgb(var(--glass-mid)/89%)_8px,rgb(var(--glass-mid)/69%)_12px,rgb(var(--glass-fade)/47%)_16px,rgb(var(--glass-fade)/13%)_22px,transparent_27px]",
  "before:[--glass-shade:rgb(34_20_42/2.9%)_0_2px,rgb(34_20_42/1.9%)_8px,transparent_22px]",
  "before:[background:linear-gradient(to_top,var(--glass-highlight)),linear-gradient(to_left,var(--glass-highlight)),linear-gradient(to_bottom,var(--glass-shade)),linear-gradient(to_right,var(--glass-shade))]",
  "before:[box-shadow:inset_0_0_0_1px_rgb(var(--glass-edge)/76%)]",
  "forced-colors:[outline:1px_solid_CanvasText] forced-colors:backdrop-filter-none forced-colors:before:hidden",
].join(" ");

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="grid gap-5">
      <h2 className="text-[24px] leading-[1.5] font-medium min-[1024px]:text-[48px] min-[1024px]:font-normal">{title}</h2>
      <p className="flex items-center gap-2.5 text-[16px] leading-[1.5] font-medium text-[#869b52] after:min-w-2 after:[flex:1] after:[border-top:1px_solid_#869b5266] min-[1024px]:h-6 min-[1024px]:text-[18px] min-[1024px]:font-normal">{subtitle}</p>
    </header>
  );
}

function ResponsiveArt({ asset }: { asset: FishContent["intro"]["art"] }) {
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={asset.desktop} />
      <Image src={asset.mobile} alt={asset.alt} width={asset.width} height={asset.height} unoptimized />
    </picture>
  );
}

export function FishFarmingLanguageMenu() {
  return (
    <details className="fixed top-[17.5px] right-[15px] z-[51] block min-[1024px]:hidden">
      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden" aria-label="Language options">
        <Image src="/projects/ashar-alo/fish/language.svg" alt="" width={30} height={30} unoptimized />
      </summary>
      <ul className="absolute top-full right-0 mt-3 w-[164px] overflow-hidden rounded-lg bg-white [box-shadow:0_4px_14px_#0003] [&>li]:flex [&>li]:min-h-10 [&>li]:items-center [&>li]:justify-center [&>li]:gap-2 [&>li]:text-[14px] [&>li:last-child]:opacity-[.65]" aria-label="Language availability">
        <li>English <span aria-label="Current language">✓</span></li>
        <li><span lang="bn">বাংলা</span><span className="sr-only">Translation is not available</span></li>
      </ul>
    </details>
  );
}

export function FishFarmingHero({ hero }: { hero: FishContent["hero"] }) {
  return (
    <section className="flex min-h-[147px] flex-col items-center justify-center gap-2 px-[15px] text-center min-[1024px]:min-h-[213px]" style={{ backgroundColor: hero.bgColor }}>
      <h1 className="max-w-[239px] text-[24px] leading-[1.5] font-semibold min-[1024px]:max-w-[464px] min-[1024px]:text-[48px] min-[1024px]:leading-[1.2]">{hero.title}</h1>
      <nav className="flex items-center gap-1 text-[16px] leading-[1.5] text-[#1a3e29cc] min-[1024px]:text-[18px] [&>span]:items-center [&>span]:gap-1 min-[1024px]:[&>span:last-child]:text-[20px]" aria-label="Breadcrumb">
        {hero.breadcrumb.map((item, index) => (
          <Fragment key={item.label}>
            {item.href ? (
              <span className={index === 1 ? "hidden min-[1024px]:flex" : "flex"}>
                <Link className="hover:underline" href={item.href}>{item.label}</Link>
                <ChevronRight size={24} aria-hidden="true" />
              </span>
            ) : (
              <span className="flex" aria-current="page">
                <span className={"hidden min-[1024px]:inline"}>{item.label}</span>
                <span className={"min-[1024px]:hidden"}>{hero.mobileCurrentLabel}</span>
              </span>
            )}
          </Fragment>
        ))}
      </nav>
    </section>
  );
}

export function FishFarmingIntro({ intro, features }: Pick<FishContent, "intro" | "features">) {
  return (
    <section className={fishSectionWidth}>
      <div className="mx-auto grid max-w-[600px] items-center gap-5 min-[1024px]:min-h-[798px] min-[1024px]:max-w-none min-[1024px]:grid-cols-[minmax(0,500fr)_minmax(0,708fr)] min-[1024px]:gap-10">
        <div className="mx-auto aspect-[344/466] w-[min(100%,344px)] min-[1024px]:aspect-[500/678] min-[1024px]:w-full [&_img]:block [&_img]:h-auto [&_img]:w-[104.65%] [&_img]:max-w-none min-[1024px]:[&_img]:w-[105.2%]"><ResponsiveArt asset={intro.art} /></div>
        <div className="grid min-w-0 gap-5">
          <SectionHeading title={intro.title} subtitle={intro.subtitle} />
          <p className="text-[16px] leading-[1.5] text-[#1a3e2999] min-[1024px]:text-[20px]">{intro.description}</p>
          <div className="grid grid-cols-2 gap-5 [@media(max-width:420px)]:mx-auto [@media(max-width:420px)]:w-[min(100%,344px)] [@media(max-width:345px)]:gap-3 min-[1024px]:max-w-[704px] min-[1024px]:grid-cols-[repeat(2,minmax(0,342fr))]">
            {features.map((feature) => (
              <article key={feature.title} className={`${fishGlass} flex min-h-[300px] min-w-0 flex-col items-center justify-center gap-2.5 p-2.5 text-center [box-shadow:12px_12px_24px_rgb(0_0_0/6%)] [@media(max-width:345px)]:px-[7px] min-[1024px]:min-h-[203px] min-[1024px]:p-5 min-[1024px]:odd:min-h-[200px] min-[1024px]:odd:self-center min-[1024px]:odd:[&>div]:gap-px`}>
                <Image src={feature.icon} width={50} height={50} alt="" />
                <div className="grid min-w-0 gap-1">
                  <h3 className="text-[16px] leading-[1.5] font-medium min-[1024px]:text-[18px] min-[1024px]:font-normal">{feature.title}</h3>
                  <p className="text-[16px] leading-[1.5] text-[#1a3e2999] [@media(max-width:345px)]:text-[15px]">{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FishFarmingSupport({ support }: { support: FishContent["supportModel"] }) {
  return (
    <section data-support-model>
      <div className={fishSectionWidth}><SectionHeading title={support.title} subtitle={support.subtitle} /></div>
      <div className="mx-auto mt-5 w-[min(100%_-_2_*_var(--fish-gutter),1440px)] min-[1024px]:mt-1.5 min-[1024px]:w-[min(100%,1440px)]">
        <FarmModelAnimation frames={support.frames} alt={support.diagramAlt} />
      </div>
    </section>
  );
}

export function FishFarmingBenefits({ benefits }: { benefits: FishContent["benefits"] }) {
  return (
    <section className={`${fishSectionWidth} min-[1024px]:relative min-[1024px]:isolate min-[1024px]:before:absolute min-[1024px]:before:inset-y-0 min-[1024px]:before:left-1/2 min-[1024px]:before:z-[-1] min-[1024px]:before:w-screen min-[1024px]:before:[transform:translateX(-50%)] min-[1024px]:before:[background-color:rgb(255_255_255/20%)]`}>
      <SectionHeading title={benefits.title} subtitle={benefits.subtitle} />
      <div className="mx-auto mt-5 grid max-w-[600px] gap-10 min-[1024px]:mt-4 min-[1024px]:min-h-[626px] min-[1024px]:max-w-none min-[1024px]:grid-cols-[minmax(0,646fr)_minmax(0,562fr)]">
        <div className="relative mx-auto aspect-[344/372.49] min-h-0 w-[min(100%,344px)] min-[1024px]:order-2 min-[1024px]:aspect-[562/608.54] min-[1024px]:w-full [&_img]:absolute [&_img]:top-0 [&_img]:left-0 [&_img]:block [&_img]:h-auto [&_img]:w-[104.36%] [&_img]:max-w-none min-[1024px]:[&_img]:w-[102.49%]"><ResponsiveArt asset={benefits.art} /></div>
        <div className="grid justify-items-center gap-5 min-[1024px]:order-1 min-[1024px]:grid-cols-2 min-[1024px]:content-start min-[1024px]:gap-x-5 min-[1024px]:gap-y-10 min-[1024px]:px-1">
          {benefits.items.map((item) => (
            <article key={item.title.join(" ")} className="relative w-[min(100%,309px)] pt-[62px]">
              <Image className="absolute top-0 left-1/2 z-[1] rounded-[50%] [transform:translateX(-50%)] [filter:drop-shadow(0_0_5px_rgb(0_0_0/8%))]" src={benefits.badge} width={90} height={90} alt="" />
              <div className={`${fishGlass} flex min-h-[163px] flex-col justify-center gap-2.5 px-2.5 pt-[34px] pb-2.5 text-center [box-shadow:0_0_5px_rgb(0_0_0/8%),12px_12px_24px_rgb(0_0_0/6%)] min-[1024px]:min-h-[213px] min-[1024px]:[--glass-edge:255_255_251] min-[1024px]:[--glass-mid:254_255_249] min-[1024px]:[--glass-fade:253_255_247]`}>
                <h3 className="text-[16px] leading-[1.5] font-medium min-[1024px]:min-h-[54px] min-[1024px]:text-[18px] min-[1024px]:font-normal">{item.title.map((line, i) => (
                  <Fragment key={line}>{i > 0 && <span className="min-[1024px]:after:block"> </span>}{line}</Fragment>
                ))}</h3>
                <p className="text-[14px] leading-[1.5] text-[#1a3e2999]">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FishFarmingTestimonials({ testimonials }: { testimonials: FishContent["testimonials"] }) {
  return <FishFarmingReviews testimonials={testimonials} />;
}

export function FishFarmingStats({ stats }: { stats: FishContent["stats"] }) {
  return (
    <section aria-label="Fish farming in numbers" className={fishSectionWidth}>
      <dl className="grid grid-cols-2 gap-x-5 gap-y-10 min-[1024px]:mx-0.5 min-[1024px]:grid-cols-[repeat(4,minmax(0,200px))] min-[1024px]:justify-between min-[1024px]:gap-0 min-[1024px]:[border-block:.75px_solid_#3d7a3633] min-[1024px]:px-[39px] min-[1024px]:py-[13px]">
        {stats.map((stat) => (
          <div key={stat.label} className="relative flex min-h-[236px] min-w-0 flex-col items-center text-center [@media(max-width:1023px)]:nth-[-n+2]:min-h-[248px] [@media(max-width:1023px)]:nth-[-n+2]:[border-bottom:2px_solid_#3d7a3633] min-[1024px]:min-h-[256px] min-[1024px]:[border:0] min-[1024px]:[&:not(:last-child)]:after:absolute min-[1024px]:[&:not(:last-child)]:after:inset-y-[17px] min-[1024px]:[&:not(:last-child)]:after:right-[max(-61px,calc((878px_-_100vw_+_2_*_var(--fish-gutter))_/_6))] min-[1024px]:[&:not(:last-child)]:after:w-0.5 min-[1024px]:[&:not(:last-child)]:after:rounded-sm min-[1024px]:[&:not(:last-child)]:after:bg-[#3d7a3633]">
            <div className="mb-5 grid size-28 place-items-center rounded-[50%] bg-[#ffffff99] [box-shadow:0_0_10px_#00000014]"><Image src={stat.icon} width={64} height={64} alt="" /></div>
            <dt className="order-2 mt-2.5 max-w-[132px] text-[18px] leading-[1.5] text-[#3d7a36] min-[1024px]:max-w-[166px] [@media(max-width:1023px)]:[div:last-child>&]:max-w-none">
              <span className={stat.mobileLabel ? "hidden min-[1024px]:inline" : undefined}>{stat.label}</span>
              {stat.mobileLabel && <span className={"min-[1024px]:hidden"}>{stat.mobileLabel}</span>}
            </dt>
            <dd className="order-1 text-[32px] leading-[1.25] font-semibold tracking-[.06em] text-[#0e2207] min-[1024px]:text-[48px]">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
