import { siteConfig } from "@/lib/agrigate-app-site";

const VIDEO_ID = "KxRasUAqW1c";

export function BrandVideoSection() {
  return (
    <section className="brand-video-section" aria-label={`${siteConfig.name} brand story`}>
      <iframe
        className="brand-video"
        src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&playsinline=1`}
        title={`${siteConfig.name} brand story`}
        allow="autoplay; encrypted-media; picture-in-picture"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </section>
  );
}
