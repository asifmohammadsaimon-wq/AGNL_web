"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { IotDiagramNode } from "@/types/smart-farming";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Phase = {
  matrix: readonly number[];
  stops: readonly (readonly number[])[];
};
type ConnectorPath = {
  d: string;
  w: number;
  h: number;
  width: number;
  transform: readonly number[];
};
type ConnectorLoop = {
  phases: readonly Phase[];
  paths: readonly ConnectorPath[];
};

// Figma's five connector variants share one clock, but each has its own gradient stops.
const connectorLoops = [
  {
    phases: [
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0.14423,0.20392,0.78039,0.34902,1],[0.47596,0.92279,1,0.49038,0.85],[0.85577,0.20392,0.78039,0.34902,1],[0.92308,0.84615,1,0.8464,0.9625],[1,0.20392,0.78039,0.34902,1]]},
      {"matrix":[-0.16543,-0.75085,1.42211,0.04858,-0.08536,0.52999],"stops":[[0.14423,0.20392,0.78039,0.34902,1],[0.47596,0.92279,1,0.49038,0.85],[0.85577,0.20392,0.78039,0.34902,1],[0.92308,0.84615,1,0.8464,0.9625],[1,0.20392,0.78039,0.34902,1]]},
      {"matrix":[-0.12738,-0.8338,1.87324,0.05739,-0.08136,0.52561],"stops":[[0.14423,0.20392,0.78039,0.34902,1],[0.47596,0.92279,1,0.49038,0.85],[0.85577,0.20392,0.78039,0.34902,1],[0.92308,0.84615,1,0.8464,0.9625],[1,0.20392,0.78039,0.34902,1]]},
    ],
    paths: [
      {"d":"M 695 58.91084227936269 L 695 190.99999999999997 L 359.9787102748749 0 L 91.79245554541237 175.8120441935326 L 0 119.66264984783633","w":695,"h":191,"width":3,"transform":[1,0,0,1,214,71]},
    ],
  },
  {
    phases: [
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0.14423,0.20392,0.78039,0.34902,1],[0.47596,0.92279,1,0.49038,0.85],[0.85577,0.20392,0.78039,0.34902,1],[0.92308,0.84615,1,0.8464,0.9625],[1,0.20392,0.78039,0.34902,1]]},
      {"matrix":[-0.16543,-0.75085,1.42211,0.04858,-0.08536,0.52999],"stops":[[0.14423,0.20392,0.78039,0.34902,1],[0.47596,0.92279,1,0.49038,0.85],[0.85577,0.20392,0.78039,0.34902,1],[0.92308,0.84615,1,0.8464,0.9625],[1,0.20392,0.78039,0.34902,1]]},
      {"matrix":[-0.12738,-0.8338,1.87324,0.05739,-0.08136,0.52561],"stops":[[0.14423,0.20392,0.78039,0.34902,1],[0.47596,0.92279,1,0.49038,0.85],[0.85577,0.20392,0.78039,0.34902,1],[0.92308,0.84615,1,0.8464,0.9625],[1,0.20392,0.78039,0.34902,1]]},
    ],
    paths: [
      {"d":"M 406.03765869140625 709.210693359375 L 322.8393249511719 593.9120483398438 L 0 629.4113159179688 L 258.98760986328125 3.3638086318969727 L 290.6227722167969 0","w":406.03766,"h":709.21069,"width":3,"transform":[-0.81092,-0.58515,0.58515,-0.81092,859.75586,949.05957]},
    ],
  },
  {
    phases: [
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0,0.09412,0.12157,0.30588,1],[0.28846,0.38039,0.90196,0.99216,1],[0.85577,0.17647,0.57255,0.71765,1],[0.92308,0.86667,0.97255,1,1],[1,0.17647,0.57255,0.71765,1]]},
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0.14423,0.09412,0.12157,0.30588,1],[0.31731,0.38039,0.90196,0.99216,1],[0.51923,0.86667,0.97255,1,1],[0.90385,0.17647,0.57255,0.71765,1],[1,0.17647,0.57255,0.71765,1]]},
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0.14423,0.09412,0.12157,0.30588,1],[0.24038,0.17647,0.57255,0.71765,1],[0.31731,0.38039,0.90196,0.99216,1],[0.90865,0.86667,0.97255,1,1],[1,0.17647,0.57255,0.71765,1]]},
    ],
    paths: [
      {"d":"M 0 0 L 25.19314193725586 0","w":25.19314,"h":0,"width":3,"transform":[-0.87358,-0.48669,0.48669,-0.87358,909.77734,325.58984]},
      {"d":"M 0 0 L 166.36276245117188 0","w":166.36276,"h":0,"width":3,"transform":[-0.85353,-0.52105,0.52105,-0.85353,972.80469,435.50977]},
      {"d":"M 7.176385738503588 282.93988037109375 L 93.74153870920311 230.4625578151928 L 0 174.845566388426 L 282.63079833984375 0","w":282.6308,"h":282.93988,"width":3,"transform":[1,0,0,1,605.13867,314.1543]},
      {"d":"M 0 0 L 25.19314193725586 0","w":25.19314,"h":0,"width":3,"transform":[-0.87358,-0.48669,0.48669,-0.87358,804.10742,389.98242]},
      {"d":"M 26.349993096714826 2.2575536447951574 L 53.9031867980957 0 L 0 120.3054428100586","w":53.90319,"h":120.30544,"width":3,"transform":[-0.8268,-0.5625,0.5625,-0.8268,776.30664,591.71777]},
      {"d":"M 0 0 L 166.36276245117188 0","w":166.36276,"h":0,"width":3,"transform":[-0.85353,-0.52105,0.52105,-0.85353,863.83008,503.20508]},
    ],
  },
  {
    phases: [
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0,0.09412,0.12157,0.30588,1],[0.28846,0.38039,0.90196,0.99216,1],[0.85577,0.17647,0.57255,0.71765,1],[0.92308,0.86667,0.97255,1,1],[1,0.17647,0.57255,0.71765,1]]},
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0.14423,0.09412,0.12157,0.30588,1],[0.31731,0.38039,0.90196,0.99216,1],[0.51923,0.86667,0.97255,1,1],[0.90385,0.17647,0.57255,0.71765,1],[1,0.17647,0.57255,0.71765,1]]},
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0.14423,0.09412,0.12157,0.30588,1],[0.24038,0.17647,0.57255,0.71765,1],[0.31731,0.38039,0.90196,0.99216,1],[0.90865,0.86667,0.97255,1,1],[1,0.17647,0.57255,0.71765,1]]},
    ],
    paths: [
      {"d":"M 289.29804994614767 439.6491231333458 L 252.07054894532556 457.590087890625 L 0 309.5771286430721 L 464.73175048828125 0","w":464.73175,"h":457.59009,"width":3,"transform":[1,0,0,1,191.51953,349.75391]},
    ],
  },
  {
    phases: [
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0,0.09412,0.12157,0.30588,1],[0.28846,0.38039,0.90196,0.99216,1],[0.85577,0.17647,0.57255,0.71765,1],[0.92308,0.86667,0.97255,1,1],[1,0.17647,0.57255,0.71765,1]]},
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0.14423,0.09412,0.12157,0.30588,1],[0.31731,0.38039,0.90196,0.99216,1],[0.51923,0.86667,0.97255,1,1],[0.90385,0.17647,0.57255,0.71765,1],[1,0.17647,0.57255,0.71765,1]]},
      {"matrix":[0.27299,-0.42909,0.78385,0.05023,0.03887,0.46618],"stops":[[0.14423,0.09412,0.12157,0.30588,1],[0.24038,0.17647,0.57255,0.71765,1],[0.31731,0.38039,0.90196,0.99216,1],[0.90865,0.86667,0.97255,1,1],[1,0.17647,0.57255,0.71765,1]]},
    ],
    paths: [
      {"d":"M 0 0 L 26.74152374267578 0","w":26.74152,"h":0,"width":3,"transform":[0.81781,0.57549,-0.57549,0.81781,259.44336,399.52344]},
      {"d":"M 0 0 L 26.74152374267578 0","w":26.74152,"h":0,"width":3,"transform":[0.83838,0.54509,-0.54509,0.83838,202.74609,408.43359]},
      {"d":"M 0 0 L 26.74152374267578 0","w":26.74152,"h":0,"width":3,"transform":[0.83838,0.54509,-0.54509,0.83838,88.53906,477.28125]},
      {"d":"M 0 0 L 26.74152374267578 0","w":26.74152,"h":0,"width":3,"transform":[0.81781,0.57549,-0.57549,0.81781,61,521.83008]},
      {"d":"M 0 164.42539978027344 L 267.29254150390625 0","w":267.29254,"h":164.4254,"width":3,"transform":[1,0,0,1,62.61914,357]},
      {"d":"M 0 0 L 26.74152374267578 0","w":26.74152,"h":0,"width":3,"transform":[0.81781,0.57549,-0.57549,0.81781,159.00586,461.08203]},
    ],
  },
] as const satisfies readonly ConnectorLoop[];

