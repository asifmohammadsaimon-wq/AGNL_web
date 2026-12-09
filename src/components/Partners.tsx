
// src/components/Partners.tsx
'use client'

export default function Partners() {
  const partners = [
    { name: "AWS Activate", logo: "/api/placeholder/120/60" },
    { name: "Barikoi", logo: "/api/placeholder/120/60" },
    { name: "NVIDIA Inception", logo: "/api/placeholder/120/60" },
    { name: "Palli Limited", logo: "/api/placeholder/120/60" },
    { name: "Syngenta", logo: "/api/placeholder/120/60" },
    { name: "Babylon", logo: "/api/placeholder/120/60" }
  ]

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Our Partners
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Meet Our<br />Valuable Partners
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-6 flex items-center justify-center aspect-square group hover:bg-gray-100 transition-colors duration-300">
              <div className="text-center">
                <div className="w-16 h-8 bg-gray-300 rounded-lg mb-2 mx-auto"></div>
                <div className="text-xs text-gray-500 font-medium">{partner.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
