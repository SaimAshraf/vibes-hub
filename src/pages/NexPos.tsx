import { useEffect, type CSSProperties } from "react";
import { ChefHat, CloudOff, MapPinCheck, MessageCircleMore, MonitorSmartphone, ReceiptText, QrCode, Bell, Wifi } from "lucide-react";
import { useLetsTalk } from "@/components/nexivo/LetsTalk";
import { liveSites, nexposSocials } from "@/data/site";
import { NxCta, IconArrowUpRight, IconCheck, IconMail, useInView, usePointerDepth, Deck } from "@/components/nexivo/NxBits";
import "@/styles/home.css";
import "@/styles/nx-pages.css";

import wordmark from "@/assets/home/nexpos-wordmark.png";
import dashboard from "@/assets/home/nexpos-dashboard.webp";
import burger from "@/assets/np/burger-sh.webp";
import wings from "@/assets/np/wings-sh.webp";
import chilli from "@/assets/home/chilli.webp";
import coke from "@/assets/np/coke-sh.webp";
import mint from "@/assets/home/mint.webp";
import dashModules from "@/assets/np/dash-modules.webp";
import dashClean from "@/assets/np/dash-clean.webp";
import counter from "@/assets/np/counter.webp";
import tKitchen from "@/assets/np/t-kitchen.webp";
import tDining from "@/assets/np/t-dining.webp";
import tPatio from "@/assets/np/t-patio.webp";
import tBar from "@/assets/np/t-bar.webp";
import foodTable from "@/assets/np/food-table.webp";
import fBeverage from "@/assets/np/food-beverage.webp";
import fBreakfast from "@/assets/np/food-breakfast.webp";
import fDessert from "@/assets/np/food-dessert.webp";
import fDinner from "@/assets/np/food-dinner.webp";
import fLunch from "@/assets/np/food-lunch.webp";
import fSnack from "@/assets/np/food-snack.webp";
import fStarter from "@/assets/np/food-starter.webp";
import fDefault from "@/assets/np/food-default.webp";

const SITE = liveSites.nexpos;

/* ==========================================================
   HERO — dashboard in 3D with food at different depths
   ========================================================== */
