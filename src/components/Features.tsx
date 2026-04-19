"use client";
import { useEffect, useRef } from "react";

const features = [
  { icon: "\u2B21", title: "POS Displays", desc: "Counter units, floor stands, and shelf systems engineered for maximum brand visibility at the point of sale." },
  { icon: "\u25C8", title: "Travel Retail", desc: "Duty-free gondolas, illuminated wall bays, and modular shop-in-shop environments for global airports." },
  { icon: "\u25A3", title: "Visual Merchandising", desc: "Window displays, in-store signage, and seasonal campaign rollouts across thousands of retail locations." },
  { icon: "\u25CE", title: "Branded Environments", desc: "Showrooms, brand lounges, and experiential spaces. Complete design-to-build execution." },
  { icon: "\u2B22", title: "Product Packaging", desc: "Structural packaging design, prototyping, and production for premium consumer goods." },
  { icon: "\u25C7", title: "Digital Integration", desc: "Interactive screens, NFC-enabled displays, and connected retail experiences with real-time analytics." },
];

export default function Features() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const cards = el.querySelectorAll(".feature-card");
          cards.forEach((card, i) => {
            setTimeout(() => {
              (card as HTMLElement).style.opacity = "1";
              (card as HTMLElement).style.transform = "translateY(0)";
            }, i * 100);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="solutions" className="relative py-32 md:py-44 px-6 bg-[var(--c-cream)]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-20">
          <span className="inline-block px-3 py-1 text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--c-accent)] bg-[var(--c-accent)]/10 rounded-full mb-6">Solutions</span>
          <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[var(--c-dark)]">
            Every touchpoint.<br />Engineered.
          </h2>
          <p className="text-lg text-[var(--c-text-light)] mt-6 leading-relaxed max-w-lg">
            From concept sketches to global rollout. We design, prototype, and manufacture display solutions for the world's leading brands.
          </p>
        </div>
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div key={i} className="feature-card group relative p-1.5 rounded-[2rem] bg-[var(--c-dark)]/[0.03] ring-1 ring-[var(--c-dark)]/[0.04] transition-all duration-500"
              style={{ opacity: 0, transform: "translateY(40px)", transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)" }}>
              <div className="relative p-8 rounded-[calc(2rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] h-full">
                <span className="text-3xl text-[var(--c-accent)] block mb-5 transition-transform duration-500 group-hover:scale-110">{f.icon}</span>
                <h3 className="text-xl font-bold text-[var(--c-dark)] mb-3 tracking-tight">{f.title}</h3>
                <p className="text-sm text-[var(--c-text-light)] leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
