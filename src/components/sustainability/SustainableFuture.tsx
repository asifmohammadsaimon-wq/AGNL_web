"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { FutureItem } from "@/types/sustainability";

const VIDEO_PLAYER_ID = "sustainability-future-video";
const FACEBOOK_SDK_URL = "https://connect.facebook.net/en_US/sdk.js#xfbml=0&version=v23.0";

type FacebookVideoPlayer = { mute(): void; play(): void; pause(): void };
type FacebookReadyEvent = { type: string; id?: string; instance: FacebookVideoPlayer };
type FacebookSDK = {
  Event: {
    subscribe(name: "xfbml.ready", callback: (event: FacebookReadyEvent) => void): void;
    unsubscribe(name: "xfbml.ready", callback: (event: FacebookReadyEvent) => void): void;
  };
  XFBML: { parse(container: HTMLElement): void };
};

let facebookSdkPromise: Promise<FacebookSDK> | undefined;

function loadFacebookSDK() {
  const browser = window as Window & { FB?: FacebookSDK };
  if (browser.FB) return Promise.resolve(browser.FB);

  facebookSdkPromise ??= new Promise<FacebookSDK>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = FACEBOOK_SDK_URL;
    script.async = true;
    script.onload = () => {
      if (browser.FB) resolve(browser.FB);
      else reject(new Error("Facebook player API did not load"));
    };
    script.onerror = () => reject(new Error("Facebook player script did not load"));
    document.head.append(script);
  }).catch((error: unknown) => {
    facebookSdkPromise = undefined;
    throw error;
  });

  return facebookSdkPromise;
}

interface Props {
  title: string;
  items: FutureItem[];
  featureTitle: string;
  featurePoster: { src: string; alt: string };
  featureVideoUrl: string;
}

