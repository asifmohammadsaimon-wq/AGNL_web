"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  highlight: string;
  description?: string;
  image: string;
  imageAlt: string;
}

export default function ConnectedSection({
  title,
  highlight,
  description,
  image,
  imageAlt,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".connected-heading > *",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".connected-visual",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".connected-visual",
            start: "top 88%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const heading = `${title} ${highlight} In One Touch`;
  const parts = heading.split(highlight);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white pt-12 md:pt-16">
      <div className="connected-heading page-shell relative z-10 text-center">
        <h2 className="mx-auto max-w-[892px] text-[36px] font-semibold leading-[1.28] text-[#201D1D] md:text-[56px] lg:text-[79px]">
          {parts[0]}
          <span className="text-[#5E8B2F]">{highlight}</span>
          {parts[1]}
        </h2>
        {description ? (
          <p className="mx-auto mt-8 max-w-[768px] text-base font-light leading-normal tracking-[0.02em] text-[#201D1D] md:text-[22px]">
            {description}
          </p>
        ) : null}
      </div>

      <div className="connected-visual relative mx-auto mt-10 h-[380px] w-full max-w-[1100px] md:h-[560px] lg:h-[720px]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-contain object-top"
          sizes="(max-width: 1100px) 100vw, 1100px"
        />
      </div>
    </section>
  );
}
