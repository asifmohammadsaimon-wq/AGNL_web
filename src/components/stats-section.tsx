import { Card, CardContent } from "@/components/ui/card"

export function StatsSection() {
  const stats = [
    {
      icon: "👨‍🌾",
      number: "15000+",
      label: "Farmers Onboarded",
    },
    {
      icon: "🌾",
      number: "1000+",
      label: "Input Sellers Onboarded",
    },
    {
      icon: "☂️",
      number: "1000+",
      label: "Insurance Provided",
    },
    {
      icon: "🐄",
      number: "5000+",
      label: "Livestock Farmers Onboarded",
    },
    {
      icon: "🏛️",
      number: "3000+",
      label: "Bank Accounts Opening",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <Card className="rounded-3xl p-8 bg-white shadow-lg">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-green-600">{stat.icon}</span>
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
