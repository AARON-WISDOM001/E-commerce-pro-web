"use client";
import Header from "@/app/components/Header";
import Hero from "@/app/components/Hero";
import CategorySection from "@/app/components/CategorySection";
import ZX9SpeakerCallout from "@/app/components/ZX9SpeakerCallout";
import ZX7SpeakerCallout from "@/app/components/ZX7SpeakerCallout";
import YX1Section from "@/app/components/YX1EarphonesCallout";
import BestGear from "@/app/components/BestGear";
import Footer from "@/app/components/Footer";

export default function HomePage() {
  return (
    <main className="bg-[#FAFAFA]">
      {/* Header / Navbar */}
      <Header />

      {/* Hero Section */}
      <section>
        <Hero />
      </section>

      {/* Category Cards Section */}
      <section className="my-20 px-6 lg:px-24">
        <CategorySection />
      </section>

      {/* Featured Product Sections */}
      <section className="px-6 lg:px-24 flex flex-col gap-12">
        <ZX9SpeakerCallout />
        <ZX7SpeakerCallout />
        <YX1Section />
      </section>

      {/* Best Gear Section */}
      <section className="mt-28 px-6 lg:px-24">
        <BestGear />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
