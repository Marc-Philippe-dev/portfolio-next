"use client";
import { useState } from "react";
import { Building2, Zap, Briefcase, GraduationCap, Leaf, ChevronUp } from "lucide-react";
import { DATA } from "@/data/portfolio";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type ExpDict = Dictionary["experiences"];

const expLogos: Record<string, React.ReactNode> = {
  orange:    <Building2 size={22} strokeWidth={1.5} />,
  zap:       <Zap size={22} strokeWidth={1.5} />,
  leaf:      <Leaf size={22} strokeWidth={1.5} />,
  briefcase: <Briefcase size={22} strokeWidth={1.5} />,
  grad:      <GraduationCap size={22} strokeWidth={1.5} />,
};

export default function Experiences({ dict }: { dict: ExpDict }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="sec">
      <h2 className="sec-title">
        {dict.sectionTitle.split(" ").slice(0, -1).join(" ")} <span className="gt">{dict.sectionTitle.split(" ").at(-1)}</span>
      </h2>
      <div className="exp-grid">
        {DATA.experiences.map((e, i) => (
          <div key={i} className="reveal">
          <div className={`exp-card${open === i ? " open" : ""}`}>
            <div className="exp-card-header" onClick={() => setOpen(open === i ? null : i)}>
              <div className="exp-left">
                <div className="exp-logo">{expLogos[e.logo] ?? e.logo}</div>
                <div>
                  <div className="exp-role">{dict.items[i].role}</div>
                  <div className="exp-company">{e.company}</div>
                </div>
              </div>
              <div className="exp-right">
                <div className="exp-date">{e.date.split("\n").map((l, j) => <span key={j}>{l}<br /></span>)}</div>
                <div className="exp-toggle"><ChevronUp size={16} strokeWidth={2} /></div>
              </div>
            </div>
            <div className="exp-body">
              <div className="exp-body-inner">
                <ul className="exp-desc">
                  {dict.items[i].desc.split("\n").filter(Boolean).map((b, j) => <li key={j}>{b}</li>)}
                </ul>
                <div className="exp-stack">
                  <span className="exp-stack-label">Stack</span>
                  <div className="exp-techs">
                    {e.techs.map((t, j) => <div key={j} className="tech-pill">{t}</div>)}
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        ))}
      </div>
    </div>
  );
}
