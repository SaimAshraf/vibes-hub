import { memo, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { useLetsTalk } from "@/components/nexivo/LetsTalk";
import { PHONE_TEL, nexivoSocials } from "@/data/site";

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


/* ==========================================================
   FlowRibbons — the "Let's talk" background, drawn as vectors
   so it is sharp on any screen. Two twisted ribbons (teal, lime)
   are each one wide SVG that slides sideways on its own GPU layer;
   the path repeats every 1000 units, so the loop is seamless.
   ========================================================== */
const P = 1000; // one period, in viewBox units
const ribbon = (phase: number, amp: number, twist: number, strands: number, cy: number) => {
  const paths: string[] = [];
  for (let i = 0; i < strands; i++) {
    const th = (i / strands) * Math.PI * 2;
    let d = "";
    for (let x = 0; x <= P * 2; x += 8) {
      const t = (x / P) * Math.PI * 2;
      const y = cy + amp * Math.sin(t + phase) + twist * Math.sin(t * 2 + th) * (0.55 + 0.45 * Math.cos(t + phase));
      d += (x ? "L" : "M") + x + " " + y.toFixed(1);
    }
    paths.push(d);
  }
  return paths;
};
const TEAL = ribbon(0, 160, 84, 34, 300);
const LIME = ribbon(Math.PI, 160, 84, 34, 300);

const RibbonLayer = ({ paths, color, cls }: { paths: string[]; color: string; cls: string }) => (
  <svg className={`nx-rib ${cls}`} viewBox={`0 0 ${P * 2} 600`} preserveAspectRatio="none" aria-hidden="true">
    {/* soft body: a few wide, faint strokes give the ribbon volume without a blur filter */}
    <g fill="none" stroke={color} strokeWidth="14" strokeOpacity=".035" strokeLinecap="round">
      {paths.filter((_, i) => i % 3 === 0).map((d, i) => <path key={i} d={d} vectorEffect="non-scaling-stroke" />)}
    </g>
    <g fill="none" stroke={color} strokeWidth="1.2" strokeOpacity=".55">
      {paths.map((d, i) => <path key={i} d={d} vectorEffect="non-scaling-stroke" strokeOpacity={0.25 + ((i * 7) % 10) / 22} />)}
    </g>
  </svg>
);

export const FlowRibbons = memo(() => (
  <div className="nx-ribs" aria-hidden="true">
    <div className="nx-ribs-glow" />
    <RibbonLayer paths={TEAL} color="#17deca" cls="nx-rib--a" />
    <RibbonLayer paths={LIME} color="#b8ff3d" cls="nx-rib--b" />
  </div>
));

/** The closing "Let's talk." band used on every redesigned page. */
export const NxCta = ({ line = "Tell us what eats your team’s day." }: { line?: string }) => {
  const { open } = useLetsTalk();
  return (
    <section className="nxh-wrap nxh-cta-sec" id="contact">
      <div className="nxh-cta">
        <FlowRibbons />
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

/* ==========================================================
   Reveal — one observer for the whole page. Blocks fade and rise
   in as they enter the screen, staggered with their siblings.
   Only opacity and `translate` change, and the helper classes are
   removed once done, so hover effects keep their own transitions.
   ========================================================== */
const REVEAL = [
  ".nxh-head", ".nxh-np", ".nxh-sw-card", ".nxh-wp-intro > *", ".nxh-filters", ".nxh-wp-grid > *",
  ".nxs-svc-copy > *", ".nxs-flow-head", ".nxs-ind-card", ".nxs-steps li", ".nxs-steps-sec > h2",
  ".nxp-st-card", ".nxp-why article", ".nxp-mod", ".nxp-price article", ".nxp-live", ".nxp-rail-cap", ".nxp-show-sec > h2",
  ".nxpr-flag", ".nxpr-card-copy > *", ".nxpr-inc > h2", ".nxpr-inc-grid article",
  ".nxa-photo", ".nxa-view", ".nxa-pr-card", ".nxa-does > h2", ".nxa-does-list a", ".nxa-face",
  ".nxc-start-sec > h2", ".nxc-card", ".nxc-tile", ".nxc-np", ".nxh-cta-in > *",
].join(",");

export const useReveal = (key: string) => {
  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let io: IntersectionObserver | null = null;
    const raf = requestAnimationFrame(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
      const vh = window.innerHeight;
      io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io!.unobserve(el);
          el.classList.add("rv-in");
          const done = () => { el.classList.remove("rv", "rv-in"); el.style.removeProperty("--rvd"); };
          window.setTimeout(done, 1300 + (parseInt(el.style.getPropertyValue("--rvd")) || 0));
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      for (const el of els) {
        // anything already on screen at load stays put — no flash
        if (el.getBoundingClientRect().top < vh * 0.9) continue;
        // cards inside sideways scrollers stay put: they would otherwise sit hidden until swiped to
        if (el.closest(".nx-deck, .nxh-build, .nxh-marq")) continue;
        const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
        const i = Math.min(sibs.indexOf(el), 5);
        el.style.setProperty("--rvd", `${Math.max(0, i) * 80}ms`);
        el.classList.add("rv");
        io.observe(el);
      }
    });
    return () => { cancelAnimationFrame(raf); io?.disconnect(); };
  }, [key]);
};

/* ==========================================================
   Deck — on phones, a long stack becomes a swipeable 3D deck:
   the centred card sits flat, its neighbours tilt away. On larger
   screens it is just the normal layout (all deck styling lives in
   the phone media query). One IntersectionObserver, no scroll
   listeners, and nothing re-renders while the finger moves.
   ========================================================== */
export const Deck = ({ className, children, label, as: Tag = "div", id }: {
  className: string; children: ReactNode; label: string; as?: "div" | "section"; id?: string;
}) => {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    setCount(items.length);
    const mark = (a: number) => items.forEach((c, i) => c.setAttribute("data-deck", i === a ? "on" : i < a ? "l" : "r"));
    mark(0);
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.isIntersecting) { const a = items.indexOf(e.target as HTMLElement); mark(a); setActive(a); }
      }
    }, { root: el, threshold: 0.6 });
    items.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);
  const go = (i: number) => {
    const el = track.current;
    const c = el?.children[Math.max(0, Math.min(count - 1, i))] as HTMLElement | undefined;
    if (el && c) el.scrollTo({ left: c.offsetLeft - (el.clientWidth - c.clientWidth) / 2, behavior: "smooth" });
  };
  return (
    <Tag className="nx-deck-wrap" id={id}>
      <div ref={track} className={`${className} nx-deck`} aria-label={label}>{children}</div>
      {count > 1 && (
        <div className="nx-deck-nav">
          <button type="button" aria-label="Previous" onClick={() => go(active - 1)} disabled={active === 0}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg></button>
          <div className="nx-deck-dots">
            {Array.from({ length: count }, (_, i) => <button key={i} type="button" aria-label={`Go to ${i + 1}`} className={i === active ? "on" : ""} onClick={() => go(i)} />)}
          </div>
          <span className="nx-deck-count"><b>{String(active + 1).padStart(2, "0")}</b> / {String(count).padStart(2, "0")}</span>
          <button type="button" aria-label="Next" onClick={() => go(active + 1)} disabled={active === count - 1}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg></button>
        </div>
      )}
    </Tag>
  );
};
