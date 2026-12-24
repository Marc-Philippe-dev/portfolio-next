import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { BarChart2, BrainCircuit, TrendingUp, SearchCheck } from "lucide-react";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import RevealWrapper from "@/components/RevealWrapper";
import { getDictionary, hasLocale } from "../dictionaries";
import { DATA } from "@/data/portfolio";

const projectIcons: Record<string, React.ReactNode> = {
  chart:   <BarChart2 size={48} strokeWidth={1.2} />,
  ai:      <BrainCircuit size={48} strokeWidth={1.2} />,
  trend:   <TrendingUp size={48} strokeWidth={1.2} />,
  monitor: <SearchCheck size={48} strokeWidth={1.2} />,
};

type ProjectMeta = { tags: string[]; thumb: string | null; link: string; icon?: string };
type ProjectText = { title: string; desc: string };

function ProjectGrid({ meta, text, viewLink, lang }: { meta: ProjectMeta[]; text: ProjectText[]; viewLink: string; lang: string }) {
  return (
    <div className="pgrid">
      {meta.map((p, i) => (
        <div key={i} className="pcard reveal">
          <div className="pthumb">
            {p.thumb
              ? <Image src={p.thumb} alt={text[i]?.title ?? ""} width={400} height={220} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              : <span className="pthumb-icon">{p.icon ? (projectIcons[p.icon] ?? p.icon) : ""}</span>
            }
          </div>
          <div className="pbody">
            <div className="ptitle">{text[i]?.title}</div>
            <div className="pdesc">{text[i]?.desc}</div>
            <div className="pfoot">
              <div className="ptags">{p.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}</div>
              {p.link.startsWith("/")
                ? <Link href={`/${lang}${p.link}`} className="plink">{viewLink}</Link>
                : p.link !== "#" && <a href={p.link} className="plink" target="_blank" rel="noopener noreferrer">{viewLink}</a>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function Projects({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const p = dict.projects;

  return (
    <RevealWrapper>
      <div className="proj-hero">
        <h1>{p.heroLine1} <span className="gt-ul">{p.heroLine2}</span></h1>
      </div>
      <div className="p-lbl">{p.engineeringLabel}</div>
      <ProjectGrid meta={DATA.projects.engineering} text={p.engineering} viewLink={p.viewLink} lang={lang} />
      <div className="p-lbl">{p.analyticsLabel}</div>
      <ProjectGrid meta={DATA.projects.analytics} text={p.analytics} viewLink={p.viewLink} lang={lang} />
      <CTA dict={dict.cta} href={`/${lang}/contact`} />
      <Footer />
    </RevealWrapper>
  );
}
