"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/projects", label: "Mes projets" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav style={{
      position: "fixed", top: "1.1rem", left: "50%", transform: "translateX(-50%)",
      zIndex: 900, background: "rgba(4,6,30,.80)", backdropFilter: "blur(20px)",
      border: "1px solid rgba(255,255,255,.1)", borderRadius: "14px",
      display: "inline-flex", alignItems: "center", gap: "2.4rem",
      padding: ".6rem 9rem", boxShadow: "0 4px 32px rgba(0,0,0,.45)", whiteSpace: "nowrap",
    }}>
      {links.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link key={href} href={href} style={{
            position: "relative", fontFamily: "var(--ff)", fontSize: "1rem", fontWeight: 500,
            color: "var(--txt)", padding: ".25rem 0 .55rem", transition: "all .3s",
            ...(active ? {
              background: "linear-gradient(90deg,#2FACF7 0%,#519FFC 40%,#3934F1 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            } : {}),
          }}>
            {label}
            {active && (
              <span style={{
                position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
                width: 6, height: 6, borderRadius: "50%",
                background: "#2FACF7", boxShadow: "0 0 8px 2px rgba(47,172,247,.9)",
                display: "block",
              }} />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
