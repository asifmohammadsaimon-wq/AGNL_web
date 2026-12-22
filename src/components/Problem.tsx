import {
  HandCoins,
  Tractor,
  Store,
  Building,
  Truck,
  Smartphone,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";

/* -------------------------------------------------------------------------- */
/*  Tokens                                                                    */
/* -------------------------------------------------------------------------- */
const ORANGE = "#D55224";
const GREEN = "#5E8B2F";

// The pinned section stays frozen while the user scrolls through this much
// extra height. The path animation is driven 1:1 by that scroll distance.
const SCROLL_RUNWAY = "h-[420vh]";

// Both flows start together. The Agrigate side (3 steps) is fully done once the
// scroll reaches this point (0–1), while Traditional (6 steps) keeps going
// until the end. Lower = Agrigate finishes sooner.
const AGRIGATE_FINISH_AT = 0.4;

/* -------------------------------------------------------------------------- */
/*  Scroll progress hook                                                      */
/*  0 → section just pinned, 1 → section about to be released                 */
/* -------------------------------------------------------------------------- */
function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onMq = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onMq);
    return () => mq.removeEventListener?.("change", onMq);
  }, []);

  useEffect(() => {
    if (reduced) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      // small hold at the end so the finished state rests before release
      const raw = -rect.top / total / 0.94;
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, reduced]);

  return { progress, reduced };
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

/*
  Serpentine path (viewBox 400 x 480):
  5 horizontal runs joined by 4 half-circle turns (r = 50).
  Nodes sit at the start, at each turn's apex, and at the end.
  `at` = fraction of total path length where the node is reached.
*/
const PATH_D =
  "M60 30 H280 A50 50 0 0 1 280 130 H120 A50 50 0 0 0 120 230 H280 A50 50 0 0 1 280 330 H120 A50 50 0 0 0 120 430 H300";

const RUN = 220;
const ARC = Math.PI * 50;
const LAST_RUN = 180;
const TOTAL = RUN * 4 + ARC * 4 + LAST_RUN;
const frac = (len: number) => len / TOTAL;

const TRADITIONAL_STEPS = [
  {
    title: "Farmer",
    details: ["3% wastage"],
    Icon: Tractor,
    x: 60,
    y: 30,
    label: "bottom",
    at: 0,
  },
  {
    title: "Local Trader",
    details: ["6.5% wastage", "5% Commission"],
    Icon: HandCoins,
    x: 330,
    y: 80,
    label: "right",
    at: frac(RUN + ARC / 2),
  },
  {
    title: "Wholesaler",
    details: ["3% wastage", "20% Markup"],
    Icon: Building,
    x: 70,
    y: 180,
    label: "left",
    at: frac(RUN * 2 + ARC * 1.5),
  },
  {
    title: "City Distributor",
    details: ["19% wastage", "Storage & Logistics"],
    Icon: Truck,
    x: 330,
    y: 280,
    label: "right",
    at: frac(RUN * 3 + ARC * 2.5),
  },
  {
    title: "Retailer",
    details: ["25% wastage", "30% Markup"],
    Icon: Store,
    x: 70,
    y: 380,
    label: "left",
    at: frac(RUN * 4 + ARC * 3.5),
  },
  {
    title: "End Consumer",
    details: ["High Final Price", "Quality degradation"],
    Icon: ShoppingCart,
    x: 300,
    y: 430,
    label: "bottom",
    at: 1,
  },
];

interface TimelineStep {
  title: string;
  details: string[];
  Icon: LucideIcon;
}

const AGRIGATE_STEPS: TimelineStep[] = [
  { title: "Farmer", details: ["3% wastage"], Icon: Tractor },
  { title: "Agrigate App", details: ["0% wastage"], Icon: Smartphone },
  {
    title: "End Consumer",
    details: ["Lower Final Price", "Product Transparency"],
    Icon: ShoppingCart,
  },
];

/* -------------------------------------------------------------------------- */
/*  Small building blocks                                                     */
/* -------------------------------------------------------------------------- */
const StatCard = ({
  value,
  description,
  source,
  domain,
}: {
  value: string;
  description: string;
  source: string;
  domain: string;
}) => (
  <div className="bg-white rounded-[24px] px-6 py-7 text-center shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
    <p className="text-sm sm:text-base font-light text-[#201D1D]/80 mb-1">
      {description}
    </p>
    <p
      className="text-[34px] sm:text-[40px] leading-tight font-medium mb-1"
      style={{ color: ORANGE }}
    >
      {value}
    </p>
    <p className="text-xs sm:text-sm font-light text-[#201D1D]/70">
      ↗ {source} | <span className="underline">{domain}</span>
    </p>
  </div>
);

