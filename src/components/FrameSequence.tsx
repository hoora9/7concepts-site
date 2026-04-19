"use client";
import { useEffect, useRef, useState } from "react";

interface FrameSequenceProps {
  frameCount: number;
  framePath: string;
  height?: string;
}

export default function FrameSequence({ frameCount, framePath, height = "400vh" }: FrameSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrame = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const num = String(i).padStart(4, "0");
      img.src = `${framePath}/frame_${num}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          imagesRef.current = images;
          setLoaded(true);
          drawFrame(0);
        }
      };
      images.push(img);
    }

    function drawFrame(index: number) {
      const canvas = canvasRef.current;
      if (!canvas || !images[index]) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const img = images[index];
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      ctx.drawImage(img, 0, 0);
    }

    function onScroll() {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollHeight = containerRef.current.offsetHeight - window.innerHeight;
      const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollHeight));
      setProgress(rawProgress);
      const frameIndex = Math.min(frameCount - 1, Math.floor(rawProgress * frameCount));
      if (frameIndex !== currentFrame.current) {
        currentFrame.current = frameIndex;
        drawFrame(frameIndex);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [frameCount, framePath]);

  return (
    <div ref={containerRef} style={{ height }} className="relative">
      <div className="frame-canvas">
        <canvas ref={canvasRef} className="w-full h-full object-contain" />
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-8 items-center">
          {["Blueprint", "3D Render", "Environment"].map((label, i) => {
            const segStart = i / 3;
            const segEnd = (i + 1) / 3;
            const active = progress >= segStart && progress < segEnd;
            return (
              <span key={label}
                className={`font-mono text-xs tracking-[0.15em] uppercase transition-all duration-500 ${
                  active ? "text-[var(--c-accent)] opacity-100 scale-110" : "text-[#6B7280] opacity-40"
                }`}>{label}</span>
            );
          })}
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <div className="w-[120px] h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-[var(--c-accent)] rounded-full transition-none"
              style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
