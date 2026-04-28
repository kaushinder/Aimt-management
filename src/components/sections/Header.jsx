import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { GraduationCap, Phone } from "lucide-react";

export default function Header({ onOpenForm }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5 text-primary" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <div className="text-white font-bold text-lg tracking-tight">AIMT</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-secondary font-semibold">
                Management
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { href: "#universities", label: "Universities" },
              { href: "#courses", label: "Courses" },
              { href: "#process", label: "How it works" },
              { href: "#faq", label: "FAQ" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-secondary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+919999999999"
              className="hidden lg:flex items-center gap-2 text-sm text-white/80 hover:text-white"
            >
              <Phone className="w-4 h-4 text-secondary" />
              <span className="font-medium">+91 99999 99999</span>
            </a>
            <Button
              onClick={onOpenForm}
              className="bg-secondary text-primary hover:bg-secondary/90 font-bold shadow-md"
            >
              Free Counselling
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
