import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Target, Eye, Heart, Shield, Award, Users, Briefcase, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { useReveal } from "@/hooks/use-reveal";
import aboutImg from "@/assets/about-team.jpg";
import logoAsset from "@/assets/sme-logo.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SME — Industrial Engineering Heritage Since 2008" },
      { name: "description", content: "Learn about Shahid & Maqbool Engineering Services — our mission, leadership team, certifications and 17+ years of industrial engineering experience." },
      { property: "og:title", content: "About SME — Engineering Heritage" },
      { property: "og:description", content: "Two decades of trusted industrial engineering delivery." },
      { property: "og:url", content: "/about" },
      { property: "og:image", content: logoAsset.url },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  { icon: Shield, t: "Safety First", d: "Zero-incident culture rooted in OHSAS 18001 standards." },
  { icon: Award, t: "Quality Without Compromise", d: "Every weld, joint and fitting inspected to ASME / AWS codes." },
  { icon: Heart, t: "Integrity", d: "Transparent pricing, honest timelines, lifelong relationships." },
  { icon: Users, t: "Teamwork", d: "480+ engineers and fabricators united by craft." },
];

const timeline = [
  { y: "2008", e: "Founded in Lahore as a structural steel fabricator." },
  { y: "2012", e: "First refinery shutdown contract delivered with zero LTI." },
  { y: "2016", e: "ISO 9001 & OHSAS 18001 certifications achieved." },
  { y: "2019", e: "Expanded to mechanical installation and turnkey EPC." },
  { y: "2022", e: "250th project delivered across 12 industrial sectors." },
  { y: "2025", e: "New fabrication facility · 18,000 m² capacity online." },
];

const leaders = [
  { name: "Shahid Mahmood", role: "Founder & CEO", bio: "30+ years of mechanical engineering leadership across refining and manufacturing." },
  { name: "Maqbool Ahmed", role: "Co-founder & Director Operations", bio: "Civil engineer with deep expertise in heavy industrial construction." },
  { name: "Eng. Tariq Khan", role: "Head of Engineering", bio: "Senior structural engineer, ASME & AWS certified, ex-major EPC." },
  { name: "Eng. Sara Iqbal", role: "HSE & Quality Director", bio: "Leads safety culture, audits, training and quality assurance programmes." },
];