const Hero = () => {
  const { open } = useLetsTalk();
  const scene = usePointerDepth<HTMLDivElement>();
  return (
    <section className="nxp-hero">
      <div className="nxp-hero-glow" aria-hidden="true" />
      <div className="nxh-wrap nxp-hero-in">
        <div className="nxp-hero-copy">
          <img className="nxp-wordmark" src={wordmark} alt="NexPOS" width={240} height={56} />
          <span className="nxh-np-pill"><i />Restaurant &amp; café POS · Pakistan</span>
          <h1>Built for hospitality. <span>Not adapted from retail.</span></h1>
          <p>Counter, kitchen, tables, stock and the owner’s phone. One system that keeps up with the rush.</p>
          <div className="nxp-hero-btns">
            <a className="nxh-btn nxh-btn--red nxh-btn--lg" href={SITE} target="_blank" rel="noopener noreferrer">Visit nexposltd.com <IconArrowUpRight /></a>
            <button type="button" className="nxh-btn nxh-btn--ghost nxh-btn--lg" onClick={open}><IconMail />Book a demo</button>
          </div>
          <div className="nxh-np-stats">
            <div><b>Rs 2,999</b><span>from / month</span></div>
            <div><b>22</b><span>modules</span></div>
            <div><b>FBR · PRA</b><span>ready invoices</span></div>
            <div><b style={{ color: "#E3372D" }}>Offline</b><span>keeps billing</span></div>
          </div>
        </div>

        <div className="nxp-scene" ref={scene} aria-hidden="true">
          <div className="nxp-stage">
            <div className="nxs-l nxp-l--dash" style={{ "--d": 14 } as CSSProperties}><img src={dashboard} alt="" /></div>
            <div className="nxs-l nxp-l--toast1" style={{ "--d": 44 } as CSSProperties}><div className="nxh-float"><div className="nxp-toast"><span><QrCode /></span><div><b>Table 7 · new QR order</b><em>2 burgers, 1 wings · Rs 2,340</em></div></div></div></div>
            <div className="nxs-l nxp-l--toast2" style={{ "--d": 54 } as CSSProperties}><div className="nxh-float-2"><div className="nxp-toast"><span><Bell /></span><div><b>Kitchen · ticket fired</b><em>ready in 12 min</em></div></div></div></div>
            <div className="nxs-l nxp-l--toast3" style={{ "--d": 36 } as CSSProperties}><div className="nxp-toast nxp-toast--sm"><span><Wifi /></span><div><b>Internet down?</b><em>Still billing offline</em></div></div></div>
            <div className="nxs-l nxp-l--burger" style={{ "--d": 70 } as CSSProperties}><img className="nxh-float-2" src={burger} alt="" /></div>
            <div className="nxs-l nxp-l--wings" style={{ "--d": 58 } as CSSProperties}><img className="nxh-float" src={wings} alt="" /></div>
            <div className="nxs-l nxp-l--coke" style={{ "--d": 64 } as CSSProperties}><img className="nxh-float-2" src={coke} alt="" /></div>
            <div className="nxs-l nxp-l--chilli" style={{ "--d": 30 } as CSSProperties}><img src={chilli} alt="" /></div>
            <div className="nxs-l nxp-l--mint" style={{ "--d": 80 } as CSSProperties}><img src={mint} alt="" /></div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ==========================================================
   FOOD RAIL — a tilted 3D plane of dishes sliding by
   ========================================================== */
const FOOD = [fBreakfast, fLunch, fSnack, fDinner, fStarter, fDessert, fBeverage, fDefault];
const FoodRail = () => (
  <section className="nxp-rail" aria-label="Dishes served on NexPOS">
    <div className="nxp-rail-plane">
      <div className="nxp-rail-track">
        {[...FOOD, ...FOOD].map((src, i) => <img key={i} src={src} alt="" loading="lazy" decoding="async" />)}
      </div>
    </div>
    <p className="nxp-rail-cap">From paratha breakfasts to late-night BBQ. <b>Every order, every table.</b></p>
  </section>
);

/* ==========================================================
   STATIONS
   ========================================================== */
const STATIONS = [
  { img: counter, t: "Counter POS", s: "Fast billing with tax-ready invoices" },
  { img: tKitchen, t: "Kitchen display", s: "Tickets land on screen, no shouting" },
  { img: tDining, t: "Tables & waiters", s: "Live floor map, orders from a phone" },
  { img: tPatio, t: "QR table ordering", s: "Guests scan, order and pay" },
  { img: foodTable, t: "Inventory & recipes", s: "Every plate deducts its stock" },
  { img: dashClean, t: "Owner reports", s: "Daily sales on WhatsApp at close" },
];
const Stations = () => (
  <section className="nxh-wrap nxp-st-sec">
    <div className="nxh-head">
      <h2 className="nxp-h2">Every station. <span>One system.</span></h2>
      <p className="nxs-sub">Counter, kitchen, floor and office, finally in sync.</p>
    </div>
    <Deck className="nxp-st" label="Stations">
      {STATIONS.map((x, i) => (
        <figure key={x.t} className="nxp-st-card">
          <div className="nxp-st-img"><img src={x.img} alt={x.t} loading="lazy" decoding="async" /></div>
          <figcaption><small>0{i + 1}</small><b>{x.t}</b><span>{x.s}</span></figcaption>
        </figure>
      ))}
    </Deck>
  </section>
);

/* ==========================================================
   SHOWCASE — the dashboard lands flat as it scrolls in
   ========================================================== */
const Showcase = () => {
  const [ref, inView] = useInView<HTMLElement>(0.2);
  return (
    <section ref={ref} className={`nxh-wrap nxp-show-sec${inView ? " in" : ""}`}>
      <h2 className="nxp-h2 nxp-center">See the whole floor <span>live.</span></h2>
      <div className="nxp-show">
        <div className="nxp-show-glow" aria-hidden="true" />
        <img className="nxp-show-img" src={dashModules} alt="NexPOS dashboard with live floor, kitchen tickets, today’s sales and modules" loading="lazy" decoding="async" />
        <span className="nxp-callout nxp-callout--1"><i />Live table map</span>
        <span className="nxp-callout nxp-callout--2"><i />Kitchen tickets</span>
        <span className="nxp-callout nxp-callout--3"><i />Today’s sales</span>
        <span className="nxp-callout nxp-callout--4"><i />Every module, one tap</span>
      </div>
    </section>
  );
};

/* ==========================================================
   WHY + MODULES
   ========================================================== */
const WHY = [
  [ReceiptText, "Tax compliant", "FBR and PRA integrations from day one"],
  [CloudOff, "Works offline", "Keeps billing when the internet drops"],
  [ChefHat, "Hospitality native", "Tables, tickets and recipe costing"],
  [MessageCircleMore, "Owner on WhatsApp", "Daily sales summary at close"],
  [MapPinCheck, "Local support", "A team that knows Pakistani restaurants"],
  [MonitorSmartphone, "Grows with you", "One counter to many branches"],
] as const;
const GROUPS = [
  ["Core operations", "POS & billing", "Table management", "Kitchen display", "Recipe costing"],
  ["Guest experience", "QR ordering", "3D interactive menu", "Loyalty & rewards", "Promotions"],
  ["Operations & growth", "Multi-branch", "Delivery & riders", "Shift management", "Central reporting"],
  ["Inventory & finance", "Live inventory", "Reorder alerts", "Accounting", "Expense tracking"],
  ["Compliance", "FBR integration", "PRA integration", "Tax-ready invoices"],
  ["Connected & mobile", "Mobile access", "WhatsApp owner report", "Offline operation"],
];
const Why = () => (
  <section className="nxh-wrap nxp-why-sec">
    <div className="nxp-why">
      {WHY.map(([Icon, t, c]) => (
        <article key={t}><span><Icon /></span><b>{t}</b><p>{c}</p></article>
      ))}
    </div>
    <div className="nxp-mod">
      <div className="nxp-mod-head">
        <h2 className="nxp-h2"><span>22</span> modules.<br />One platform.</h2>
        <img src={tBar} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="nxp-mod-grid">
        {GROUPS.map(([g, ...items]) => (
          <div key={g}><b>{g}</b><div>{items.map((x) => <span key={x}>{x}</span>)}</div></div>
        ))}
      </div>
    </div>
  </section>
);

/* ==========================================================
   PRICING + GO LIVE
   ========================================================== */
const PLANS = [
  { n: "Essential", a: "Single-counter cafés", p: "Rs 2,999", f: ["POS & compliant billing", "Core inventory", "Fast counter workflows"] },
  { n: "Pro", a: "Growing restaurants", p: "Rs 7,999", f: ["Tables and kitchen routing", "Recipe costing", "Mobile app access"] },
  { n: "Enterprise", a: "Multi-branch groups", p: "Rs 12,999", f: ["Multi-branch control", "Delivery management", "WhatsApp owner report"] },
];
const Pricing = () => (
  <section className="nxh-wrap nxp-price-sec">
    <div className="nxh-head">
      <h2 className="nxp-h2">Start where you are. <span>Grow without switching.</span></h2>
      <p className="nxs-sub">Monthly, in Pakistani Rupees. Annual billing saves more.</p>
    </div>
    <Deck className="nxp-price" label="Plans">
      {PLANS.map((p, i) => (
        <article key={p.n} className={i === 1 ? "hot" : ""}>
          {i === 1 && <em className="nxp-badge">Most popular</em>}
          <small>{p.a}</small>
          <h3>{p.n}</h3>
          <strong>{p.p}<span>/ month</span></strong>
          <ul>{p.f.map((x) => <li key={x}><IconCheck />{x}</li>)}</ul>
          <a className={`nxh-btn ${i === 1 ? "nxh-btn--red" : "nxh-btn--ghost"}`} href={SITE} target="_blank" rel="noopener noreferrer">Get {p.n} <IconArrowUpRight /></a>
        </article>
      ))}
    </Deck>
    <ol className="nxp-live">
      {["Discovery call", "Menu & setup", "Data moved in", "Team trained", "First live shift"].map((x, i) => (
        <li key={x}><span>{i + 1}</span>{x}</li>
      ))}
    </ol>
    <p className="nxp-follow">Follow NexPOS:
      <a href={nexposSocials.instagram} target="_blank" rel="noreferrer">Instagram</a>
      <a href={nexposSocials.facebook} target="_blank" rel="noreferrer">Facebook</a>
      <a href={nexposSocials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
    </p>
  </section>
);

const NexPos = () => {
  useEffect(() => { document.title = "NexPOS — Restaurant & Café POS by Nexivo"; }, []);
  return (
    <div className="nxh nxp">
      <Hero />
      <FoodRail />
      <Stations />
      <Showcase />
      <Why />
      <Pricing />
      <NxCta line="See NexPOS live on your own menu." />
    </div>
  );
};
export default NexPos;
