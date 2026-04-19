"use client";
import { useState } from "react";
import Image from "next/image";
import { DATA } from "@/data/portfolio";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type TestDict = Dictionary["testimonials"];

export default function Testimonials({ dict }: { dict: TestDict }) {
  const [idx, setIdx] = useState(0);
  const total = dict.items.length;
  return (
    <div className="sec">
      <h2 className="sec-title" dangerouslySetInnerHTML={{ __html: dict.sectionTitle.replace(/(.+) ([\w]+)$/, '$1 <span class="gt-ul">$2</span>') }} />
      <div className="test-carousel">
        <div className="test-track" style={{ transform: `translateX(-${idx * (50 + 2)}%)` }}>
          {dict.items.map((t, i) => (
            <div key={i} className="test-card">
              <p className="test-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="test-author">
                <div className="test-av"><Image src={DATA.testimonials[i].avatar} alt={t.name} width={50} height={50} /></div>
                <div>
                  <div className="test-name">{t.name}</div>
                  <div className="test-role-txt">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="test-nav">
        <button className="test-btn" onClick={() => setIdx(Math.max(0, idx - 1))}>←</button>
        <button className="test-btn" onClick={() => setIdx(Math.min(total - 2, idx + 1))}>→</button>
      </div>
    </div>
  );
}
