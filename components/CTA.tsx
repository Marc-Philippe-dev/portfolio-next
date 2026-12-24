import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type CTADict = Dictionary["cta"];

export default function CTA({ dict, href = "contact" }: { dict: CTADict; href?: string }) {
  return (
    <div className="cta">
      <p className="cta-title">{dict.text}</p>
      <p className="cta-sub">{dict.sub}</p>
      <Link href={href} className="btn btn-cta">{dict.btn} →</Link>
    </div>
  );
}
