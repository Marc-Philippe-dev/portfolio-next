"use client";
export default function Background() {
  return (
    <div id="bg" aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div className="orb" style={{ width: 483, height: 459, top: "50%", left: "50%", transform: "translate(-50%,-20%)", background: "radial-gradient(circle,#2F20C8 0%,transparent 65%)", position: "absolute", borderRadius: "50%", filter: "blur(100px)", opacity: 0.63 }} />
      <div className="orb" style={{ width: 600, height: 500, bottom: "5%", right: "5%", background: "radial-gradient(circle,rgba(47,32,200,.35) 0%,transparent 65%)", position: "absolute", borderRadius: "50%", filter: "blur(100px)", opacity: 0.63 }} />
      <div className="orb" style={{ width: 500, height: 400, top: "10%", left: "-5%", background: "radial-gradient(circle,rgba(47,32,200,.2) 0%,transparent 65%)", position: "absolute", borderRadius: "50%", filter: "blur(100px)", opacity: 0.63 }} />
    </div>
  );
}
