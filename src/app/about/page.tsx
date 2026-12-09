import About from "@/components/About";
import HeroSection from "@/components/CommonHero";
import { Footer } from "@/components/Footer";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

// ✅ SEO Metadata
export const metadata = {
  title: "About Us | Agrigate Network Limited",
  description:
    "Learn about Agrigate Network Limited – Bangladesh’s pioneering agri-tech company revolutionizing farming with IoT, supply chain innovation, and sustainable practices.",
  keywords:
    "Agriculture Bangladesh, AgriTech, Farming Innovation, Agrigate Network, Supply Chain, IoT Agriculture, Sustainability",
  openGraph: {
    title: "About | Agrigate Network Limited",
    description:
      "We empower farmers and transform agriculture in Bangladesh through innovation, sustainability, and modern solutions.",
    url: "https://your-domain.com/about",
    siteName: "Agrigate Network",
    images: [
      {
        url: "/team.png",
        width: 1200,
        height: 630,
        alt: "Agrigate Team",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Agrigate Network Limited",
    description:
      "We empower farmers and transform agriculture in Bangladesh through innovation, sustainability, and modern solutions.",
    images: ["/team.png"],
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <HeroSection
        title="About Us"
        breadcrumb={["Home", "About"]}
        bgImage="/team.png"
        gradient="from-green-600 to-green-800"
        overlay="bg-black/50"
      />
      <main className="min-h-screen bg-[#F8FAF0]">
        <About />
        {/* ...same content as before */}
      </main>
      <Footer />
    </>
  );
}
