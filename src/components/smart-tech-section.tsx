import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

export function SmartTechSection() {
  return (
    <section className="py-20 bg-[#F8FAF0]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
         
           <Link
              href="/solutions/farmers"
              className="tinline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-8"
            >
              Solutions for Farmers
            </Link>
          <h2 className="text-3xl md:text-5xl font-medium text-gray-900 mb-6 mt-3">
            Helping Farmers Thrive With <br className="hidden md:block" /> Smart
            Technology
          </h2>
        </div>

        {/* Grid */}
        <div
          className="
            grid gap-6 auto-rows-[200px]
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-6
          "
        >
          {/* CO2 Sensor Pro (Tall Left) */}
          <Card className="overflow-hidden rounded-3xl relative col-span-1 sm:col-span-2 lg:col-span-2 lg:row-span-2">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "linear-gradient(0deg, #5E8B2F 0%, #5E8B2F 100%), url('/co2.jpg')",
                backgroundBlendMode: "overlay, normal",
              }}
            />
            <div className="absolute bottom-6 left-6 text-white z-10">
              <h3 className="text-2xl font-bold mb-2">CO₂ Sensor Pro</h3>
            </div>
          </Card>

          {/* IoT Device */}
          <Card className="overflow-hidden rounded-3xl relative col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-2 bg-[#C1D06D] text-[#0E2207] p-8 flex flex-col justify-center">
            <CardContent className="p-0">
              <div className="w-12 h-12 mb-6 mt-3">
                <Image src="/iot.svg" alt="IoT" width={40} height={40} />
              </div>
              <h3 className="text-xl md:text-2xl font-[600]">
                Smart IoT devices track weather, soil, and crops to help farmers
                decide better
              </h3>
            </CardContent>
          </Card>

          {/* Farmer Card */}
          <Card className="overflow-hidden rounded-3xl relative col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-2">
            <Image
              src="/farmer-card.png"
              alt="Farmer Card"
              fill
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(37, 83, 2, 0) 0%, #255302 100%)",
              }}
            />
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-lg md:text-xl font-[600]">Farmer Card</h3>
            </div>
          </Card>

          {/* Monitoring Water Quality */}
          <Card className="overflow-hidden rounded-3xl relative col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-3 !p-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 h-full">
              <div
                className="relative h-40 sm:h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "linear-gradient(0deg, #5E8B2F 0%, #5E8B2F 100%), url('/monitor.jpg')",
                  backgroundBlendMode: "overlay, normal",
                }}
              />
              <div
                className="relative h-40 sm:h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "linear-gradient(0deg, #5E8B2F 0%, #5E8B2F 100%), url('/water2.jpg')",
                  backgroundBlendMode: "overlay, normal",
                }}
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center text-white px-6 text-center">
              <h3 className="text-lg md:text-xl font-semibold leading-snug mt-10 sm:mt-24">
                Monitoring Smart Water Quality
              </h3>
            </div>
          </Card>

          {/* Explore Circle */}
          <div className="flex items-center justify-center col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-1">
            <div className="w-28 h-28 md:w-32 md:h-32 bg-green-100 rounded-full flex items-center justify-center relative">
              <Image
                src="/explore.png"
                alt="Explore"
                width={184}
                height={184}
                className="w-20 h-20 md:w-32 md:h-32"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
