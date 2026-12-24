"use client";
import { useState } from "react";
import { DATA } from "@/data/portfolio";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type FormDict = Dictionary["contact"]["form"];

export default function ContactForm({ dict }: { dict: FormDict }) {
  const [opened, setOpened] = useState(false);

  // No mail server behind the site: the form opens the visitor's mail app with the message ready to send.
  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`;
    window.location.href = `mailto:${DATA.contact.email}?subject=${encodeURIComponent(String(f.get("subject")))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className="cform" onSubmit={handleSubmit}>
      <div className="frow">
        <input className="fi" type="text" placeholder={dict.name} name="name" aria-label={dict.name} required />
        <input className="fi" type="email" placeholder={dict.email} name="email" aria-label={dict.email} required />
      </div>
      <input className="fi" type="text" placeholder={dict.subject} name="subject" aria-label={dict.subject} required />
      <textarea className="fi" placeholder={dict.message} name="message" aria-label={dict.message} required />
      <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
        {dict.send}
      </button>
      {opened && <p role="status" className="cform-note">{dict.sent} <a href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}</a></p>}
    </form>
  );
}
