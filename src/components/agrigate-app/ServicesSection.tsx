import Image from "next/image";

import { serviceDescription, services } from "@/lib/agrigate-app-services";

const servicesSectionClasses = [
  "[padding:122px_0_63px] [background:#fff]",
  "[&>h2]:[margin:0_0_50px] [&>h2]:[color:var(--green)] [&>h2]:text-[40px] [&>h2]:font-normal [&>h2]:leading-[48px] [&>h2]:text-center",
  "[@media(max-width:1024px)]:[padding:80px_0_56px]",
  "[&>h2]:[@media(max-width:1024px)]:mb-9 [&>h2]:[@media(max-width:1024px)]:[padding:0_20px] [&>h2]:[@media(max-width:1024px)]:text-[36px]",
  "[&>h2]:[@media(max-width:1024px)]:leading-[1.2]",
  "[@media(max-width:600px)]:pt-16",
  "[&>h2]:[@media(max-width:600px)]:text-[30px]",
].join(" ");

const servicesGridClasses = [
  "grid [grid-template-columns:repeat(3,_1fr)] [gap:18px_40px] [width:min(1250px,_calc(100%_-_96px))] [margin:0_auto]",
  "[@media(max-width:1024px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:1024px)]:[width:calc(100%_-_48px)]",
  "[@media(max-width:1024px)]:[gap:32px_24px]",
  "[@media(max-width:600px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:600px)]:[width:min(540px,_calc(100%_-_40px))] [@media(max-width:600px)]:gap-8",
].join(" ");

const serviceItemClasses = [
  "min-w-0 [transition:transform_0.28s_ease,_filter_0.28s_ease]",
  "[&:hover]:[transform:translateY(-5px)] [&:hover]:[filter:drop-shadow(0_7px_10px_rgba(48,_107,_71,_0.16))]",
  "focus-within:[transform:translateY(-5px)] focus-within:[filter:drop-shadow(0_7px_10px_rgba(48,_107,_71,_0.16))]",
  "[&_h3]:[margin:0_0_4px] [&_h3]:text-[#18321e] [&_h3]:text-[20px] [&_h3]:font-semibold [&_h3]:leading-[24px]",
  "[&_p]:[margin:0] [&_p]:text-[#355441] [&_p]:text-[17px] [&_p]:leading-[30px]",
].join(" ");

const serviceIconClasses = [
  "block w-[71px] h-[71px] mb-[26px] rounded-[16px] object-contain",
  "[@media(max-width:600px)]:mb-4",
].join(" ");

export function ServicesSection() {
  return (
    <section className={`services-section ${servicesSectionClasses}`} aria-labelledby="services-title">
      <h2 id="services-title">
        <strong>And so much more.</strong>
      </h2>
      <div className={`services-grid ${servicesGridClasses}`}>
        {services.map(({ title, icon }) => (
          <article className={`service-item ${serviceItemClasses}`} key={title}>
            <Image className={`service-icon ${serviceIconClasses}`} {...icon} alt="" aria-hidden="true" sizes="10000px" />
            <h3>{title}</h3>
            <p>{serviceDescription}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
