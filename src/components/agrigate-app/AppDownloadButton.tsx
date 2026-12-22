"use client";

import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { images } from "@/lib/agrigate-app-images";
import { siteConfig } from "@/lib/agrigate-app-site";

const stageClasses = [
  "relative isolate mx-auto mt-[63px] h-[202px] w-[min(622px,calc(100vw-40px))]",
  "[--glass-open:0] [--water-open:0] [--badge-width:183px] [--badge-top:84px] [--water-top:41px] [--glass-gap:13px] [--glass-travel:80px]",
  "max-md:mt-5 max-md:h-[195px] max-md:w-[min(375px,100%)] max-md:[--badge-top:86px] max-md:[--water-top:45px]",
  "max-md:[--badge-width:min(160px,calc(50cqw-24px))] max-md:[--glass-gap:11px] max-md:[--glass-travel:max(0px,calc(50cqw-var(--badge-width)-14px))]",
].join(" ");

const badgeClasses = [
  "absolute left-[calc(50%+0.5px)] top-[var(--badge-top)] z-[3] block h-[51px] w-[var(--badge-width)]",
  "[translate:var(--badge-x)_0] rounded-full",
].join(" ");

const leftBadge = "[--badge-x:calc(-1*var(--badge-width)-var(--glass-gap)-var(--glass-travel)*var(--glass-open))]";
const rightBadge = "[--badge-x:calc(var(--glass-gap)+var(--glass-travel)*var(--glass-open))]";

const waterImageClasses = [
  "pointer-events-none absolute block h-[133px]! w-[142px] max-w-none select-none",
  "[--water-flex:calc(var(--water-open)*(1-var(--water-open)))] [transform:translateX(-50%)_scale(calc(1+var(--water-open)*.086207+var(--water-flex)*.035),calc(1+var(--water-open)*.086207-var(--water-flex)*.02))] origin-top",
].join(" ");

const badgeHeight = 51;
const desktopTravel = 80;
const opticalWidth = 142;

type Raster = { pixels: Uint8ClampedArray; width: number; height: number };
type Lens = {
  context: CanvasRenderingContext2D;
  output: ImageData;
  profile: Float32Array;
  side: -1 | 1;
};

function sample(image: Raster, x: number, y: number, component: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  if (ix < 0 || iy < 0 || ix >= image.width - 1 || iy >= image.height - 1) return 0;
  const a = (iy * image.width + ix) * 4 + component;
  const b = a + image.width * 4;
  const u = x - ix;
  const v = y - iy;
  const { pixels } = image;
  return (pixels[a] * (1 - u) + pixels[a + 4] * u) * (1 - v) +
    (pixels[b] * (1 - u) + pixels[b + 4] * u) * v;
}

// Precompute the normals of the inner rounded end. They bend each color ray
// by a slightly different amount; the SVG badge artwork is never sampled.
function makeLens(canvas: HTMLCanvasElement, width: number, side: -1 | 1): Lens | null {
  canvas.width = width;
  canvas.height = badgeHeight;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const radius = badgeHeight / 2;
  const profile = new Float32Array(width * badgeHeight * 3);
  for (let y = 0; y < badgeHeight; y++) {
    const ny = (y + 0.5 - radius) / radius;
    for (let x = 0; x < width; x++) {
      const nx = (side === -1 ? Math.max(0, x + 0.5 - width + radius) : Math.max(0, radius - x - 0.5)) / radius;
      const r2 = nx * nx + ny * ny;
      const edge = Math.min(1, r2);
      const i = (y * width + x) * 3;
      if (r2 > 1.06) continue;
      profile[i] = -side * (2.4 + 7.8 * edge + 5.5 * edge * edge) * (0.48 + 0.52 * nx);
      profile[i + 1] = -ny * (2.2 + 7.4 * edge);
      profile[i + 2] = 0.28 + 1.14 * edge * edge;
    }
  }
  return { context, output: context.createImageData(width, badgeHeight), profile, side };
}

