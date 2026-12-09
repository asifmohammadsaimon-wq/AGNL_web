import { Button } from "@/components/ui/button"
import Image from "next/image"
import { StoreButtons } from "./StoreButton"

export function AppSection() {
  return (
    <section className=" relative">
      {/* Blurred Gradient Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(
            270deg, 
            rgba(37, 83, 2, 0) 13.96%, 
            rgba(37, 83, 2, 0.47) 86.25%
          ), url('/app-bg.png')`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          filter: "blur(6px)",
        }}
      />

      {/* Overlay to darken for better contrast */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-[48px] font-semibold text-white mb-6">
              Download Agrigate App
            </h2>

            <p className="text-[18px] text-[#F5F5F5] mb-8">
              Use the Agrigate App to check prices, sell crops, get weather info, and more anytime, anywhere.
            </p>
<StoreButtons/>
         
          </div>

          <div className="relative">
            <div
              className="w-full h-[700px] bg-cover bg-center rounded-3xl"
              style={{ backgroundImage: "url('/app-mock.png')" }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
