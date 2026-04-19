"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const els = [eyebrowRef.current, titleRef.current, subRef.current];
    els.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(40px)";
      setTimeout(() => {
        el.style.transition = "opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 300 + i * 180);
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-6 py-32"
      style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, #142036 0%, var(--c-dark) 70%)" }}>
      <div className="grid-overlay" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(rgba(232,168,56,0.1) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "40px 40px" }} />
      <div className="relative z-10 max-w-4xl mx-auto">
        <p ref={eyebrowRef} className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--c-accent)] mb-8">
          Engineered Display Solutions
        </p>
        <h1 ref={titleRef} className="text-[clamp(2.75rem,7vw,6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white text-balance">
          Engineered Display<br />Solutions for<br />Global Brands.
        </h1>
        <p ref={subRef} className="text-[clamp(1rem,2vw,1.375rem)] font-light text-[#9CA3AF] max-w-xl mx-auto mt-8 leading-relaxed">
          Power your visual display. From early concepts to large-scale execution.
        </p>
        <div className="flex gap-4 justify-center mt-12 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.9s_forwards]">
          <a href="#contact" className="px-8 py-4 bg-[var(--c-accent)] text-[var(--c-dark)] text-sm font-semibold tracking-[0.08em] uppercase rounded-full transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(232,168,56,0.3)]">
            Start a Project
          </a>
          <a href="#process" className="px-8 py-4 border border-white/15 text-white text-sm font-semibold tracking-[0.08em] uppercase rounded-full transition-all duration-500 hover:border-white/30 hover:bg-white/5">
            Our Process
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-[fadeIn_1s_ease-out_1.4s_forwards]">
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#6B7280]">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[var(--c-accent)] to-transparent" />
      </div>
    </section>
  );
}
