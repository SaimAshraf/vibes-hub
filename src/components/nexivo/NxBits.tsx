import { useEffect, useRef, useState, type RefObject } from "react";
import { useLetsTalk } from "@/components/nexivo/LetsTalk";
import { PHONE_TEL, nexivoSocials } from "@/data/site";
import flow from "@/assets/home/flow.webp";

/* Shared pieces for the redesigned (.nxh) pages. */

export const WHATSAPP = `https://wa.me/${PHONE_TEL.replace(/\D/g, "")}`;

const svg = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const IconArrow = () => <svg {...svg}><path d="M5 12h14M13 5l7 7-7 7" /></svg>;
export const IconArrowUpRight = () => <svg {...svg}><path d="M7 17 17 7M8 7h9v9" /></svg>;
export const IconMail = () => <svg {...svg}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>;
export const IconWhatsApp = () => <svg {...svg}><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></svg>;
export const IconRecover = () => <svg {...svg}><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></svg>;
export const IconCheck = () => <svg {...svg}><path d="M20 6 9 17l-5-5" /></svg>;

/** Adds `in` once the element scrolls into view (runs once). */
export function useInView<T extends Element>(threshold = 0.18): [RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen];
}

/**
 * Pointer parallax for a 3D scene: writes --mx / --my (-1..1) on the element,
 * once per animation frame, only for fine pointers and when motion is allowed.
 * Children read the vars in their own transforms.
 */
export function usePointerDepth<T extends HTMLElement>(): RefObject<T> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || !window.matchMedia) return;
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const tick = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);
  return ref;
}

/** The closing "Let's talk." band used on every redesigned page. */
export const NxCta = ({ line = "Tell us what eats your team’s day." }: { line?: string }) => {
  const { open } = useLetsTalk();
  return (
    <section className="nxh-wrap nxh-cta-sec" id="contact">
      <div className="nxh-cta">
        <img src={flow} alt="" loading="lazy" decoding="async" />
        <div className="nxh-cta-in">
          <h2>Let’s <em className="nxh-grad-text">talk.</em></h2>
          <p>{line}</p>
          <div className="nxh-cta-btns">
            <button type="button" className="nxh-btn nxh-btn--grad nxh-btn--lg" onClick={open}><IconMail />Let’s talk</button>
            <a className="nxh-btn nxh-btn--glass nxh-btn--lg" href={WHATSAPP} target="_blank" rel="noreferrer"><IconWhatsApp />WhatsApp us</a>
            <a className="nxh-btn nxh-btn--ghost nxh-btn--lg" href={nexivoSocials.instagram} target="_blank" rel="noreferrer" style={{ borderColor: "rgba(242,245,247,.35)", background: "rgba(14,16,22,.55)" }}>DM us on Instagram</a>
          </div>
        </div>
      </div>
    </section>
  );
};