const DIAGRAM_WIDTH = 1245.999;
const DIAGRAM_HEIGHT = 857.619;
const DIAGRAM_VIEW_BOX = "0 0 " + DIAGRAM_WIDTH + " " + DIAGRAM_HEIGHT;
const STAGE_POSITION = "absolute inset-x-0 top-[3.49%] h-[90.3%] lg:top-0 lg:h-full";

// Original hover-label bounds in the same Figma coordinates as the connector paths.
const labels: Record<string, readonly [x: number, y: number, width: number, height?: number]> = {
  cloud: [750, -2, 140.9915, 33.5863],
  co2: [819, 295, 93],
  ammonia: [1064, 414, 107],
  ai: [691, 383, 116],
  humidity: [943, 518.002, 100],
  ph: [596, 424, 105],
  temperature: [820.693, 591.633, 136],
  feeder: [215, 400, 84],
  fans: [21, 317, 129],
  curtains: [-59, 380, 87],
  drinker: [132, 428, 87],
  light: [28, 499, 66],
};

// The bitmap exports flatten these foreground layers into the artwork. Mask
// their silhouettes on the live SVG so it paints behind the platforms/icons.
const platformSilhouettes = [
  "0,438 65,399 130,438 130,456 65,493 0,456",
  "111,370 176,331 241,370 241,389 176,425 111,389",
  "253,430 318,392 384,430 384,448 318,486 253,448",
  "155,493 221,455 286,493 286,512 221,549 155,512",
  "55,553 120,515 186,553 186,572 120,608 55,572",
  "302,285 377,240 451,285 451,341 377,382 302,341",
  "461,165 550,112 639,165 639,233 550,282 461,233",
  "621,282 697,237 773,282 773,342 697,383 621,342",
  "879,346 945,307 1012,346 1012,366 945,403 879,366",
  "774,409 840,370 907,409 907,429 840,466 774,429",
  "942,453 1009,414 1076,453 1076,473 1009,511 942,473",
  "665,479 731,440 799,479 799,499 731,537 665,499",
  "834,522 900,483 967,522 967,542 900,579 834,542",
  "727,597 794,558 861,597 861,617 794,654 727,617",
  "402,556 547,468 645,587 691,555 691,743 546,826 402,743",
];
const deviceSilhouettes = [
  "56,153 116,118 234,174 234,182 170,211 56,161",
  "33,387 92,383 88,432 36,432",
  "153,351 168,343 189,344 200,353 200,369 184,386 166,384 154,371",
  "302,403 311,391 326,391 336,407 338,440 300,440",
  "204,465 216,450 230,449 241,464 242,500 201,501",
  "106,515 112,501 125,501 133,510 126,546 114,549",
  "707,461 718,439 727,427 736,433 747,453 758,455 765,475 755,494 722,495 709,484",
  "820,381 833,365 851,369 861,388 853,411 834,422 820,412",
  "923,314 938,306 950,309 961,326 954,344 940,357 926,345",
  "987,431 1000,422 1021,424 1031,437 1031,454 986,455",
  "891,481 899,469 911,469 918,484 917,522 905,531 891,523",
  "785,548 794,535 806,535 812,549 807,589 799,600 787,594",
];

