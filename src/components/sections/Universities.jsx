import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Star, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const UNIVERSITIES = [
  {
    name: "Amity University Online",
    short: "Amity",
    color: "from-rose-500 to-amber-500",
    rating: 4.6,
    reviews: "2,400+",
    fee: "₹49,750 / sem",
    approvals: ["UGC", "AICTE", "WES"],
    highlight: "350,000+ Alumni Network",
  },
  {
    name: "Jain University Online",
    short: "Jain",
    color: "from-indigo-500 to-purple-600",
    rating: 4.5,
    reviews: "1,800+",
    fee: "₹49,000 / sem",
    approvals: ["UGC", "NAAC A+", "AIU"],
    highlight: "2,000+ Hiring Companies",
  },
  {
    name: "LPU Online",
    short: "LPU",
    color: "from-orange-500 to-red-600",
    rating: 4.7,
    reviews: "3,100+",
    fee: "₹43,750 / sem",
    approvals: ["UGC", "NAAC A+", "WES"],
    highlight: "World-Ranked University",
  },
  {
    name: "Manipal University Online",
    short: "MUJ",
    color: "from-emerald-500 to-teal-600",
    rating: 4.7,
    reviews: "2,860+",
    fee: "₹52,000 / sem",
    approvals: ["UGC", "NAAC A+", "WES"],
    highlight: "75+ Years Of Legacy",
  },
  {
    name: "NMIMS Online",
    short: "NMIMS",
    color: "from-blue-600 to-cyan-600",
    rating: 4.5,
    reviews: "1,420+",
    fee: "₹64,000 / sem",
    approvals: ["UGC", "NAAC A+"],
    highlight: "Top-Tier Mumbai Brand",
  },
  {
    name: "Chandigarh University Online",
    short: "CU",
    color: "from-fuchsia-500 to-pink-600",
    rating: 4.6,
    reviews: "1,950+",
    fee: "₹38,500 / sem",
    approvals: ["UGC", "NAAC A+"],
    highlight: "Most Affordable EMI",
  },
];

function LogoMark({ short, color }) {
  return (
    <div
      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} text-white font-extrabold flex items-center justify-center shadow-md text-lg tracking-tight`}
    >
      {short.slice(0, 3).toUpperCase()}
    </div>
  );
}

export default function Universities({ onOpenForm }) {
  return (
    <section id="universities" className="relative py-24 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-secondary/15 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            Top Online Universities
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tight leading-tight">
            Compare 100+ universities. <span className="text-secondary">Pick the right one.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Side-by-side comparison of accreditations, fees, placements and student reviews — so you don't choose blind.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {UNIVERSITIES.map((u, i) => (
            <motion.div
              key={u.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative bg-white rounded-2xl border border-slate-200 hover:border-secondary/60 hover:shadow-xl transition-all duration-300 p-6 flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <LogoMark short={u.short} color={u.color} />
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-bold text-primary">{u.rating}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {u.reviews} reviews
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-bold text-primary leading-snug mb-1">
                {u.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">{u.highlight}</p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {u.approvals.map((a) => (
                  <span
                    key={a}
                    className="text-[11px] font-semibold uppercase tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md"
                  >
                    {a}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-end justify-between pt-5 border-t border-slate-100">
                <div>
                  <div className="text-[11px] text-muted-foreground uppercase tracking-wide font-medium">
                    Starting at
                  </div>
                  <div className="text-xl font-bold text-primary">{u.fee}</div>
                  <div className="text-[11px] text-emerald-600 font-semibold">
                    No-cost EMI available
                  </div>
                </div>
                <button
                  onClick={onOpenForm}
                  className="text-sm font-bold text-primary group-hover:text-secondary inline-flex items-center gap-1.5 transition-colors"
                >
                  Compare
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4 text-primary" />
            <span>
              <span className="font-semibold text-primary">1,00,000+</span> students compared on AIMT this year
            </span>
          </div>
          <Button
            onClick={onOpenForm}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
          >
            Compare All 100+ Universities
            <CheckCircle2 className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
