import React from "react";
import LeadForm from "../LeadForm";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] bg-primary flex items-center justify-center pt-24 pb-16 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20 mb-6 font-medium text-sm">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              India's #1 Online Education Advisory
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight">
              Compare & Enroll in India's Top <span className="text-secondary">Online Degrees</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl leading-relaxed">
              Discover UGC-approved MBA, MCA, BBA, and more from Amity, Jain, LPU, and Manipal. We provide 100% free expert counselling to guide your career.
            </p>
            <div className="flex items-center gap-6 mt-8 text-sm font-medium">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-white">50+</span>
                <span className="text-primary-foreground/70">Top Universities</span>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-white">100k+</span>
                <span className="text-primary-foreground/70">Students Enrolled</span>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-white">100%</span>
                <span className="text-primary-foreground/70">Free Advisory</span>
              </div>
            </div>
          </div>
          <div className="w-full max-w-md mx-auto lg:ml-auto">
            <div className="bg-white rounded-2xl p-8 shadow-2xl relative text-slate-900">
              <div className="absolute -top-4 -right-4 bg-secondary text-primary font-bold px-4 py-2 rounded-lg shadow-lg transform rotate-3">
                Free Counselling
              </div>
              <h2 className="text-2xl font-bold text-primary mb-2">Get Expert Advice</h2>
              <p className="text-muted-foreground mb-6">Find the perfect university for your career goals.</p>
              <LeadForm />
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-900/30 blur-[120px]"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-[120px]"></div>
      </div>
    </section>
  );
}
