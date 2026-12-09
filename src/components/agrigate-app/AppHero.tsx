import { AppDownloadButton } from "@/components/agrigate-app/AppDownloadButton";
import { siteConfig } from "@/lib/agrigate-app-site";

export function AppHero() {
  return (
    <section className="app-hero" aria-labelledby="app-title">
      <h1 id="app-title">
        {siteConfig.name}
        <sup>®</sup> App
      </h1>
      <p className="app-tagline">
        Providing smart agricultural solutions <br className="desktop-break" />
        directly into farmers hands—making <br className="desktop-break" />
        farming{" "}
        <strong>
          easier, faster, and more <br className="desktop-break" />
          profitable
        </strong>
      </p>
      <AppDownloadButton />
    </section>
  );
}