const STEP_SECONDS = 1.0220938;
const STEP_DELAY = 0.001;

function svgMatrix(m: readonly number[]) {
  return "matrix(" + m.join(" ") + ")";
}

function radialTransform(m: readonly number[], path: ConnectorPath) {
  // Figma records the inverse gradient in normalized path coordinates.
  const [a, b, x, c, d, y] = m;
  const det = a * d - b * c;
  const h = Math.max(path.h, path.width);
  const cx = 0.5 - x;
  const cy = 0.5 - y;
  const coord = [
    d * path.w / (2 * det), -c * h / (2 * det),
    -b * path.w / (2 * det), a * h / (2 * det),
    (d * cx - b * cy) * path.w / det, (-c * cx + a * cy) * h / det,
  ];
  return svgMatrix(coord);
}

function stopColor(stop: readonly number[]) {
  return "rgb(" + stop.slice(1, 4).map((v) => Math.round(v * 255)).join(" ") + ")";
}

function ConnectorFlow({ label }: { label?: readonly [number, number, number, number?] }) {
  const scope = useRef<SVGSVGElement>(null);
  const prefix = useId().replace(/:/g, "");

  useGSAP(() => {
    const svg = scope.current;
    if (!svg) return;
    const preferences = gsap.matchMedia();
    preferences.add("(prefers-reduced-motion: no-preference)", () => {
      const groups = connectorLoops.map((loop, i) => ({
        ...loop,
        gradients: Array.from(svg.querySelectorAll<SVGRadialGradientElement>('[data-loop-transform="' + i + '"]')),
        stops: Array.from(svg.querySelectorAll<SVGStopElement>('[data-loop-stops="' + i + '"] stop')),
      }));
      const mix = (a: number, b: number, t: number) => a + (b - a) * t;
      const paint = (phase: number, t: number) => {
        groups.forEach(({ phases, paths, gradients, stops }) => {
          const start = phases[phase], end = phases[(phase + 1) % phases.length];
          const matrix = start.matrix.map((a, j) => mix(a, end.matrix[j], t));
          gradients.forEach((gradient, j) => gradient.setAttribute("gradientTransform", radialTransform(matrix, paths[j])));
          stops.forEach((stop, j) => {
            const color = start.stops[j].map((a, k) => mix(a, end.stops[j][k], t));
            stop.setAttribute("offset", String(color[0]));
            stop.setAttribute("stop-color", stopColor(color));
            stop.setAttribute("stop-opacity", String(color[4]));
          });
        });
      };
      const playback = gsap.timeline({ paused: true, repeat: -1 });
      for (let phase = 0; phase < connectorLoops[0].phases.length; phase++) {
        const blend = { value: 0 };
        playback.to(blend, {
          value: 1,
          delay: STEP_DELAY,
          duration: STEP_SECONDS,
          ease: "sine.inOut",
          onUpdate: () => paint(phase, blend.value),
        });
      }
      // Keep prototype time continuous even when an offscreen tab does not paint.
      const startedAt = performance.now();
      const setVisible = (visible: boolean) => {
        if (!visible) {
          playback.pause();
          return;
        }
        const elapsed = (performance.now() - startedAt) / 1000;
        playback.totalTime(elapsed % playback.duration(), false).play();
      };
      const visibility = ScrollTrigger.create({
        trigger: svg,
        start: "top bottom",
        end: "bottom top",
        onToggle: ({ isActive }) => setVisible(isActive),
      });
      setVisible(visibility.isActive);
      return () => {
        visibility.kill();
        playback.kill();
      };
    });
    return () => preferences.revert();
  }, { scope });

  return (
    <svg
      ref={scope}
      aria-hidden="true"
      focusable="false"
      viewBox={DIAGRAM_VIEW_BOX}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-[1] size-full overflow-visible motion-reduce:hidden"
    >
      <defs>
        <mask id={prefix + "-foreground"} maskUnits="userSpaceOnUse" x="0" y="0" width={DIAGRAM_WIDTH} height={DIAGRAM_HEIGHT}>
          <rect width={DIAGRAM_WIDTH} height={DIAGRAM_HEIGHT} fill="white" />
          {platformSilhouettes.map((points) => <polygon key={points} points={points} fill="black" />)}
          {deviceSilhouettes.map((points) => <polygon key={points} points={points} fill="black" />)}
          {label ? <rect x={label[0]} y={label[1]} width={label[2]} height={label[3] ?? 32} rx={10 * (label[3] ?? 32) / 32} fill="black" /> : null}
        </mask>
        {connectorLoops.map(({ phases, paths }, i) => (
          <g key={i}>
            <radialGradient id={prefix + "-stops-" + i} data-loop-stops={i}>
              {phases[0].stops.map((stop, j) => (
                <stop key={j} offset={stop[0]} stopColor={stopColor(stop)} stopOpacity={stop[4]} />
              ))}
            </radialGradient>
            {paths.map((path, j) => (
              <radialGradient
                key={j}
                id={prefix + "-path-" + i + "-" + j}
                href={"#" + prefix + "-stops-" + i}
                data-loop-transform={i}
                gradientUnits="userSpaceOnUse"
                cx="0"
                cy="0"
                r="1"
                gradientTransform={radialTransform(phases[0].matrix, path)}
              />
            ))}
          </g>
        ))}
      </defs>
      <g mask={"url(#" + prefix + "-foreground)"}>
        {connectorLoops.flatMap(({ paths }, i) => paths.map((path, j) => (
          <path
            key={i + "-" + j}
            d={path.d}
            transform={svgMatrix(path.transform)}
            fill="none"
            stroke={"url(#" + prefix + "-path-" + i + "-" + j + ")"}
            strokeWidth={path.width}
            strokeLinecap="round"
          />
        )))}
      </g>
    </svg>
  );
}

