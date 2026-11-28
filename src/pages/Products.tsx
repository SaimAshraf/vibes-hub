import { useEffect, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronDown, Cloud, GraduationCap, Headphones, Users } from "lucide-react";
import { useLetsTalk } from "@/components/nexivo/LetsTalk";
import { products, type Product } from "@/data/products";
import { MiniApp, MINI } from "@/components/nexivo/MiniApp";
import { NxCta, IconArrow, IconArrowUpRight, IconCheck, useInView, usePointerDepth, Deck } from "@/components/nexivo/NxBits";
import "@/styles/home.css";
import "@/styles/nx-pages.css";

import npWordmark from "@/assets/home/nexpos-wordmark.png";
import npDash from "@/assets/home/nexpos-dashboard.webp";
import counter from "@/assets/np/counter.webp";
import burger from "@/assets/np/burger-sh.webp";
import imgCommerce from "@/assets/svc/ind-commerce.webp";
import imgFactory from "@/assets/svc/ind-factory.webp";
import imgMess from "@/assets/svc/ind-mess.webp";
import imgData from "@/assets/svc/ind-intelligence.webp";

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const PHOTO: Record<string, string> = { bizzops: imgCommerce, fms: imgFactory, "mess-erp": imgMess, pims: imgData };

/* ==========================================================
   HERO — a fanned deck of our product windows in 3D
   ========================================================== */
const Hero = () => {
  const scene = usePointerDepth<HTMLDivElement>();
  return (
    <section className="nxh-wrap nxpr-hero">
      <div className="nxpr-hero-copy">
        <span className="nxs-pill"><i />Products</span>
        <h1>Ready-made systems, <em className="nxh-grad-text">built for the floor.</em></h1>
        <p>Five products, each shaped around one kind of business. Set up for you, running in weeks.</p>
        <div className="nxpr-names">
          {["NexPOS", "BizzOps", "FMS", "Mess ERP", "PIMS"].map((n, i) => (
            <a key={n} href={i === 0 ? "#nexpos" : `#${products[i - 1].slug}`}>{n}</a>
          ))}
        </div>
      </div>
      <div className="nxpr-scene" ref={scene} aria-hidden="true">
        <div className="nxpr-stage">
          <div className="nxs-l nxpr-d nxpr-d--1" style={{ "--d": 8 } as CSSProperties}><MiniApp d={MINI.pims} /></div>
          <div className="nxs-l nxpr-d nxpr-d--2" style={{ "--d": 18 } as CSSProperties}><MiniApp d={MINI["mess-erp"]} /></div>
          <div className="nxs-l nxpr-d nxpr-d--3" style={{ "--d": 28 } as CSSProperties}><MiniApp d={MINI.fms} /></div>
          <div className="nxs-l nxpr-d nxpr-d--4" style={{ "--d": 40 } as CSSProperties}><MiniApp d={MINI.bizzops} /></div>
          <div className="nxs-l nxpr-d nxpr-d--5" style={{ "--d": 54 } as CSSProperties}>
            <div className="nxpr-shot"><div className="nxs-browser"><span /><span /><span /><em>NexPOS · Live floor</em></div><img src={npDash} alt="" /></div>
          </div>
          <div className="nxs-l nxpr-burger" style={{ "--d": 74 } as CSSProperties}><img className="nxh-float-2" src={burger} alt="" /></div>
        </div>
      </div>
    </section>
  );
};

/* ==========================================================
   FLAGSHIP — NexPOS
   ========================================================== */
const Flagship = () => (
  <section className="nxh-wrap nxpr-flag-sec" id="nexpos">
    <Link to="/products/nexpos" className="nxpr-flag">
      <img className="nxpr-flag-bg" src={counter} alt="" loading="lazy" decoding="async" />
      <div className="nxpr-flag-copy">
        <small>Flagship · 01</small>
        <img src={npWordmark} alt="NexPOS" width={220} height={51} loading="lazy" />
        <h2>Restaurant &amp; café POS, built for the <span>rush.</span></h2>
        <p>Counter, kitchen, tables, stock and the owner’s phone, in one system.</p>
        <div className="nxpr-flag-cta"><span className="nxh-btn nxh-btn--red">Explore NexPOS <IconArrow /></span><span>from <b>Rs 2,999</b>/month</span></div>
      </div>
      <div className="nxpr-flag-art">
        <img src={npDash} alt="NexPOS live floor dashboard" loading="lazy" decoding="async" />
      </div>
    </Link>
  </section>
);

/* ==========================================================
   PRODUCT CARDS — visual header, details drop down
   ========================================================== */
