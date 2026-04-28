import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  HeartHandshake,
  Banknote,
  Briefcase,
  Headphones,
  BookOpenCheck,
} from "lucide-react";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "100% UGC-Approved Universities",
    desc: "We only recommend programs that are fully recognised by UGC, AICTE and applicable regulators — valid for jobs, government exams and higher studies.",
  },
  {
    icon: HeartHandshake,
    title: "Unbiased Expert Counselling",
    desc: "Our counsellors don't push universities for commission. They map your career goal, budget and timeline to the right program.",
  },
  {
    icon: Banknote,
    title: "No-Cost EMI from ₹4,999/mo",
    desc: "Pay your degree fee in flexible monthly EMIs with zero interest — across all 100+ partner universities.",
  },
  {
    icon: Briefcase,
    title: "Placement Assistance",
    desc: "Get access to dedicated placement cells, mock interviews and 2,000+ hiring partners across IT, BFSI, Consulting and EdTech.",
  },
  {
    icon: Headphones,
    title: "End-to-End Support",
    desc: "From admission paperwork to exam scheduling and convocation — your AIMT advisor stays with you for the entire program.",
  },
  {
    icon: BookOpenCheck,
    title: "Same Degree, Same Value",
    desc: "Online degrees from our partners are legally equivalent to regular on-campus degrees — same certificate, same convocation.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 bg-primary overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        <div className="absolute -top-40 left-1/4 w-[40%] h-[40%] rounded-full bg-secondary/5 blur-[120px]" />
        <div className="absolute -bottom-40 right-1/4 w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-secondary/15 text-secondary text-xs font-bold uppercase tracking-widest mb-4">
            Why pick AIMT
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            We work for you, <span className="text-secondary">not the universities.</span>
          </h2>
          <p className="mt-5 text-lg text-white/70">
            Most online-education portals are paid lead aggregators. AIMT is built differently — your career outcome is the only metric we measure.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REASONS.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative bg-white/[0.03] border border-white/10 rounded-2xl p-7 hover:bg-white/[0.06] hover:border-secondary/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                  {r.title}
                </h3>
                <p className="text-sm text-white/65 leading-relaxed">{r.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
