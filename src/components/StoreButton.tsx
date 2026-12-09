import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function StoreButtons() {
  return (
      
    <div className="flex flex-wrap gap-4">
      {/* Google Play */}
      <Link href="https://play.google.com/store/apps/details?id=com.app.agrigate&hl=en" target="_blank">
        <Button
          className="flex items-center gap-3 px-[32px] py-[25px] rounded-[41px] border border-[#C1D06D] 
                     text-white font-semibold text-base
                     bg-gradient-to-r from-[#679834] to-[#5E8B2F]
                     hover:shadow-lg hover:scale-105 transition-transform duration-300"
        >
          <Image src="/play2.png" alt="Google Play" width={24} height={24} />
          <div className="flex flex-col items-start leading-tight">
            <span className="text-[10px] font-normal">GET IT ON</span>
            <span className="text-sm font-semibold">Google Play</span>
          </div>
        </Button>
      </Link>

      {/* App Store */}
      <Link href="https://apps.apple.com/us/app/agrigate/id6742683798" target="_blank">
        <Button
          className="flex items-center gap-3 px-[32px] py-[25px]  rounded-[41px] border border-[#C1D06D] 
                     text-white font-semibold text-base
                     bg-gradient-to-r from-[#679834] to-[#5E8B2F]
                     hover:shadow-lg hover:scale-105 transition-transform duration-300"
        >
          <Image src="/play.png" alt="App Store" width={24} height={24} />
          <div className="flex flex-col items-start leading-tight">
            <span className="text-[10px] font-normal">Download on the</span>
            <span className="text-sm font-semibold">App Store</span>
          </div>
        </Button>
      </Link>
    </div>
  )
}
