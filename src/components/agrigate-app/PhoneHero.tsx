import Image from "next/image";

import { images } from "@/lib/agrigate-app-images";

export function PhoneHero() {
  return (
    <section className="phone-hero" aria-label="Agrigate mobile app preview">
      <div className="phone-stage">
        <Image
          className="hero-hand hero-hand-top"
          {...images.hero.handLeft}
          alt=""
          aria-hidden="true"
          sizes="760px"
        />
        <Image
          className="hero-phone"
          {...images.hero.phone}
          alt="Agrigate mobile app screen"
          sizes="(max-width: 600px) 300px, 526px"
          priority
        />
        <Image
          className="hero-hand hero-hand-bottom"
          {...images.hero.handRight}
          alt=""
          aria-hidden="true"
          sizes="820px"
        />
      </div>
    </section>
  );
}
