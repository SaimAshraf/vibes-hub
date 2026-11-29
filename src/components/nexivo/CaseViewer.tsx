import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { SITES, SOFTWARE } from "@/components/nexivo/WorkShowcase";
import { GALLERY } from "@/data/workGallery";
import { CASES } from "@/data/workCases";
import { useLetsTalk } from "@/components/nexivo/LetsTalk";
import "@/styles/case-viewer.css";

/* ==========================================================
   Case viewer — opens over the page when a project card is
   clicked. A tiny module-level store lets any card open it
   without prop drilling; <CaseViewerRoot/> lives in SiteShell.
   ========================================================== */
type State = { slug: string; order: string[] } | null;
let current: State = null;
const subs = new Set<(s: State) => void>();
export const openCase = (slug: string, order?: string[]) => { current = { slug, order: order?.length ? order : SITES.map((s) => s.slug) }; subs.forEach((f) => f(current)); };
const closeCase = () => { current = null; subs.forEach((f) => f(null)); };

const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === "l" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
  </svg>
);

const Viewer = ({ slug, order }: { slug: string; order: string[] }) => {
  const sw = SOFTWARE.find((s) => s.slug === slug);
  const site = order.every((o) => SOFTWARE.some((x) => x.slug === o)) && sw
    ? { name: sw.name, kind: sw.kind, url: sw.url, img: sw.img, concept: false, product: true }
    : { ...(SITES.find((s) => s.slug === slug) ?? SITES[0]), product: false };
  const c = CASES[slug];
  const shots = GALLERY[slug] ?? [site.img];
  const { open: openTalk } = useLetsTalk();
  const track = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(0);
  const idx = order.indexOf(slug);
  const go = useCallback((d: number) => { const n = order[(idx + d + order.length) % order.length]; openCase(n, order); }, [idx, order]);

  // which screen is centred
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.scrollLeft = 0; setActive(0);
    const items = Array.from(el.children) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setActive(items.indexOf(e.target as HTMLElement));
    }, { root: el, threshold: 0.6 });
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [slug]);

  const show = useCallback((i: number) => {
    const el = track.current; const k = el?.children[Math.max(0, Math.min(shots.length - 1, i))] as HTMLElement | undefined;
    if (el && k) el.scrollTo({ left: k.offsetLeft - (el.clientWidth - k.clientWidth) / 2, behavior: "smooth" });
  }, [shots.length]);

  useEffect(() => {
    closeBtn.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCase();
      else if (e.key === "ArrowRight") show(active + 1);
      else if (e.key === "ArrowLeft") show(active - 1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [active, show]);

  return (
    <div className="cv nxh-vars" role="dialog" aria-modal="true" aria-label={`${site.name} case study`} style={{ "--ac": c?.accent ?? "#17deca" } as CSSProperties}>
      <div className="cv-bg" aria-hidden="true"><i className="cv-grid" /><i className="cv-glow" /></div>

      <header className="cv-top">
        <div className="cv-crumb"><span>Our work</span><i />{String(idx + 1).padStart(2, "0")} / {String(order.length).padStart(2, "0")}</div>
        <div className="cv-nav">
          <button type="button" onClick={() => go(-1)} aria-label="Previous project"><Arrow dir="l" /><span>Prev</span></button>
          <button type="button" onClick={() => go(1)} aria-label="Next project"><span>Next</span><Arrow dir="r" /></button>
          <button type="button" ref={closeBtn} className="cv-close" onClick={closeCase} aria-label="Close"><i /><i /></button>
        </div>
      </header>

      <div className="cv-body" key={slug}>
        <section className="cv-stage">
          <div className="cv-track" ref={track}>
            {shots.map((src, i) => (
              <figure key={src} className={`cv-shot${i === active ? " on" : i < active ? " l" : " r"}`} onClick={() => i !== active && show(i)}>
                <div className="cv-bar"><i /><i /><i /><span>{site.url}</span><em>{c?.pages[i] ?? `Screen ${i + 1}`}</em></div>
                <img src={src} alt={`${site.name} — ${c?.pages[i] ?? `screen ${i + 1}`}`} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
              </figure>
            ))}
          </div>
          <div className="cv-ctrl">
            <button type="button" onClick={() => show(active - 1)} disabled={active === 0} aria-label="Previous screen"><Arrow dir="l" /></button>
            <div className="cv-thumbs">
              {shots.map((src, i) => (
                <button key={src} type="button" className={i === active ? "on" : ""} onClick={() => show(i)} aria-label={`Screen ${i + 1}`}>
                  <img src={src} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
            <span className="cv-count"><b>{String(active + 1).padStart(2, "0")}</b> / {String(shots.length).padStart(2, "0")}</span>
            <button type="button" onClick={() => show(active + 1)} disabled={active === shots.length - 1} aria-label="Next screen"><Arrow dir="r" /></button>
          </div>
        </section>

        <aside className="cv-info">
          <div className="cv-chips"><span className="cv-chip cv-chip--ac">{site.kind}</span>{site.concept ? <span className="cv-chip">Concept</span> : <span className="cv-chip cv-chip--live"><i />{site.product ? "Nexivo software" : "Client project"}</span>}</div>
          <h2>{site.name}</h2>
          <p className="cv-meta">{c?.where} · {c?.year}</p>
          <p className="cv-sum">{c?.summary}</p>
          {c && (
            <>
              <div className="cv-stats">{c.stats.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
              <h3>What we built</h3>
              <ul className="cv-built">{c.built.map((b) => <li key={b}>{b}</li>)}</ul>
              <h3>Stack</h3>
              <div className="cv-stack">{c.stack.map((t) => <span key={t}>{t}</span>)}</div>
            </>
          )}
          <button type="button" className="nxh-btn nxh-btn--grad cv-cta" onClick={() => { closeCase(); openTalk(); }}>{site.product ? `Book a ${site.name} demo` : "Build something like this"}</button>
        </aside>
      </div>
    </div>
  );
};

export const CaseViewerRoot = () => {
  const [st, setSt] = useState<State>(current);
  useEffect(() => { subs.add(setSt); return () => { subs.delete(setSt); }; }, []);
  useEffect(() => {
    if (!st) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = prev; };
  }, [st]);
  return st ? <Viewer slug={st.slug} order={st.order} /> : null;
};