function paintLens(lens: Lens, source: Raster, distance: number, yOffset: number, sx: number, sy: number) {
  const { context, output, profile, side } = lens;
  const { width, height, data } = output;
  const left = side === -1 ? -distance - width : distance;
  const start = Math.max(0, Math.floor(-opticalWidth * sx / 2 - left - 2));
  const end = Math.min(width, Math.ceil(opticalWidth * sx / 2 - left + 2));

  if (start >= end) {
    context.clearRect(0, 0, width, height);
    return;
  }

  data.fill(0);
  for (let y = 0; y < height; y++) {
    const v = (yOffset + y + 0.5) / sy;
    for (let x = start; x < end; x++) {
      const p = (y * width + x) * 3;
      if (!profile[p + 2]) continue;
      const u = (left + x + 0.5) / sx + opticalWidth / 2;
      const fx = u + profile[p] / sx;
      const fy = v + profile[p + 1] / sy;
      // Keep the outside silhouette continuous with the exposed part.
      const alpha = sample(source, u, v, 3);
      if (alpha < 2) continue;
      const projected = sample(source, fx, fy, 3) / 255;
      const split = profile[p + 2];
      const pixel = (y * width + x) * 4;
      for (let channel = 0; channel < 3; channel++) {
        const rayX = fx - side * (channel - 1) * split;
        const rayY = fy + (channel - 1) * split * 0.32;
        // The curved edge spreads the ray over a tiny footprint; the clear
        // center and foreground badge are not blurred.
        const spread = 0.75 + 0.65 * split;
        const shifted = sample(source, rayX, rayY, channel) * 0.58 +
          sample(source, rayX - spread, rayY - 0.6, channel) * 0.21 +
          sample(source, rayX + spread, rayY + 0.6, channel) * 0.21;
        const refracted = shifted * projected + 255 * (1 - projected);
        data[pixel + channel] = refracted * 0.81 + 34;
      }
      data[pixel + 3] = alpha * 0.94;
    }
  }
  context.putImageData(output, 0, 0);
}

const springIn = (t: number) => (1 - (1 + 12.5 * t) * Math.exp(-12.5 * t)) /
  (1 - 13.5 * Math.exp(-12.5));
const settleOut = (t: number) => (1 - Math.exp(-9.5 * t)) / (1 - Math.exp(-9.5));

const stores = [
  {
    key: "apple",
    href: siteConfig.links.appStore,
    image: images.badges.appStore,
    label: "Download on the App Store",
    reflection: "[mask-image:linear-gradient(to_left,#000,transparent_54px)] max-md:[mask-image:linear-gradient(to_right,#000,transparent_48px)]",
    side: `${leftBadge} max-md:[--badge-x:calc(var(--glass-gap)+var(--glass-travel)*var(--glass-open))]`,
  },
  {
    key: "google",
    href: siteConfig.links.googlePlay,
    image: images.badges.googlePlay,
    label: "Get it on Google Play",
    reflection: "[mask-image:linear-gradient(to_right,#000,transparent_54px)] max-md:[mask-image:linear-gradient(to_left,#000,transparent_48px)]",
    side: `${rightBadge} max-md:[--badge-x:calc(-1*var(--badge-width)-var(--glass-gap)-var(--glass-travel)*var(--glass-open))]`,
  },
];