const ProductCard = ({ p, index, open, onToggle }: { p: Product; index: number; open: boolean; onToggle: () => void }) => {
  const { open: openTalk } = useLetsTalk();
  const [ref, inView] = useInView<HTMLElement>(0.15);
  const d = MINI[p.slug];
  const panelId = `product-${p.slug}`;
  return (
    <article id={p.slug} ref={ref} className={`nxpr-card${open ? " is-open" : ""}${inView ? " in" : ""}${index % 2 ? " flip" : ""}`} style={{ "--ac": d.accent } as CSSProperties}>
      <div className="nxpr-card-top">
        <div className="nxpr-card-copy">
          <small>0{index + 2} · {p.audience}</small>
          <h2>{p.name}</h2>
          <p className="nxpr-desc">{p.descriptor}</p>
          <p>{p.promise}</p>
          <div className="nxpr-card-meta">
            {p.pricing && <span>from <b>{p.pricing.monthly}</b>/month</span>}
            <span>{p.timeline}</span>
          </div>
          <div className="nxpr-card-btns">
            <button type="button" className="nxh-btn nxpr-toggle" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
              {open ? "Hide details" : "See modules & pricing"} <ChevronDown />
            </button>
            {p.site
              ? <a className="nxh-btn nxh-btn--ghost" href={p.site} target="_blank" rel="noreferrer">Visit {host(p.site)} <IconArrowUpRight /></a>
              : <button type="button" className="nxh-btn nxh-btn--ghost" onClick={openTalk}>Book a demo</button>}
          </div>
        </div>
        <div className="nxpr-card-art">
          <img className="nxpr-card-photo" src={PHOTO[p.slug]} alt="" loading="lazy" decoding="async" />
          <div className="nxpr-card-win"><MiniApp d={d} /></div>
        </div>
      </div>

      <div id={panelId} className="nxpr-panel" role="region" aria-label={`${p.name} details`}>
        <div className="nxpr-panel-in">
          <div className="nxpr-panel-grid">
            <div>
              <h3>{p.modules.length} modules</h3>
              <div className="nxpr-chips">{p.modules.map((m) => <span key={m}>{m}</span>)}</div>
              <ul className="nxpr-strengths">{p.strengths.map((s) => <li key={s}><IconCheck />{s}</li>)}</ul>
            </div>
            {p.pricing && (
              <aside className="nxpr-price">
                <small>Pricing</small>
                <b>{p.pricing.monthly}<span>/month</span></b>
                {p.pricing.setup && <em>+ {p.pricing.setup} one-time setup</em>}
                <p>{p.pricing.note}</p>
                <ul>{p.pricing.includes.map((x) => <li key={x}><IconCheck />{x}</li>)}</ul>
                <button type="button" className="nxh-btn nxh-btn--grad" onClick={openTalk}>Talk to us about {p.name}</button>
              </aside>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

/* ==========================================================
   WHAT EVERY PRODUCT COMES WITH
   ========================================================== */
const INCLUDED = [
  [Users, "Unlimited users", "No per-seat fees as your team grows"],
  [Cloud, "Cloud, backups & security", "Hosted and looked after by us"],
  [GraduationCap, "Setup & training", "We move your data and train your staff"],
  [Headphones, "Local support", "Real people who know your business"],
] as const;
const Included = () => (
  <section className="nxh-wrap nxpr-inc-sec">
    <div className="nxpr-inc">
      <h2 className="nxs-h2">Every product <em className="nxh-teal">comes with</em></h2>
      <div className="nxpr-inc-grid">
        {INCLUDED.map(([Icon, t, c]) => <article key={t}><span><Icon /></span><b>{t}</b><p>{c}</p></article>)}
      </div>
      <p className="nxpr-inc-foot">Need something that isn’t here? <Link to="/services#software">We build custom software too <IconArrowUpRight /></Link></p>
    </div>
  </section>
);

const Products = () => {
  const { slug } = useParams();
  const [openSlug, setOpenSlug] = useState<string | null>(slug && products.some((p) => p.slug === slug) ? slug : null);

  useEffect(() => { document.title = "Products — NexPOS, BizzOps, FMS, Mess ERP & PIMS | Nexivo"; }, []);
  // Old /products/:slug links open that product here instead of a separate page.
  useEffect(() => {
    if (!slug) return;
    if (products.some((p) => p.slug === slug)) setOpenSlug(slug);
    const el = document.getElementById(slug);
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start", inline: "center" }), 150);
  }, [slug]);

  return (
    <div className="nxh nxpr">
      <Hero />
      <Flagship />
      <Deck as="section" className="nxh-wrap nxpr-list" label="More Nexivo products">
        {products.map((p, i) => (
          <ProductCard key={p.slug} p={p} index={i} open={openSlug === p.slug} onToggle={() => setOpenSlug(openSlug === p.slug ? null : p.slug)} />
        ))}
      </Deck>
      <Included />
      <NxCta line="Not sure which one fits? We’ll help you pick." />
    </div>
  );
};
export default Products;
