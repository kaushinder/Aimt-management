import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CalendarClock, ArrowRight } from "lucide-react";

export default function CTABanner({ onOpenForm }) {
  return (
    <section className="relative py-20 bg-primary overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[40%] h-[120%] bg-secondary/10 blur-[120px] -translate-y-1/4" />
        <div className="absolute bottom-0 right-0 w-[40%] h-[120%] bg-blue-500/10 blur-[120px] translate-y-1/4" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary text-xs font-bold uppercase tracking-widest mb-6">
            <CalendarClock className="w-3.5 h-3.5" />
            Admissions Closing Soon
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            Your <span className="text-secondary">next two years</span> deserve a smarter call.
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10">
            Speak to an AIMT advisor today. Get a personalised university shortlist, fee comparison and EMI plan in under 15 minutes — at zero cost.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={onOpenForm}
              size="lg"
              className="bg-secondary text-primary hover:bg-secondary/90 font-bold text-base px-8 py-6 rounded-xl shadow-xl hover:shadow-2xl"
            >
              Get Free Counselling Now
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
            <a
              href="tel:+919999999999"
              className="text-white/80 hover:text-white font-medium underline-offset-4 hover:underline"
            >
              Or call +91 99999 99999
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-xl mx-auto pt-8 border-t border-white/10">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-secondary">15min</div>
              <div className="text-xs text-white/60 mt-1">First call</div>
            </div>
            <div className="text-center border-x border-white/10">
              <div className="text-2xl md:text-3xl font-bold text-secondary">5 days</div>
              <div className="text-xs text-white/60 mt-1">To enrolment</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-secondary">₹0</div>
              <div className="text-xs text-white/60 mt-1">Counselling fee</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
