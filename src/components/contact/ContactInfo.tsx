import { Globe, Mail, MapPin, Phone } from "lucide-react";
import type { ContactInfoItem } from "@/lib/contact";

interface Hours {
  visiting: { label: string; value: string };
  calling: { label: string; value: string };
}

interface Props {
  heading: string;
  items: ContactInfoItem[];
  hours: Hours;
}

const iconMap = {
  phone: Phone,
  mail: Mail,
  globe: Globe,
  "map-pin": MapPin,
} as const;

export default function ContactInfo({ heading, items, hours }: Props) {
  return (
    // ContactInfo.tsx
    <div className="h-full flex flex-col rounded-[20px] border border-white/70 bg-white/30 p-5 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(26,62,41,0.08),inset_0_1px_0_rgba(255,255,255,0.7)]">
      <h2 className="mb-4 text-2xl md:text-[28px] font-medium leading-[1.4] text-[#1A3E29]">
        {heading}
      </h2>

      <div className="flex-1">
        {items.map((item, index) => {
          const Icon = iconMap[item.icon];
          const isLast = index === items.length - 1;

          return (
            <div
              key={item.label}
              className={`flex items-start gap-3 py-3 ${
                !isLast ? "border-b border-[#1A3E29]/10" : ""
              }`}
            >
              <Icon
                strokeWidth={1.5}
                className="mt-1 h-5 w-5 shrink-0 text-[#1A3E29]"
              />
              <div className="min-w-0">
                <p className="text-base leading-snug text-[#1A3E29]">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="break-words text-base leading-relaxed text-[#1A3E29]/65 transition-colors hover:text-[#1A3E29]"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-base leading-relaxed text-[#1A3E29]/65">
                    {item.value}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#1A3E29]/10 pt-4">
        <div className="px-1">
          <p className="text-base text-[#1A3E29]">{hours.visiting.label}</p>
          <p className="text-base text-[#1A3E29]/65">{hours.visiting.value}</p>
        </div>
        <div className="px-1">
          <p className="text-base text-[#1A3E29]">{hours.calling.label}</p>
          <p className="text-base text-[#1A3E29]/65">{hours.calling.value}</p>
        </div>
      </div>
    </div>
  );
}
