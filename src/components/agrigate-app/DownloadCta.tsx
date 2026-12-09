import Image from "next/image";
import Link from "next/link";

import { images } from "@/lib/agrigate-app-images";
import { siteConfig } from "@/lib/agrigate-app-site";

export function DownloadCta() {
  return (
    <section className="download-cta" aria-labelledby="download-title">
      <div className="cta-copy">
        <h2 id="download-title">
          Farming made easier, faster,and more profitable.
          <br />
          with Agrigate App
        </h2>
        <Link href="#app-title" className="download-button">
          Download Now
        </Link>
      </div>
      <Image
        className="cta-phones"
        {...images.cta.appScreens}
        alt={`${siteConfig.name} app screens`}
        sizes="(max-width: 600px) 410px, min(505px, 52vw)"
      />
    </section>
  );
}
