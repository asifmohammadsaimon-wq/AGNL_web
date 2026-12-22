import { siteConfig } from "@/lib/agrigate-app-site";

const brandVideoSectionClasses = [
  "[padding:0_0_159px] [background:#fff]",
  "[@media(max-width:1024px)]:pb-20",
  "[@media(max-width:767px)]:[padding:60px_0]!",
].join(" ");

const brandVideoClasses = [
  "block [width:min(1250px,_calc(100%_-_96px))] aspect-[16/9] h-auto [margin:0_auto] [border:0] rounded-[29px]",
  "after:[content:''] after:absolute after:z-[6] after:top-0 after:right-0 after:left-0 after:h-full after:rounded-[29px]",
  "after:[background:linear-gradient(180deg,_rgba(255,_255,_255,_0)_0%,_#fff_100%)] after:pointer-events-none",
  "[@media(max-width:1024px)]:[width:calc(100%_-_48px)] [@media(max-width:1024px)]:rounded-[24px]",
  "[@media(max-width:767px)]:[width:min(540px,_calc(100%_-_32px))]! [@media(max-width:767px)]:rounded-[8.81px]! [@media(max-width:767px)]:[border:1.927px_solid_white]!",
].join(" ");

const VIDEO_ID = "KxRasUAqW1c";

export function BrandVideoSection() {
  return (
    <section className={`brand-video-section ${brandVideoSectionClasses}`} aria-label={`${siteConfig.name} brand story`}>
      <iframe
        className={`brand-video ${brandVideoClasses}`}
        src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&playsinline=1`}
        title={`${siteConfig.name} brand story`}
        allow="autoplay; encrypted-media; picture-in-picture"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </section>
  );
}
