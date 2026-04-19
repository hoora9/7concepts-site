"use client";
import { useEffect, useRef } from "react";

export default function Bridge() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.classList.add("visible"); observer.disconnect(); }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-32 md:py-44 px-6 bg-[var(--c-dark)]">
      <div ref={ref} className="reveal max-w-4xl mx-auto text-center">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--c-accent)] mb-8">The Pipeline</p>
        <h2 className="text-[clamp(1.75rem,4.5vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white text-balance">
          Watch your product transform. From blueprint to retail-ready environment.
        </h2>
        <p className="text-lg text-[#9CA3AF] mt-8 leading-relaxed max-w-2xl mx-auto">
          Scroll through 302 frames of our design pipeline. Every stage captured, every detail refined.
        </p>
        <div className="mt-12 flex justify-center">
          <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center animate-bounce">
            <span className="text-[var(--c-accent)] text-lg">&#8595;</span>
          </div>
        </div>
      </div>
    </section>
  );
}
