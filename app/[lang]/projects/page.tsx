import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import RevealWrapper from "@/components/RevealWrapper";
import { getDictionary, hasLocale } from "../dictionaries";
import { DATA } from "@/data/portfolio";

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

      <div className="work">
        {DATA.projects.map((x, i) => (
          <Link key={x.slug} href={`/${lang}/projects/${x.slug}`} className={`wcard reveal${i === 0 ? " wcard-lead" : ""}`} style={{ "--tint": x.tint } as React.CSSProperties}>
            <div className="wshot">
              <Image src={x.thumb} alt="" width={x.w} height={x.h} loading={i === 0 ? "eager" : "lazy"}
                sizes={i === 0 ? "(max-width: 900px) 100vw, 720px" : "(max-width: 640px) 100vw, (max-width: 900px) 50vw, 380px"} />
            </div>
            <div className="wtext">
              <h2>{p.items[i].title}</h2>
              <p>{p.items[i].desc}</p>
              <div className="wmeta">{x.tags.join(" · ")}</div>
              <span className="wlink">{p.viewLink}</span>
            </div>
          </Link>
        ))}
      </div>

      <CTA dict={dict.cta} href={`/${lang}/contact`} />
      <Footer />
    </RevealWrapper>
  );
}
