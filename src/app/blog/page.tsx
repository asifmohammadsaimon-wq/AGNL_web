import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import MarketingHero from "@/components/shared/MarketingHero";
import BlogContent from "@/components/blog/BlogContent";
import { blogContent } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Agrigate",
  description:
    "Tips, stories, and news for farmers — partnerships, technology, aquaculture, and field insights from Agrigate Network Limited.",
};

export default function BlogPage() {
  const { hero } = blogContent;

  return (
    <>
      <Header />
      <main className="bg-[#F9FAF5] min-h-screen">
        <MarketingHero
          title={hero.title}
          breadcrumb={hero.breadcrumb}
          bgColor={hero.bgColor}
        />
        <BlogContent content={blogContent} />
      </main>
      <Footer />
    </>
  );
}
