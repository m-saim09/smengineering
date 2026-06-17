import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame, Factory, Building2, Cpu, Wheat, ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "./about";
import { useReveal } from "@/hooks/use-reveal";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import logoAsset from "@/assets/sme-logo.asset.json";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries Served — Oil & Gas, Manufacturing, Energy | SME" },
      { name: "description", content: "SME serves oil & gas, manufacturing, energy, infrastructure and commercial sectors with specialist industrial engineering and construction expertise." },
      { property: "og:title", content: "Industries Served by SME" },
      { property: "og:description", content: "Sector-specific engineering for industry leaders." },
      { property: "og:url", content: "/industries" },
      { property: "og:image", content: logoAsset.url },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: IndustriesPage,
});

const industries = [
  { icon: Flame, name: "Oil & Gas", img: p2,
    desc: "Refineries, petrochemical plants and pipeline infrastructure — turnarounds, mechanical installation and structural fabrication to API and ASME standards.",
    deliverables: ["Refinery shutdowns & turnarounds", "Pipe rack fabrication & erection", "Heavy mechanical equipment install", "Process piping pre-fab"] },
  { icon: Factory, name: "Manufacturing", img: p1,
    desc: "Cement, sugar, textile and FMCG plants — capacity expansions, line modernisation and long-term maintenance contracts that keep production running.",
    deliverables: ["Plant expansions", "Equipment retrofits", "Preventive maintenance contracts", "24/7 breakdown response"] },
  { icon: Cpu, name: "Power & Energy", img: p4,
    desc: "Thermal, combined-cycle and renewable energy facilities — boiler installation, structural steel, BoP mechanical works and shutdown support.",
    deliverables: ["Boiler & turbine install", "BoP mechanical works", "Steel structures & platforms", "Outage planning & execution"] },
  { icon: Building2, name: "Infrastructure & Commercial", img: p3,
    desc: "Warehouses, distribution centres, industrial parks and commercial structures fabricated and erected as turnkey contracts.",
    deliverables: ["Pre-engineered buildings", "Heavy structural steel", "Cladding & roofing", "Civil & MEP coordination"] },
  { icon: Wheat, name: "Industrial Plants", img: p5,
    desc: "Process plants for chemicals, food & beverage, and heavy industry — engineered, fabricated and commissioned under accountable single-contract delivery.",
    deliverables: ["Process equipment install", "Tanks & vessels", "Conveyor systems", "Commissioning support"] },
];

function IndustriesPage() {
  useReveal();
  return (
    <div>
      <Navbar />
      <PageHeader
        eyebrow="Industries"
        title={<>Sector expertise. <span className="text-gradient-gold">Engineered depth.</span></>}
        description="Decades of focused experience across the industries that build economies — from refineries and power plants to manufacturing campuses and commercial infrastructure."
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Industries" }]}
      />

      {industries.map((ind, i) => (
        <section key={ind.name} className={`py-20 ${i % 2 ? "bg-[var(--surface)]" : ""}`}>
          <div className="container-x grid gap-12 lg:grid-cols-2 items-center">
            <div className={`reveal ${i % 2 ? "lg:order-2" : ""}`}>
              <img src={ind.img} alt={ind.name} className="rounded-2xl shadow-elevated w-full h-[420px] object-cover" />
            </div>
            <div className={`reveal ${i % 2 ? "lg:order-1" : ""}`}>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-md gradient-navy text-white flex items-center justify-center"><ind.icon className="h-6 w-6" /></div>
                <div className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--electric)]">Industry · 0{i+1}</div>
              </div>
              <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-[var(--navy-deep)] tracking-tight">{ind.name}</h2>
              <p className="mt-4 text-[var(--steel)] leading-relaxed">{ind.desc}</p>
              <div className="mt-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--navy-deep)]">What we deliver</div>
                <ul className="mt-3 grid sm:grid-cols-2 gap-2.5">
                  {ind.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm font-semibold text-[var(--navy-deep)]"><CheckCircle2 className="h-5 w-5 text-[var(--electric)] mt-0.5" /> {d}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-[var(--navy-deep)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--navy)]">Discuss your project <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/projects" className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--navy-deep)] hover:bg-[var(--surface)]">Sector projects</Link>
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