export function AppDownloadButton() {
  const stage = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const lensCanvases = useRef<Array<HTMLCanvasElement | null>>([]);
  const live = useRef({ spread: 0, water: 0 });
  const paint = useRef<(() => void) | null>(null);
  const open = hovered || pinned;

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const breakpoint = window.matchMedia("(min-width: 768px)");
    let source: Raster | null = null;
    let lenses: Lens[] = [];
    let travel = desktopTravel;
    let gap = 13;
    let yOffset = 43;

    const update = () => {
      const { spread, water } = live.current;
      root.style.setProperty("--glass-open", String(spread));
      root.style.setProperty("--water-open", String(water));
      if (!source) return;
      const flex = water * (1 - water);
      const sx = 1 + water * 0.086207 + flex * 0.035;
      const sy = 1 + water * 0.086207 - flex * 0.02;
      for (const lens of lenses) paintLens(lens, source, gap + travel * spread, yOffset, sx, sy);
    };

    const resize = () => {
      const desktop = breakpoint.matches;
      const width = desktop ? 183 : Math.round(Math.min(160, root.clientWidth / 2 - 24));
      if (width <= 0) return;
      gap = desktop ? 13 : 11;
      travel = desktop ? desktopTravel : Math.max(0, root.clientWidth / 2 - width - 14);
      yOffset = desktop ? 43 : 41;
      lenses = lensCanvases.current.flatMap((canvas, index) => {
        const side = (index === 0) === desktop ? -1 : 1;
        const lens = canvas ? makeLens(canvas, width, side) : null;
        return lens ? [lens] : [];
      });
      update();
    };

    const picture = new window.Image();
    picture.onload = () => {
      const raster = document.createElement("canvas");
      raster.width = picture.naturalWidth;
      raster.height = picture.naturalHeight;
      const context = raster.getContext("2d");
      if (!context) return;
      context.drawImage(picture, 0, 0);
      source = { pixels: context.getImageData(0, 0, raster.width, raster.height).data, width: raster.width, height: raster.height };
      update();
    };
    picture.src = images.badges.sphere.src;

    paint.current = update;
    const observer = new ResizeObserver(resize);
    observer.observe(root);
    breakpoint.addEventListener("change", resize);
    resize();

    return () => {
      paint.current = null;
      picture.onload = null;
      observer.disconnect();
      breakpoint.removeEventListener("change", resize);
    };
  }, []);

  useEffect(() => {
    const position = live.current;
    const target = open ? 1 : 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      position.spread = target;
      position.water = target;
      paint.current?.();
      return;
    }

    const animation = gsap.timeline({ paused: true, onUpdate: () => paint.current?.() });
    animation.to(position, { spread: target, duration: 1.25012, ease: open ? springIn : settleOut }, 0);
    animation.to(position, { water: target, duration: open ? 0.72 : 0.74, ease: springIn }, open ? 0.04 : 0.15);

    // A delayed first paint or returning background tab should not skip the opening.
    let previous: number | undefined;
    let elapsed = 0;
    let frame: number;
    const tick = (now: number) => {
      if (previous !== undefined) elapsed += Math.min(now - previous, 48) / 1000;
      previous = now;
      animation.time(Math.min(elapsed, animation.duration()));
      if (elapsed < animation.duration()) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      animation.kill();
    };
  }, [open]);

  useEffect(() => {
    if (!pinned) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !trigger.current?.contains(event.target)) {
        setPinned(false);
      }
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [pinned]);

  return (
    <div
      ref={stage}
      className={`app-download @container ${stageClasses}`}
      role="group"
      aria-label={`Download the ${siteConfig.name} app`}
      data-glass-open={open}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !trigger.current) return;
        const rect = trigger.current.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        setHovered(dx * dx + dy * dy <= (rect.width / 2) ** 2);
      }}
      onPointerLeave={() => setHovered(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setPinned(false);
          setHovered(false);
        }
      }}
    >
      <Image
        {...images.badges.sphere}
        className={`${waterImageClasses} left-[calc(50%+0.5px)] top-[var(--water-top)] z-[1]`}
        sizes="142px"
        alt=""
        priority
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[calc(50%+0.5px)] top-[calc(var(--water-top)+100px)] z-[1] h-[25px] w-[45px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_50%_56%,white_0%,#fff_44%,#e9f7fc_55%,#dfe6ebaa_64%,transparent_75%)] opacity-[calc(var(--water-open)*var(--water-open)*.98)] [mix-blend-mode:screen]"
      />

      {stores.map(({ key, href, image, label, side, reflection }, index) => (
        <Link
          key={key}
          className={`app-download-store app-download-store--${key} ${badgeClasses} ${side}`}
          href={href}
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <canvas
              ref={(element) => { lensCanvases.current[index] = element; }}
              className="absolute inset-0 block size-full"
            />
            <span className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(168deg,rgba(37,45,49,.075),transparent_54%,rgba(255,255,255,.16))] shadow-[inset_0_1px_1px_rgba(255,255,255,.83),inset_0_-1px_1px_rgba(255,255,255,.4)]" />
            <span className={`absolute inset-0 rounded-[inherit] opacity-[max(0,calc(1-var(--glass-open)*2))] shadow-[inset_0_0_0_1px_#ffffffdf,inset_0_2px_3px_#ffffff40] ${reflection}`} />
          </span>
          <Image
            {...image}
            className="pointer-events-none relative block h-[51px]! w-full object-fill max-md:object-contain"
            alt={label}
            sizes="(max-width: 767px) 160px, 183px"
          />
        </Link>
      ))}

      <button
        ref={trigger}
        className="app-download-sphere absolute left-[calc(50%+0.5px)] top-[var(--water-top)] z-[2] size-[116px] -translate-x-1/2 cursor-pointer rounded-full bg-transparent"
        type="button"
        aria-label="Separate the app download buttons"
        aria-pressed={pinned}
        onClick={(event) => {
          if (event.detail === 0 || (event.nativeEvent instanceof PointerEvent && event.nativeEvent.pointerType !== "mouse")) {
            setPinned((value) => !value);
          }
        }}
      />
    </div>
  );
}
