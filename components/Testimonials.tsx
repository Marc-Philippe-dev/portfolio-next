"use client";
import { useState } from "react";
import Image from "next/image";
import { DATA } from "@/data/portfolio";

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const total = DATA.testimonials.length;
  return (
    <div className="sec">
      <h2 className="sec-title">Mots aimables de <span className="gt-ul">clients satisfaits</span></h2>
      <div className="test-carousel">
        <div className="test-track" style={{ transform: `translateX(-${idx * (50 + 2)}%)` }}>
          {DATA.testimonials.map((t, i) => (
            <div key={i} className="test-card">
              <p className="test-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="test-author">
                <div className="test-av"><Image src={t.avatar} alt={t.name} width={50} height={50} /></div>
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
