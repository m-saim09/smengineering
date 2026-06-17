import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter, ArrowRight } from "lucide-react";
import logoAsset from "@/assets/sme-logo.png";
export function Footer() {
  return (
    <footer className="relative bg-[var(--navy-deep)] text-white/80 mt-24">
      <div className="grid-blueprint absolute inset-0 opacity-30 pointer-events-none" />
      <div className="container-x relative py-16 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <img src={logoAsset} alt="SME" className="h-12 w-12 object-contain" />
            <div>
              <div className="text-white font-extrabold tracking-tight">SHAHID & MAQBOOL</div>
              <div className="text-[11px] font-semibold tracking-[0.18em] text-white/60">ENGINEERING SERVICES</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-white/65 max-w-sm leading-relaxed">
            A trusted partner for industrial engineering, structural steel fabrication and turnkey construction across manufacturing, energy and infrastructure sectors.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[Linkedin, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-white/10 hover:bg-white/5 hover:border-[var(--gold)]/40 transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-white text-sm font-bold tracking-wider uppercase mb-4">Company</h4>
          <ul className="space-y-2.5 text-sm">
            {[["About","/about"],["Services","/services"],["Projects","/projects"],["Industries","/industries"]].map(([l,h]) => (
              <li key={h}><Link to={h} className="hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-white text-sm font-bold tracking-wider uppercase mb-4">Resources</h4>
          <ul className="space-y-2.5 text-sm">
            {[["Careers","/careers"],["Blog & Insights","/blog"],["Contact","/contact"],["HSE Policy","/about"]].map(([l,h]) => (
              <li key={h}><Link to={h} className="hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-white text-sm font-bold tracking-wider uppercase mb-4">Get in touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5"><MapPin className="h-4 w-4 text-[var(--gold)] mt-0.5" /> Industrial Estate, Lahore, Pakistan</li>
            <li className="flex gap-2.5"><Phone className="h-4 w-4 text-[var(--gold)] mt-0.5" /> +92 300 1234567</li>
            <li className="flex gap-2.5"><Mail className="h-4 w-4 text-[var(--gold)] mt-0.5" /> info@smeengineering.com</li>
          </ul>
          <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-[var(--gold)] text-sm font-semibold hover:gap-3 transition-all">
            Start a project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Shahid & Maqbool Engineering Services. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">HSE Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
