"use client";
import { useEffect, useRef } from "react";

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.classList.add("visible"); observer.disconnect(); }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="reveal relative py-32 md:py-44 px-6 bg-[var(--c-dark)] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(232,168,56,0.08) 0%, transparent 70%)" }} />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <span className="inline-block px-3 py-1 text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--c-accent)] bg-[var(--c-accent)]/10 rounded-full mb-8">Start a Project</span>
        <h2 className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white mb-6">
          Your next display.<br />Engineered here.
        </h2>
        <p className="text-lg text-[#9CA3AF] leading-relaxed max-w-xl mx-auto mb-12">
          Tell us about your brand, your retail environment, and your campaign goals. We respond within 24 hours with a tailored approach.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:info@7concepts.com"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[var(--c-accent)] text-[var(--c-dark)] text-sm font-semibold tracking-[0.08em] uppercase rounded-full transition-all duration-500 hover:scale-105 hover:shadow-[0_0_50px_rgba(232,168,56,0.3)]">
            Get in Touch
            <span className="w-8 h-8 rounded-full bg-[var(--c-dark)]/10 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">&#8599;</span>
          </a>
          <a href="#process"
            className="inline-flex items-center justify-center px-8 py-4 border border-white/15 text-white text-sm font-semibold tracking-[0.08em] uppercase rounded-full transition-all duration-500 hover:border-white/30 hover:bg-white/5">
            View Our Process
          </a>
        </div>
        <p className="mt-16 text-xs font-mono tracking-[0.15em] uppercase text-[#6B7280]">
          Trusted by 40+ brands across 18 countries
        </p>
      </div>
    </section>
  );
}