const Node = ({
  Icon,
  lit,
  color,
  className = "",
}: {
  Icon: LucideIcon;
  lit: boolean;
  color: string;
  className?: string;
}) => (
  <div
    className={`flex shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${className}`}
    style={{
      backgroundColor: lit ? color : "#FFFFFF",
      borderColor: lit ? color : "#D8D8D2",
      color: lit ? "#FFFFFF" : "#9A9A94",
      boxShadow: lit ? `0 0 0 5px ${color}22` : "none",
    }}
  >
    <Icon className="h-1/2 w-1/2" strokeWidth={1.75} />
  </div>
);

const NodeLabel = ({
  title,
  details,
  lit,
  color,
  align = "left",
}: {
  title: string;
  details: string[];
  lit: boolean;
  color: string;
  align?: "left" | "right" | "center";
}) => (
  <div
    className={`transition-opacity duration-300 whitespace-nowrap ${
      lit ? "opacity-100" : "opacity-40"
    }`}
    style={{ textAlign: align }}
  >
    <h4
      className="font-semibold text-sm sm:text-base leading-tight transition-colors duration-300"
      style={{ color: lit ? color : "#4B4B47" }}
    >
      {title}
    </h4>
    {details.map((d, i) => (
      <p key={i} className="text-xs sm:text-sm text-gray-600 leading-snug">
        {d}
      </p>
    ))}
  </div>
);

