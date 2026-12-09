'use client'

export default function FarmerEmpowerment() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Improve farmers access
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Empowering Farmers With Inputs,<br />Finance & Market Access
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {/* Input */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg group hover:shadow-xl transition-all duration-300">
            <div className="aspect-[4/3] bg-gradient-to-br from-green-100 to-green-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Input</h3>
                  <p className="text-white/90">Feed, and equipment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Finance */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg group hover:shadow-xl transition-all duration-300">
            <div className="aspect-[4/3] bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Finance</h3>
                  <p className="text-white/90">Loans, insurance, and subsidies</p>
                </div>
              </div>
            </div>
          </div>

          {/* Market Linkage */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg group hover:shadow-xl transition-all duration-300">
            <div className="aspect-[4/3] bg-gradient-to-br from-orange-100 to-orange-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Market linkage</h3>
                  <p className="text-white/90">Direct selling to buyers</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button className="bg-white border-2 border-primary-300 text-primary-700 px-8 py-3 rounded-full font-medium hover:bg-primary-50 transition-all duration-200">
            Learn More...
          </button>
        </div>
      </div>
    </section>
  )
}
