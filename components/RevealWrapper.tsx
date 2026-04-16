"use client";
import { useEffect, useRef } from "react";

export default function RevealWrapper({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(el => { if (el.isIntersecting) el.target.classList.add("visible"); });
    }, { threshold: 0.12 });
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll(".reveal").forEach(e => obs.observe(e));
    return () => obs.disconnect();
  }, []);
  return <div ref={ref}>{children}</div>;
}
