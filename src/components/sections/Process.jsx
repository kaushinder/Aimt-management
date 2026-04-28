import React from "react";
import { motion } from "framer-motion";
import { Phone, Search, FileCheck2, Trophy } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: Phone,
    title: "Share your goal",
    desc: "Tell us what you want to study, where you are in your career and what you can invest. Takes 60 seconds.",
  },
  {
    n: "02",
    icon: Search,
    title: "Get a personalised shortlist",
    desc: "Your AIMT advisor compares 100+ universities across fees, accreditation, placements and exam patterns and shares the 3 best fits.",
  },
  {
    n: "03",
    icon: FileCheck2,
    title: "Apply & secure admission",
    desc: "We handle the paperwork, fee structure, EMI options and application — you just sign and submit.",
  },
  {
    n: "04",
    icon: Trophy,
    title: "Graduate, get placed",
    desc: "Stay supported through your program with placement cell access, mock interviews and a UGC-recognised degree.",
  },
];

export default function Process({ onOpenForm }) {
  return (
    <section id="process" className="relative py-24 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-secondary/15 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            How it works
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tight leading-tight">
            From confused to enrolled, <span className="text-secondary">in 4 simple steps.</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-[60px] left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-slate-300"
            aria-hidden="true"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative bg-white rounded-2xl p-7 border border-slate-200 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-primary text-secondary flex items-center justify-center shadow-md">
                      <Icon className="w-6 h-6" strokeWidth={2} />
                    </div>
                    <div className="text-5xl font-extrabold text-slate-100 leading-none select-none">
                      {s.n}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-14 text-center">
          <button
            onClick={onOpenForm}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            Start with step one — talk to an advisor
            <Phone className="w-4 h-4 text-secondary" />
          </button>
          <div className="mt-4 text-sm text-muted-foreground">
            No fees. No spam. Counsellor calls back within 24 hours.
          </div>
        </div>
      </div>
    </section>
  );
}
