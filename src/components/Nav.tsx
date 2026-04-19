"use client";
import { useEffect, useRef, useState } from "react";

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [light, setLight] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 200 && y > lastScroll.current);
      lastScroll.current = y;
      const navY = 60;
      const el = document.elementFromPoint(window.innerWidth / 2, navY);
      if (el) {
        const section = el.closest("section, footer");
        if (section) {
          const bg = getComputedStyle(section).backgroundColor;
          const match = bg.match(/(\d+),\s*(\d+),\s*(\d+)/);
          if (match) {
            const brightness = (parseInt(match[1]) + parseInt(match[2]) + parseInt(match[3])) / 3;
            setLight(brightness > 180);
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-8 px-6 py-4 rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        hidden ? "-translate-y-28 opacity-0" : "translate-y-0 opacity-100"
      } ${
        light
          ? "bg-[rgba(248,246,243,0.92)] text-[var(--c-dark)] border border-[rgba(10,22,40,0.06)] shadow-[0_4px_30px_rgba(0,0,0,0.06)]"
          : "bg-[rgba(10,22,40,0.88)] text-white border border-[rgba(255,255,255,0.06)] shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
      } backdrop-blur-xl`}
    >
      <a href="/" className="flex items-center gap-2.5 font-semibold text-lg tracking-tight">
        <span className="w-7 h-7 bg-[var(--c-accent)] rounded-md flex items-center justify-center text-[var(--c-dark)] font-bold text-sm">
          7C
        </span>
        7Concepts
      </a>
      <ul className="hidden md:flex gap-7 list-none">
        {["Solutions", "Industries", "Process", "About"].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`}
              className={`text-sm font-normal tracking-wide transition-colors duration-300 ${
                light ? "text-[var(--c-text-light)] hover:text-[var(--c-dark)]" : "text-[#9CA3AF] hover:text-white"
              }`}>{item}</a>
          </li>
        ))}
      </ul>
      <a href="#contact"
        className="px-6 py-2.5 bg-[var(--c-accent)] text-[var(--c-dark)] text-xs font-semibold tracking-[0.12em] uppercase rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-105 hover:shadow-[0_0_30px_rgba(232,168,56,0.25)]">
        Contact
      </a>
    </nav>
  );
}