type HoverCanvas = {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  fittedWidth?: number;
  fittedHeight?: number;
};

// The exports have different crop bounds. Anchor them to the same image pixels
// as the default frame so a hover never shifts the artwork under the live wires.
const hoverCanvases: Record<string, HoverCanvas> = {
  ai: { height: 914 },
  cloud: { width: 1266, height: 952, x: -1.07, y: -5.41, fittedWidth: 1271.19, fittedHeight: 958.75 },
  curtains: { width: 1295, height: 878, x: -20 },
  drinker: { height: 914 },
  fans: { height: 878 },
  feeder: { height: 878 },
  light: { height: 878 },
  ph: { height: 914 },
};

const diagramFrame = { width: 1275, height: 950, displayWidth: 102.307, displayHeight: 110.773 };

function hoverFrame(id: string) {
  const { width = diagramFrame.width, height = diagramFrame.height, x = 0, y = 0, fittedWidth, fittedHeight } = hoverCanvases[id] ?? {};
  const scaleX = diagramFrame.displayWidth / diagramFrame.width;
  const scaleY = diagramFrame.displayHeight / diagramFrame.height;
  return {
    width,
    height,
    style: {
      left: ((x * scaleX).toFixed(4)) + "%",
      top: ((y * scaleY).toFixed(4)) + "%",
      width: (((fittedWidth ?? width) * scaleX).toFixed(4)) + "%",
      height: (((fittedHeight ?? height) * scaleY).toFixed(4)) + "%",
    },
  };
}

