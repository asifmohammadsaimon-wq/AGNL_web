"use client";

import { ChevronRight } from "lucide-react";

interface Props {
  label: string;
  items: string[];
}

export default function BlogCategories({ label, items }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-8 md:mb-10 overflow-x-auto pb-1">
      <span className="px-4 py-2 rounded-full bg-[#1A3E29] text-white text-sm font-medium whitespace-nowrap">
        {label}
      </span>
      {items.map((category) => (
        <button
          key={category}
          type="button"
          className="px-4 py-2 rounded-full border border-[#1A3E29]/20 text-[#1A3E29] text-sm hover:bg-[#1A3E29]/5 transition-colors whitespace-nowrap"
        >
          {category}
        </button>
      ))}
      <button
        type="button"
        className="w-9 h-9 rounded-full border border-[#1A3E29]/20 flex items-center justify-center text-[#1A3E29] hover:bg-[#1A3E29]/5 transition-colors shrink-0"
        aria-label="More categories"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
