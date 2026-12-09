"use client";

import { useEffect } from "react";
import { X, ExternalLink } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title?: string;
}

export function parseVideoUrl(url: string): {
  type: "youtube" | "facebook" | "other";
  embedUrl: string;
  originalUrl: string;
} {
  if (!url || url === "#") {
    return { type: "other", embedUrl: "", originalUrl: url };
  }

  // YouTube matching: youtu.be/<id> or youtube.com/watch?v=<id>
  const ytMatch = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/
  );
  if (ytMatch) {
    return {
      type: "youtube",
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
      originalUrl: url,
    };
  }

  // Facebook Reel or Video
  if (url.includes("facebook.com")) {
    return {
      type: "facebook",
      embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
        url
      )}&show_text=false&autoplay=true`,
      originalUrl: url,
    };
  }

  return { type: "other", embedUrl: url, originalUrl: url };
}

export default function VideoModal({ isOpen, onClose, videoUrl, title }: Props) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !videoUrl || videoUrl === "#") return null;

  const parsed = parseVideoUrl(videoUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 md:p-10 transition-opacity"
      onClick={onClose}
    >
      <div
        className={`relative w-full overflow-hidden rounded-2xl bg-black shadow-2xl border border-white/10 ${
          parsed.type === "facebook"
            ? "max-w-md aspect-[9/16] max-h-[85vh]"
            : "max-w-4xl aspect-video"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-white/20 transition-colors"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* External Link Button */}
        <a
          href={parsed.originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 text-xs font-medium text-white/90 hover:bg-white/20 transition-colors"
          title="Open in new tab"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>{parsed.type === "facebook" ? "Facebook" : "YouTube"}</span>
        </a>

        {/* Video Player Embed */}
        {parsed.embedUrl ? (
          <iframe
            src={parsed.embedUrl}
            title={title || "Video player"}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6 text-white text-center">
            <a
              href={parsed.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5E8B2F] px-6 py-3 font-semibold text-white hover:bg-[#4E7526]"
            >
              Watch Video <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

