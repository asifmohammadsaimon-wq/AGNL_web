import { Calendar, User, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Header from "@/components/Header"
import { Footer } from "@/components/Footer"
import Link from "next/link"

const blogPosts = [
  {
    id: 1,
    title: "Women in Agriculture: Voices from the Field",
    excerpt: "Empowering women farmers through community programs and agricultural training.",
    image: "/women.png",
    date: "May 28, 2025",
    author: "Admin",
    category: "Community Impact",
  },
  {
    id: 2,
    title: "Employee Development Program: Growing From Within...",
    excerpt: "Investing in our team's growth to better serve the farming community.",
    image: "/team (2).png",
    date: "May 28, 2025",
    author: "Admin",
    category: "Employee Engagement",
  },
  {
    id: 3,
    title: "Modern Aquaculture: Boosting Income Through Fish Farming",
    excerpt: "Sustainable fish farming techniques that increase farmer income and food security.",
    image: "/fishing.png",
    date: "May 28, 2025",
    author: "Admin",
    category: "Livelihoods",
  },
]

const categories = ["Agreement", "Employee Engagement", "Livelihoods", "Technology", "Maize", "Climate Change"]

const recentPosts = [
  {
    title: "Empowering Farmers Through Field Training Programs",
    date: "May 18, 2022",
    image: "/farmer-training-field-education.png",
  },
  {
    title: "Retail Hubs Driving Local Agri-Economy",
    date: "May 16, 2022",
    image: "/agricultural-retail-market-local-economy.png",
  },
  {
    title: "A Tale of Maize Farming in Bangladesh",
    date: "May 14, 2022",
    image: "/bangladesh-maize-farming-success-story.png",
  },
]

export default function BlogImpact() {
  return (
    <>
      <div className="min-h-screen bg-[#F8FAF0]">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <div className="inline-block rounded-lg p-8 bg-gray-50/50">
              <p className="text-sm text-muted-foreground mb-2">Blog & Article</p>
              <h1 className="text-4xl md:text-5xl font-bold text-balance">
                Tips, Stories &<br />
                News for Farmers
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="group hover:shadow-lg shadow-none bg-transparent border-0   transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full rounded-lg h-64 object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
                      {post.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 right-4">
                    <div className="bg-[#C1D06D] text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-balance group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/blog">
            <Button
              variant="outline"
              className="px-[16px] text-[18px] py-[24px] rounded-[50px] border-2 border-[#5E8B2F] hover:bg-primary hover:text-primary-foreground hover:border-primary text-[#5E8B2F] transition-colors bg-transparent"
            >
              View All Blogs
            </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
