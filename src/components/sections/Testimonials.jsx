import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Senior Marketing Manager",
    company: "Now at HDFC Bank",
    course: "MBA · Amity Online",
    initials: "PS",
    quote:
      "I was working in retail and had no time for a regular MBA. AIMT compared 5 universities for me in a single call and helped me pick the right specialisation. My promotion came within 8 months of finishing.",
    color: "from-rose-400 to-pink-500",
  },
  {
    name: "Rahul Verma",
    role: "Software Engineer",
    company: "Now at Tech Mahindra",
    course: "MCA · Jain Online",
    initials: "RV",
    quote:
      "I was scared online MCA wouldn't be valid for IT jobs. AIMT walked me through every UGC document and even joined my onboarding HR call. Today I'm working at Tech Mahindra — same package as my campus friends.",
    color: "from-indigo-400 to-blue-600",
  },
  {
    name: "Anjali Nair",
    role: "Government Bank PO",
    company: "SBI · Chennai",
    course: "B.Com · LPU Online",
    initials: "AN",
    quote:
      "Coming from a small town, I needed an affordable degree that would qualify me for SBI PO exams. The advisor at AIMT recommended LPU at half the cost of others I was considering — and I cleared SBI PO last year.",
    color: "from-emerald-400 to-teal-600",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-secondary/15 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            Real student stories
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tight leading-tight">
            From confused inboxes to <span className="text-secondary">career upgrades.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-secondary/20" strokeWidth={1.5} />

              <div className="flex items-center gap-1 text-amber-500 mb-5">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <p className="text-base text-slate-700 leading-relaxed mb-7">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} text-white font-bold flex items-center justify-center shadow-md`}
                >
                  {t.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-primary leading-snug">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                  <div className="text-xs text-muted-foreground">{t.company}</div>
                </div>
              </div>

              <div className="mt-4 inline-block text-[11px] font-bold uppercase tracking-widest text-secondary bg-primary px-2.5 py-1 rounded">
                {t.course}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
