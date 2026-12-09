'use client'

import { ArrowRight, MapPin } from 'lucide-react'
import Image from 'next/image'
import FarmerImg from '@/assets/farmer-hero.jpg'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
       
<Image 
  src={FarmerImg} 
  alt="Farmers in the field" 
  className="object-cover" 
  fill 
/>
        <div className="absolute inset-0 bg-black/40" /> {/* dark overlay */}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-white">
            <div className="inline-block bg-green-600/80 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
              Best price fast, fair, and simple
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Bringing Markets to<br />
              <span className="">Farmer’s Doorsteps</span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
              Agrigate helps farmers sell their crops easily and get fair prices without leaving 
              the village. Use our mobile app, send an SMS, or visit a local center. We provide 
              market access, farming advice, and support when you need it.
            </p>

            <p className="text-lg font-medium text-green-200">
              No middlemen. Just honest help for every farmer.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center gap-2 bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
                See Our Services <ArrowRight className="w-5 h-5" />
              </button>
              <button className="flex items-center gap-2 border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-green-700 transition">
                <MapPin className="w-5 h-5" />
                Find Nearest Center
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
