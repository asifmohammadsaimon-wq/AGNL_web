import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { SustainabilityHero } from "@/types/sustainability";

interface Props {
  data: SustainabilityHero;
}

export default function SustainabilityHero({ data }: Props) {
  return (
    <section className="sustainability-hero relative isolate h-[260px] overflow-hidden bg-[#BDDA74] md:h-[320px] lg:h-[404px]">
      <div className="sustainability-hero-image absolute -inset-y-[10%] inset-x-0">
        <Image
          src={data.image}
          alt={data.alt}
          fill
          priority
          className="object-cover object-[52%_center] lg:object-center"
          sizes="100vw"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(168deg,transparent_17%,rgb(141_198_64/0%)_38%,rgb(89_114_22/52%)_100%)] mix-blend-multiply" />
      </div>
      <div
        className="sustainability-hero-caption absolute inset-x-0 bottom-[17px] flex flex-col items-center gap-4 px-1 text-center text-white lg:top-[93px] lg:right-[clamp(16px,2.153vw,31px)] lg:bottom-auto lg:left-auto lg:w-[min(55%,774px)] lg:items-start lg:px-0 lg:text-left"
      >
        <h1 className="text-[clamp(24px,8.53vw,32px)] leading-[1.5] font-semibold [text-shadow:0_4px_19.4px_#597216] lg:text-[clamp(36px,3.34vw,48px)] lg:leading-[1.2]">
          {data.tagline}
        </h1>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-lg leading-[1.5]">
          {data.breadcrumb.map((item, index) => (
            <span key={item.label} className="flex items-center gap-1">
              {item.href ? (
                <Link href={item.href} className="underline-offset-4 hover:underline focus-visible:underline">{item.label}</Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
              {index < data.breadcrumb.length - 1 && <ChevronRight aria-hidden="true" className="size-6" />}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
