"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { IotDiagramNode } from "@/types/smart-farming";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface Props {
  defaultSrc: string;
  alt: string;
  nodes: IotDiagramNode[];
}

export function IotSystemDiagram({ defaultSrc, alt, nodes }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        containerRef.current,
        { scale: 0.96, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[1246px] aspect-[1246/858] overflow-hidden rounded-[24px] bg-black"
      onMouseLeave={() => setActiveId(null)}
    >
      <Image
        src={defaultSrc}
        alt={alt}
        fill
        className="object-contain"
        sizes="(max-width: 1280px) 100vw, 1246px"
        priority
      />

      {nodes.map((node) => (
        <div
          key={node.id}
          className="absolute inset-0 transition-opacity duration-75"
          style={{ opacity: activeId === node.id ? 1 : 0 }}
          aria-hidden
        >
          <Image
            src={node.src}
            alt=""
            fill
            className="object-contain"
            sizes="(max-width: 1280px) 100vw, 1246px"
          />
        </div>
      ))}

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
          className="absolute z-10 cursor-pointer rounded-sm bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDDA74]"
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
  );
}
