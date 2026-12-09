"use client";

import Image from "next/image";

export interface PartnerLogo {
  src: string;
  alt: string;
}

interface Props {
  badge: string;
  title: string;
  items: PartnerLogo[];
}

export function PartnersCarousel({ badge, title, items }: Props) {
  const rowOne = items.slice(0, 7);
  const rowTwo = items.slice(7);

  return (
    <section className="bg-[linear-gradient(180deg,#FFFFFF_-6.73%,#F8FBF1_94.12%)] py-16 md:py-24">
      <div className="page-shell text-center">
        {/* Header block: 128px total = 32px badge + 24px gap + 72px title */}
        <div className="flex h-[128px] flex-col items-center mb-12 md:mb-16">
          <span className="w-[236px] inline-flex h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-white text-xs md:text-sm leading-none text-[#201D1D]/80 shadow-[4px_4px_12px_rgba(0,0,0,0.08)]">
            {badge}
          </span>
          <h2 className="mt-6 h-[72px] text-3xl md:text-4xl lg:text-[48px] leading-[72px] font-normal text-[#1A3E29]">
            {title}
          </h2>
        </div>

        <div className="space-y-10 md:space-y-12">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:gap-x-14 lg:gap-x-16">
            {rowOne.map((partner) => (
              <div
                key={partner.alt}
                className="flex items-center justify-center h-14 md:h-16 px-2"
              >
                <Image
                  src={partner.src}
                  alt={partner.alt}
                  width={160}
                  height={64}
                  className="object-contain max-h-12 md:max-h-14 w-auto"
                />
              </div>
            ))}
          </div>

          {rowTwo.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:gap-x-14 lg:gap-x-16">
              {rowTwo.map((partner) => (
                <div
                  key={partner.alt}
                  className="flex items-center justify-center h-14 md:h-16 px-2"
                >
                  <Image
                    src={partner.src}
                    alt={partner.alt}
                    width={180}
                    height={72}
                    className="object-contain max-h-14 md:max-h-16 w-auto"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}