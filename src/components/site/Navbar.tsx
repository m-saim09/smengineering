import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowRight, Facebook, Instagram, MessageSquare } from "lucide-react";
import logoAsset from "@/assets/sme-logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/industries", label: "Industries" },
  { to: "/careers", label: "Careers" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-[var(--navy-deep)] text-white/80 text-xs">
        <div className="container-x flex h-9 items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-[var(--gold)]" /> +92 300 6756910</span>
            <span className="hidden lg:inline text-white/60">ISO 9001:2015 · OHSAS 18001 Certified</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-white/60 text-[11px]">
            <a href="https://www.facebook.com/profile.php?id=100072278118052" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <Facebook className="h-3.5 w-3.5 text-[var(--gold)]" /> Facebook
            </a>
            <a href="https://www.instagram.com/shahidmaqboolengineering/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <Instagram className="h-3.5 w-3.5 text-[var(--gold)]" /> Instagram
            </a>
            <a href="https://wa.me/923006756910" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <MessageSquare className="h-3.5 w-3.5 text-[var(--gold)]" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 transition-all ${scrolled ? "glass-nav shadow-elevated" : "bg-white/0"}`}>
        <div className="container-x flex h-20 items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logoAsset} alt="SME logo" className="h-11 w-11 md:h-12 md:w-12 object-contain" />
            <div className="leading-tight">
              <div className="text-[15px] md:text-[16px] font-extrabold tracking-tight text-[var(--navy-deep)]">SHAHID & MAQBOOL</div>
              <div className="text-[10px] md:text-[11px] font-semibold tracking-[0.18em] text-[var(--steel)]">ENGINEERING SERVICES</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="px-3.5 py-2 text-[13.5px] font-semibold text-[var(--navy-deep)]/80 rounded-md hover:text-[var(--navy-deep)] hover:bg-[var(--surface)] transition-colors"
                activeProps={{ className: "px-3.5 py-2 text-[13.5px] font-bold text-[var(--navy-deep)] rounded-md bg-[var(--surface)]" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 rounded-md bg-[var(--navy-deep)] px-4 py-2.5 text-sm font-semibold text-white shadow-elevated hover:bg-[var(--navy)] transition-colors"
            >
              Request a Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border)] text-[var(--navy-deep)]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-[var(--navy-deep)]/60" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[86%] max-w-sm bg-white shadow-elevated p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <img src={logoAsset} alt="SME" className="h-9 w-9 object-contain" />
                <span className="font-extrabold text-[var(--navy-deep)]">SME</span>
              </div>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="h-11 w-11 inline-flex items-center justify-center rounded-md border border-[var(--border)]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-md text-[15px] font-semibold text-[var(--navy-deep)] hover:bg-[var(--surface)]"
                  activeProps={{ className: "px-3 py-3 rounded-md text-[15px] font-bold text-white bg-[var(--navy-deep)]" }}
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-[var(--navy-deep)] px-4 py-3 text-sm font-semibold text-white"
            >
              Request a Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
