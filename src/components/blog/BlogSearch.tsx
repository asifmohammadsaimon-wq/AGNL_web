"use client";

import { Search } from "lucide-react";

interface Props {
  placeholder: string;
}

export default function BlogSearch({ placeholder }: Props) {
  return (
    <div className="relative w-full mb-6">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A3E29]/50 pointer-events-none" />
      <input
        type="search"
        placeholder={placeholder}
        className="w-full h-12 md:h-14 pl-12 pr-4 rounded-xl border border-[#1A3E29]/15 bg-white text-[#1A3E29] placeholder:text-[#1A3E29]/50 text-base focus:outline-none focus:ring-2 focus:ring-[#3D7A36]/25"
        aria-label="Search blog posts"
      />
    </div>
  );
}
