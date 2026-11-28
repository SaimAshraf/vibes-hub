import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { ContactBand, PageIntro, ProductLink } from "@/components/nexivo/Visuals";
import { useLetsTalk } from "@/components/nexivo/LetsTalk";
import { products, type Product } from "@/data/products";
import hospitality from "@/assets/nexivo-hospitality.jpg";

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const ProductRow = ({ p, index, open, onToggle }: { p: Product; index: number; open: boolean; onToggle: () => void }) => {
  const { open: openTalk } = useLetsTalk();
  const panelId = `product-${p.slug}`;
  return (
    <article id={p.slug} className={`product-acc${open ? " is-open" : ""}`}>
      <button type="button" className="product-acc-head" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
        <span className="product-acc-num">0{index + 2}</span>
        <img src={p.image} alt="" loading="lazy" width={160} height={110} />
        <span className="product-acc-name">
          <b>{p.name}</b>
          <small>{p.descriptor} · {p.audience}</small>
        </span>
        <span className="product-acc-price">{p.pricing ? <>from <b>{p.pricing.monthly}</b>/mo</> : null}</span>
        <span className="product-acc-chev" aria-hidden="true"><ChevronDown className="size-5" /></span>
      </button>
      <div id={panelId} className="product-acc-panel" role="region" aria-label={`${p.name} details`}>
        <div className="product-acc-inner">
          <div className="product-acc-body">
            <div className="product-acc-main">
              <p className="product-acc-promise">{p.promise}</p>
              <h3>Modules</h3>
              <div className="product-acc-chips">{p.modules.map((m) => <span key={m}>{m}</span>)}</div>
              <ul className="product-acc-strengths">{p.strengths.map((s) => <li key={s}><Check className="size-4" />{s}</li>)}</ul>
            </div>
            {p.pricing && (
              <aside className="product-acc-pricing">
                <small>Pricing</small>
                <b>{p.pricing.monthly}<span>/month</span></b>
                {p.pricing.setup && <em>+ {p.pricing.setup} one-time setup</em>}
                <p>{p.pricing.note}</p>
                <ul>{p.pricing.includes.map((x) => <li key={x}><Check className="size-4" />{x}</li>)}</ul>
                <i>{p.timeline}</i>
              </aside>
            )}
          </div>
          <div className="product-acc-actions">
            {p.site && (
              <a className="product-acc-btn primary" href={p.site} target="_blank" rel="noreferrer">Visit {host(p.site)} <ArrowUpRight className="size-4" /></a>
            )}
            <button type="button" className={`product-acc-btn${p.site ? "" : " primary"}`} onClick={openTalk}>Talk to us about {p.name}</button>
          </div>
        </div>
      </div>
    </article>
  );
};

const Products = () => {
  const { slug } = useParams();
  const [openSlug, setOpenSlug] = useState<string | null>(slug && products.some((p) => p.slug === slug) ? slug : null);
  const listRef = useRef<HTMLElement | null>(null);

  useEffect(() => { document.title = "Business Software Products — Nexivo"; }, []);
  // Old /products/:slug links open that product here instead of a separate page.
  useEffect(() => {
    if (!slug) return;
    const el = document.getElementById(slug);
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
  }, [slug]);

  return <>
    <PageIntro label="Nexivo products" title={<>Built for the work.<br/><em>Not the category.</em></>} copy="A family of connected operating systems shaped around restaurants, commerce, institutions and production floors." />
    <section className="container products-lead"><img src={hospitality} alt="Hospitality business running Nexivo software" width={1600} height={1100}/><div><small>Flagship / 01</small><h2>NexPos</h2><p>Restaurant and café POS built around service pressure, local compliance and owner visibility.</p><ProductLink to="/products/nexpos">Explore NexPos</ProductLink></div></section>
    <section ref={listRef} className="section container product-acc-list" aria-label="More Nexivo products">
      {products.map((p, i) => (
        <ProductRow key={p.slug} p={p} index={i} open={openSlug === p.slug} onToggle={() => setOpenSlug(openSlug === p.slug ? null : p.slug)} />
      ))}
    </section>
    <ContactBand />
  </>;
};
export default Products;