function DiagramLabel({ node, bounds }: { node: IotDiagramNode; bounds: readonly [number, number, number, number?] }) {
  const borderId = useId();
  const [x, y, width, height = 32] = bounds;
  const scale = height / 32;
  const stroke = .75 * scale;

  return (
    <svg
      aria-hidden="true"
      viewBox={DIAGRAM_VIEW_BOX}
      preserveAspectRatio="none"
      className={STAGE_POSITION + " pointer-events-none z-10 w-full overflow-visible"}
    >
      <defs>
        <linearGradient id={borderId} x1=".08046" y1="0" x2=".85546" y2="1.75">
          <stop stopColor={node.id === "humidity" ? "#565454" : "#fff"} />
          <stop offset={node.id === "humidity" ? ".44712" : ".5"} stopColor={node.id === "humidity" ? "#fff" : "#aaa"} />
          <stop offset={node.id === "humidity" ? ".78846" : ".75"} stopColor={node.id === "humidity" ? "#aaa" : "#fff"} />
          <stop offset="1" stopColor={node.id === "humidity" ? "#fff" : "#565454"} />
        </linearGradient>
      </defs>
      <g transform={"translate(" + x + " " + y + ")"}>
        <rect width={width} height={height} rx={10 * scale} fill="white" fillOpacity=".6" />
        <rect
          x={stroke / 2}
          y={stroke / 2}
          width={width - stroke}
          height={height - stroke}
          rx={10 * scale - stroke / 2}
          fill="none"
          stroke={"url(#" + borderId + ")"}
          strokeOpacity=".5"
          strokeWidth={stroke}
        />
        <text
          x={node.id === "co2" ? 28 : 10 * scale}
          y={23.4 * scale}
          fontSize={20 * scale}
          className="fill-black font-normal"
        >
          {node.label}
        </text>
      </g>
    </svg>
  );
}

interface Props {
  defaultSrc: string;
  alt: string;
  nodes: IotDiagramNode[];
}

