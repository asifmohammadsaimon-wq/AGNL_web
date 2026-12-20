import Image from "next/image";
import type { SdgItem } from "@/types/sustainability";

interface Props {
  title: string;
  items: SdgItem[];
}

export default function SdgGoals({ title, items }: Props) {
  return (
    <section className="sustainability-sdgs mx-auto w-[calc(100%-32px)] max-w-[1250px]">
      <h2 className="sustainability-heading mb-10 lg:mb-[22px]">{title}</h2>
      <div className="grid gap-5 md:grid-cols-2 lg:w-[calc(100%-2px)] lg:gap-x-6 lg:gap-y-4">
        {items.map((item) => (
          <article
            key={item.number}
            className="sdg-card sustainability-glass flex flex-col items-center gap-5 rounded-[20px] p-5 text-center lg:min-h-[211px] lg:flex-row lg:items-center lg:py-[17.5px] lg:text-left"
            style={{ "--sdg-height": `${item.mobileMinHeight}px` } as React.CSSProperties}
          >
            <Image
              src={item.icon}
              alt=""
              width={166}
              height={166}
              className={`size-[166px] shrink-0 rounded-[16px] object-cover ${item.number === 2 || item.number === 13 ? "lg:self-start lg:mt-[2.5px]" : ""}`}
            />
            <div className={`min-w-0 flex-1 space-y-5 lg:space-y-2 ${item.number === 2 || item.number === 13 ? "lg:self-start lg:mt-[2.5px]" : ""}`}>
              <h3 className="text-2xl leading-[1.5] font-medium text-black lg:text-[#201D1D]">{item.title}</h3>
              <p className="text-base leading-[1.5] text-black/60 lg:text-[#201D1D]/60">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
