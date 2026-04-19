import { DATA } from "@/data/portfolio";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type FormationsDict = Dictionary["formations"];

export default function Formations({ dict }: { dict: FormationsDict }) {
  const [line1, line2] = dict.sectionTitle.split("\n");
  return (
    <div className="sec">
      <div className="formations-inner">
        <div className="formations-title">{line1}<br />{line2}</div>
        <div className="tl-wrap">
          {DATA.formations.map((f, i) => (
            <div key={i} className="tl-item reveal">
              <div className="tl-dot" />
              <div className="tl-date">{f.date}</div>
              <div className="tl-name">
                {dict.items[i].split("\n").map((line, j) => <span key={j}>{line}<br /></span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