function AboutPage() {
  useReveal();
  return (
    <div>
      <Navbar />
      <PageHeader
        eyebrow="About SME"
        title={<>Two decades of <span className="text-gradient-gold">industrial engineering</span> delivered with discipline.</>}
        description="From a small steel fabrication shop in 2008 to a multi-disciplinary engineering partner trusted by refineries, manufacturers and infrastructure clients across the region."
        breadcrumb={[{ label: "Home", to: "/" }, { label: "About" }]}
      />

      {/* Story */}
      <section className="py-24 bg-background">
        <div className="container-x grid gap-14 lg:grid-cols-2 items-center">
          <div className="reveal">
            <img src={aboutImg} alt="SME team" className="rounded-2xl shadow-elevated w-full h-[480px] object-cover" />
          </div>
          <div className="reveal">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--electric)]">Our Story</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy-deep)] tracking-tight">Built on craft. Driven by trust.</h2>
            <p className="mt-5 text-[var(--steel)] leading-relaxed">
              Shahid & Maqbool Engineering Services was founded in 2008 with a simple mission: bring international-grade engineering discipline to industrial construction in the region. Today, SME executes complex turnkey contracts for refineries, manufacturing plants, power facilities and commercial infrastructure — combining in-house fabrication, mechanical installation expertise and structural engineering under one roof.
            </p>
            <p className="mt-4 text-[var(--steel)] leading-relaxed">
              Every project we deliver reflects our founding principles: uncompromising safety, transparent execution and engineering excellence backed by ASME, AWS and ISO standards.
            </p>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-20 bg-[var(--surface)]">
        <div className="container-x grid md:grid-cols-3 gap-6">
          {[
            { icon: Target, t: "Our Mission", d: "Deliver world-class industrial engineering and construction solutions that empower our clients to operate safely, efficiently and competitively." },
            { icon: Eye, t: "Our Vision", d: "To be the most trusted engineering partner for industrial growth across emerging markets — known for integrity, craftsmanship and innovation." },
            { icon: Briefcase, t: "Our Promise", d: "On-time delivery. On-budget execution. Zero compromise on safety and quality — backed by senior engineering leadership on every project." },
          ].map(({icon:Icon,t,d}) => (
            <div key={t} className="reveal bg-white rounded-2xl p-8 border border-[var(--border)] shadow-elevated">
              <div className="h-12 w-12 rounded-md gradient-navy text-white flex items-center justify-center"><Icon className="h-6 w-6" /></div>
              <h3 className="mt-5 text-xl font-bold text-[var(--navy-deep)]">{t}</h3>
              <p className="mt-3 text-sm text-[var(--steel)] leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto reveal">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--electric)]">Core Values</div>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-[var(--navy-deep)] tracking-tight">The principles that guide every project.</h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({icon:Icon,t,d}) => (
              <div key={t} className="reveal group relative bg-white rounded-xl p-7 border border-[var(--border)] hover:border-[var(--electric)] hover:shadow-elevated transition-all">
                <Icon className="h-9 w-9 text-[var(--electric)]" />
                <h3 className="mt-5 font-bold text-[var(--navy-deep)]">{t}</h3>
                <p className="mt-2 text-sm text-[var(--steel)] leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[var(--navy-deep)] text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-blueprint opacity-30" />
        <div className="container-x relative">
          <div className="max-w-2xl reveal">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--gold)]">Our Journey</div>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight">Milestones that built SME.</h2>
          </div>
          <div className="mt-14 relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/15" />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <div key={t.y} className={`reveal grid md:grid-cols-2 gap-6 items-start ${i % 2 ? "md:rtl" : ""}`}>
                  <div className={`pl-12 md:pl-0 ${i%2 ? "md:pr-12 md:text-right" : "md:pr-12 md:text-right"}`}>
                    <div className="inline-block ltr">
                      <div className="text-3xl font-extrabold text-[var(--gold)]">{t.y}</div>
                      <p className="mt-2 text-white/80 max-w-sm">{t.e}</p>
                    </div>
                  </div>
                  <div className="hidden md:block" />
                  <span className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-2 h-3 w-3 rounded-full bg-[var(--gold)] ring-4 ring-[var(--navy-deep)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto reveal">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--electric)]">Leadership</div>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-[var(--navy-deep)] tracking-tight">Senior engineers on every project.</h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leaders.map((l) => (
              <div key={l.name} className="reveal bg-white rounded-2xl border border-[var(--border)] p-6 hover:shadow-elevated transition-all">
                <div className="h-40 rounded-xl gradient-navy relative overflow-hidden">
                  <div className="absolute inset-0 grid-blueprint opacity-50" />
                  <div className="absolute bottom-3 left-3 text-white font-extrabold text-2xl">{l.name.split(" ").map(n=>n[0]).join("")}</div>
                </div>
                <h3 className="mt-5 font-bold text-[var(--navy-deep)]">{l.name}</h3>
                <div className="text-xs font-semibold tracking-wider uppercase text-[var(--electric)]">{l.role}</div>
                <p className="mt-3 text-sm text-[var(--steel)] leading-relaxed">{l.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications strip */}
      <section className="py-16 bg-[var(--surface)]">
        <div className="container-x">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {["ISO 9001:2015","OHSAS 18001","ASME / AWS Certified","PEC Registered"].map((c)=>(
              <div key={c} className="bg-white rounded-xl p-5 flex items-center gap-3 border border-[var(--border)]">
                <CheckCircle2 className="h-6 w-6 text-[var(--electric)]" />
                <div className="font-bold text-[var(--navy-deep)] text-sm tracking-wide">{c}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <Footer />
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="py-20 bg-[var(--navy-deep)] text-white">
      <div className="container-x flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight">Ready to discuss your next project?</h3>
          <p className="mt-2 text-white/70">Talk to our senior engineering team — response within 24 hours.</p>
        </div>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-[var(--gold)] px-6 py-3.5 text-sm font-bold text-[var(--navy-deep)] hover:brightness-95">
          Get in Touch <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
