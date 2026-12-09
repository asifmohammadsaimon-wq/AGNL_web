"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface HeroSectionProps {
  title: string;
  breadcrumb: string[];
  bgImage?: string;
  gradient?: string;
  overlay?: string;
}

export default function HeroSection({
  title,
  breadcrumb,
  bgImage = "/default.jpg",
  gradient = "from-green-600 to-green-800",
  overlay = "bg-black/40",
}: HeroSectionProps) {
  return (
    <section
      className={`relative bg-gradient-to-r ${gradient} text-white py-20 bg-center bg-cover`}
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      {/* Overlay */}
      <div className={`absolute inset-0 ${overlay}`}></div>

      <div className="relative container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>

        {/* Breadcrumb */}
        <div className="flex items-center justify-center space-x-2 text-green-200">
          {breadcrumb.map((item, index) => (
            <span key={index} className="flex items-center space-x-2">
              {index === 0 && item === "Home" ? (
                <Link href="/" className="hover:text-white transition-colors">
                  {item}
                </Link>
              ) : (
                <span>{item}</span>
              )}
              {index < breadcrumb.length - 1 && (
                <ChevronRight className="w-4 h-4 inline-block" />
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
