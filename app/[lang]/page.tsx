import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Formations from "@/components/Formations";
import Experiences from "@/components/Experiences";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import RevealWrapper from "@/components/RevealWrapper";
import { getDictionary, hasLocale } from "./dictionaries";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <RevealWrapper>
      <Hero dict={dict.hero} lang={lang} />
      <Ticker />
      <About dict={dict.about} />
      <div className="hdiv" />
      <Skills dict={dict.skills} lang={lang} />
      <div className="hdiv" />
      <Services dict={dict.services} />
      <div className="hdiv" />
      <Formations dict={dict.formations} />
      <div className="hdiv" />
      <Experiences dict={dict.experiences} />
      <div className="hdiv" />
      {/* <Testimonials dict={dict.testimonials} /> */}
      <CTA dict={dict.cta} href={`/${lang}/contact`} />
      <Footer />
    </RevealWrapper>
  );
}
