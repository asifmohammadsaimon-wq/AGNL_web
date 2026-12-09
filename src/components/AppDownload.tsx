
// src/components/AppDownload.tsx
'use client'

import { Phone, Mail, MapPin, Download } from 'lucide-react'

export default function AppDownload() {
  return (
    <section className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-32 -translate-y-32"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-48 translate-y-48"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm text-white/80">Phone No:</div>
              <div className="font-semibold">+880 1324741620</div>
              <div className="text-sm text-white/80">Calling Hours: Sat-Thurs, 10am-6pm</div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm text-white/80">Email Address:</div>
              <div className="font-semibold">info@agrigate.asia</div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm text-white/80">Location:</div>
              <div className="font-semibold">House 09, Road 14, Block K,</div>
              <div className="font-semibold">Baridhara Diplomatic Zone, Dhaka-1212</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Download Agrigate App
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Use the Agrigate App to check prices, sell crops, get weather info, and more anytime, anywhere.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-black/30 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-2xl font-medium hover:bg-black/40 transition-all duration-200 flex items-center justify-center gap-3">
                <div className="w-6 h-6 bg-white/20 rounded"></div>
                <span>App Store</span>
              </button>
              <button className="bg-black/30 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-2xl font-medium hover:bg-black/40 transition-all duration-200 flex items-center justify-center gap-3">
                <div className="w-6 h-6 bg-white/20 rounded"></div>
                <span>Google Play</span>
              </button>
            </div>
          </div>

          {/* Phone Mockups */}
          <div className="relative">
            <div className="flex justify-center items-center space-x-6">
              {/* Phone 1 */}
              <div className="bg-gray-900 rounded-3xl p-2 shadow-2xl transform rotate-6 hover:rotate-3 transition-transform duration-300">
                <div className="w-64 h-96 bg-white rounded-2xl relative overflow-hidden">
                  <div className="p-6 text-center">
                    <div className="w-8 h-8 bg-primary-500 rounded-lg mx-auto mb-4"></div>
                    <div className="text-gray-900 font-bold text-lg mb-2">Agrigate</div>
                    <div className="text-gray-600 text-sm mb-8">Connecting farmer to better animal health</div>
                    <div className="bg-primary-500 text-white py-3 rounded-lg font-medium">Next</div>
                  </div>
                </div>
              </div>

              {/* Phone 2 */}
              <div className="bg-gray-900 rounded-3xl p-2 shadow-2xl transform -rotate-6 hover:-rotate-3 transition-transform duration-300">
                <div className="w-64 h-96 bg-white rounded-2xl relative overflow-hidden">
                  <div className="p-4">
                    <div className="text-gray-900 font-semibold mb-4">Hello, Abdul Karim!</div>
                    <div className="space-y-4">
                      <div className="bg-gray-100 rounded-xl p-4">
                        <div className="text-sm text-gray-600">Daily Appointment Consultations</div>
                        <div className="flex items-center space-x-2 mt-2">
                          <div className="w-8 h-8 bg-orange-200 rounded-full"></div>
                          <div className="text-xs">
                            <div className="font-medium">Live vaccination Consultations</div>
                            <div className="text-gray-500">Dr. Robiul Hasan</div>
                          </div>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium mb-2">My Animals</div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="bg-green-100 rounded-lg p-3 text-center">
                            <div className="w-8 h-8 bg-green-300 rounded-full mx-auto mb-1"></div>
                            <div className="text-xs">Cow</div>
                          </div>
                          <div className="bg-blue-100 rounded-lg p-3 text-center">
                            <div className="w-8 h-8 bg-blue-300 rounded-full mx-auto mb-1"></div>
                            <div className="text-xs">Goat</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
