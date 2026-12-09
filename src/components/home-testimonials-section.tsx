"use client";

import { useEffect, useRef } from "react";

export function HomeTestimonialsSection({
  badge,
  title,
  thumb,
}: {
  badge?: string;
  title?: string;
  thumb?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay blocked; user can press play manually
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 } // play when at least 50% of the video is visible
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-[60px] bg-white overflow-hidden">
      <div className="page-shell text-center mb-10 md:mb-14">
        {badge && (
          <span className="w-[236px] inline-flex h-8 items-center justify-center whitespace-nowrap rounded-full bg-white text-xs md:text-sm leading-none text-[#201D1D]/80 shadow-[4px_4px_12px_rgba(0,0,0,0.08)]">
            {badge}
          </span>
        )}
        {title && (
          <h2 className="text-[32px] md:text-[42px] lg:text-[48px] font-normal text-[#1A3E29] mt-4 leading-[1.5]">
            {title}
          </h2>
        )}
      </div>

      <div className="page-shell flex justify-center">
        <div className="w-full max-w-4xl rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.12)]">
          <video
            ref={videoRef}
            src="https://agrigate-app-public.s3.ap-south-1.amazonaws.com/Agrigate+AV.mp4"
            poster={thumb}
            controls
            muted
            playsInline
            preload="metadata"
            className="w-full h-auto block"
          />
        </div>
      </div>
    </section>
  );
}