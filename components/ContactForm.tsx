"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <form className="cform" onSubmit={handleSubmit}>
      <div className="frow">
        <input className="fi" type="text" placeholder="Votre nom" required />
        <input className="fi" type="email" placeholder="Votre mail" required />
      </div>
      <input className="fi" type="text" placeholder="L'objet" required />
      <textarea className="fi" placeholder="Message" required />
      <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
        {sent ? "Message envoyé ✓" : "Envoyer →"}
      </button>
    </form>
  );
}
