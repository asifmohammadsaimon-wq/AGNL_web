"use client";

import Image from "next/image";

import { serviceDescription, services } from "@/lib/agrigate-app-services";

const servicesSectionClasses = [
  "[padding:122px_0_63px] [background:#fff]",
  "[&>h2]:[margin:0_0_50px] [&>h2]:[color:var(--green)] [&>h2]:text-[40px] [&>h2]:font-normal [&>h2]:leading-[48px] [&>h2]:text-center",
  "[@media(max-width:1024px)]:[padding:80px_0_56px]",
  "[&>h2]:[@media(max-width:1024px)]:mb-9 [&>h2]:[@media(max-width:1024px)]:[padding:0_20px] [&>h2]:[@media(max-width:1024px)]:text-[36px]",
  "[&>h2]:[@media(max-width:1024px)]:leading-[1.2]",
  "[@media(max-width:767px)]:[padding:60px_0_0]!",
  "[&>h2]:[@media(max-width:767px)]:mb-10! [&>h2]:[@media(max-width:767px)]:text-[24px]! [&>h2]:[@media(max-width:767px)]:leading-[36px]! [&>h2]:[@media(max-width:767px)]:text-[#1A3E29]! [&>h2>strong]:[@media(max-width:767px)]:font-medium",
].join(" ");

const servicesGridClasses = [
  "grid [grid-template-columns:repeat(3,_1fr)] [gap:18px_40px] [width:min(1250px,_calc(100%_-_96px))] [margin:0_auto]",
  "[@media(max-width:1024px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:1024px)]:[width:calc(100%_-_48px)]",
  "[@media(max-width:1024px)]:[gap:32px_24px]",
  "[@media(max-width:767px)]:grid-cols-1! [@media(max-width:767px)]:[width:min(540px,_calc(100%_-_32px))]! [@media(max-width:767px)]:gap-5!",
].join(" ");

const serviceItemClasses = [
  "min-w-0",
  "[&_h3]:[margin:0_0_4px] [&_h3]:text-[#18321e] [&_h3]:text-[20px] [&_h3]:font-semibold [&_h3]:leading-[24px]",
  "[&_p]:[margin:0] [&_p]:text-[#355441] [&_p]:text-[17px] [&_p]:leading-[30px]",
  "[&_h3]:[@media(max-width:767px)]:[margin:0]! [&_h3]:[@media(max-width:767px)]:text-[18px]! [&_h3]:[@media(max-width:767px)]:font-semibold! [&_h3]:[@media(max-width:767px)]:leading-[27px]! [&_h3]:[@media(max-width:767px)]:text-[#0E2207]!",
  "[&_p]:[@media(max-width:767px)]:text-[18px]! [&_p]:[@media(max-width:767px)]:font-light [&_p]:[@media(max-width:767px)]:leading-[27px]! [&_p]:[@media(max-width:767px)]:text-[#201D1D]!",
].join(" ");

const serviceIconFrameClasses = [
  "relative block h-[71px] w-[71px] mb-[26px] overflow-hidden rounded-[16px]",
  "[@media(max-width:767px)]:mb-[23px] [@media(max-width:767px)]:size-[70px] [@media(max-width:767px)]:rounded-[13px]",
].join(" ");

const serviceShineClasses = [
  "pointer-events-none absolute inset-[-45%] z-10 opacity-0 blur-[0.65px]",
  "motion-safe:opacity-100 motion-safe:[animation:agrigate-app-service-shine_1.5s_linear_0s_infinite_alternate_both]",
  "bg-[linear-gradient(143deg,transparent_45%,#ffffff11_46.6%,#ffffff44_48%,#ffffffa9_50%,#ffffff44_52%,#ffffff11_53.4%,transparent_55%)]",
].join(" ");

const serviceShineKeyframes = `
  @keyframes agrigate-app-service-shine {
    from { transform: translate3d(-26%, -34%, 0); }
    to { transform: translate3d(26%, 34%, 0); }
  }
`;

export function ServicesSection() {
  return (
    <section className={`services-section ${servicesSectionClasses}`} aria-labelledby="services-title">
      <style>{serviceShineKeyframes}</style>
      <h2 id="services-title">
        <strong>And so much more.</strong>
      </h2>
      <div className={`services-grid ${servicesGridClasses}`}>
        {services.map(({ title, icon }) => (
          <article className={`service-item ${serviceItemClasses}`} key={title}>
            <div className={`service-icon-frame ${serviceIconFrameClasses}`} aria-hidden="true">
              <Image
                className="service-icon block h-full w-full rounded-[inherit] object-contain"
                {...icon}
                alt=""
                sizes="(max-width: 767px) 70px, 10000px"
              />
              <span className={`service-shine ${serviceShineClasses}`} />
            </div>
            <h3>{title}</h3>
            <p>{serviceDescription}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