export default function SustainableFuture({ title, items, featureTitle, featurePoster, featureVideoUrl }: Props) {
  const [revealed, setRevealed] = useState(false);
  const [playback, setPlayback] = useState<"hover" | "manual" | null>(null);
  const [playerLoaded, setPlayerLoaded] = useState(false);
  const [playerUnavailable, setPlayerUnavailable] = useState(false);
  const playerHost = useRef<HTMLDivElement>(null);
  const playbackRequested = playback !== null;
  const videoTitle = featureTitle.replace(/\n/g, " ");

  useEffect(() => {
    const host = playerHost.current;
    if (!host || !playbackRequested) return;

    let cancelled = false;
    let sdk: FacebookSDK | undefined;
    let player: FacebookVideoPlayer | undefined;
    const timeout = window.setTimeout(() => setPlayerUnavailable(true), 15000);
    const plugin = document.createElement("div");
    plugin.id = VIDEO_PLAYER_ID;
    plugin.className = "fb-video";
    plugin.dataset.href = featureVideoUrl;
    plugin.dataset.autoplay = "true";
    plugin.dataset.showText = "false";
    plugin.dataset.allowfullscreen = "true";
    plugin.dataset.width = String(Math.round(host.clientWidth));
    host.append(plugin);

    function allowAutoplay() {
      const frame = plugin.querySelector("iframe");
      if (frame && !frame.allow.includes("autoplay")) {
        frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
        frame.title = videoTitle;
      }
    }

    const observer = new MutationObserver(allowAutoplay);
    observer.observe(plugin, { childList: true, subtree: true });

    function ready(event: FacebookReadyEvent) {
      if (cancelled || event.type !== "video" || (event.id && event.id !== VIDEO_PLAYER_ID)) return;
      allowAutoplay();
      player = event.instance;
      player.mute();
      player.play();
      window.clearTimeout(timeout);
      setPlayerUnavailable(false);
      setPlayerLoaded(true);
    }

    void loadFacebookSDK().then((api) => {
      if (cancelled) return;
      sdk = api;
      sdk.Event.subscribe("xfbml.ready", ready);
      sdk.XFBML.parse(host);
    }).catch(() => {
      if (!cancelled) setPlayerUnavailable(true);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      observer.disconnect();
      sdk?.Event.unsubscribe("xfbml.ready", ready);
      player?.pause();
      plugin.remove();
    };
  }, [featureVideoUrl, playbackRequested, videoTitle]);

  function stopPlayback() {
    setPlayback(null);
    setPlayerLoaded(false);
    setPlayerUnavailable(false);
  }

  return (
    <section className="sustainability-future">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1248px]">
        <div className="mb-10 lg:mb-[22px]">
          <h2 className="future-heading text-2xl leading-[1.5] font-medium lg:text-5xl lg:font-normal">{title}</h2>
          <div className="future-divider mt-[3.25px] h-[.75px] origin-left bg-[#201D1D]/20" />
        </div>
        <div className="future-cards grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {items.map((item) => (
            <article
              key={item.title}
              className="future-card sustainability-glass flex min-h-[155px] gap-5 rounded-[20px] p-5 lg:min-h-[134px]"
            >
              <Image src={item.icon} alt="" width={60} height={60} className="size-[60px] shrink-0 object-contain" />
              <div className="min-w-0 space-y-1">
                <h3 className="text-lg leading-[1.5]">{item.title}</h3>
                <p className="text-sm leading-[1.5] text-[#1A3E29]/60 lg:text-[#201D1D]/60">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div
        className="future-feature-stage mt-10 overflow-clip lg:mt-8"
        data-revealed={revealed}
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") setRevealed(true);
        }}
        onPointerDown={(event) => {
          if (event.pointerType === "touch") setRevealed(true);
        }}
        onFocus={() => setRevealed(true)}
        tabIndex={0}
        aria-label={featureTitle.replace(/\n/g, " ")}
      >
        <div className="future-feature relative mx-auto flex min-h-[531px] w-[calc(100%-32px)] max-w-[1258px] justify-center pt-5 lg:justify-start lg:pt-[94px]">
          <div className="future-feature-panel min-h-[418px] w-full max-w-[295px] self-start rounded-[50px] bg-[#BDDA74] px-5 py-[57px] text-center lg:w-[60.254%] lg:max-w-[758px] lg:px-[6.598%] lg:text-left">
            <h3 className="whitespace-pre-line text-[30px] leading-[1.5] font-medium lg:text-[clamp(28px,2.778vw,40px)]">{featureTitle}</h3>
          </div>
          <figure className="future-feature-poster absolute inset-x-0 top-[254px] mx-auto aspect-[343/257] w-full max-w-[343px] overflow-hidden rounded-[20px] lg:right-0 lg:left-auto lg:top-5 lg:mx-0 lg:aspect-[800/418] lg:w-[63.593%] lg:max-w-[800px] lg:rounded-[50px]"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
                setPlayback((current) => current ?? "hover");
              }
            }}
            onPointerLeave={() => {
              if (playback === "hover") stopPlayback();
            }}
          >
            <div className="absolute inset-0 lg:inset-auto lg:top-[-1.77%] lg:left-[-1.8125%] lg:h-[106.08%] lg:w-[101.5%]">
              <Image
                src={featurePoster.src}
                loading="eager"
                fetchPriority="low"
                alt={featurePoster.alt}
                fill
                sizes="(min-width: 1280px) 800px, (min-width: 1024px) 64vw, 343px"
                className="object-cover"
              />
            </div>
            {playback && (
              <div
                ref={playerHost}
                className={"absolute inset-0 bg-black [&_.fb-video]:size-full [&_.fb-video>span]:size-full! [&_iframe]:size-full! " + (playerLoaded ? "opacity-100" : "pointer-events-none opacity-0")}
              />
            )}
            {(!playback || !playerLoaded) && (
              <button
                type="button"
                aria-label={"Play " + videoTitle}
                onClick={() => setPlayback("manual")}
                className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-white"
              >
                <span aria-hidden="true" className="pointer-events-none absolute top-[45.136%] left-1/2 size-20 -translate-1/2 rounded-full bg-[#DB2B42] opacity-[.65] lg:top-1/2">
                  <span className="absolute top-[23px] left-[29px] h-[33px] w-[31px] bg-white [clip-path:polygon(0_0,100%_50%,0_100%)]" />
                </span>
              </button>
            )}
            {playerUnavailable && !playerLoaded && (
              <a href={featureVideoUrl} target="_blank" rel="noopener noreferrer" className="absolute right-4 bottom-4 rounded-full bg-black/75 px-4 py-2 text-sm text-white">
                Watch on Facebook
              </a>
            )}
            {playback === "manual" && playerLoaded && (
              <button type="button" onClick={stopPlayback} className="absolute top-3 right-3 rounded-full bg-black/70 px-3 py-1.5 text-xs text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-white">
                Back to thumbnail
              </button>
            )}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border-[5px] border-white" />
          </figure>
        </div>
      </div>
    </section>
  );
}
