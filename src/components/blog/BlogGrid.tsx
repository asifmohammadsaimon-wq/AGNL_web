"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import BlogArticleCard from "@/components/blog/BlogArticleCard";
import type { BlogPost } from "@/lib/blog";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  posts: BlogPost[];
  currentPage: number;
  totalPages: number;
}

export default function BlogGrid({ posts, currentPage, totalPages }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".blog-grid-card", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 88%" },
      });
    },
    { scope: sectionRef }
  );

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div ref={sectionRef} className="flex-1 min-w-0">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-8">
        {posts.map((post) => (
          <div key={post.slug} className="blog-grid-card">
            <BlogArticleCard post={post} />
          </div>
        ))}
      </div>

      <nav
        className="flex items-center justify-center gap-2"
        aria-label="Blog pagination"
      >
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={`w-8 h-8 rounded-full text-sm flex items-center justify-center transition-colors ${
              page === currentPage
                ? "bg-[#1A3E29] text-white"
                : "text-[#1A3E29]/70 hover:bg-[#1A3E29]/10"
            }`}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </button>
        ))}
      </nav>
    </div>
  );
}
