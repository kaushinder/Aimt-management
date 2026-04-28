import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Is an online degree from these universities valid?",
    a: "Yes. Every university we partner with is approved by UGC, AICTE or the relevant statutory regulator. By UGC notification, online degrees are legally equivalent to regular on-campus degrees — for jobs, government exams, higher studies and visas.",
  },
  {
    q: "How is AIMT free for students?",
    a: "Universities pay AIMT a transparent partner fee when students enrol through us. You pay the same fee as you would directly with the university — often less, because we negotiate scholarships and EMI plans on your behalf.",
  },
  {
    q: "Can I pay the fee in EMIs?",
    a: "Yes. All partner universities offer no-cost EMIs starting from ₹4,999/month with leading NBFCs and banks. Your AIMT advisor will share the exact options based on your program and university choice.",
  },
  {
    q: "What if I'm working full-time?",
    a: "Online programs are built for working professionals. Live classes happen on weekends or evenings, recordings are always available, and exams are remotely proctored — so you never need to take leave from work.",
  },
  {
    q: "Will employers accept my online degree?",
    a: "Yes. Online degrees from UGC-recognised universities are accepted by all major IT companies (TCS, Infosys, Wipro), banks, MNCs and even government employers. The certificate looks the same as a regular degree.",
  },
  {
    q: "How long does admission take?",
    a: "Most students complete their admission in under 5 days from the first call. Our team handles document verification, university application, fee structure and EMI processing end-to-end.",
  },
  {
    q: "Can I change my university or course later?",
    a: "Universities allow program changes within the first 15 days of admission. Your AIMT advisor stays with you throughout, so if anything is not the right fit, we'll help you switch without losing your fee.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-14"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-secondary/15 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            Frequently asked
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tight leading-tight">
            Honest answers to <span className="text-secondary">honest questions.</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="bg-slate-50 border border-slate-200 rounded-xl px-6 data-[state=open]:bg-white data-[state=open]:border-primary/30 data-[state=open]:shadow-md transition-all"
              >
                <AccordionTrigger className="text-left text-base md:text-lg font-bold text-primary hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
