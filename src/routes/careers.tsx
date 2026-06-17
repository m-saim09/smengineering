import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle2, Heart, GraduationCap, Shield, TrendingUp } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { useReveal } from "@/hooks/use-reveal";
import logoAsset from "@/assets/sme-logo.asset.json";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at SME — Build the Infrastructure That Powers Industry" },
      { name: "description", content: "Join SME's engineering, fabrication and project teams. Open positions across mechanical, civil, structural, HSE and project management disciplines." },
      { property: "og:title", content: "Careers at SME Engineering" },
      { property: "og:description", content: "Engineering careers with international-grade discipline." },
      { property: "og:url", content: "/careers" },
      { property: "og:image", content: logoAsset.url },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

const openings = [
  { title: "Senior Mechanical Engineer", dept: "Engineering", loc: "Lahore", type: "Full-time" },
  { title: "Structural Steel Design Engineer", dept: "Engineering", loc: "Lahore", type: "Full-time" },
  { title: "Project Manager — EPC", dept: "Project Management", loc: "Karachi", type: "Full-time" },
  { title: "HSE Officer", dept: "HSE & Quality", loc: "Multiple Sites", type: "Full-time" },
  { title: "QA/QC Inspector — Welding", dept: "Quality", loc: "Fabrication Yard", type: "Full-time" },
  { title: "Site Supervisor — Mechanical", dept: "Construction", loc: "Multiple Sites", type: "Contract" },
];
const benefits = [
  { icon: Heart, t: "Health & Family", d: "Comprehensive medical cover for you and your dependents." },
  { icon: GraduationCap, t: "Learning & Certification", d: "Funded ASME, AWS, PMP and HSE certifications." },
  { icon: Shield, t: "Industry-leading HSE", d: "Work on sites with the strictest safety standards." },
  { icon: TrendingUp, t: "Career Progression", d: "Clear engineering ladders and project leadership tracks." },
];

function CareersPage() {
  useReveal();
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <Navbar />
      <PageHeader
        eyebrow="Careers"
        title={<>Build the projects that <span className="text-gradient-gold">power industry.</span></>}
        description="At SME, engineering is a craft. Join 480+ engineers, fabricators and project leaders delivering some of the region's most complex industrial work."
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Careers" }]}
      />

      {/* Culture */}
      <section className="py-24">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
          <div className="reveal">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--electric)]">Our Culture</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy-deep)] tracking-tight">Engineering excellence is a team sport.</h2>
            <p className="mt-5 text-[var(--steel)] leading-relaxed">
              We hire for craft, character and curiosity. Our teams ship complex work on the world's most demanding sites — together. Mentorship, certification and on-the-job learning are part of the contract.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {["Senior engineering mentorship","Funded certifications","International project exposure","Performance bonuses"].map((t)=>(
                <li key={t} className="flex items-start gap-2 text-sm font-semibold text-[var(--navy-deep)]"><CheckCircle2 className="h-5 w-5 text-[var(--electric)] mt-0.5" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="reveal grid grid-cols-2 gap-4">
            {benefits.map(({icon:Icon,t,d})=>(
              <div key={t} className="bg-white rounded-xl border border-[var(--border)] p-5 hover:shadow-elevated transition-all">
                <Icon className="h-7 w-7 text-[var(--electric)]" />
                <div className="mt-3 font-bold text-[var(--navy-deep)] text-sm">{t}</div>
                <p className="mt-1.5 text-xs text-[var(--steel)] leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions */}
      <section className="py-20 bg-[var(--surface)]">
        <div className="container-x">
          <div className="max-w-2xl reveal">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--electric)]">Open Positions</div>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-[var(--navy-deep)] tracking-tight">Currently hiring.</h2>
          </div>
          <div className="mt-10 bg-white rounded-2xl border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden shadow-elevated">
            {openings.map((o) => (
              <div key={o.title} className="p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-4 hover:bg-[var(--surface)] transition-colors">
                <div className="flex-1">
                  <div className="text-xs font-bold tracking-wider uppercase text-[var(--electric)]">{o.dept}</div>
                  <h3 className="mt-1 text-lg font-bold text-[var(--navy-deep)]">{o.title}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[var(--steel)] font-semibold">
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {o.loc}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {o.type}</span>
                  </div>
                </div>
                <a href="#apply" className="inline-flex items-center gap-2 rounded-md bg-[var(--navy-deep)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--navy)]">
                  Apply <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="py-24">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-start">
          <div className="reveal">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--electric)]">Apply</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy-deep)] tracking-tight">Send us your CV.</h2>
            <p className="mt-4 text-[var(--steel)] leading-relaxed max-w-md">
              Don't see a perfect match? We welcome strong engineers and project professionals year-round. Submit your details and we'll be in touch.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm">
              <Briefcase className="h-5 w-5 text-[var(--electric)]" />
              <span className="font-semibold text-[var(--navy-deep)]">careers@smeengineering.com</span>
            </div>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="reveal bg-white rounded-2xl border border-[var(--border)] p-6 md:p-8 shadow-elevated grid gap-4"
          >
            {submitted ? (
              <div className="text-center py-10">
                <CheckCircle2 className="h-12 w-12 text-[var(--electric)] mx-auto" />
                <h3 className="mt-4 text-xl font-bold text-[var(--navy-deep)]">Application received</h3>
                <p className="mt-2 text-sm text-[var(--steel)]">Our HR team will review your details and respond within 5 business days.</p>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full name" name="name" />
                  <Field label="Email" name="email" type="email" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Phone" name="phone" />
                  <Field label="Position of interest" name="role" />
                </div>
                <Field label="Years of experience" name="years" />
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[var(--navy-deep)]">Cover note</label>
                  <textarea name="note" rows={4} className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--electric)]/40" />
                </div>
                <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[var(--navy-deep)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--navy)]">
                  Submit application <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-bold uppercase tracking-wider text-[var(--navy-deep)]">{label}</label>
      <input id={name} name={name} type={type} required className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--electric)]/40" />
    </div>
  );
}
