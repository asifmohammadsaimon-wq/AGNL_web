'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { HomepageHero } from '@/lib/homepage'

export default function Hero({
  title,
  description,
  ctaLabel,
  ctaHref,
  backgroundVideo,
  bottomLeftImage, // field name kept from your JSON; it is rendered at the bottom RIGHT
}: HomepageHero) {
  return (
    <section className="relative min-h-[640px] h-[100svh] max-h-[900px] flex items-start overflow-hidden bg-[#0D401C]">
      {/* Background video: autoplay, muted, looping */}
      <video
        className="absolute inset-0 h-full w-full object-cover object-center"
        src={backgroundVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* Green overlay for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D401C]/75 via-[#0D401C]/45 to-[#5E8B2F]/20" />

      {/* Text content */}
      <div className="relative z-10 page-shell pt-[160px] md:pt-[200px] pb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-[716px] text-white space-y-8"
        >
          <h1 className="text-[40px] md:text-[56px] lg:text-[72px] font-light leading-[1.24] tracking-tight">
            {title}
          </h1>

          <p className="text-base md:text-xl lg:text-2xl text-white leading-[1.5] font-normal">
            {description}
          </p>

          <div className="pt-2">
            <Link
              href={ctaHref}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/20 bg-[#201D1D]/26 px-6 py-4 text-white text-lg font-medium transition-colors duration-300 hover:bg-[#201D1D]/40 focus-visible:bg-[#201D1D]/40 focus-visible:outline-none"
            >
              {/* Clear-glass shine: thin, crisp angled streak (no blur).
                  Sweeps left → right on hover/focus and sweeps back on mouse-out/blur. */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-full w-[10%] -translate-x-full -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-[1100%] group-focus-visible:translate-x-[1100%]"
              />

              <span className="relative">{ctaLabel}</span>

              {/* Arrow hides while hovered/focused and returns on mouse-out/blur */}
              <ArrowRight className="relative h-6 w-6 transition-all duration-500 ease-in-out group-hover:translate-x-4 group-hover:opacity-0 group-focus-visible:translate-x-4 group-focus-visible:opacity-0" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Image card, bottom-right corner, above the video */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 md:bottom-10 z-10">
        <div className="page-shell flex justify-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
            className="hidden md:flex h-[300px] w-[300px] items-center justify-center"
          >
            {/* Fixed 300px slot so the layout never shifts. The map is 285px at rest
                and scales uniformly from its center to 300px (300 / 285 ≈ 1.0526) on hover. */}
            <a
              href="/network-map/index.html"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open our network map in a new tab"
              className="pointer-events-auto relative block h-[285px] w-[285px] origin-center cursor-pointer transition-transform duration-500 ease-in-out hover:scale-[1.0526] focus-visible:scale-[1.0526] focus-visible:outline-none"
            >
              <Image
                src={bottomLeftImage}
                alt="Map of Agrigate's network across Bangladesh"
                fill
                className="object-contain"
                sizes="300px"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}