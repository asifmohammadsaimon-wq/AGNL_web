"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import type { ImpactAccordion } from "@/types/sustainability";

interface Props {
  title: string;
  image: string;
  imageAlt: string;
  accordions: ImpactAccordion[];
}

const desktopQuery = "(min-width: 1024px)";
const subscribeDesktop = (callback: () => void) => {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const readDesktop = () => window.matchMedia(desktopQuery).matches;

export default function ImpactSection({ title, image, imageAlt, accordions }: Props) {
  const desktop = useSyncExternalStore(subscribeDesktop, readDesktop, () => false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const defaultItem = accordions.find((item) => desktop ? item.desktopDefaultOpen : item.defaultOpen);
  const activeId = selectedId ?? defaultItem?.id ?? accordions[0]?.id ?? "";
  const activeItem = accordions.find((item) => item.id === activeId) ?? defaultItem;
  return (
    <section className="sustainability-impact mx-auto w-[calc(100%-32px)] max-w-[1244px]">
      <h2 className="sustainability-heading mb-6 lg:mb-[22px]">{title}</h2>
      <div className="grid gap-4 lg:w-[calc(100%-4px)] lg:grid-cols-2 lg:items-start">
        <div className="impact-col order-2 flex flex-col gap-4 lg:order-1 lg:min-h-[324px]">
          {accordions.map((item) => {
            const isOpen = activeId === item.id;
            return (
              <div key={item.id} className={isOpen ? "sustainability-glass rounded-[10px] lg:min-h-[188px]" : "shadow-[inset_0_-1px_rgb(26_62_41/40%)] lg:shadow-[inset_0_-1px_rgb(32_29_29/10%)]"}>
                <button
                  type="button"
                  id={`sustainability-trigger-${item.id}`}
                  aria-controls={`sustainability-panel-${item.id}`}
                  aria-expanded={isOpen}
                  onClick={() => setSelectedId(item.id)}
                  className={`flex h-[46px] w-full cursor-pointer items-center justify-between gap-4 rounded-t-[inherit] py-2 pr-3 pl-2 text-left text-lg leading-[1.5] hover:bg-white/25 focus-visible:outline-2 lg:h-[52px] lg:pr-6 lg:text-2xl lg:font-medium ${isOpen ? "border-b border-white/60 font-medium lg:border-b-0" : "font-normal"}`}
                >
                  {item.title}
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-6 shrink-0 text-[#201D1D] lg:text-[#8E8E8E] ${isOpen ? "rotate-180 lg:rotate-0" : "lg:-rotate-90"}`}
                    strokeWidth={2.5}
                  />
                </button>
                <div
                  id={`sustainability-panel-${item.id}`}
                  aria-labelledby={`sustainability-trigger-${item.id}`}
                  aria-hidden={!isOpen}
                  hidden={!isOpen}
                  className="overflow-hidden"
                >
                  <ul className="list-disc py-2 pr-2 pl-8 text-base leading-[1.5] font-light text-[#1A3E29]/80 marker:text-[10px] lg:text-xl lg:text-[#404040]">
                    {(desktop ? item.desktopPoints ?? item.points : item.points).map((point) => (
                      <li className="impact-point" key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
        <div className="impact-col relative order-1 aspect-[343/290] overflow-hidden rounded-lg md:max-lg:aspect-[2/1] lg:order-2 lg:aspect-[612/324]">
          <Image
            src={activeItem?.image ?? image}
            alt={activeItem?.imageAlt ?? imageAlt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 612px, (min-width: 640px) 680px, 343px"
          />
        </div>
      </div>
    </section>
  );
}
