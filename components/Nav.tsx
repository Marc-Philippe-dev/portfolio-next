"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { X, Menu } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type NavDict = Dictionary["nav"];

export default function Nav({ lang, dict }: { lang: string; dict: NavDict }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const links = [
    { href: `/${lang}`,          label: dict.home },
    { href: `/${lang}/projects`, label: dict.projects },
    { href: `/${lang}/contact`,  label: dict.contact },
  ];

  function switchLang() {
    const other = lang === "fr" ? "en" : "fr";
    const stripped = pathname.replace(/^\/(fr|en)/, "") || "/";
    router.push(`/${other}${stripped}`);
    setOpen(false);
  }

  // close drawer on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  // lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* ── DESKTOP NAV ── */}
      <nav className="nav-desktop">
        {links.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className={`nav-link${active ? " nav-link-active" : ""}`}>
              {label}
              {active && <span className="nav-dot" />}
            </Link>
          );
        })}
        <button className="nav-lang" onClick={switchLang}>{dict.switchLang}</button>
      </nav>

      {/* ── MOBILE NAV ── */}
      <header className="nav-mobile-bar">
        <span className="nav-mobile-logo">MG</span>
        <div className="nav-mobile-actions">
          <button className="nav-lang nav-lang-mobile" onClick={switchLang}>{dict.switchLang}</button>
          <button className="nav-burger" onClick={() => setOpen(true)} aria-label="Menu">
            <Menu size={22} strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* ── DRAWER ── */}
      <div className={`nav-drawer-backdrop${open ? " open" : ""}`} onClick={() => setOpen(false)} />
      <div className={`nav-drawer${open ? " open" : ""}`}>
        <button className="nav-drawer-close" onClick={() => setOpen(false)} aria-label="Fermer">
          <X size={22} strokeWidth={2} />
        </button>
        <nav className="nav-drawer-links">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} className={`nav-drawer-link${active ? " active" : ""}`}>
                {label}
              </Link>
            );
          })}
        </nav>
        <button className="nav-lang nav-drawer-lang" onClick={switchLang}>{dict.switchLang}</button>
      </div>
    </>
  );
}
