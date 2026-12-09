"use client";

import Image from "next/image";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const stats = [
  {
    icon: "/onboard.svg",
    value: 25000,
    suffix: "+",
    label: "Farmers Onboarded",
  },
  {
    icon: "/location.svg",
    value: 26,
    suffix: "+",
    label: "Active Districts",
  },
  {
    icon: "/operation.svg",
    value: 10,
    suffix: "+",
    label: "Operational Branches",
  },
  {
    icon: "/people.svg",
    value: 170,
    suffix: "+",
    label: "Employees All Over The Nation",
  },
];

export default function StatsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2, // start animation when 20% visible
  });

  return (
    <section className="bg-[#F8FBF1] py-12 md:py-16">
      <div className="page-shell" ref={ref}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-4 relative">
              <div className="w-32 h-32 flex items-center justify-center">
                <Image
                  src={stat.icon}
                  alt={stat.label}
                  width={112}
                  height={112}
                />
              </div>

              <h3 className="text-[32px] md:text-[40px] font-medium text-[#1A3E29]">
                {inView && (
                  <CountUp end={stat.value} duration={2} separator="," />
                )}
                {stat.suffix}
              </h3>

              <p className="text-[#201D1D]/80 text-base">{stat.label}</p>

              {/* Divider except last */}
              {i !== stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 h-60 border-r-2 border-[rgba(61,122,54,0.15)] transform -translate-y-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
