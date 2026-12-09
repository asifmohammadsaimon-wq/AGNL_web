"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import type { BlogRecentPost } from "@/lib/blog";

interface Props {
  title: string;
  items: BlogRecentPost[];
}

export default function BlogRecentPosts({ title, items }: Props) {
  return (
    <aside className="w-full lg:w-[320px] xl:w-[400px] shrink-0">
      <div className="mb-5">
        <h3 className="text-lg font-normal text-[#1A3E29] mb-3">{title}</h3>
        <div className="h-px bg-[#1A3E29]/40 w-full" />
      </div>

      <div className="space-y-5">
        {items.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="flex gap-3 group"
          >
            <div className="relative w-[88px] h-[72px] rounded-lg overflow-hidden shrink-0">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="88px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm md:text-base text-[#1A3E29] leading-snug mb-1.5 group-hover:text-[#3D7A36] transition-colors line-clamp-2">
                {post.title}
              </h4>
              <div className="flex items-center gap-1 text-xs text-[#1A3E29]/60">
                <Calendar className="w-3 h-3 shrink-0" />
                <span>{post.date}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </aside>
  );
}
