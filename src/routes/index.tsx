import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef } from "react";
import {
  ArrowRight, ChevronRight, Factory, HardHat, Wrench, Settings, ShieldCheck, Hammer, Building2,
  Users, Award, Clock4, BadgeCheck, CheckCircle2, Quote, Layers, Flame, Droplets, Wheat, Store, Cpu,
} from "lucide-react";
import logoAsset from "@/assets/sme-logo.asset.json";
import heroImg from "@/assets/hero-industrial.jpg";
import aboutImg from "@/assets/about-team.jpeg";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import ctaBg from "@/assets/cta-bg.jpg";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { useCountUp, useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SME — Industrial Engineering, Steel Fabrication & Construction" },
      { name: "description", content: "Shahid & Maqbool Engineering Services delivers structural steel fabrication, mechanical installation, plant maintenance and turnkey industrial construction with precision and safety." },
      { property: "og:title", content: "SME — Shahid & Maqbool Engineering Services" },
      { property: "og:description", content: "Trusted engineering partner for manufacturing, oil & gas and infrastructure projects." },
      { property: "og:url", content: "/" },
      { property: "og:image", content: logoAsset.url },
      { name: "twitter:image", content: logoAsset.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Shahid & Maqbool Engineering Services",
        alternateName: "SME",
        url: "/",
        logo: logoAsset.url,
        description: "Industrial engineering and construction company.",
        contactPoint: { "@type": "ContactPoint", telephone: "+92-300-1234567", contactType: "Sales" },
      }),
    }],
  }),
  component: HomePage,
});

const services = [
  { icon: Factory, title: "Structural Steel Fabrication", desc: "Precision-engineered structures fabricated to international codes (AWS, AISC, ASME)." },
  { icon: Building2, title: "Industrial Construction", desc: "Turnkey EPC delivery — from civil works to commissioning of complete facilities." },
  { icon: Wrench, title: "Mechanical Installation", desc: "Heavy equipment, piping, conveyors and process machinery installed safely." },
  { icon: Settings, title: "Plant Maintenance", desc: "Preventive, predictive and corrective maintenance to maximise plant uptime." },
  { icon: HardHat, title: "Shutdown Services", desc: "Planned shutdown execution with rigorous scheduling and zero-incident HSE focus." },
  { icon: Hammer, title: "Engineering Consultancy", desc: "Design review, feasibility studies and project management by senior engineers." },
];

const projects = [
  { img: p1, title: "Cement Plant Expansion", sector: "Manufacturing" },
  { img: p2, title: "Refinery Shutdown 2025", sector: "Oil & Gas" },
  { img: p3, title: "Steel Warehouse · 12,000 m²", sector: "Industrial" },
  { img: p4, title: "Power House Mechanical Works", sector: "Energy" },
];

const industries = [
  { icon: Flame, label: "Oil & Gas" }, { icon: Factory, label: "Manufacturing" },
  { icon: Cpu, label: "Power & Energy" }, { icon: Wheat, label: "Cement & Sugar" },
  { icon: Droplets, label: "Water & Utilities" }, { icon: Store, label: "Commercial" },
];

