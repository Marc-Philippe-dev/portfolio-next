import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { CASE_STUDIES, getCaseStudy } from "@/data/caseStudies";
import { getDictionary, hasLocale, locales } from "../../dictionaries";

type Params = Promise<{ lang: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => CASE_STUDIES.map(({ slug }) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const study = getCaseStudy(slug);
  if (!study || !hasLocale(lang)) return {};
  return { title: `${study[lang].title} — Marc Philippe GNANCADJA`, description: study[lang].intro };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const study = getCaseStudy(slug);
  if (!hasLocale(lang) || !study) notFound();
  const dict = getDictionary(lang);
  const t = study[lang];
  const [cover, ...others] = study.images;

  return (
    <>
      <article className="cs">
        <Link href={`/${lang}/projects`} className="cs-back">← {dict.nav.projects}</Link>
        <p className="cs-kicker">{t.kicker}</p>
        <h1 className="cs-title">{t.title}</h1>
        <p className="cs-intro">{t.intro}</p>
        <div className="ptags">{study.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div>

        <figure className="cs-fig">
          <Image src={`/assets/projects/${cover.src}.webp`} alt={t.captions[0]} width={cover.w} height={cover.h} sizes="(max-width: 1200px) 100vw, 1136px" loading="eager" />
          <figcaption>{t.captions[0]}</figcaption>
        </figure>

        <dl className="cs-facts">
          {t.facts.map((f) => (
            <div key={f.lbl}><dt>{f.lbl}</dt><dd>{f.val}</dd></div>
          ))}
        </dl>

        <div className="cs-sections">
          {t.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </section>
          ))}
        </div>

        {others.length > 0 && <div className="cs-gallery">
          {others.map((img, i) => (
            <figure key={img.src} className="cs-fig">
              <Image src={`/assets/projects/${img.src}.webp`} alt={t.captions[i + 1]} width={img.w} height={img.h} sizes="(max-width: 760px) 100vw, 556px" />
              <figcaption>{t.captions[i + 1]}</figcaption>
            </figure>
          ))}
        </div>}

        {t.note && <p className="cs-note">{t.note}</p>}
        {study.repo && (
          <a href={study.repo} className="btn btn-outline" target="_blank" rel="noopener noreferrer">{dict.projects.codeLink}</a>
        )}
      </article>
      <CTA dict={dict.cta} href={`/${lang}/contact`} />
      <Footer />
    </>
  );
}