/* -------------------------------------------------------------------------- */
/*  Vertical timeline (Agrigate on desktop, both systems on mobile/tablet)    */
/* -------------------------------------------------------------------------- */
const VerticalTimeline = ({
  steps,
  progress,
  color,
  className = "",
  style,
  railClass = "inset-y-[18px]",
  nodeClass = "h-9 w-9",
  offset = 18, // half node size, px — keeps the line centred on the nodes
}: {
  steps: TimelineStep[];
  progress: number;
  color: string;
  className?: string;
  style?: CSSProperties;
  railClass?: string;
  nodeClass?: string;
  offset?: number;
}) => {
  const n = steps.length;
  return (
    <div className={`relative ${className}`} style={style}>
      <div className={`absolute ${railClass} left-0 right-0`}>
        {/* track */}
        <div
          className="absolute top-0 bottom-0 w-[3px] rounded-full bg-[#E1E1DB]"
          style={{ left: offset - 1.5 }}
        />
        {/* fill */}
        <div
          className="absolute top-0 bottom-0 w-[3px] rounded-full origin-top"
          style={{
            left: offset - 1.5,
            backgroundColor: color,
            transform: `scaleY(${progress})`,
          }}
        />
        {steps.map((s, i) => {
          const at = n === 1 ? 0 : i / (n - 1);
          const lit = progress >= at - 0.001;
          return (
            <div
              key={s.title}
              className="absolute left-0 flex items-center gap-3 -translate-y-1/2"
              style={{ top: `${at * 100}%` }}
            >
              <Node
                Icon={s.Icon}
                lit={lit}
                color={color}
                className={nodeClass}
              />
              <NodeLabel
                title={s.title}
                details={s.details}
                lit={lit}
                color={color}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Serpentine path (desktop, xl and up)                                      */
/* -------------------------------------------------------------------------- */
const SerpentinePath = ({ progress }: { progress: number }) => (
  <div
    className="relative mx-auto"
    style={{ height: "min(480px, 52vh)", aspectRatio: "400 / 480" }}
  >
    <svg
      aria-hidden="true"
      viewBox="0 0 400 480"
      className="absolute inset-0 h-full w-full overflow-visible"
      fill="none"
    >
      <path
        d={PATH_D}
        stroke="#D9D9D3"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d={PATH_D}
        pathLength={100}
        stroke={ORANGE}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="100"
        strokeDashoffset={100 * (1 - progress)}
        style={{ opacity: progress <= 0 ? 0 : 1 }}
      />
    </svg>

    {TRADITIONAL_STEPS.map((s) => {
      const lit = progress >= s.at - 0.001;
      const pos =
        s.label === "right"
          ? "left-full ml-3 top-1/2 -translate-y-1/2"
          : s.label === "left"
            ? "right-full mr-3 top-1/2 -translate-y-1/2"
            : "top-full mt-2 left-1/2 -translate-x-1/2";
      const align =
        s.label === "right" ? "left" : s.label === "left" ? "right" : "center";
      return (
        <div
          key={s.title}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${(s.x / 400) * 100}%`, top: `${(s.y / 480) * 100}%` }}
        >
          <Node
            Icon={s.Icon}
            lit={lit}
            color={ORANGE}
            className="h-12 w-12"
          />
          <div className={`absolute ${pos}`}>
            <NodeLabel
              title={s.title}
              details={s.details}
              lit={lit}
              color={ORANGE}
              align={align}
            />
          </div>
        </div>
      );
    })}
  </div>
);

/* -------------------------------------------------------------------------- */
/*  Column headings                                                           */
/* -------------------------------------------------------------------------- */
const TraditionalHeading = () => (
  <div className="mb-5 sm:mb-8">
    <h2
      className="text-xl sm:text-2xl font-medium mb-1"
      style={{ color: ORANGE }}
    >
      Traditional System
    </h2>
    <p className="text-xs sm:text-sm text-[#201D1D]/80">
      <span style={{ color: ORANGE }}>✗</span> 6 Steps • 30% wastage •
      30%-60% price hike
    </p>
  </div>
);

const AgrigateHeading = () => (
  <div className="mb-5 sm:mb-8">
    <h2
      className="text-xl sm:text-2xl font-medium mb-1"
      style={{ color: GREEN }}
    >
      Agrigate&rsquo;s Solution
    </h2>
    <p className="text-xs sm:text-sm text-[#201D1D]/80">
      <span style={{ color: GREEN }}>✓</span> 1 Tap • 5% wastage • Controlled
      price Reduction
    </p>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  Pinned comparison section                                                 */
/* -------------------------------------------------------------------------- */
const Comparison = () => {
  const wrapRef = useRef<HTMLElement>(null);
  const { progress, reduced } = useScrollProgress(wrapRef);

  // Both sides start together. Agrigate (3 steps) completes early while the
  // Traditional path (6 steps) is still being drawn.
  const pTrad = clamp01(progress);
  const pAgri = clamp01(progress / AGRIGATE_FINISH_AT);

  return (
    <section
      ref={wrapRef}
      className={`relative bg-[#FCFCF8] ${reduced ? "h-auto" : SCROLL_RUNWAY}`}
    >
      <div
        className={`${
          reduced ? "relative py-10" : "sticky top-0 h-[100svh]"
        } flex flex-col justify-center overflow-hidden py-6 md:py-[60px]`}
      >
        <div className="page-shell w-full">
          {/* ---------- Desktop (xl+): serpentine + vertical, side by side ---------- */}
          <div className="hidden xl:grid grid-cols-[1.75fr_1fr] gap-10 items-start">
            <div>
              <TraditionalHeading />
              <SerpentinePath progress={pTrad} />
            </div>
            <div className="pl-10">
              <AgrigateHeading />
              <VerticalTimeline
                steps={AGRIGATE_STEPS}
                progress={pAgri}
                color={GREEN}
                style={{ height: "min(480px, 52vh)" }}
                railClass="top-[6.25%] bottom-[10.4%]"
                nodeClass="h-12 w-12"
                offset={24}
              />
            </div>
          </div>

          {/* ---------- Mobile / tablet (<xl): compact vertical timelines ---------- */}
          <div className="xl:hidden grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 max-w-2xl mx-auto">
            <div>
              <TraditionalHeading />
              <VerticalTimeline
                steps={TRADITIONAL_STEPS}
                progress={pTrad}
                color={ORANGE}
                className="h-[266px]"
              />
            </div>
            <div>
              <AgrigateHeading />
              <VerticalTimeline
                steps={AGRIGATE_STEPS}
                progress={pAgri}
                color={GREEN}
                className="h-[128px] sm:h-[266px]"
              />
            </div>
          </div>
        </div>

        {/* scroll hint, disappears as soon as the animation starts */}
        {!reduced && (
          <p
            className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-[#201D1D]/50 transition-opacity duration-300"
            style={{ opacity: progress > 0.02 ? 0 : 1 }}
          >
            Keep scrolling
          </p>
        )}
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */
export default function Problem() {
  return (
    <div className="bg-white text-black">
      {/* ---------- Header + stats (scrolls normally) ---------- */}
      <div className="page-shell pt-10 pb-12 sm:pt-16 sm:pb-16">
        <header className="text-center mb-10 sm:mb-14">
          <span className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full bg-white px-4 text-xs lg:text-sm text-[#201D1D]/80 shadow-[6px_6px_12px_rgba(0,0,0,0.06)] mb-4">
            Critical Challenges Alert
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal mb-4 text-[#1A3E29] leading-tight">
            Hidden Crisis in Bangladesh Agriculture
          </h1>
          <p className="text-[#201D1D]/80 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Every second, Bangladesh loses thousands of taka and tons of fresh
            produce due to systematic inefficiencies. Watch the crisis unfold
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
          <StatCard
            value="৳6,900 Cr"
            description="Money Lost"
            source="Every Year"
            domain="tbsnews.net"
          />
          <StatCard
            value="2.11 Crore Tonnes"
            description="Produce Wasted"
            source="Every Year"
            domain="TDI"
          />
          <StatCard
            value="17 Million"
            description="Farmers Affected"
            source="Every Year"
            domain="agroinsurance.com"
          />
        </section>
      </div>

      {/* ---------- Scroll-pinned comparison ---------- */}
      <Comparison />
    </div>
  );
}