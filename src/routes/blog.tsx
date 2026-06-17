import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, ArrowRight, Calendar, User, Tag } from "lucide-react";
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

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog & Insights — Industrial Engineering News | SME" },
      { name: "description", content: "Insights from SME's engineering leaders on structural steel, shutdowns, plant maintenance, HSE and industrial construction best practices." },
      { property: "og:title", content: "SME Blog & Insights" },
      { property: "og:description", content: "Engineering perspectives from the field." },
      { property: "og:url", content: "/blog" },
      { property: "og:image", content: logoAsset.url },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

const posts = [
  { img: p2, cat: "Shutdowns", title: "Anatomy of a Zero-LTI Refinery Turnaround", date: "May 18, 2026", author: "Eng. Tariq Khan", excerpt: "Behind the scenes of a 42-day turnaround that brought a major refinery back online three days ahead of schedule." },
  { img: p1, cat: "Construction", title: "Steel-Concrete Hybrid Structures for Cement Plant Expansion", date: "Apr 30, 2026", author: "Shahid Mahmood", excerpt: "How hybrid load paths reduce schedule risk on heavy industrial expansions." },
  { img: p4, cat: "Maintenance", title: "Predictive Maintenance: From CMMS to Asset Reliability", date: "Apr 12, 2026", author: "Eng. Sara Iqbal", excerpt: "Moving past calendar-based PM to condition-based reliability programmes." },
  { img: p3, cat: "Fabrication", title: "AWS D1.1 vs AISC: Choosing the Right Welding Standard", date: "Mar 28, 2026", author: "Eng. Tariq Khan", excerpt: "A practical breakdown for project owners specifying structural steel." },
  { img: p5, cat: "HSE", title: "Behaviour-Based Safety on Multi-Contractor Sites", date: "Mar 14, 2026", author: "Eng. Sara Iqbal", excerpt: "Lessons from mobilising 1,200+ workers under one HSE culture." },
  { img: p6, cat: "Engineering", title: "Pipe Rack Modularisation: Why It Pays", date: "Feb 28, 2026", author: "Maqbool Ahmed", excerpt: "Pre-fabricated pipe racks: lower cost, faster install, safer site." },
];
const categories = ["All", "Shutdowns", "Construction", "Maintenance", "Fabrication", "HSE", "Engineering"];

function BlogPage() {
  useReveal();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const filtered = useMemo(() => posts.filter(p =>
    (cat === "All" || p.cat === cat) &&
    (q === "" || p.title.toLowerCase().includes(q.toLowerCase()) || p.excerpt.toLowerCase().includes(q.toLowerCase()))
  ), [q, cat]);
  const [featured, ...rest] = filtered.length ? filtered : posts;

  return (
    <div>
      <Navbar />
      <PageHeader
        eyebrow="Insights"
        title={<>Engineering perspectives <span className="text-gradient-gold">from the field.</span></>}
        description="Practical insights on industrial construction, shutdowns, fabrication and plant reliability — written by SME's senior engineering leaders."
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog" }]}
      />

      {/* Search bar */}
      <section className="py-8 border-b border-[var(--border)] bg-white sticky top-20 z-30">
        <div className="container-x flex flex-col md:flex-row gap-4 md:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--steel)]" />
            <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search articles..." className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[var(--border)] bg-[var(--surface)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--electric)]/40" />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c)=>(
              <button key={c} onClick={()=>setCat(c)} className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${cat===c ? "bg-[var(--navy-deep)] text-white":"bg-[var(--surface)] text-[var(--navy-deep)] hover:bg-[var(--border)]"}`}>{c}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 grid gap-8">
            {/* Featured */}
            {featured && (
              <article className="reveal bg-white rounded-2xl overflow-hidden border border-[var(--border)] shadow-elevated">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={featured.img} alt={featured.title} className="h-full w-full object-cover" />
                  <div className="absolute top-4 left-4 bg-[var(--gold)] text-[var(--navy-deep)] text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">Featured · {featured.cat}</div>
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-4 text-xs text-[var(--steel)] font-semibold">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {featured.date}</span>
                    <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {featured.author}</span>
                  </div>
                  <h2 className="mt-3 text-2xl md:text-3xl font-extrabold text-[var(--navy-deep)] leading-tight tracking-tight">{featured.title}</h2>
                  <p className="mt-3 text-[var(--steel)] leading-relaxed">{featured.excerpt}</p>
                  <button className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--electric)] hover:gap-3 transition-all">Read article <ArrowRight className="h-4 w-4" /></button>
                </div>
              </article>
            )}

            {/* Rest */}
            <div className="grid sm:grid-cols-2 gap-6">
              {rest.map((p, i) => (
                <article key={i} className="reveal group bg-white rounded-2xl overflow-hidden border border-[var(--border)] hover:shadow-elevated transition-shadow">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={p.img} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-3 left-3 bg-white/95 text-[var(--navy-deep)] text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full">{p.cat}</div>
                  </div>
                  <div className="p-5">
                    <div className="text-[11px] text-[var(--steel)] font-semibold">{p.date} · {p.author}</div>
                    <h3 className="mt-2 text-lg font-bold text-[var(--navy-deep)] leading-snug">{p.title}</h3>
                    <p className="mt-2 text-sm text-[var(--steel)] line-clamp-2">{p.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="bg-[var(--navy-deep)] text-white rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute inset-0 grid-blueprint opacity-30" />
              <div className="relative">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--gold)]">Newsletter</div>
                <h3 className="mt-2 text-xl font-extrabold">Engineering insights, monthly.</h3>
                <p className="mt-2 text-sm text-white/70">Field-tested perspectives delivered to your inbox.</p>
                <form className="mt-4 flex gap-2">
                  <input type="email" placeholder="you@company.com" className="flex-1 rounded-md bg-white/10 border border-white/15 px-3 py-2 text-sm placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/40 text-white" />
                  <button className="rounded-md bg-[var(--gold)] text-[var(--navy-deep)] px-3 py-2 text-sm font-bold">Join</button>
                </form>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[var(--border)]">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--electric)] flex items-center gap-2"><Tag className="h-3.5 w-3.5" /> Categories</div>
              <ul className="mt-4 space-y-2">
                {categories.filter(c=>c!=="All").map((c) => (
                  <li key={c}>
                    <button onClick={()=>setCat(c)} className="w-full flex items-center justify-between text-sm font-semibold text-[var(--navy-deep)] py-1.5 hover:text-[var(--electric)]">
                      <span>{c}</span>
                      <span className="text-xs text-[var(--steel)]">{posts.filter(p=>p.cat===c).length}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[var(--surface)] rounded-2xl p-6 border border-[var(--border)]">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--electric)]">Popular</div>
              <ul className="mt-4 space-y-4">
                {posts.slice(0,3).map((p,i)=>(
                  <li key={i} className="flex gap-3">
                    <img src={p.img} className="h-14 w-14 object-cover rounded-md" alt="" />
                    <div>
                      <div className="text-xs text-[var(--steel)] font-semibold">{p.date}</div>
                      <div className="text-sm font-bold text-[var(--navy-deep)] leading-snug line-clamp-2">{p.title}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
      <Footer />
    </div>
  );
}
