
// src/components/SmartTechnology.tsx
'use client'

export default function SmartTechnology() {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Solution for farmers
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Helping Farmers Thrive With<br />Smart Technology
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* CO2 Sensor Pro */}
          <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-3xl p-8 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-white rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4">CO₂ Sensor Pro</h3>
              <div className="aspect-square bg-white/10 rounded-2xl mb-6 flex items-center justify-center backdrop-blur-sm">
                <div className="w-24 h-32 bg-white/20 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-white/10 rounded-full"></div>
          </div>

          {/* Smart IoT Devices */}
          <div className="bg-gradient-to-br from-yellow-400 to-green-500 rounded-3xl p-8 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center mb-6 font-bold text-sm">
                IoT
              </div>
              <h3 className="text-2xl font-bold mb-4">Smart IoT devices track weather, soil, and crops to help farmers decide better</h3>
            </div>
            <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/10 rounded-2xl"></div>
          </div>

          {/* Farmer Card */}
          <div className="bg-gradient-to-br from-blue-400 to-green-400 rounded-3xl p-8 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6">Farmer Card</h3>
              <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
                <div className="w-full h-32 bg-white/20 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/30 rounded-lg mb-2 mx-auto"></div>
                    <div className="text-xs opacity-80">Farmer ID Card</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Water Quality Monitoring */}
          <div className="md:col-span-2 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl p-8 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6">Monitoring Smart Water Quality</h3>
                <div className="w-32 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <div className="w-16 h-12 bg-white/30 rounded-lg"></div>
                </div>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <div className="w-full h-40 bg-white/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white/30 rounded-full mb-2 mx-auto"></div>
                    <div className="text-xs opacity-80">Water Quality Device</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Farmer Services */}
          <div className="bg-gradient-to-br from-green-300 to-green-500 rounded-3xl p-8 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <div className="relative z-10">
              <div className="w-24 h-24 border-4 border-white/30 rounded-full flex items-center justify-center mb-6 mx-auto">
                <div className="text-center">
                  <div className="text-sm font-bold">Farmer</div>
                  <div className="text-xs opacity-80">Services</div>
                </div>
              </div>
            </div>
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-white/10 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
