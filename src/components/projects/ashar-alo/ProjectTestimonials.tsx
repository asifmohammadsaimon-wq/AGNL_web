"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { TestimonialItem } from "@/types/ashar-alo";
import VideoModal from "@/components/shared/VideoModal";
import { testimonialSwipeClasses, useTestimonialSwipe } from "./FishFarmingReviews";

interface Props {
  scrollRow?: boolean;
  title: string;
  items: TestimonialItem[];
}

export default function ProjectTestimonials({ title, items, scrollRow = false }: Props) {
  const [selectedVideo, setSelectedVideo] = useState<{
    url: string;
    title: string;
  } | null>(null);
  const swipe = useTestimonialSwipe();

  return (
    <section className={`bg-[#F8FBF1] ${scrollRow ? "pt-12 md:pt-16" : "py-12 md:py-16"}`}>
      <div className="page-shell">
        <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-normal leading-[1.5] text-[#1A3E29] mb-10 md:mb-12">
          {title}
        </h2>

        <div
          className={scrollRow ? `grid grid-flow-col auto-cols-[88%] sm:auto-cols-[calc((100%-20px)/2)] lg:auto-cols-[calc((100%-40px)/3)] gap-5 overflow-x-auto [scrollbar-width:thin] ${testimonialSwipeClasses}` : `grid grid-cols-1 sm:grid-cols-2 ${
            items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          } gap-5 md:gap-6`}
          {...(scrollRow ? { ...swipe, tabIndex: 0, "aria-label": "Testimonial videos" } : {})}
        >
          {items.map((item, index) => (
            <a
              key={item.alt + index}
              href={item.videoUrl}
              draggable={scrollRow ? false : undefined}
              onClick={(e) => {
                if (item.videoUrl && item.videoUrl !== "#") {
                  e.preventDefault();
                  setSelectedVideo({ url: item.videoUrl, title: item.alt });
                }
              }}
              target="_blank"
              rel="noopener noreferrer"
              className={`testimonial-card group relative aspect-[417/356] rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.08)] ${scrollRow ? "snap-start" : "cursor-pointer"}`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                draggable={scrollRow ? false : undefined}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[60px] h-[60px] rounded-full bg-[#E53935] flex items-center justify-center shadow-lg in-[.broiler-page]:size-12 in-[.broiler-page]:border-4 in-[.broiler-page]:border-white/70 in-[.broiler-page]:bg-rose-500/45">
                  <Play className="w-6 h-6 text-white fill-white ml-1" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <VideoModal
        isOpen={Boolean(selectedVideo)}
        onClose={() => setSelectedVideo(null)}
        videoUrl={selectedVideo?.url || ""}
        title={selectedVideo?.title}
      />
    </section>
  );
}
