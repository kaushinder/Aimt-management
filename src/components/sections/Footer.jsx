import React from "react";
import { GraduationCap, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const COL_COURSES = [
  "Online MBA",
  "Online MCA",
  "Online BBA",
  "Online BCA",
  "Online B.Com",
  "Online M.Com",
  "Online MA",
  "Online M.Sc",
];

const COL_UNIVERSITIES = [
  "Amity University",
  "Jain University",
  "LPU Online",
  "Manipal University",
  "NMIMS Online",
  "Chandigarh University",
  "DY Patil Online",
];

const COL_COMPANY = [
  "About AIMT",
  "Our Counsellors",
  "Success Stories",
  "Press & Media",
  "Careers",
  "Contact Us",
];

const COL_LEGAL = [
  "Terms of Service",
  "Privacy Policy",
  "Refund Policy",
  "Disclaimer",
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center shadow-md">
                <GraduationCap className="w-5 h-5 text-primary" strokeWidth={2.5} />
              </div>
              <div className="leading-tight">
                <div className="text-white font-bold text-xl tracking-tight">AIMT</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-secondary font-semibold">
                  Management
                </div>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-6 max-w-xs">
              India's trusted online education advisory. We help working professionals and students enrol in UGC-approved degrees from top universities — at zero counselling fee.
            </p>

            <div className="space-y-3 text-sm">
              <a href="tel:+919999999999" className="flex items-center gap-3 text-white/70 hover:text-secondary transition-colors">
                <Phone className="w-4 h-4 text-secondary" />
                +91 99999 99999
              </a>
              <a href="mailto:hello@aimtmanagement.in" className="flex items-center gap-3 text-white/70 hover:text-secondary transition-colors">
                <Mail className="w-4 h-4 text-secondary" />
                hello@aimtmanagement.in
              </a>
              <div className="flex items-start gap-3 text-white/70">
                <MapPin className="w-4 h-4 text-secondary mt-0.5" />
                <span>3rd Floor, Tower B, Cyber Greens, Sector 44, Gurugram, Haryana 122002</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social link"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-secondary hover:text-primary text-white/70 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterCol title="Popular Courses" links={COL_COURSES} />
          </div>
          <div className="lg:col-span-2">
            <FooterCol title="Universities" links={COL_UNIVERSITIES} />
          </div>
          <div className="lg:col-span-2">
            <FooterCol title="Company" links={COL_COMPANY} />
          </div>
          <div className="lg:col-span-2">
            <FooterCol title="Legal" links={COL_LEGAL} />
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <div>
            © {new Date().getFullYear()} AIMT Management. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>UGC · AICTE Recognised Partners</span>
            <span className="hidden md:inline">Made in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <div className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
        {title}
      </div>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l}>
            <a
              href="#"
              className="text-sm text-white/60 hover:text-secondary transition-colors"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
