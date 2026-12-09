"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface LazyPosterImageProps {
  src: string;
  poster: string;
  alt: string;
  className?: string;
}

export function LazyPosterImage({ src, poster, alt, className }: LazyPosterImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loadSrc, setLoadSrc] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadSrc(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!loadSrc) return;
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, [loadSrc]);

  return (
    <div ref={containerRef} className="absolute inset-0">
      <Image
        src={poster}
        alt={ready ? "" : alt}
        fill
        className={className}
        sizes="(max-width: 1280px) 100vw, 1250px"
      />
      {loadSrc ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          aria-label={alt}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          onCanPlay={() => setReady(true)}
          className={`${className} ${ready ? "opacity-100" : "opacity-0"}`}
        />
      ) : null}
    </div>
  );
}
