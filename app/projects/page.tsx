import Image from "next/image";
import { BarChart2, BrainCircuit, TrendingUp, SearchCheck } from "lucide-react";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import RevealWrapper from "@/components/RevealWrapper";
import { DATA } from "@/data/portfolio";

const projectIcons: Record<string, React.ReactNode> = {
  chart:   <BarChart2 size={48} strokeWidth={1.2} />,
  ai:      <BrainCircuit size={48} strokeWidth={1.2} />,
  trend:   <TrendingUp size={48} strokeWidth={1.2} />,
  monitor: <SearchCheck size={48} strokeWidth={1.2} />,
};

type Project = { title: string; desc: string; tags: string[]; thumb: string | null; link: string; icon?: string };
function ProjectGrid({ list }: { list: Project[] }) {
  return (
    <div className="pgrid">
      {list.map((p, i) => (
        <div key={i} className="pcard reveal">
          <div className="pthumb">
            {p.thumb
              ? <Image src={p.thumb} alt={p.title} width={400} height={220} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              : <span className="pthumb-icon">{("icon" in p && typeof p.icon === "string") ? (projectIcons[p.icon] ?? p.icon) : ""}</span>
            }
          </div>
          <div className="pbody">
            <div className="ptitle">{p.title}</div>
            <div className="pdesc">{p.desc}</div>
            <div className="pfoot">
              <div className="ptags">{p.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}</div>
              <a href={p.link} className="plink">Vérifier le site en direct →</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <RevealWrapper>
      <div className="proj-hero">
        <h1>UNE SÉLECTION DE <span className="gt-ul">MES PROJETS</span></h1>
      </div>
      <div className="p-lbl">— Data Engineering &amp; Pipelines</div>
      <ProjectGrid list={DATA.projects.engineering} />
      <div className="p-lbl">— Analytics &amp; Visualisation</div>
      <ProjectGrid list={DATA.projects.analytics} />
      <CTA />
      <Footer />
    </RevealWrapper>
  );
}
