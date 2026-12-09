import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import MarketingHero from "@/components/shared/MarketingHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import ContactMap from "@/components/contact/ContactMap";
import { contactContent } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact Us | Agrigate",
  description:
    "Get in touch with Agrigate Network Limited. Reach out for inquiries about smart farming, poultry projects, and agricultural solutions.",
};

export default function ContactPage() {
  const { hero, info, form, map } = contactContent;

  return (
    <>
      <Header />
      <main className="bg-[#F8FBF1] min-h-screen">
        <MarketingHero
          title={hero.title}
          breadcrumb={hero.breadcrumb}
          bgColor={hero.bgColor}
        />

        {/* One full-width image section: cards + heading + map */}
        <section className="w-full bg-[#F3F7EA] bg-[url('/images/contact-bg.png')] bg-cover bg-center bg-no-repeat">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
            <div className="grid lg:grid-cols-[361px_1fr] gap-6 lg:gap-5 items-stretch">
              <ContactInfo
                heading={info.heading}
                items={info.items}
                hours={info.hours}
              />
              <ContactForm
                heading={form.heading}
                fields={form.fields}
                submitLabel={form.submitLabel}
              />
            </div>

            <div className="mt-12 sm:mt-16">
              <div className="text-center mb-6 sm:mb-8">
                <span className="inline-block text-xs sm:text-sm font-semibold tracking-wider text-[#1A3E29] uppercase bg-[#BDDA74]/40 px-3.5 py-1 rounded-full mb-2">
                  Our Presence
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A3E29]">
                  Agrigate Network Across Bangladesh
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#1A3E29]/70 max-w-2xl mx-auto">
                  Explore our interactive 3D network connecting our Dhaka Head
                  Office with branch offices, CBF, CFF, warehouses, and
                  factories nationwide.
                </p>
              </div>
              <ContactMap
                embedUrl={map.embedUrl}
                title={map.title}
                address={map.address}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
