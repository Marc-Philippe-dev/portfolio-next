import { DATA } from "@/data/portfolio";

export default function Ticker() {
  const { personal: { marquee } } = DATA;
  return (
    <div className="ticker">
      <div className="ticker-inner">
        {marquee.map((t, i) => (
          <span key={i} className={t === "✦" ? "ticker-sep" : ""}>{t}</span>
        ))}
      </div>
    </div>
  );
}
