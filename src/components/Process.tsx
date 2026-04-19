"use client";
import { useEffect, useRef } from "react";

const steps = [
  { num: "01", title: "Blueprint", desc: "We study your brand DNA, retail environment, and campaign goals. Structural engineering starts here with precise CAD drawings.", image: "/pipeline/dispenser-blueprint.jpg" },
  { num: "02", title: "3D Render", desc: "Photorealistic 3D visualization of your display. Every material, finish, and lighting condition simulated before production begins.", image: "/pipeline/dispenser-3d.jpg" },
  { num: "03", title: "Environment", desc: "Your display placed in its real retail context. See exactly how it performs on the shelf, at the counter, or in the airport.", image: "/pipeline/dispenser-environment.jpg" },
  { num: "04", title: "Prototype", desc: "Physical sample production. Hands-on material testing, structural load analysis, and brand color matching to Pantone specs.", image: "/pipeline/nakhla-3d.jpg" },
  { num: "05", title: "Production", desc: "Scaled manufacturing with rigorous QC at every stage. From 50 units to 50,000, delivered globally on schedule.", image: "/pipeline/nakhla-environment.jpg" },
  { num: "06", title: "Deployment", desc: "Logistics coordination, installation guides, and regional rollout management. Your displays arrive ready to sell.", image: "/pipeline/winston-environment.jpg" },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const cards = el.querySelectorAll(".process-step");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="relative py-32 md:py-44 px-6 bg-[var(--c-dark)]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-20">
          <span className="inline-block px-3 py-1 text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--c-accent)] bg-[var(--c-accent)]/10 rounded-full mb-6">Process</span>
          <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
            Design to delivery.<br />Six stages.
          </h2>
          <p className="text-lg text-[#9CA3AF] mt-6 leading-relaxed max-w-lg">
            Every project follows our proven pipeline. From the first sketch to global deployment, each phase builds on the last.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="process-step group relative p-1.5 rounded-[2rem] bg-white/[0.03] ring-1 ring-white/[0.06]"
              style={{ opacity: 0, transform: "translateY(40px)", transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s` }}>
              <div className="relative rounded-[calc(2rem-0.375rem)] bg-[#0F1D33] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] overflow-hidden h-full">
                <div className="relative h-48 overflow-hidden">
                  <img src={step.image} alt={step.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D33] to-transparent" />
                  <span className="absolute top-4 left-5 font-mono text-xs tracking-[0.15em] text-[var(--c-accent)]">{step.num}</span>
                </div>
                <div className="p-7 pt-3">
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{step.title}</h3>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
