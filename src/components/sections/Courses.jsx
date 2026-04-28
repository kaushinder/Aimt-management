import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Code2,
  TrendingUp,
  PenTool,
  Database,
  ScrollText,
  GraduationCap,
  Microscope,
  ArrowUpRight,
} from "lucide-react";

const COURSES = [
  {
    name: "Online MBA",
    level: "Master's Degree",
    duration: "2 Years",
    icon: Briefcase,
    color: "bg-indigo-50 text-indigo-700 border-indigo-200",
    accent: "bg-indigo-600",
    specs: ["Marketing", "Finance", "HR", "Analytics", "+12"],
    starting: "₹49,750/sem",
    popular: true,
  },
  {
    name: "Online MCA",
    level: "Master's Degree",
    duration: "2 Years",
    icon: Code2,
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    accent: "bg-emerald-600",
    specs: ["AI/ML", "Cloud", "Cybersecurity", "Full-Stack"],
    starting: "₹38,500/sem",
  },
  {
    name: "Online BBA",
    level: "Bachelor's Degree",
    duration: "3 Years",
    icon: TrendingUp,
    color: "bg-rose-50 text-rose-700 border-rose-200",
    accent: "bg-rose-600",
    specs: ["Digital Marketing", "Finance", "Entrepreneurship"],
    starting: "₹26,500/sem",
  },
  {
    name: "Online BCA",
    level: "Bachelor's Degree",
    duration: "3 Years",
    icon: Database,
    color: "bg-sky-50 text-sky-700 border-sky-200",
    accent: "bg-sky-600",
    specs: ["Cloud Computing", "Data Science", "App Dev"],
    starting: "₹22,000/sem",
  },
  {
    name: "Online M.Com",
    level: "Master's Degree",
    duration: "2 Years",
    icon: ScrollText,
    color: "bg-amber-50 text-amber-700 border-amber-200",
    accent: "bg-amber-600",
    specs: ["Accounting & Finance", "Banking", "Taxation"],
    starting: "₹19,500/sem",
  },
  {
    name: "Online MA",
    level: "Master's Degree",
    duration: "2 Years",
    icon: PenTool,
    color: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
    accent: "bg-fuchsia-600",
    specs: ["English", "Psychology", "Public Policy", "JMC"],
    starting: "₹18,000/sem",
  },
  {
    name: "Online B.Com",
    level: "Bachelor's Degree",
    duration: "3 Years",
    icon: GraduationCap,
    color: "bg-teal-50 text-teal-700 border-teal-200",
    accent: "bg-teal-600",
    specs: ["General", "Honours", "Finance & Accounting"],
    starting: "₹16,500/sem",
  },
  {
    name: "Online M.Sc",
    level: "Master's Degree",
    duration: "2 Years",
    icon: Microscope,
    color: "bg-violet-50 text-violet-700 border-violet-200",
    accent: "bg-violet-600",
    specs: ["Data Science", "AI", "Maths", "Statistics"],
    starting: "₹34,000/sem",
  },
];

export default function Courses({ onOpenForm }) {
  return (
    <section id="courses" className="relative py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-secondary/15 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            Programs we advise on
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tight leading-tight">
            UGC-approved degrees, <span className="text-secondary">equivalent to campus.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Every program below carries the same legal recognition as a regular on-campus degree — for jobs, government exams, higher studies and visas.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COURSES.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.button
                key={c.name}
                onClick={onOpenForm}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="group relative text-left bg-white rounded-2xl border border-slate-200 hover:border-primary hover:shadow-2xl transition-all duration-300 p-6 overflow-hidden"
              >
                {c.popular && (
                  <div className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider bg-secondary text-primary px-2 py-1 rounded">
                    Most Popular
                  </div>
                )}
                <div
                  className={`absolute -bottom-12 -right-12 w-32 h-32 ${c.accent} opacity-[0.06] rounded-full group-hover:scale-125 transition-transform duration-500`}
                />
                <div
                  className={`w-12 h-12 rounded-xl border ${c.color} flex items-center justify-center mb-5`}
                >
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                  {c.level} · {c.duration}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{c.name}</h3>
                <div className="flex flex-wrap gap-1.5 mb-5 min-h-[44px]">
                  {c.specs.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] font-medium text-muted-foreground bg-slate-50 border border-slate-200 px-2 py-0.5 rounded"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      Starting
                    </div>
                    <div className="font-bold text-primary">{c.starting}</div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-secondary group-hover:rotate-12 transition-all" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
