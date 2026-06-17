import { createFileRoute, Link } from "@tanstack/react-router";
import { Factory, Building2, Wrench, Settings, HardHat, Hammer, ArrowRight, CheckCircle2, Truck } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "./about";
import { useReveal } from "@/hooks/use-reveal";
import logoAsset from "@/assets/sme-logo.asset.json";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Engineering Services — Steel Fabrication, Construction & Maintenance | SME" },
      { name: "description", content: "Full-spectrum industrial engineering services: structural steel fabrication, EPC construction, mechanical installation, plant maintenance, shutdowns and engineering consultancy." },
      { property: "og:title", content: "SME Engineering Services" },
      { property: "og:description", content: "Turnkey industrial engineering capabilities." },
      { property: "og:url", content: "/services" },
      { property: "og:image", content: logoAsset.url },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Factory, t: "Structural Steel Fabrication",
    d: "Custom and standard structural steel fabricated in our 18,000 m² facility to AWS D1.1, AISC and ASME standards.",
    benefits: ["Heavy & light structures", "CNC plasma & laser cutting", "Certified welding procedures", "Surface treatment & paint"],
    process: ["Engineering review", "Material procurement", "Fabrication & QA/QC", "Site delivery & erection"] },
  { icon: Building2, t: "Industrial Construction",
    d: "Turnkey EPC for industrial facilities — civil, mechanical, electrical and commissioning under one accountable contract.",
    benefits: ["Single-source delivery", "Integrated project controls", "On-site PM leadership", "Handover with documentation"],
    process: ["Concept & feasibility", "Detailed design", "Construction & install", "Test & commission"] },
  { icon: Wrench, t: "Mechanical Installation",
    d: "Installation of heavy equipment, piping, conveyors, boilers, kilns and rotating machinery by certified mechanical teams.",
    benefits: ["Heavy lift planning", "Alignment & laser surveying", "Piping pre-fab", "Pressure testing"],
    process: ["Site assessment", "Rigging plan", "Installation", "Commissioning support"] },
  { icon: Settings, t: "Plant Maintenance",
    d: "Preventive, predictive and breakdown maintenance contracts that maximise uptime across multi-shift industrial operations.",
    benefits: ["24/7 response", "CMMS planning", "Spares management", "Reliability engineering"],
    process: ["Asset audit", "Maintenance plan", "Execution", "KPI reporting"] },
  { icon: HardHat, t: "Shutdown & Turnaround",
    d: "Specialist planning and execution of plant shutdowns, with rigorous scheduling, manpower mobilisation and zero-incident HSE.",
    benefits: ["Critical path planning", "Mass mobilisation", "Quality holds", "Post-TA reporting"],
    process: ["Scope freeze", "Detailed planning", "Execution", "Start-up support"] },
  { icon: Hammer, t: "Engineering Consultancy",
    d: "Senior engineering advisory — feasibility studies, design reviews, third-party inspection and project management.",
    benefits: ["Independent review", "Cost & schedule control", "Vendor evaluation", "Owner's engineer role"],
    process: ["Brief & scope", "Studies & design", "Recommendations", "Implementation support"] },
];

function ServicesPage() {
  useReveal();
  return (
    <div>
      <Navbar />
      <PageHeader
        eyebrow="Services"
        title={<>End-to-end industrial engineering, <span className="text-gradient-gold">delivered under one roof.</span></>}
        description="Six integrated service lines that scale from a single mechanical install to multi-year EPC programmes — backed by senior engineering leadership and an uncompromising safety culture."
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Services" }]}
      />

      {/* Service overview grid */}
      <section className="py-24">
        <div className="container-x">
          <div className="grid gap-px bg-[var(--border)] rounded-2xl overflow-hidden shadow-elevated md:grid-cols-2 lg:grid-cols-3">
            {services.map(({icon:Icon, t}, i) => (
              <a key={t} href={`#s-${i}`} className="reveal group bg-white p-8 hover:bg-[var(--surface)] transition-colors">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[var(--navy-deep)] text-white group-hover:bg-[var(--electric)] transition-colors">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[var(--navy-deep)]">{t}</h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--navy-deep)] group-hover:gap-2.5 transition-all">Read more <ArrowRight className="h-4 w-4" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed alternating sections */}
      {services.map(({icon:Icon, t, d, benefits, process}, i) => (
        <section id={`s-${i}`} key={t} className={`py-20 ${i % 2 ? "bg-[var(--surface)]" : ""}`}>
          <div className="container-x grid gap-12 lg:grid-cols-2 items-start">
            <div className={`reveal ${i % 2 ? "lg:order-2" : ""}`}>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-md gradient-navy text-white flex items-center justify-center"><Icon className="h-6 w-6" /></div>
                <div className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--electric)]">Service · 0{i+1}</div>
              </div>
              <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-[var(--navy-deep)] tracking-tight">{t}</h2>
              <p className="mt-4 text-[var(--steel)] leading-relaxed">{d}</p>

              <div className="mt-7">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--navy-deep)]">Key benefits</div>
                <ul className="mt-3 grid sm:grid-cols-2 gap-2.5">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm font-semibold text-[var(--navy-deep)]"><CheckCircle2 className="h-5 w-5 text-[var(--electric)] mt-0.5" /> {b}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-[var(--navy-deep)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--navy)]">Request a Quote <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/projects" className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--navy-deep)] hover:bg-[var(--surface)]">Related Projects</Link>
              </div>
            </div>

            <div className={`reveal ${i % 2 ? "lg:order-1" : ""}`}>
              <div className="relative rounded-2xl overflow-hidden bg-white border border-[var(--border)] shadow-elevated">
                <div className="gradient-navy text-white p-6 flex items-center justify-between">
                  <div className="text-sm font-bold tracking-wider uppercase">Our Process</div>
                  <Truck className="h-5 w-5 text-[var(--gold)]" />
                </div>
                <ol className="divide-y divide-[var(--border)]">
                  {process.map((p, idx) => (
                    <li key={p} className="p-5 flex items-start gap-4">
                      <div className="h-8 w-8 shrink-0 rounded-md bg-[var(--surface)] text-[var(--navy-deep)] flex items-center justify-center font-extrabold text-sm">{idx+1}</div>
                      <div>
                        <div className="font-bold text-[var(--navy-deep)]">{p}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand />
      <Footer />
    </div>
  );
}
