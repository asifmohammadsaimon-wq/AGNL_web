"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CANVAS_W = 1440;
const CANVAS_H = 575;
const CENTER_X = CANVAS_W / 2;
const CENTER_Y = 270;
const OUTER_SIZE = 240;
const INNER_SIZE = 222;
const LOGO_SIZE = 122;

type RGB = [number, number, number];
type Stops = [RGB, RGB, RGB];

const LIME: RGB = [187, 227, 116];
const LIGHT: RGB = [150, 200, 95];
const MID: RGB = [120, 175, 80];
const DARK: RGB = [62, 129, 50];

const CURVE_STATES: Stops[] = [
  [LIME, MID, DARK],
  [DARK, MID, LIME],
  [LIME, LIME, LIME],
];
const HORIZ_STATES: Stops[] = [
  [DARK, MID, MID],
  [DARK, DARK, MID],
];
const FAR_STATES: Stops[] = [
  [DARK, DARK, DARK],
  [LIGHT, LIGHT, LIGHT],
];

const rgb = (c: RGB) =>
  `rgb(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])})`;
const mix = (a: RGB, b: RGB, p: number): RGB => [
  a[0] + (b[0] - a[0]) * p,
  a[1] + (b[1] - a[1]) * p,
  a[2] + (b[2] - a[2]) * p,
];

type NetworkNode = {
  id: string;
  label: string;
  image: string;
  left: number;
  top: number;
  tracking?: string;
};

const nodes: NetworkNode[] = [
  { id: "Farmer", label: "Farmer", image: "/farmer-sv.svg", left: 96, top: 14 },
  { id: "Farm", label: "Farm", image: "/home.svg", left: 162, top: 213 },
  {
    id: "Entrepreneur",
    label: "Entrepreneur",
    image: "/occup.svg",
    left: 96,
    top: 415,
    tracking: "tracking-[-0.09em]",
  },
  { id: "Input", label: "Input", image: "/plant.svg", left: 1184, top: 14 },
  { id: "Output", label: "Output", image: "/truck.svg", left: 1123, top: 216 },
  {
    id: "Technology",
    label: "TECHNOLOGY",
    image: "/Group.svg",
    left: 1184,
    top: 418,
  },
];

type Connector = {
  id: string;
  src: string;
  left: number;
  top: number;
  width: number;
  height: number;
  flip?: boolean;
  group: "curve" | "horiz" | "far";
};

const connectors: Connector[] = [
  {
    id: "lt",
    group: "curve",
    src: "/figma/network-curve-left-top.svg",
    left: 252,
    top: 63,
    width: 347,
    height: 175,
  },
  {
    id: "rt",
    group: "curve",
    src: "/figma/network-curve-left-top.svg",
    left: 841,
    top: 63,
    width: 347,
    height: 175,
    flip: true,
  },
  {
    id: "lb",
    group: "curve",
    src: "/figma/network-curve-left-bottom.svg",
    left: 252,
    top: 387,
    width: 347,
    height: 175,
  },
  {
    id: "rb",
    group: "curve",
    src: "/figma/network-curve-left-bottom.svg",
    left: 841,
    top: 387,
    width: 347,
    height: 175,
    flip: true,
  },
  {
    id: "hl",
    group: "horiz",
    src: "/figma/network-line-left.svg",
    left: 315,
    top: 265,
    width: 284,
    height: 21,
  },
  {
    id: "hr",
    group: "horiz",
    src: "/figma/network-line-left.svg",
    left: 841,
    top: 265,
    width: 284,
    height: 21,
    flip: true,
  },
  {
    id: "far",
    group: "far",
    src: "/figma/network-curve-far-left.svg",
    left: 89,
    top: 130,
    width: 62.5,
    height: 276.5,
  },
];

interface Props {
  badge: string;
  title: string;
  description: string;
}

function NetworkCard({ node }: { node: NetworkNode }) {
  return (
    <div
      data-network-node
      className="absolute flex h-[110px] w-[152px] flex-col items-center rounded-2xl bg-black/[0.02] px-2.5 py-2.5 shadow-[8px_5px_17.9px_0px_rgba(0,0,0,0.06)]"
      style={{ left: node.left, top: node.top }}
    >
      <div className="flex h-12 w-12 items-center justify-center">
        <Image
          src={node.image}
          alt=""
          width={48}
          height={48}
          className="object-contain"
        />
      </div>
      <span
        className={`mt-1.5 w-[132px] text-center text-[18px] leading-tight text-[#0E2207] ${
          node.tracking ?? "tracking-[-0.01em]"
        }`}
      >
        {node.label}
      </span>
    </div>
  );
}

function ConnectorLine({ line }: { line: Connector }) {
  const prefix =
    line.group === "curve" ? "cv" : line.group === "horiz" ? "hz" : "far";
  const direction = line.group === "far" ? "to bottom" : "to right";
  const mask = `url(${line.src})`;

  return (
    <div
      data-network-line
      className="absolute"
      style={{
        left: line.left,
        top: line.top,
        width: line.width,
        height: line.height,
        transform: line.flip ? "scaleX(-1)" : undefined,
        background: `linear-gradient(${direction}, var(--${prefix}-0), var(--${prefix}-1), var(--${prefix}-2))`,
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      }}
    />
  );
}

