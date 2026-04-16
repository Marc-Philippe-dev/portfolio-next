import Link from "next/link";
import { DATA } from "@/data/portfolio";

export default function CTA() {
  const { ctaText, ctaSub, ctaBtn } = DATA;
  return (
    <div className="cta">
      <p className="cta-title">{ctaText}</p>
      <p className="cta-sub">{ctaSub}</p>
      <Link href="/contact" className="btn btn-cta">{ctaBtn} →</Link>
    </div>
  );
}
