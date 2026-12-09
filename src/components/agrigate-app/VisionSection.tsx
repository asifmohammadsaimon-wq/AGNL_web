"use client";

import Image from "next/image";
import { useState } from "react";

import { visionFigures } from "@/lib/agrigate-app-vision";

export function VisionSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="vision-section" aria-labelledby="vision-title">
      <h2 id="vision-title" className="sr-only">
        Purpose and Vision
      </h2>
      <button
        className="vision-button"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
      >
        Purpose & Vision
      </button>
      {isOpen && (
        <p className="vision-copy">Building a smarter, more connected future for farming.</p>
      )}
      <div className="vision-figures" aria-hidden="true">
        {visionFigures.map(({ id, className, person }) => (
          <div key={id} className={`vision-figure ${className}`}>
            <Image
              className="vision-person"
              {...person}
              alt=""
              sizes="10000px"
              style={{ height: "auto", objectFit: "contain" }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