export function AgrigateNetworkModel({ badge, title, description }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState<number | null>(null);
  useEffect(() => {
    const el = diagramRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / CANVAS_W);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    (_context, contextSafe) => {
      const diagram = diagramRef.current;
      if (!diagram || !contextSafe) return;

      const logo = diagram.querySelector<HTMLElement>("[data-network-logo]");
      const ringOuter = diagram.querySelector<HTMLElement>("[data-ring-outer]");
      const ringInner = diagram.querySelector<HTMLElement>("[data-ring-inner]");
      const leftCol = diagram.querySelector<HTMLElement>("[data-network-left]");
      const rightCol = diagram.querySelector<HTMLElement>(
        "[data-network-right]",
      );
      const nodeEls = Array.from(
        diagram.querySelectorAll<HTMLElement>("[data-network-node]"),
      );
      const lineEls = Array.from(
        diagram.querySelectorAll<HTMLElement>("[data-network-line]"),
      );

      if (!logo || !ringOuter || !ringInner || !leftCol || !rightCol) return;
      if (!nodeEls.length) return;

      const paint = (prefix: string, stops: Stops) => {
        stops.forEach((c, i) =>
          diagram.style.setProperty(`--${prefix}-${i}`, rgb(c)),
        );
      };

      const makeLoop = (
        prefix: string,
        states: Stops[],
        hold: number,
        trans: number,
      ) => {
        const proxy = { p: 0 };
        const render = () => {
          const i = Math.min(Math.floor(proxy.p), states.length - 1);
          const cur = states[i];
          const next = states[(i + 1) % states.length];
          const f = proxy.p - i;
          paint(prefix, [
            mix(cur[0], next[0], f),
            mix(cur[1], next[1], f),
            mix(cur[2], next[2], f),
          ]);
        };
        const loop = gsap.timeline({
          paused: true,
          repeat: -1,
          onUpdate: render,
        });
        states.forEach((_s, i) => {
          loop.to(proxy, { p: i + 1, duration: trans, ease: "sine.inOut" });
          loop.to({}, { duration: hold });
        });
        
        return loop;
      };

      gsap.set(
        [logo, ringOuter, ringInner, leftCol, rightCol, ...nodeEls, ...lineEls],
        { transformOrigin: "center center" },
      );
      const applyStart = () => {
        gsap.set(logo, { scale: 0.4, rotation: -360, autoAlpha: 0 });
        gsap.set(ringOuter, { scale: 0.7, autoAlpha: 0 });
        gsap.set(ringInner, { scale: 0.6, autoAlpha: 0 });
        gsap.set(nodeEls, { autoAlpha: 0 });
        gsap.set(lineEls, { autoAlpha: 0 });
        gsap.set(leftCol, { x: 100 });
        gsap.set(rightCol, { x: -100 });
        paint("cv", CURVE_STATES[2]);
        paint("hz", HORIZ_STATES[0]);
        paint("far", FAR_STATES[0]);
      };

      const applyFinal = () => {
        gsap.set([logo, ringOuter, ringInner], {
          scale: 1,
          rotation: 0,
          autoAlpha: 1,
        });
        gsap.set(nodeEls, { autoAlpha: 1 });
        gsap.set(lineEls, { autoAlpha: 1 });
        gsap.set(leftCol, { x: 0 });
        gsap.set(rightCol, { x: 0 });
        paint("cv", CURVE_STATES[0]);
        paint("hz", HORIZ_STATES[0]);
        paint("far", FAR_STATES[0]);
      };

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduced) {
        applyFinal();
        return;
      }

      applyStart();

      const loops = [
        makeLoop("cv", CURVE_STATES, 0.7, 0.35),
        makeLoop("hz", HORIZ_STATES, 0.75, 0.3),
        makeLoop("far", FAR_STATES, 0.75, 0.3),
      ];

      const intro = gsap.timeline({
        paused: true,
        onComplete: () => {
          loops.forEach((l) => l.play());
        },
      });

      intro
        .to(
          logo,
          {
            autoAlpha: 1,
            scale: 1,
            rotation: 0,
            duration: 1.1,
            ease: "power3.out",
          },
          0,
        )
        .to(
          ringOuter,
          { autoAlpha: 1, scale: 1, duration: 1.0, ease: "power3.out" },
          0,
        )
        .to(
          ringInner,
          { autoAlpha: 1, scale: 1, duration: 1.0, ease: "power3.out" },
          0.08,
        )
        .to(lineEls, { autoAlpha: 1, duration: 0.6, ease: "power2.out" }, 1.2)
        .to(nodeEls, { autoAlpha: 1, duration: 0.55, ease: "power2.out" }, 1.45)
        .to(
          [leftCol, rightCol],
          { x: 0, duration: 0.65, ease: "power2.out" },
          1.45,
        );

      ScrollTrigger.create({
        trigger: diagram,
        start: "top 70%",
        once: true,
        onEnter: () => intro.play(),
      });
    },
    { scope: sectionRef },
  );

  const leftNodes = nodes.filter((node) => node.left < 700);
  const rightNodes = nodes.filter((node) => node.left >= 700);

  return (
    <section
      ref={sectionRef}
      className="bg-[linear-gradient(180deg,#F8FBF1_-2.58%,#FFFFFF_96.78%)] py-16 md:py-[60px] overflow-hidden"
    >
      <div className="lg:flex lg:min-h-[1008px] lg:items-center">
        <div className="w-full">
          <div className="page-shell">
            <div className="mb-10 md:mb-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
              <div className="max-w-[575px]">
                <span className="inline-flex h-[44px] w-[236px] items-center justify-center whitespace-nowrap rounded-full bg-white/[0.12] text-base leading-[1.5] text-[#201D1D]/80 shadow-[6px_6px_12px_0px_rgba(0,0,0,0.06)]">
                  {badge}
                </span>
                <h2 className="mt-3 text-[32px] md:text-[42px] lg:text-[48px] font-normal leading-[1.5] text-[#1A3E29]">
                  {title}
                </h2>
              </div>
              <div className="flex max-w-[528px] items-start gap-6">
                <span className="hidden lg:block w-[4px] h-[88px] shrink-0 rounded-full bg-[rgba(193,208,109,1)]" />
                <p className="text-[#201D1D]/80 text-base md:text-xl leading-[1.5]">
                  {description}
                </p>
              </div>
            </div>

            <div
              ref={diagramRef}
              className="@container/network relative hidden md:block w-full"
              role="img"
              aria-label="Agrigate network model diagram"
            >
              <div
                className="relative w-full overflow-visible"
                style={{
                  height: CANVAS_H * (scale ?? 1),
                  visibility: scale === null ? "hidden" : "visible",
                }}
              >
                <div
                  className="absolute left-0 top-0 origin-top-left"
                  style={{
                    width: CANVAS_W,
                    height: CANVAS_H,
                    transform: `scale(${scale ?? 1})`,
                  }}
                >
                  {/* Outer white circle: white stroke, translucent fill, own green glow */}
                  <div
                    data-ring-outer
                    className="pointer-events-none absolute rounded-full"
                    style={{
                      width: OUTER_SIZE,
                      height: OUTER_SIZE,
                      left: CENTER_X - OUTER_SIZE / 2,
                      top: CENTER_Y - OUTER_SIZE / 2,
                      background: "rgba(255,255,255,0.35)",
                      border: "3px solid rgba(255,255,255,0.95)",
                      boxShadow:
                        "0 0 44px 10px rgba(189,218,116,0.38), inset 0 0 22px 5px rgba(189,218,116,0.32)",
                    }}
                  />

                  {/* Inner white circle: white stroke, soft translucent fill, own green glow */}
                  <div
                    data-ring-inner
                    className="pointer-events-none absolute rounded-full"
                    style={{
                      width: INNER_SIZE,
                      height: INNER_SIZE,
                      left: CENTER_X - INNER_SIZE / 2,
                      top: CENTER_Y - INNER_SIZE / 2,
                      background:
                        "linear-gradient(135deg, rgba(244,244,247,0.85) 0%, rgba(255,255,255,0.92) 55%, rgba(255,255,255,0.97) 100%)",
                      border: "2px solid #fff",
                      boxShadow:
                        "0 0 20px 3px rgba(189,218,116,0.38), inset 0 3px 14px rgba(26,62,41,0.06)",
                    }}
                  />

                  <div
                    data-network-lines
                    className="pointer-events-none absolute inset-0"
                  >
                    {connectors.map((line) => (
                      <ConnectorLine key={line.id} line={line} />
                    ))}
                  </div>

                  <div data-network-left className="absolute inset-0">
                    {leftNodes.map((node) => (
                      <NetworkCard key={node.id} node={node} />
                    ))}
                  </div>

                  <div
                    data-network-logo
                    className="absolute will-change-transform"
                    style={{
                      width: LOGO_SIZE,
                      height: LOGO_SIZE,
                      left: CENTER_X - LOGO_SIZE / 2,
                      top: CENTER_Y - LOGO_SIZE / 2,
                    }}
                  >
                    <Image
                      src="/logo1.svg"
                      alt="Agrigate"
                      width={LOGO_SIZE}
                      height={LOGO_SIZE}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div data-network-right className="absolute inset-0">
                    {rightNodes.map((node) => (
                      <NetworkCard key={node.id} node={node} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="md:hidden mt-4 space-y-8">
              <div className="flex justify-center">
                <Image
                  src="/logo1.svg"
                  alt="Agrigate"
                  width={180}
                  height={180}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {nodes.map((node) => (
                  <div
                    key={node.id}
                    className="flex flex-col items-center rounded-2xl bg-black/[0.02] p-4 shadow-[8px_5px_17.9px_0px_rgba(0,0,0,0.06)]"
                  >
                    <Image src={node.image} alt="" width={48} height={48} />
                    <span className="mt-2 text-sm tracking-[-0.01em] text-[#0E2207]">
                      {node.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
