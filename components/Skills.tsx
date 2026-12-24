"use client";
import { useState } from "react";
import { Database, Wrench } from "lucide-react";
import { DATA } from "@/data/portfolio";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type SkillsDict = Dictionary["skills"];

const tabIcons: Record<string, React.ReactNode> = {
  database: <Database size={15} strokeWidth={1.8} />,
  tools:    <Wrench size={15} strokeWidth={1.8} />,
};

export default function Skills({ dict, lang }: { dict: SkillsDict; lang: "fr" | "en" }) {
  const [active, setActive] = useState(0);
  const cat = DATA.skillsCategories[active];
  return (
    <div className="sec">
      <h2 className="sec-title">Skills <span className="gt">&amp; Tools</span></h2>
      <div className="sk-tabs">
        {DATA.skillsCategories.map((c, i) => (
          <button key={i} className={`sk-tab${i === active ? " active" : ""}`} onClick={() => setActive(i)}>
            {i === active && <span className="sk-tab-dot" />}
            {tabIcons[c.icon] ?? c.icon} {dict.categories[i]}
          </button>
        ))}
      </div>
      <div className="sk-grid">
        {cat.skills.map((s, i) => (
          <div key={i} className="sk-item reveal">
            <div className="sk-name">{s.name}</div>
            <div className="sk-lbl">{s.lbl[lang]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
