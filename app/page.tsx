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

export default function Home() {
  return (
    <RevealWrapper>
      <Hero />
      <Ticker />
      <About />
      <div className="hdiv" />
      <Skills />
      <div className="hdiv" />
      <Services />
      <div className="hdiv" />
      <Formations />
      <div className="hdiv" />
      <Experiences />
      <div className="hdiv" />
      <Testimonials />
      <CTA />
      <Footer />
    </RevealWrapper>
  );
}
