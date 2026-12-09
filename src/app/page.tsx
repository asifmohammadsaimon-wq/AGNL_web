"use client";

import { motion } from "framer-motion";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatisticsSection from "@/components/Statistics";
import { AgrigateNetworkModel } from "@/components/NetworkModel";
import { PartnersCarousel } from "@/components/partners-section";
import { Footer } from "@/components/Footer";
import Problem from "@/components/Problem";
import {
  HatcherySection,
  PoultryMonitoringSection,
} from "@/components/home-feature-sections";
import { TechnologySection } from "@/components/home-technology-section";
import { HomeTestimonialsSection } from "@/components/home-testimonials-section";
import { homeSectionsContent } from "@/lib/home-sections";
import { homepageContent } from "@/lib/homepage";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Header />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.8 }}
      >
        <Hero {...homepageContent.hero} />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <StatisticsSection />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <AgrigateNetworkModel {...homepageContent.networkModel} />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Problem />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <TechnologySection {...homepageContent.technology} />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-[#F8FBF2] pt-16 md:pt-[60px]"
      >
        <PoultryMonitoringSection {...homeSectionsContent.poultryMonitoring} />
        <HatcherySection {...homeSectionsContent.hatchery} />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <HomeTestimonialsSection {...homepageContent.testimonials} />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <PartnersCarousel {...homepageContent.partners} />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Footer />
      </motion.div>
    </main>
  );
}