function HomePage() {
  useReveal();
  return (
    <div className="bg-background text-foreground">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="" className="h-full w-full object-cover animate-kenburns" />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy-deep)]/95 via-[var(--navy-deep)]/80 to-[var(--navy-deep)]/40" />
          <div className="absolute inset-0 grid-blueprint opacity-40" />
        </div>
        <div className="container-x relative pt-20 pb-28 md:pt-28 md:pb-40 text-white">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--gold)] mb-6 reveal">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)] animate-pulse-dot" /> Engineering Excellence · Since 2008
          </div>
          <h1 className="reveal max-w-4xl text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight">
            Building <span className="text-gradient-gold">industrial success</span><br />
            with precision and trust.
          </h1>
          <p className="reveal mt-6 max-w-2xl text-lg text-white/80 leading-relaxed">
            From structural steel fabrication to full plant construction, SME delivers turnkey industrial projects for the world's most demanding sectors.
          </p>
          <div className="reveal mt-9 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-[var(--gold)] px-6 py-3.5 text-sm font-bold text-[var(--navy-deep)] shadow-elevated hover:brightness-95">
              Request a Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 backdrop-blur px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
              View Our Projects <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <Stats />
        </div>
      </section>

      <TrustMarquee />

      {/* SERVICES */}
      <section className="py-24 bg-background">
        <div className="container-x">
          <SectionHead eyebrow="What We Do" title="Engineering services for industry-scale ambition." />
          <div className="mt-14 grid gap-px bg-[var(--border)] rounded-2xl overflow-hidden shadow-elevated md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="group reveal bg-white p-8 md:p-10 transition-colors hover:bg-[var(--surface)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[var(--navy-deep)] text-white group-hover:bg-[var(--electric)] transition-colors">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-[var(--navy-deep)]">{title}</h3>
                <p className="mt-3 text-sm text-[var(--steel)] leading-relaxed">{desc}</p>
                <Link to="/services" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--navy-deep)] group-hover:gap-2.5 transition-all">
                  Learn more <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 bg-[var(--surface)]">
        <div className="container-x grid gap-14 lg:grid-cols-2 items-center">
          <div className="reveal relative">
            <div className="absolute -inset-4 gradient-navy rounded-2xl rotate-1" />
            <img src={aboutImg} alt="SME engineering team on-site" className="relative rounded-2xl shadow-elevated w-full h-[460px] object-cover" />
            <div className="absolute -bottom-6 -right-6 bg-[var(--gold)] text-[var(--navy-deep)] rounded-xl p-5 shadow-elevated">
              <div className="text-4xl font-extrabold leading-none">17+</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider">Years in industry</div>
            </div>
          </div>
          <div className="reveal">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--electric)]">About SME</div>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-[var(--navy-deep)] leading-tight tracking-tight">
              A partner trusted by industry leaders.
            </h2>
            <p className="mt-5 text-[var(--steel)] leading-relaxed">
              For nearly two decades, Shahid & Maqbool Engineering Services has executed mission-critical projects for refineries, manufacturing plants and infrastructure clients. Our engineers, fabricators and site teams operate to international codes with an uncompromising safety culture.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {["ISO 9001:2015 Quality","OHSAS 18001 Safety","ASME / AWS Welding","On-time, on-budget delivery"].map((t)=>(
                <li key={t} className="flex items-start gap-2 text-sm font-semibold text-[var(--navy-deep)]"><CheckCircle2 className="h-5 w-5 text-[var(--electric)] mt-0.5" /> {t}</li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <Link to="/about" className="inline-flex items-center gap-2 rounded-md bg-[var(--navy-deep)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--navy)]">
                Discover SME <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--navy-deep)] hover:bg-white">
                Our Capabilities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Featured Projects" title="Delivered to spec. On time. On budget." className="max-w-2xl" />
            <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--navy-deep)] hover:gap-3 transition-all">View all projects <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {projects.map((p, i) => (
              <Link to="/projects" key={i} className="group reveal block overflow-hidden rounded-xl bg-white shadow-elevated">
                <div className="relative overflow-hidden aspect-[4/5]">
                  <img src={p.img} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)] via-[var(--navy-deep)]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--gold)]">{p.sector}</div>
                    <div className="mt-1 text-lg font-bold leading-snug">{p.title}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-24 bg-[var(--navy-deep)] text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-blueprint opacity-30" />
        <div className="container-x relative">
          <SectionHead eyebrow="Industries we serve" title="Engineered for the world's most demanding sectors." invert />
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {industries.map(({ icon: Icon, label }) => (
              <Link to="/industries" key={label} className="reveal group bg-[var(--navy-deep)] p-8 flex flex-col items-center text-center hover:bg-[var(--navy)] transition-colors">
                <Icon className="h-9 w-9 text-[var(--gold)] group-hover:scale-110 transition-transform" />
                <div className="mt-4 text-sm font-bold">{label}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          {[
            { q: "SME delivered our refinery shutdown ahead of schedule with zero LTI. Their planning and execution were world-class.", who: "Project Director, Refinery Operator" },
            { q: "Their structural steel fabrication quality exceeded our European partner's expectations. A truly professional team.", who: "VP Engineering, Manufacturing Group" },
            { q: "We've trusted SME for over a decade across five plants. They deliver consistently and safely.", who: "Plant Head, Cement Major" },
          ].map((t, i) => (
            <figure key={i} className="reveal bg-white rounded-2xl border border-[var(--border)] p-8 shadow-elevated">
              <Quote className="h-8 w-8 text-[var(--gold)]" />
              <blockquote className="mt-4 text-[15px] leading-relaxed text-[var(--navy-deep)]">"{t.q}"</blockquote>
              <figcaption className="mt-6 text-xs font-bold tracking-wider uppercase text-[var(--steel)]">{t.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <img src={ctaBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy-deep)] via-[var(--navy-deep)]/95 to-[var(--navy-deep)]/70" />
        <div className="container-x relative py-20 md:py-28 text-white">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Have a project in mind?<br /><span className="text-gradient-gold">Let's engineer it together.</span>
            </h2>
            <p className="mt-5 text-white/75 max-w-xl">
              Tell us about your facility, timeline and scope. Our senior engineers will respond within 24 hours with a clear proposal.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-[var(--gold)] px-6 py-3.5 text-sm font-bold text-[var(--navy-deep)] shadow-elevated hover:brightness-95">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function SectionHead({ eyebrow, title, className = "", invert = false }: { eyebrow: string; title: string; className?: string; invert?: boolean }) {
  return (
    <div className={`reveal ${className}`}>
      <div className={`text-[11px] font-bold tracking-[0.2em] uppercase ${invert ? "text-[var(--gold)]" : "text-[var(--electric)]"}`}>{eyebrow}</div>
      <h2 className={`mt-3 text-3xl md:text-5xl font-extrabold tracking-tight leading-tight ${invert ? "text-white" : "text-[var(--navy-deep)]"}`}>{title}</h2>
    </div>
  );
}

function Stats() {
  const stats = [
    { v: 250, suffix: "+", label: "Projects Delivered", icon: Layers },
    { v: 17, suffix: "+", label: "Years of Experience", icon: Clock4 },
    { v: 480, suffix: "+", label: "Skilled Engineers", icon: Users },
    { v: 12, suffix: "", label: "Industries Served", icon: Award },
  ];
  return (
    <div className="reveal mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden backdrop-blur">
      {stats.map((s, i) => <StatCard key={i} {...s} />)}
    </div>
  );
}
function StatCard({ v, suffix, label, icon: Icon }: { v: number; suffix: string; label: string; icon: any }) {
  const ref = useRef<HTMLSpanElement>(null);
  useCountUp(ref, v);
  return (
    <div className="bg-[var(--navy-deep)]/60 p-6 md:p-8">
      <Icon className="h-6 w-6 text-[var(--gold)]" />
      <div className="mt-4 flex items-baseline gap-1 text-white">
        <span ref={ref} className="text-4xl md:text-5xl font-extrabold tracking-tight">0</span>
        <span className="text-3xl font-extrabold text-[var(--gold)]">{suffix}</span>
      </div>
      <div className="mt-1 text-xs font-bold uppercase tracking-wider text-white/60">{label}</div>
    </div>
  );
}

function TrustMarquee() {
  const items = ["ISO 9001:2015", "OHSAS 18001", "ASME Certified", "AWS D1.1 Welding", "AISC Standards", "API Compliant", "PEC Registered"];
  return (
    <div className="border-y border-[var(--border)] bg-white overflow-hidden">
      <div className="flex gap-16 py-6 animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((it, i) => (
          <div key={i} className="flex items-center gap-3 text-sm font-bold tracking-wider uppercase text-[var(--steel)]">
            <BadgeCheck className="h-5 w-5 text-[var(--electric)]" /> {it}
          </div>
        ))}
      </div>
    </div>
  );
}
