"use client";

import Image from "next/image";

interface Props {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export default function SmartFarmingIntro({
  title,
  subtitle,
  description,
  image,
  imageAlt,
}: Props) {
  return (
    <section className="pt-10 lg:pt-[57px]">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1250px] grid-cols-1 gap-y-5 lg:grid-cols-[45.44%_54.56%] lg:grid-rows-[auto_1fr]">
        <div className="smart-intro-text contents">
          <header className="row-start-1 lg:col-start-1">
            <h2 className="mb-[10px] text-[24px] font-medium leading-[1.5] text-[#1A3E29] lg:mb-2 lg:text-[clamp(36px,3.333vw,48px)] lg:font-normal">
              {title}
            </h2>
            <p className="text-[16px] font-medium leading-[1.5] text-[#869B52] lg:text-[18px] lg:font-normal">{subtitle}</p>
            <span className="mt-[10px] block h-[.75px] w-full max-w-[345px] bg-[#869B52]/84" />
          </header>
          <p className="row-start-3 text-[16px] leading-[1.5] text-[#1A3E29]/60 lg:col-start-1 lg:row-start-2 lg:text-[20px]">
            {description}
          </p>
        </div>
        <div className="smart-intro-image relative row-start-2 mx-auto aspect-[682/389] w-full max-w-[682px] lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
          <Image src={image} alt={imageAlt} fill className="object-contain" sizes="(max-width: 1023px) 100vw, 682px" priority />
        </div>
      </div>
    </section>
  );
}
