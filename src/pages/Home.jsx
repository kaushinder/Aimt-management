import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Universities from "@/components/sections/Universities";
import Courses from "@/components/sections/Courses";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Process from "@/components/sections/Process";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import CTABanner from "@/components/sections/CTABanner";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/sections/Footer";
import LeadModal from "@/components/LeadModal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(true);

  const openForm = () => setModalOpen(true);

  const handleOpenChange = (next) => {
    setModalOpen(next);
  };

  return (
    <div id="top" className="min-h-screen bg-white">
      <Header onOpenForm={openForm} />

      <main>
        <Hero />
        <Stats />
        <Universities onOpenForm={openForm} />
        <Courses onOpenForm={openForm} />
        <WhyChooseUs />
        <Process onOpenForm={openForm} />
        <Testimonials />
        <CTABanner onOpenForm={openForm} />
        <FAQ />
      </main>

      <Footer />

      {/* Mobile sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-2xl">
        <div className="flex gap-2">
          <a
            href="tel:+919999999999"
            className="flex items-center justify-center w-12 rounded-lg bg-primary text-white"
            aria-label="Call AIMT"
          >
            <Phone className="w-5 h-5 text-secondary" />
          </a>
          <Button
            onClick={openForm}
            className="flex-1 bg-secondary text-primary hover:bg-secondary/90 font-bold py-6 text-base"
          >
            Get Free Counselling
          </Button>
        </div>
      </div>

      <LeadModal open={modalOpen} onOpenChange={handleOpenChange} />
    </div>
  );
}
