"use client";

import { useState, useRef } from "react";
import { Map, MapPin, Maximize2, Minimize2, ExternalLink } from "lucide-react";

interface Address {
  title: string;
  company: string;
  lines: string[];
}

interface Props {
  embedUrl: string;
  title: string;
  address: Address;
}

const glassBorder = "border border-white/70";

const tabBase =
  "flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm transition-all";
const tabActive =
  "bg-[#BDDA74] text-[#1A3E29] font-semibold shadow-sm border border-[#BDDA74]";
const tabInactive =
  "bg-white/40 text-[#1A3E29]/75 font-medium border border-white/70 hover:bg-white/70 hover:text-[#1A3E29]";

const actionBtn =
  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#1A3E29] bg-white/50 border border-white/70 hover:bg-white/80 transition-colors";

export default function ContactMap({ embedUrl, title, address }: Props) {
  const [activeTab, setActiveTab] = useState<"network" | "office">("network");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;

    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fallback: open in new tab if fullscreen API is not permitted
      window.open("/network-map/index.html", "_blank");
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-[20px] ${glassBorder} bg-[#F3F7EA] bg-[url('/images/contact-bg.png')] bg-cover bg-center shadow-[0_8px_32px_rgba(26,62,41,0.08)] transition-all ${
        isFullscreen ? "h-screen w-screen rounded-none" : ""
      }`}
    >
      {/* Top Controls Bar (glass) */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/70 bg-white/30 px-4 py-3.5 backdrop-blur-2xl backdrop-saturate-150 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("network")}
            aria-pressed={activeTab === "network"}
            className={`${tabBase} ${
              activeTab === "network" ? tabActive : tabInactive
            }`}
          >
            <Map className="h-4 w-4" />
            <span>Our Network Across Bangladesh (3D)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("office")}
            aria-pressed={activeTab === "office"}
            className={`${tabBase} ${
              activeTab === "office" ? tabActive : tabInactive
            }`}
          >
            <MapPin className="h-4 w-4" />
            <span>Head Office Location</span>
          </button>
        </div>

        {/* Action buttons */}
        <div className="ml-auto flex items-center gap-2">
          {activeTab === "network" && (
            <>
              <button
                type="button"
                onClick={toggleFullscreen}
                className={`hidden sm:inline-flex ${actionBtn}`}
                title={isFullscreen ? "Exit Fullscreen" : "View Fullscreen"}
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Exit Fullscreen</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Fullscreen</span>
                  </>
                )}
              </button>

              <a
                href="/network-map/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className={actionBtn}
                title="Open in new window"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">New Tab</span>
              </a>
            </>
          )}
        </div>
      </div>

      {/* Map Content Area */}
      <div
        className={`relative w-full ${
          isFullscreen
            ? "h-[calc(100vh-56px)]"
            : "h-[500px] sm:h-[620px] md:h-[720px] lg:h-[780px]"
        }`}
      >
        {activeTab === "network" ? (
          <iframe
            src="/network-map/index.html"
            title="Agrigate Network Across Bangladesh 3D Map"
            allow="fullscreen; accelerometer; gyroscope"
            className="absolute inset-0 h-full w-full border-0 bg-[#060D18]"
          />
        ) : (
          <>
            <iframe
              src={embedUrl}
              title={title}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
            <div className="pointer-events-none absolute bottom-4 left-4 max-w-xs rounded-xl border border-white/70 bg-white/60 p-4 shadow-[0_8px_32px_rgba(26,62,41,0.12)] backdrop-blur-2xl">
              <h3 className="mb-1 font-semibold text-[#1A3E29]">
                {address.title}
              </h3>
              <p className="mb-1 text-sm font-semibold text-[#1A3E29]/80">
                {address.company}
              </p>
              <p className="text-sm leading-relaxed text-[#1A3E29]/70">
                {address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}