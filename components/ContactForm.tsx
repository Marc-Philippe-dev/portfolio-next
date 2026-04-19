"use client";
import { useState } from "react";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type FormDict = Dictionary["contact"]["form"];

export default function ContactForm({ dict }: { dict: FormDict }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <form className="cform" onSubmit={handleSubmit}>
      <div className="frow">
        <input className="fi" type="text" placeholder={dict.name} required />
        <input className="fi" type="email" placeholder={dict.email} required />
      </div>
      <input className="fi" type="text" placeholder={dict.subject} required />
      <textarea className="fi" placeholder={dict.message} required />
      <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
        {sent ? dict.sent : dict.send}
      </button>
    </form>
  );
}
