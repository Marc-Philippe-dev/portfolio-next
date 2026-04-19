import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type CTADict = Dictionary["cta"];

export default function CTA({ dict }: { dict: CTADict }) {
  return (
    <div className="cta">
      <p className="cta-title">{dict.text}</p>
      <p className="cta-sub">{dict.sub}</p>
      <Link href="contact" className="btn btn-cta">{dict.btn} →</Link>
    </div>
  );
}
