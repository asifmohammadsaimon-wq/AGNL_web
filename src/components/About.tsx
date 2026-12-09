"use client";

import HeroSection from "@/components/CommonHero";
import { Footer } from "@/components/Footer";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <>
   <main className="min-h-screen bg-[#F8FAF0]">
<div className="relative w-full h-64">
  <Image
    src="/bringing.jpg"
    alt="Bringing image"
    fill
    className="object-cover rounded-xl"
  />
</div>
        {/* ✅ Company Intro */}
        <motion.section
          className="py-20 px-6 max-w-6xl mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
         
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <p className="text-lg text-muted-foreground leading-relaxed text-justify">
              <span className="font-semibold text-foreground">
                Agrigate Network Limited
              </span>{" "}
              is a pioneering agri-tech company in Bangladesh, transforming
              agriculture through smarter supply chains, IoT sensor technology,
              and R&D-driven solutions. We connect farmers, markets, retailers,
              and businesses across poultry, cattle, fish, eggs, rice, maize,
              oil, fruits, soybeans, and groceries — ensuring quality and
              bridging the agriculture-business gap. With E-commerce platforms,
              IoT systems, and modern solutions, we provide transparency, expert
              guidance, and traceability systems that boost efficiency and
              profitability.
            </p>
            <motion.img
              src="/farmer-hand.png"
              alt="Farmer hand holding crops - Agrigate Network"
              height={400}
              width={400}
              className="rounded-full mx-auto object-cover  -mt-[200px] z-10"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </motion.section>

        {/* ✅ Mission */}
        <motion.section
          className="py-20 px-6 max-w-6xl mx-auto   my-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-bold text-[#5E8B2F] mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto md:mx-0">
               Our mission is to transform agriculture in Bangladesh by bridging the gap between farmers and markets. We strive to empower farmers with fair prices, reliable supply chains, and access to modern tools and knowledge. By combining technology, partnerships, and sustainable practices, we aim to create an ecosystem where farmers thrive, agribusinesses grow, and communities benefit.
              </p>
            </div>
            <motion.img
              src="/mission.svg"
              alt="Agrigate Mission"
              className="w-56 h-56 mx-auto"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </motion.section>

        {/* ✅ Vision */}
        <motion.section
          className="py-20 px-6 max-w-6xl mx-auto  rounded-3xl my-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <motion.img
              src="/vision.svg"
              alt="Agrigate Vision"
              className="w-56 h-56 mx-auto"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            />
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-bold text-[#5E8B2F] mb-6">
                Our Vision
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto md:mx-0">
               Our vision is to build a smarter, more connected agricultural economy—one that is inclusive, transparent, and future-ready. We see a Bangladesh where farming is not only sustainable but also profitable, where technology reduces risk and increases opportunity, and where every stakeholder in the agricultural value chain benefits from growth, efficiency, and trust.
              </p>
            </div>
          </div>
        </motion.section>

        {/* ✅ What Drives Us */}
        <motion.section
          className="py-20 px-6 max-w-6xl mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-[#5E8B2F] mb-12">
            What Drives Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: "/integrities.png",
                title: "Integrity & Trust",
              },
              {
                icon: "/innovative.png",
                title: "Innovation",
              },
              {
                icon: "/sustainability.png",
                title: "Sustainability",
              },
              {
                icon: "/collaboration.png",
                title: "Collaboration",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
              >
                <Card className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300">
                  <CardContent className="flex flex-col items-center gap-4">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-[100px] h-[100px]"
                    />
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ✅ CTA Section */}
        <motion.section
          className="py-24 px-6 text-center "
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Let’s Revolutionize Agriculture, Together.
          </h2>
     <div className="flex flex-col sm:flex-row justify-center gap-6">
      {/* Primary Button */}
      <Link href="/contact">
        <Button
          className="px-8 py-4 rounded-full font-semibold shadow-md 
                     bg-gradient-to-r from-green-600/80 to-green-700/80 
                     text-white hover:from-green-700 hover:to-green-800 
                     hover:scale-105 transition-all duration-300"
        >
          Partner With Us
        </Button>
      </Link>

      {/* Secondary Button */}
      <Link href="/contact">
        <Button
          variant="outline"
          className="px-8 py-4 rounded-full font-semibold border-2 
                     border-green-700 text-green-700 
                     hover:bg-green-700 hover:text-white 
                     hover:scale-105 transition-all duration-300"
        >
          Join Our Team
        </Button>
      </Link>
    </div>

        </motion.section>
      </main>

    </>
  );
}
