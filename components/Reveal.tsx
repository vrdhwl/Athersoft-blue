"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Fades + lifts children in as they scroll into view. Visible by default without JavaScript. */
export default function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already on screen
    el.classList.add("rv-pre");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.replace("rv-pre", "rv-in"); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}