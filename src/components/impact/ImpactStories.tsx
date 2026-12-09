"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ImpactStoryItem } from "@/lib/impact";
import VideoModal from "@/components/shared/VideoModal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  title: string;
  items: ImpactStoryItem[];
}

export default function ImpactStories({ title, items }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedVideo, setSelectedVideo] = useState<{
    url: string;
    title: string;
  } | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".impact-story-title",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".impact-story-card",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".impact-stories-grid",
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#F9FAF5] py-12 md:pb-20">
      <div className="page-shell">
        <div className="impact-story-title mb-8 md:mb-10">
          <h2 className="text-[28px] md:text-[36px] lg:text-[40px] font-medium leading-[1.5] text-[#1A3E29]">
            {title}
          </h2>
          <span className="mt-3 block h-px w-full bg-[#1A3E29]/40" />
        </div>

        <div
          className={`impact-stories-grid ${
            items.length === 1
              ? "max-w-2xl mx-auto"
              : "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {items.map((item, index) => (
            <a
              key={item.alt + index}
              href={item.videoUrl}
              onClick={(e) => {
                if (item.videoUrl && item.videoUrl !== "#") {
                  e.preventDefault();
                  setSelectedVideo({ url: item.videoUrl, title: item.alt });
                }
              }}
              target="_blank"
              rel="noopener noreferrer"
              className="impact-story-card group relative block aspect-[528/356] overflow-hidden rounded-[16px] border border-white shadow-[0_8px_30px_rgba(0,0,0,0.1)] cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#E53935] shadow-lg transition-transform group-hover:scale-110 md:h-20 md:w-20">
                  <Play className="ml-1 h-6 w-6 fill-white text-white md:h-8 md:w-8" />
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
