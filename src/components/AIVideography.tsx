"use client";
import { useEffect, useRef } from "react";

const workflowSteps = [
  {
    num: "01",
    title: "Product Submission",
    desc: "A simple form captures the product photo, name, description, and recipient email. One click starts the entire pipeline.",
    icon: "📋",
  },
  {
    num: "02",
    title: "Cloud Storage",
    desc: "The raw product photo uploads to Google Drive automatically. Every asset is organized and accessible for the AI pipeline.",
    icon: "☁️",
  },
  {
    num: "03",
    title: "AI Image Prompt",
    desc: "GPT 4.1 analyzes the product and generates a precise image prompt. A custom system prompt ensures studio-quality direction every time.",
    icon: "🧠",
  },
  {
    num: "04",
    title: "Photo Generation",
    desc: "OpenAI gpt-image-1 transforms the raw product photo into a professional studio shot using the AI-generated prompt. No photographer needed.",
    icon: "📸",
  },  {
    num: "05",
    title: "Image Hosting",
    desc: "The generated image converts from base64 to binary, then uploads to a public CDN. A shareable URL is ready in seconds.",
    icon: "🔗",
  },
  {
    num: "06",
    title: "Video Generation",
    desc: "Runway Gen 4 Turbo receives the studio photo and creates a 10-second 3D spinning product video at 960x960 resolution.",
    icon: "🎬",
  },
  {
    num: "07",
    title: "Smart Polling",
    desc: "The system checks video generation status every 5 seconds. When the render completes, the pipeline continues automatically.",
    icon: "⏱️",
  },
  {
    num: "08",
    title: "Delivery",
    desc: "The final studio photo and product video arrive in the recipient's inbox via Gmail. From submission to delivery in under 5 minutes.",
    icon: "✉️",
  },
];
export default function AIVideography() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const steps = el.querySelectorAll(".workflow-step");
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
      { threshold: 0.15 }
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);
  return (
    <section id="ai-videography" ref={sectionRef} className="relative py-32 md:py-44 px-6 bg-[var(--c-dark)] overflow-hidden">
      {/* Subtle grid overlay */}
      <div className="grid-overlay" />

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="inline-block px-3 py-1 text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--c-accent)] bg-[var(--c-accent)]/10 rounded-full mb-6">
            AI Automation
          </span>
          <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
            Product videography.<br />Fully automated.
          </h2>
          <p className="text-lg text-[#9CA3AF] mt-6 leading-relaxed max-w-xl">
            Submit a product photo. Get back a professional studio image and a 3D spinning video. No photographer, no studio, no editing. The entire pipeline runs in under 5 minutes.
          </p>
        </div>
        {/* Workflow timeline */}
        <div className="relative">
          {/* Vertical connector line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--c-accent)]/40 via-[var(--c-accent)]/20 to-transparent hidden md:block" />

          <div className="space-y-4">
            {workflowSteps.map((step, i) => (
              <div
                key={i}
                className="workflow-step relative pl-0 md:pl-20"
                style={{
                  opacity: 0,
                  transform: "translateY(40px)",
                  transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s`,
                }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-6 top-8 w-4 h-4 rounded-full bg-[var(--c-accent)] ring-4 ring-[var(--c-accent)]/20 hidden md:block" />

                {/* Card */}
                <div className="group relative p-1.5 rounded-[2rem] bg-white/[0.03] ring-1 ring-white/[0.06]">
                  <div className="relative p-7 md:p-8 rounded-[calc(2rem-0.375rem)] bg-[#0F1D33] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] flex items-start gap-5">
                    {/* Icon */}
                    <span className="text-3xl flex-shrink-0 mt-1">{step.icon}</span>
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-xs tracking-[0.15em] text-[var(--c-accent)]">{step.num}</span>
                        <h3 className="text-lg font-bold text-white tracking-tight">{step.title}</h3>
                      </div>
                      <p className="text-sm text-[#9CA3AF] leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}