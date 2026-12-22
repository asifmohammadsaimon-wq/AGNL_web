"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import type ReactPlayer from "react-player/lazy";
import { Play } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ImpactStoryItem } from "@/lib/impact";
import VideoModal, { parseVideoUrl } from "@/components/shared/VideoModal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PreviewPlayer = dynamic(() => import("react-player/lazy"), { ssr: false });

function StoryPreview({ url, active }: { url: string; active: boolean }) {
  const player = useRef<ReactPlayer | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const parsed = parseVideoUrl(url);
  // The Facebook player accepts watch URLs; keep the original reel URL for the modal.
  const previewUrl = parsed.type === "youtube" ? parsed.embedUrl.split("?")[0]
    : url.replace(/facebook\.com\/reel\/(\d+)/, "facebook.com/watch/?v=$1");

  return (
    <div
      aria-hidden="true"
      inert
      className={`pointer-events-none absolute inset-0 bg-black ${visible && active ? "opacity-100" : "opacity-0"}`}
    >
      <PreviewPlayer
        url={previewUrl}
        playing={ready && active}
        muted
        playsinline
        width="100%"
        height="100%"
        config={{ facebook: { version: "v22.0", attributes: { "data-href": url } } }}
        onReady={(instance) => {
          player.current = instance;
          setReady(true);
        }}
        onPlay={() => {
          // A provider can finish buffering after the pointer has already left.
          if (!active) {
            const media = player.current?.getInternalPlayer();
            if (parsed.type === "youtube") media?.pauseVideo();
            else media?.pause();
            return;
          }
          setVisible(true);
        }}
        onError={() => setVisible(false)}
      />
    </div>
  );
}

interface Props {
  title: string;
  items: ImpactStoryItem[];
}

export default function ImpactStories({ title, items }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const dragStart = useRef<{ x: number; scrollLeft: number } | null>(null);
  const didDrag = useRef(false);
  const [hoveredUrl, setHoveredUrl] = useState<string | null>(null);
  const [loadedPreviews, setLoadedPreviews] = useState<Set<string>>(() => new Set());
  const [selectedVideo, setSelectedVideo] = useState<{
    url: string;
    title: string;
  } | null>(null);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    didDrag.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragStart.current = { x: event.clientX, scrollLeft: event.currentTarget.scrollLeft };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = dragStart.current;
    if (!start || event.pointerType !== "mouse" || event.buttons !== 1) return;
    const distance = event.clientX - start.x;
    const track = event.currentTarget;
    if (!didDrag.current) {
      if (Math.abs(distance) < 5) return;
      didDrag.current = true;
      setHoveredUrl(null);
      track.setPointerCapture(event.pointerId);
      track.dataset.dragging = "true";
    }
    track.scrollLeft = start.scrollLeft - distance;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    dragStart.current = null;
    delete event.currentTarget.dataset.dragging;
  }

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
    <section ref={sectionRef} className="py-10 lg:pt-20 lg:pb-16">
      <div className="page-shell max-lg:mx-auto max-lg:w-[calc(100%_-_30px)] max-lg:max-w-[480px] max-lg:px-0 max-lg:[container-type:inline-size]">
        <div className="impact-story-title mb-7 max-lg:mb-5">
          <h2 className="text-[40px] font-medium leading-[1.5] text-[#1A3E29] max-lg:mb-[3px] max-lg:text-[24px] max-lg:font-normal">
            {title}
          </h2>
          <span className="block h-px w-full bg-[#D6DEC1] max-lg:bg-[#1a3e29]/46" />
        </div>

        <div
          className="impact-stories-grid flex cursor-grab snap-x snap-proximity select-none gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden data-[dragging]:cursor-grabbing data-[dragging]:snap-none lg:gap-6 max-lg:snap-mandatory max-lg:gap-5"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onPointerLeave={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) endDrag(event);
          }}
          onDragStart={(event) => event.preventDefault()}
          onClickCapture={(event) => {
            if (didDrag.current && event.detail > 0) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        >
          {items.map((item, index) => (
            <a
              key={item.alt + index}
              href={item.videoUrl}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse" || event.buttons || selectedVideo) return;
                setLoadedPreviews((loaded) => loaded.has(item.videoUrl) ? loaded : new Set(loaded).add(item.videoUrl));
                setHoveredUrl(item.videoUrl);
              }}
              onPointerLeave={() => setHoveredUrl(null)}
              onClick={(e) => {
                if (item.videoUrl && item.videoUrl !== "#") {
                  e.preventDefault();
                  setHoveredUrl(null);
                  setSelectedVideo({ url: item.videoUrl, title: item.alt });
                }
              }}
              target="_blank"
              rel="noopener noreferrer"
              className="impact-story-card group relative block aspect-[520/292] w-[520px] max-w-full shrink-0 cursor-[inherit] snap-start overflow-hidden rounded-[16px] border-4 border-white max-lg:w-[99.52%] max-lg:aspect-[343.33/231.488] max-lg:rounded-[13.005px] max-lg:border-[3.251px] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1A3E29]"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${index === 0 ? "max-lg:hidden" : ""}`}
                sizes="(max-width: 520px) 100vw, 520px"
              />
              {index === 0 && (
                <div className="absolute top-[-5.33%] left-[-19.88%] h-[124.55%] w-[153.79%] lg:hidden">
                  <Image src="/sustainability/future-poster.png" alt="" fill sizes="(max-width: 510px) 150vw, 720px" className="object-cover" />
                </div>
              )}
              <div className="absolute inset-0 transition-colors group-hover:bg-black/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#E53935] shadow-lg transition-transform group-hover:scale-110 lg:h-20 lg:w-20 max-lg:h-[15.08cqw] max-lg:w-[15.08cqw] max-lg:bg-[#e53935]/65 max-lg:shadow-none">
                  <Play className="ml-1 h-6 w-6 fill-white text-white lg:h-8 lg:w-8" />
                </div>
              </div>
              {loadedPreviews.has(item.videoUrl) && (
                <StoryPreview url={item.videoUrl} active={hoveredUrl === item.videoUrl} />
              )}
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
