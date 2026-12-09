import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects | Agrigate",
  description: "Explore Agrigate livestock and contract farming projects across Bangladesh.",
};

const projects = [
  {
    title: "Agrigate Farms Limited",
    subtitle: "Breeder & Hatchery Division",
    description:
      "Large-scale breeder capacity and modern hatchery operations delivering premium day-old chicks for growing poultry businesses.",
    image: "/figma/hatchery-card.png",
    href: "/agrigate-farms-limited",
  },
  {
    title: "Ashar Alo Poultry Farming",
    subtitle: "Broiler Contract Farming",
    description:
      "Risk-free broiler farming support — Agrigate provides chicks, feed, medicine, and market linkage so farmers earn stable income.",
    image: "/projects/ashar-alo/farmer-portrait.png",
    href: "/projects/ashar-alo/broiler-farming",
  },
  {
    title: "Ashar Alo Fish Farming",
    subtitle: "Contract Fish Farming",
    description:
      "Grow fish profitably with minimal risk — feed, medicine, specialist guidance, and market support through a simple 4-month cycle.",
    image: "/projects/ashar-alo/fish/farmer-portrait.png",
    href: "/projects/ashar-alo/fish-farming",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="bg-[#F9FAF5] min-h-screen pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1A3224] mb-4">
            Projects
          </h1>
          <p className="text-[#5D6D66] mb-12 max-w-2xl">
            Agrigate runs livestock and contract farming programs that empower
            rural farmers with end-to-end support.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link
                key={project.href}
                href={project.href}
                className="group bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:scale-[1.02] transition-all"
              >
                <div className="relative h-48">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[#5E8B2F] text-sm font-medium mb-1">
                    {project.subtitle}
                  </p>
                  <h2 className="text-lg font-bold text-[#1A3224] mb-2 flex items-center gap-2">
                    {project.title}
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h2>
                  <p className="text-sm text-[#5D6D66] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
