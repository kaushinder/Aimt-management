import React from "react";
import { motion } from "framer-motion";
import { Star, Award, Users, GraduationCap } from "lucide-react";

const STATS = [
  { value: "1,00,000+", label: "Students Counselled", icon: Users },
  { value: "100+", label: "Partner Universities", icon: GraduationCap },
  { value: "4.8/5", label: "Google Rating · 2,400+ reviews", icon: Star },
  { value: "12", label: "Years of Education Advisory", icon: Award },
];

const PARTNERS = [
  "TCS",
  "Infosys",
  "Wipro",
  "Accenture",
  "Cognizant",
  "HDFC Bank",
  "ICICI",
  "Deloitte",
  "Capgemini",
  "Tech Mahindra",
];

export default function Stats() {
  return (
    <section className="relative py-20 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-center px-4"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-secondary/15 text-primary mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
                  {s.value}
                </div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1 font-medium">
                  {s.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 pt-10 border-t border-slate-100">
          <div className="text-center mb-6">
            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Where our alumni get hired
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {PARTNERS.map((p) => (
              <div
                key={p}
                className="text-lg md:text-xl font-bold text-slate-400 hover:text-primary transition-colors tracking-tight"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
