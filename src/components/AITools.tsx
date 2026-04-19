"use client";
import { useEffect, useRef } from "react";

const tools = [
  {
    name: "n8n",
    role: "Workflow Engine",
    desc: "Open-source automation platform orchestrating every step. Visual node editor, conditional logic, and API integrations with zero custom code.",
    stat: "500+ integrations",
  },
  {
    name: "OpenAI",
    role: "Image Generation",
    desc: "gpt-image-1 model transforms raw product photos into professional studio shots. Image edit API accepts the original photo and an AI-crafted prompt.",
    stat: "1024x1024 output",
  },
  {
    name: "GPT 4.1",
    role: "Prompt Engineering",
    desc: "Accessed via OpenRouter. Reads a system prompt PDF and the product details to generate precise, studio-quality image direction for every product.",
    stat: "Custom system prompt",
  },
  {
    name: "Runway",
    role: "Video Generation",
    desc: "Gen 4 Turbo creates 10-second product videos from a single image. 3D spinning camera movement at 960x960. API-driven with async polling.",
    stat: "10s @ 960x960",
  },  {
    name: "ImageBB",
    role: "CDN Hosting",
    desc: "Free image hosting API converts base64 outputs into public URLs. Provides the shareable link needed for video generation and email delivery.",
    stat: "Instant public URLs",
  },
  {
    name: "Gmail API",
    role: "Delivery",
    desc: "Final mile of the pipeline. Sends the studio photo and video directly to the submitter's inbox. Formatted HTML email with embedded previews.",
    stat: "< 5 min total",
  },
];

export default function AITools() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const cards = el.querySelectorAll(".tool-card");
          cards.forEach((card, i) => {            setTimeout(() => {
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
    <section id="ai-tools" className="relative py-32 md:py-44 px-6 bg-[var(--c-cream)]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <span className="inline-block px-3 py-1 text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--c-accent)] bg-[var(--c-accent)]/10 rounded-full mb-6">
            Tech Stack
          </span>
          <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[var(--c-dark)]">
            Six tools.<br />One pipeline.
          </h2>          <p className="text-lg text-[var(--c-text-light)] mt-6 leading-relaxed max-w-lg">
            Each tool handles a specific stage of the automation. No manual handoffs. No waiting. The entire stack connects through API calls orchestrated by n8n.
          </p>
        </div>

        {/* Tool cards grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool, i) => (
            <div
              key={i}
              className="tool-card group relative p-1.5 rounded-[2rem] bg-[var(--c-dark)]/[0.03] ring-1 ring-[var(--c-dark)]/[0.04] transition-all duration-500"
              style={{
                opacity: 0,
                transform: "translateY(40px)",
                transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              <div className="relative p-8 rounded-[calc(2rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] h-full">
                {/* Tool header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-xl font-bold text-[var(--c-dark)] tracking-tight">{tool.name}</h3>
                    <span className="text-xs font-mono tracking-[0.1em] uppercase text-[var(--c-accent)]">{tool.role}</span>
                  </div>                  <span className="text-[10px] font-mono tracking-wider text-[var(--c-text-light)] bg-[var(--c-warm-gray)] px-3 py-1 rounded-full">
                    {tool.stat}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-[var(--c-text-light)] leading-relaxed">{tool.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}