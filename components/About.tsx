import { DATA } from "@/data/portfolio";

export default function About() {
  return (
    <div className="sec">
      <div className="about-inner">
        <h2 className="about-title">About <span className="gt">Me</span></h2>
        <div className="about-body">
          {DATA.about.map((txt, i) => <p key={i}>{txt}</p>)}
        </div>
      </div>
    </div>
  );
}
