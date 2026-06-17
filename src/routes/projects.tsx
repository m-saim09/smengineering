import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, MapPin, Calendar, Layers } from "lucide-react";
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
import p6 from "@/assets/project-6.jpg";
import logoAsset from "@/assets/sme-logo.asset.json";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Case Studies — SME Engineering" },
      { name: "description", content: "Explore SME's portfolio of industrial construction, steel fabrication, mechanical installation and plant maintenance projects across multiple sectors." },
      { property: "og:title", content: "SME Projects & Case Studies" },
      { property: "og:description", content: "250+ industrial projects delivered." },
      { property: "og:url", content: "/projects" },
      { property: "og:image", content: logoAsset.url },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

type Project = {
  img: string; title: string; category: string; location: string; year: string;
  scope: string; value: string;
};
const allProjects: Project[] = [
  { img: p1, title: "Cement Plant Expansion · Line 3", category: "Manufacturing", location: "Punjab", year: "2024", scope: "Structural steel, mechanical install, commissioning", value: "USD 14M" },
  { img: p2, title: "Refinery Turnaround — Crude Unit", category: "Oil & Gas", location: "Karachi", year: "2025", scope: "Shutdown execution, 380k manhours, zero LTI", value: "USD 8.2M" },
  { img: p3, title: "Distribution Warehouse · 12,000 m²", category: "Commercial", location: "Lahore", year: "2024", scope: "Turnkey steel structure & cladding", value: "USD 6.5M" },
  { img: p4, title: "Power House Mechanical Works", category: "Energy", location: "Faisalabad", year: "2023", scope: "Boiler install, piping & alignment", value: "USD 9.1M" },
  { img: p5, title: "Sugar Mill Modernisation", category: "Manufacturing", location: "Multan", year: "2023", scope: "Heavy mechanical retrofit & PM contract", value: "USD 4.8M" },
  { img: p6, title: "Petrochemical Pipe Rack", category: "Oil & Gas", location: "Port Qasim", year: "2024", scope: "Fabrication & erection of 320m pipe rack", value: "USD 3.4M" },
];
const categories = ["All", "Oil & Gas", "Manufacturing", "Energy", "Commercial"];

function ProjectsPage() {
  useReveal();
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? allProjects : allProjects.filter(p => p.category === filter);

  return (
    <div>
      <Navbar />
      <PageHeader
        eyebrow="Projects"
        title={<>Engineering portfolio.<br /><span className="text-gradient-gold">250+ projects delivered.</span></>}
        description="From refinery turnarounds and cement plant expansions to commercial steel structures — every project executed with senior engineering oversight."
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Projects" }]}
      />

      {/* Filter */}
      <section className="py-10 border-b border-[var(--border)] bg-white sticky top-20 z-30">
        <div className="container-x flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${filter === c ? "bg-[var(--navy-deep)] text-white" : "bg-[var(--surface)] text-[var(--navy-deep)] hover:bg-[var(--border)]"}`}
            >
              {c}
            </button>
          ))}
          <div className="ml-auto text-sm text-[var(--steel)] font-semibold">{shown.length} projects</div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <article key={i} className="reveal group bg-white rounded-2xl overflow-hidden border border-[var(--border)] shadow-elevated">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-[var(--gold)] text-[var(--navy-deep)] text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">{p.category}</div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-[var(--steel)] font-semibold">
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {p.location}</span>
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {p.year}</span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-[var(--navy-deep)] leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-[var(--steel)] leading-relaxed">{p.scope}</p>
                <div className="mt-5 flex items-center justify-between pt-4 border-t border-[var(--border)]">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[var(--steel)] font-bold">Contract value</div>
                    <div className="text-sm font-extrabold text-[var(--navy-deep)]">{p.value}</div>
                  </div>
                  <button className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--electric)] hover:gap-2.5 transition-all">Case study <ArrowRight className="h-4 w-4" /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Case Study highlight */}
      <section className="py-24 bg-[var(--surface)]">
        <div className="container-x grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-2 reveal">
            <img src={p2} alt="Refinery turnaround" className="rounded-2xl shadow-elevated w-full h-[440px] object-cover" />
          </div>
          <div className="lg:col-span-3 reveal">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--electric)]">Featured Case Study</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[var(--navy-deep)] tracking-tight">Refinery Turnaround — 380,000 manhours, zero LTI.</h2>
            <p className="mt-4 text-[var(--steel)] leading-relaxed">
              SME planned and executed a 42-day shutdown across the crude distillation and vacuum units of a major refinery. With more than 1,200 personnel on-site at peak, the project was completed three days ahead of schedule and with zero lost-time incidents — a benchmark performance our client publicly attributed to SME's discipline.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                ["42", "Days execution"],
                ["1,200", "Peak workforce"],
                ["0", "Lost-time incidents"],
              ].map(([v,l]) => (
                <div key={l} className="bg-white rounded-xl border border-[var(--border)] p-4">
                  <div className="text-3xl font-extrabold text-[var(--navy-deep)]">{v}</div>
                  <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[var(--steel)]">{l}</div>
                </div>
              ))}
            </div>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-[var(--navy-deep)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--navy)]">
              Discuss your shutdown <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
      <Footer />
    </div>
  );
}
