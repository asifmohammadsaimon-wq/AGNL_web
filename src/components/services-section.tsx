import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function ServicesSection() {
  const cards = [
    {
      title: "Input",
      subtitle: "Feed, and equipment",
      image: "/input-1.png",
    },
    {
      title: "Finance",
      subtitle: "Loans, insurance, and subsidies",
      image: "/finance.png",
    },
    {
      title: "Market linkage",
      subtitle: "Direct selling to buyers",
      image: "/farm-link.png",
    },
  ]

  return (
    <section className="py-20 bg-[#F8FAF0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block  text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Improve farmers access
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Empowering Farmers With Inputs <br /> Finance & Market Access
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {cards.map((card) => (
            <Card key={card.title} className="overflow-hidden rounded-3xl !py-0">
              <div
                className="h-80 relative bg-gray-200"
                style={{
                  backgroundImage: `linear-gradient(0deg, #5E8B2F 0%, #5E8B2F 100%), url('${card.image}')`,
                  backgroundBlendMode: "overlay, normal",
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <div className="absolute inset-0 bg-black/30" /> {/* optional overlay for contrast */}
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{card.title}</h3>
                  <p className="text-[#F5F5F5]">{card.subtitle}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* <div className="text-center">
          <Button className="bg-[#5E8B2F] hover:bg-green-700 text-white px-8 py-3 rounded-full">
            Learn More...
          </Button>
        </div> */}
      </div>
    </section>
  )
}
