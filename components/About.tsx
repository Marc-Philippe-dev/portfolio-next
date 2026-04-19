import type { Dictionary } from "@/app/[lang]/dictionaries";

type AboutDict = Dictionary["about"];

export default function About({ dict }: { dict: AboutDict }) {
  return (
    <div className="sec">
      <div className="about-inner">
        <h2 className="about-title">About <span className="gt">Me</span></h2>
        <div className="about-body">
          {dict.paragraphs.map((txt, i) => <p key={i}>{txt}</p>)}
        </div>
      </div>
    </div>
  );
}
