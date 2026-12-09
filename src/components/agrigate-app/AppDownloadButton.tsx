import Image from "next/image";
import Link from "next/link";

import { images } from "@/lib/agrigate-app-images";
import { siteConfig } from "@/lib/agrigate-app-site";

export function AppDownloadButton() {
  return (
    <div className="app-download" aria-label={`Download the ${siteConfig.name} app`}>
      <svg className="app-download-filters" aria-hidden="true" focusable="false">
        <defs>
          <filter id="app-download-water-ripple" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence baseFrequency="0.018 0.04" numOctaves="2" seed="7" result="water-noise">
              <animate
                attributeName="baseFrequency"
                dur="1.8s"
                repeatCount="indefinite"
                values="0.018 0.04;0.04 0.018;0.018 0.04"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="water-noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            >
              <animate
                attributeName="scale"
                dur="1.1s"
                repeatCount="indefinite"
                values="0;8;3;8;0"
              />
            </feDisplacementMap>
          </filter>
        </defs>
      </svg>
      <Link className="app-download-store app-download-store--apple" href={siteConfig.links.appStore}>
        <Image {...images.badges.appStore} alt="Download on the App Store" sizes="183px" />
      </Link>
      <Link
        className="app-download-store app-download-store--google"
        href={siteConfig.links.googlePlay}
      >
        <Image {...images.badges.googlePlay} alt="Get it on Google Play" sizes="183px" />
      </Link>
      <button className="app-download-sphere" type="button" aria-label="Show app download options">
        <span className="app-download-sphere-ripple" aria-hidden="true" />
        <span className="app-download-sphere-glow" aria-hidden="true" />
        <Image {...images.badges.sphere} alt="" aria-hidden="true" sizes="100px" />
      </button>
    </div>
  );
}