export function IotSystemDiagram({ defaultSrc, alt, nodes }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
  const activeFrame = activeId !== null && loaded.has(activeId) ? activeId : null;
  const activeNode = nodes.find((node) => node.id === activeFrame);
  const label = activeNode ? labels[activeNode.id] : undefined;
  const cutoutId = useId();
  const patchId = useId();
  const patchWireMaskId = useId();
  const badgeClipId = useId();
  const cutout = label ? {
    x: (label[0] - 2) / DIAGRAM_WIDTH,
    y: (label[1] - 2) / DIAGRAM_HEIGHT,
    w: (label[2] + 4) / DIAGRAM_WIDTH,
    h: ((label[3] ?? 32) + 4) / DIAGRAM_HEIGHT,
  } : null;

  return (
    <div
      className="relative isolate mx-auto aspect-[343/258] w-full max-w-[1246px] lg:aspect-[1246/857.619]"
      onMouseLeave={() => setActiveId(null)}
    >
      {/* Replace only the baked badge area; the hover artwork keeps its original crop. */}
      {cutout && label ? (
        <svg aria-hidden="true" className="pointer-events-none absolute size-0">
          <defs>
            <clipPath id={badgeClipId}>
              <rect x={label[0]} y={label[1]} width={label[2]} height={label[3] ?? 32} rx={10 * (label[3] ?? 32) / 32} />
            </clipPath>
            <mask id={patchWireMaskId} maskContentUnits="objectBoundingBox" x="-.2" y="-.2" width="1.4" height="1.4">
              <rect x="-.2" y="-.2" width="1.4" height="1.4" fill="white" />
              <g transform={"scale(" + 1 / DIAGRAM_WIDTH + " " + 1 / DIAGRAM_HEIGHT + ")"} clipPath={"url(#" + badgeClipId + ")"}>
                {connectorLoops.flatMap(({ paths }, i) => paths.map((path, j) => (
                  <path key={i + "-" + j} d={path.d} transform={svgMatrix(path.transform)} fill="none" stroke="black" strokeWidth={path.width + 2} />
                )))}
              </g>
            </mask>
            <clipPath id={patchId} clipPathUnits="objectBoundingBox">
              <rect x={cutout.x} y={cutout.y} width={cutout.w} height={cutout.h} />
            </clipPath>
            <clipPath id={cutoutId} clipPathUnits="objectBoundingBox">
              <path
                clipRule="evenodd"
                d={"M-.2 -.2 H1.2 V1.2 H-.2 Z M" + cutout.x + " " + cutout.y + " h" + cutout.w + " v" + cutout.h + " h-" + cutout.w + " Z"}
              />
            </clipPath>
          </defs>
        </svg>
      ) : null}
      <div className="absolute inset-0 overflow-clip lg:overflow-visible">
        <div className={STAGE_POSITION}>
          <div
            className="pointer-events-none absolute inset-0 z-0"
            style={cutout ? { clipPath: "url(#" + patchId + ")", mask: "url(#" + patchWireMaskId + ")" } : undefined}
          >
            <Image
              src={defaultSrc}
              alt={alt}
              width={1275}
              height={950}
              className={[
                "absolute left-0 top-0 h-[110.773%] w-[102.307%] max-w-none object-fill",
                activeFrame && !cutout ? "invisible" : "",
              ].join(" ")}
              sizes="(max-width: 1280px) 100vw, 1246px"
              priority
            />
          </div>

          {nodes.map((node) => {
            const frame = hoverFrame(node.id);
            return (
              <div
                key={node.id}
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                  visibility: activeFrame === node.id ? "visible" : "hidden",
                  clipPath: activeFrame === node.id && cutout ? "url(#" + cutoutId + ")" : undefined,
                }}
                aria-hidden
              >
                <Image
                  src={node.src}
                  alt=""
                  width={frame.width}
                  height={frame.height}
                  style={frame.style}
                  className="absolute max-w-none object-fill"
                  sizes="(max-width: 1280px) 100vw, 1246px"
                  onLoad={() => setLoaded((previous) => previous.has(node.id) ? previous : new Set([...previous, node.id]))}
                />
              </div>
            );
          })}

          <ConnectorFlow label={label} />

          <div
            className="absolute inset-0 z-[5]"
            onClick={() => setActiveId(null)}
            aria-hidden
          />

          {nodes.map((node) => (
            <button
              key={`${node.id}-hit`}
              type="button"
              aria-label={node.label}
              aria-pressed={activeId === node.id}
              className="absolute z-[6] cursor-pointer rounded-sm bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDDA74]"
              style={{
                left: `${node.left}%`,
                top: `${node.top}%`,
                width: `${node.width}%`,
                height: `${node.height}%`,
              }}
              onMouseEnter={() => setActiveId(node.id)}
              onFocus={() => setActiveId(node.id)}
              onClick={() => setActiveId(node.id)}
            />
          ))}
        </div>
      </div>
      {activeNode && label ? <DiagramLabel node={activeNode} bounds={label} /> : null}
    </div>
  );
}
