"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type DragEvent, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import VideoModal from "@/components/shared/VideoModal";
import type { fishFarmingContent } from "@/lib/ashar-alo-fish";

type Testimonials = typeof fishFarmingContent.testimonials;
type Review = Testimonials["items"][number];

const DESKTOP_HEIGHT = 356;
const MOBILE_HEIGHT = 230.018;
const MOBILE_PLAY_SIZE = 38.767;
const DRAG_THRESHOLD = 5;

type MouseDrag = {
  pointerId: number;
  startX: number;
  startY: number;
  startScroll: number;
  active: boolean;
};

function snapPositions(list: HTMLElement) {
  const limit = list.scrollWidth - list.clientWidth;
  const start = list.getBoundingClientRect().left - list.scrollLeft;
  return [...list.children].map((card) =>
    Math.min(limit, Math.max(0, card.getBoundingClientRect().left - start)),
  );
}

function scrollToCard(list: HTMLElement, left: number) {
  list.scrollTo({
    left,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}

function percent(value: number, basis: number) {
  return `${(value / basis) * 100}%`;
}

function reviewStyle({ crop, mobileCrop }: Review): CSSProperties {
  return {
    "--image-x": `${crop.image.x}%`,
    "--image-y": `${crop.image.y}%`,
    "--image-w": `${crop.image.width}%`,
    "--image-h": `${crop.image.height}%`,
    "--desk-width": `${crop.cardWidth}px`,
    "--desk-crop-x": `${crop.offsetX}px`,
    "--desk-crop-y": `${crop.offsetY}px`,
    "--desk-crop-w": `${crop.width}px`,
    "--desk-crop-h": `${crop.height}px`,
    "--desk-height": `${DESKTOP_HEIGHT}px`,
    "--mobile-width": `${mobileCrop.cardWidth}px`,
    "--mobile-ratio": `${mobileCrop.cardWidth} / ${MOBILE_HEIGHT}`,
    "--mobile-crop-x": percent(mobileCrop.offsetX, mobileCrop.cardWidth),
    "--mobile-crop-y": percent(mobileCrop.offsetY, MOBILE_HEIGHT),
    "--mobile-crop-w": percent(mobileCrop.width, mobileCrop.cardWidth),
    "--mobile-crop-h": percent(mobileCrop.height, MOBILE_HEIGHT),
    "--mobile-play-x": percent(mobileCrop.controlX, mobileCrop.cardWidth),
    "--mobile-play-width": percent(MOBILE_PLAY_SIZE, mobileCrop.cardWidth),
  } as CSSProperties;
}

export function useTestimonialSwipe() {
  const mouseDrag = useRef<MouseDrag | null>(null);
  const suppressClick = useRef(false);

  function beginDrag(event: PointerEvent<HTMLElement>) {
    suppressClick.current = false;
    if (!event.isPrimary) return;
    const list = event.currentTarget;
    if (event.pointerType !== "mouse") {
      delete list.dataset.mouseSnap;
      return;
    }
    if (event.button !== 0) return;
    if (list.scrollWidth <= list.clientWidth || !(event.target instanceof Element)) return;

    // Keep ordinary clicks on the original card, but track drags outside the row.
    event.target.setPointerCapture(event.pointerId);

    mouseDrag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startScroll: list.scrollLeft,
      active: false,
    };
  }

  function moveDrag(event: PointerEvent<HTMLElement>) {
    const drag = mouseDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const list = event.currentTarget;
    const deltaX = event.clientX - drag.startX;
    if (!drag.active) {
      const distanceX = Math.abs(deltaX);
      const distanceY = Math.abs(event.clientY - drag.startY);
      if (Math.max(distanceX, distanceY) < DRAG_THRESHOLD) return;
      if (distanceY >= distanceX) {
        mouseDrag.current = null;
        suppressClick.current = true;
        return;
      }

      drag.active = true;
      suppressClick.current = true;
      // Mouse release chooses its own snap point. Touch uses native snapping.
      list.dataset.mouseSnap = "true";
      list.dataset.dragging = "true";
    }

    list.scrollTo({ left: drag.startScroll - deltaX, behavior: "instant" });
  }

  function finishDrag(event: PointerEvent<HTMLElement>) {
    const drag = mouseDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    mouseDrag.current = null;
    if (!drag.active) return;

    const list = event.currentTarget;
    const current = event.type === "pointerup"
      ? Math.max(0, Math.min(list.scrollWidth - list.clientWidth, drag.startScroll + drag.startX - event.clientX))
      : list.scrollLeft;
    const nearest = snapPositions(list).reduce(
      (best, left) => Math.abs(left - current) < Math.abs(best - current) ? left : best,
      0,
    );
    delete list.dataset.dragging;
    scrollToCard(list, nearest);
  }

  function navigateCards(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    const list = event.currentTarget;
    const points = snapPositions(list);
    const right = event.key === "ArrowRight";
    const target = right
      ? points.find((position) => position > list.scrollLeft + 1)
      : points.reverse().find((position) => position < list.scrollLeft - 1);
    if (target === undefined) return;

    event.preventDefault();
    scrollToCard(list, target);
  }

  return {
    onPointerDown: beginDrag,
    onPointerMove: moveDrag,
    onPointerUp: finishDrag,
    onPointerCancel: finishDrag,
    onLostPointerCapture: finishDrag,
    onDragStart: (event: DragEvent<HTMLElement>) => event.preventDefault(),
    onClickCapture: (event: MouseEvent<HTMLElement>) => {
      if (!suppressClick.current || event.detail === 0) return;
      suppressClick.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
    onKeyDown: navigateCards,
  };
}

export const testimonialSwipeClasses =
  "cursor-grab snap-x snap-mandatory select-none data-[dragging=true]:cursor-grabbing data-[mouse-snap=true]:snap-none [&>a]:[cursor:inherit] [&>li>a]:[cursor:inherit]";

export function FishFarmingReviews({ testimonials }: { testimonials: Testimonials }) {
  const [selected, setSelected] = useState<Review | null>(null);
  const swipe = useTestimonialSwipe();

  return (
    <section className="mx-auto w-[min(100%_-_2_*_var(--fish-gutter),1248px)] min-w-0 min-[1024px]:w-[min(100%_-_2_*_var(--fish-gutter)_+_1px,1249px)]" aria-labelledby="fish-reviews">
      <h2 id="fish-reviews" className="relative mb-10 h-10 text-[24px] leading-[1.5] font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-[.75px] after:bg-[#1a3e2966] min-[1024px]:h-[72px] min-[1024px]:text-[48px] min-[1024px]:font-normal min-[1024px]:after:hidden">
        <span className="hidden min-[1024px]:inline">{testimonials.title}</span>
        <span className="min-[1024px]:hidden">{testimonials.mobileTitle}</span>
      </h2>
      <ul
        className={`flex list-none gap-5 overflow-x-auto pb-[.982px] [scrollbar-width:none] min-[1024px]:pb-0 [&::-webkit-scrollbar]:hidden ${testimonialSwipeClasses}`}
        aria-label="Testimonial videos"
        tabIndex={0}
        {...swipe}
      >
        {testimonials.items.map((item) => (
          <li key={item.videoUrl} style={reviewStyle(item)} className="min-w-0 flex-[0_0_min(var(--mobile-width),87%)] snap-start min-[1024px]:basis-[var(--desk-width)]">
            <a
              className="relative block aspect-[var(--mobile-ratio)] overflow-hidden rounded-[12.922px] focus-visible:[outline:3px_solid_#3d7a36] focus-visible:outline-offset-[-3px] min-[1024px]:aspect-auto min-[1024px]:h-[var(--desk-height)] min-[1024px]:rounded-[20px]"
              href={item.videoUrl}
              draggable={false}
              aria-label={`Play ${item.alt}`}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                setSelected(item);
              }}
            >
              <div className="absolute top-[var(--mobile-crop-y)] left-[var(--mobile-crop-x)] h-[var(--mobile-crop-h)] w-[var(--mobile-crop-w)] overflow-hidden rounded-[19.331px] min-[1024px]:top-[var(--desk-crop-y)] min-[1024px]:left-[var(--desk-crop-x)] min-[1024px]:h-[var(--desk-crop-h)] min-[1024px]:w-[var(--desk-crop-w)] min-[1024px]:rounded-[29.919px]">
                <Image
                  className="absolute top-[var(--image-y)] left-[var(--image-x)] h-[var(--image-h)] w-[var(--image-w)] max-w-none object-fill"
                  src={item.image}
                  alt=""
                  width={item.crop.width}
                  height={item.crop.height}
                  draggable={false}
                  unoptimized
                />
              </div>
              <picture className="pointer-events-none absolute top-[41.573%] left-[var(--mobile-play-x)] block w-[var(--mobile-play-width)] min-[1024px]:top-[148px] min-[1024px]:left-[179px] min-[1024px]:w-[60px] [&_img]:block [&_img]:h-auto [&_img]:w-full">
                <source media="(min-width: 1024px)" srcSet={testimonials.desktopPlay} />
                <Image src={item.mobilePlay} alt="" width={MOBILE_PLAY_SIZE} height={MOBILE_PLAY_SIZE} unoptimized />
              </picture>
            </a>
          </li>
        ))}
      </ul>
      <VideoModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        videoUrl={selected?.videoUrl ?? ""}
        title={selected?.alt}
      />
    </section>
  );
}
