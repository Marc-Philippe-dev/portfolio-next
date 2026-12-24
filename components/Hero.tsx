import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Star, Rocket } from "lucide-react";
import { DATA } from "@/data/portfolio";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type HeroDict = Dictionary["hero"];

const statIcons: Record<string, React.ReactNode> = {
  lock:   <ShieldCheck size={22} strokeWidth={1.6} />,
  star:   <Star size={22} strokeWidth={1.6} />,
  rocket: <Rocket size={22} strokeWidth={1.6} />,
};

export default function Hero({ dict, lang }: { dict: HeroDict; lang: string }) {
  const { personal: p } = DATA;
  return (
    <section className="hero">
      <div className="hero-columns">
        <div className="hero-photo-col">
          <Image src={p.photo} alt={`${p.firstName} ${p.lastName}`} width={420} height={420} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} priority />
        </div>
        <div className="hero-text">
          <h1 className="hero-name">{p.firstName}<br />{p.lastName}</h1>
          <p className="hero-title">
            {dict.jobTitle.split("\n").map((line, i) => (
              <span key={i} style={i > 0 ? { display: "block" } : undefined}>{line}</span>
            ))}
          </p>
          <div className="hero-btns">
            <Link href={`/${lang}/contact`} className="btn btn-primary">{dict.ctaPrimary}</Link>
            <Link href={`/${lang}/projects`} className="btn btn-outline">{dict.ctaSecondary}</Link>
          </div>
        </div>
      </div>
      {/* <div className="hero-stats">
        {p.stats.map((s, i) => (
          <div key={i} className="stat-card">
            {"avatars" in s && s.avatars ? (
              <>
                <div>
                  <div className="stat-val">{s.val}</div>
                  <div className="stat-lbl">{dict.statLabels[0]}</div>
                </div>
                <div className="stat-avatars">
                  {s.avatars.map((a, j) => (
                    <div key={j} className="stat-av">
                      <Image src={a} alt="" width={44} height={44} />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="stat-icon">{"icon" in s ? (statIcons[s.icon as string] ?? s.icon) : ""}</div>
                <div>
                  <div className="stat-val">{s.val}</div>
                  <div className="stat-lbl">{dict.statLabels[i]}</div>
                </div>
              </>
            )}
          </div>
        ))}
      </div> */}
    </section>
  );
}
