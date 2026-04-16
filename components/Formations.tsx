import { DATA } from "@/data/portfolio";

export default function Formations() {
  return (
    <div className="sec">
      <div className="formations-inner">
        <div className="formations-title">Mes<br />Formations</div>
        <div className="tl-wrap">
          {DATA.formations.map((f, i) => (
            <div key={i} className="tl-item reveal">
              <div className="tl-dot" />
              <div className="tl-date">{f.date}</div>
              <div className="tl-name">{f.name.split("\n").map((line, j) => <span key={j}>{line}<br /></span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
