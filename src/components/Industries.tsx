"use client";
import { useEffect, useRef } from "react";

const industries = [
  { title: "Tobacco & Nicotine", stat: "2,400+", statLabel: "displays deployed", desc: "Counter dispensers, gantry systems, and backwall displays for tobacco brands across MENA, Europe, and Asia Pacific.", image: "/images/dispenser-nakhla.png" },
  { title: "Travel Retail", stat: "18", statLabel: "countries served", desc: "Duty-free shop-in-shop builds, illuminated gondolas, and promotional islands for global airport retail.", image: "/images/display-showcase.png" },
  { title: "Consumer Electronics", stat: "500K+", statLabel: "units manufactured", desc: "Interactive demo stations, accessory merchandisers, and branded wall bays for consumer tech brands.", image: "/images/counter-display-mockup.png" },
];

export default function Industries() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const cards = el.querySelectorAll(".industry-card");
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
    <section id="industries" ref={sectionRef} className="relative py-32 md:py-44 px-6 bg-[var(--c-cream)]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-20">
          <span className="inline-block px-3 py-1 text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--c-accent)] bg-[var(--c-accent)]/10 rounded-full mb-6">Industries</span>
          <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[var(--c-dark)]">
            Built for<br />regulated markets.
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <div key={i} className="industry-card group relative p-1.5 rounded-[2rem] bg-[var(--c-dark)]/[0.03] ring-1 ring-[var(--c-dark)]/[0.04]"
              style={{ opacity: 0, transform: "translateY(40px)", transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s` }}>
              <div className="relative rounded-[calc(2rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] overflow-hidden h-full flex flex-col">
                <div className="relative h-56 overflow-hidden bg-[var(--c-cream)]">
                  <img src={ind.image} alt={ind.title} className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[var(--c-dark)] mb-2 tracking-tight">{ind.title}</h3>
                  <p className="text-sm text-[var(--c-text-light)] leading-relaxed mb-6 flex-1">{ind.desc}</p>
                  <div className="pt-5 border-t border-[var(--c-dark)]/[0.06]">
                    <span className="text-3xl font-extrabold text-[var(--c-accent)] tracking-tight">{ind.stat}</span>
                    <span className="block text-xs font-mono tracking-[0.15em] uppercase text-[var(--c-text-light)] mt-1">{ind.statLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
