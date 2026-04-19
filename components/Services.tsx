import { DATA } from "@/data/portfolio";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type ServicesDict = Dictionary["services"];

const icons: Record<string, React.ReactNode> = {
  pipeline: (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#gp)" strokeWidth="1.8" strokeLinecap="round">
      <defs><linearGradient id="gp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2FACF7"/><stop offset="100%" stopColor="#3934F1"/></linearGradient></defs>
      <rect x="2" y="3" width="4" height="18" rx="1"/><rect x="10" y="8" width="4" height="13" rx="1"/><rect x="18" y="13" width="4" height="8" rx="1"/>
    </svg>
  ),
  analytics: (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#ga)" strokeWidth="1.8" strokeLinecap="round">
      <defs><linearGradient id="ga" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2FACF7"/><stop offset="100%" stopColor="#3934F1"/></linearGradient></defs>
      <polyline points="3 17 9 11 13 15 21 7"/><line x1="3" y1="21" x2="21" y2="21"/>
    </svg>
  ),
  architecture: (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#gar)" strokeWidth="1.8" strokeLinecap="round">
      <defs><linearGradient id="gar" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2FACF7"/><stop offset="100%" stopColor="#3934F1"/></linearGradient></defs>
      <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v5c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 10v5c0 1.66 4 3 9 3s9-1.34 9-3v-5"/>
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 24 24" fill="none" stroke="url(#gc)" strokeWidth="1.8" strokeLinecap="round">
      <defs><linearGradient id="gc" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2FACF7"/><stop offset="100%" stopColor="#3934F1"/></linearGradient></defs>
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
    </svg>
  ),
};

export default function Services({ dict }: { dict: ServicesDict }) {
  return (
    <div className="sec">
      <h2 className="sec-title"><span className="gt">{dict.title}</span></h2>
      <div className="svc-grid">
        {DATA.services.map((s, i) => (
          <div key={i} className="svc-card reveal">
            <div className="svc-icon">{icons[s.icon]}</div>
            <div className="svc-tag">● {dict.items[i].tag}</div>
            <div className="svc-title">{dict.items[i].title}</div>
            <div className="svc-desc">{dict.items[i].desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
