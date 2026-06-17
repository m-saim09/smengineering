import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { useReveal } from "@/hooks/use-reveal";
import logoAsset from "@/assets/sme-logo.asset.json";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact SME — Request a Quote for Industrial Engineering" },
      { name: "description", content: "Talk to SME's senior engineering team about your industrial construction, fabrication, mechanical or shutdown project. Response within 24 hours." },
      { property: "og:title", content: "Contact SME Engineering" },
      { property: "og:description", content: "Request a quote · Talk to senior engineers." },
      { property: "og:url", content: "/contact" },
      { property: "og:image", content: logoAsset.url },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  useReveal();
  const [sent, setSent] = useState(false);

  return (
    <div>
      <Navbar />
      <PageHeader
        eyebrow="Contact"
        title={<>Let's build your <span className="text-gradient-gold">next project</span> together.</>}
        description="Tell us about your facility, timeline and scope — our senior engineers respond within 24 hours with a clear, costed proposal."
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      {/* Info cards */}
      <section className="py-16">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: MapPin, t: "Head Office", l1: "Industrial Estate", l2: "Lahore, Pakistan" },
            { icon: Phone, t: "Call Us", l1: "+92 300 1234567", l2: "+92 42 35880000" },
            { icon: Mail, t: "Email", l1: "info@smeengineering.com", l2: "quotes@smeengineering.com" },
            { icon: Clock, t: "Office Hours", l1: "Mon – Sat", l2: "08:00 – 18:00 PKT" },
          ].map(({icon:Icon,t,l1,l2})=>(
            <div key={t} className="reveal bg-white rounded-2xl border border-[var(--border)] p-6 hover:shadow-elevated transition-shadow">
              <div className="h-11 w-11 rounded-md gradient-navy text-white flex items-center justify-center"><Icon className="h-5 w-5" /></div>
              <div className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[var(--electric)]">{t}</div>
              <div className="mt-1 text-sm font-bold text-[var(--navy-deep)]">{l1}</div>
              <div className="text-sm text-[var(--steel)]">{l2}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="pb-24">
        <div className="container-x grid lg:grid-cols-5 gap-10">
          <form
            onSubmit={(e)=>{e.preventDefault();setSent(true);}}
            className="reveal lg:col-span-3 bg-white rounded-2xl border border-[var(--border)] p-6 md:p-10 shadow-elevated"
          >
            {sent ? (
              <div className="text-center py-14">
                <CheckCircle2 className="h-14 w-14 text-[var(--electric)] mx-auto" />
                <h3 className="mt-5 text-2xl font-extrabold text-[var(--navy-deep)]">Thank you — message received.</h3>
                <p className="mt-3 text-[var(--steel)] max-w-md mx-auto">A senior engineer will be in touch within one business day to discuss your project requirements.</p>
              </div>
            ) : (
              <>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--electric)]">Request a Quote</div>
                <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-[var(--navy-deep)] tracking-tight">Tell us about your project.</h2>
                <div className="mt-7 grid sm:grid-cols-2 gap-4">
                  <Field label="Full name" name="name" />
                  <Field label="Company" name="company" />
                  <Field label="Email" name="email" type="email" />
                  <Field label="Phone" name="phone" />
                </div>
                <div className="mt-4 grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[var(--navy-deep)]">Service of interest</label>
                    <select required className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--electric)]/40">
                      <option value="">Select a service</option>
                      <option>Structural Steel Fabrication</option>
                      <option>Industrial Construction (EPC)</option>
                      <option>Mechanical Installation</option>
                      <option>Plant Maintenance</option>
                      <option>Shutdown & Turnaround</option>
                      <option>Engineering Consultancy</option>
                    </select>
                  </div>
                  <Field label="Project location" name="location" />
                </div>
                <div className="mt-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-[var(--navy-deep)]">Project description</label>
                  <textarea required rows={5} placeholder="Scope, timeline, capacity, special requirements..." className="mt-1.5 w-full rounded-md border border-[var(--border)] bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--electric)]/40" />
                </div>
                <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--navy-deep)] px-6 py-3.5 text-sm font-bold text-white hover:bg-[var(--navy)]">
                  Submit Inquiry <ArrowRight className="h-4 w-4" />
                </button>
                <p className="mt-3 text-xs text-[var(--steel)]">We respond within one business day. Your information is confidential.</p>
              </>
            )}
          </form>

          <div className="lg:col-span-2 space-y-6">
            <div className="reveal bg-[var(--navy-deep)] text-white rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute inset-0 grid-blueprint opacity-30" />
              <div className="relative">
                <MessageSquare className="h-7 w-7 text-[var(--gold)]" />
                <h3 className="mt-3 text-xl font-extrabold">Quick Inquiry</h3>
                <p className="mt-2 text-sm text-white/70">Need a fast answer? WhatsApp our project desk.</p>
                <a href="#" className="mt-5 inline-flex items-center gap-2 rounded-md bg-[var(--gold)] text-[var(--navy-deep)] px-5 py-3 text-sm font-bold">
                  Chat on WhatsApp <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="reveal rounded-2xl overflow-hidden border border-[var(--border)] shadow-elevated bg-white">
              <iframe
                title="SME location"
                src="https://maps.google.com/maps?q=Lahore%20Industrial%20Estate&t=&z=12&ie=UTF8&iwloc=&output=embed"
                className="w-full h-72 border-0"
                loading="lazy"
              />
              <div className="p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--electric)]">Visit Us</div>
                <div className="mt-1 text-sm font-bold text-[var(--navy-deep)]">SME Engineering — Head Office</div>
                <div className="text-sm text-[var(--steel)]">Industrial Estate, Lahore, Pakistan</div>
              </div>
            </div>
          </div>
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
