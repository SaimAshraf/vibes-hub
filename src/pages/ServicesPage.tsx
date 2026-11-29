import { useEffect, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Bot, ChartNoAxesCombined, FileText, Globe, Megaphone, PhoneCall, UserCheck, Users, CalendarCheck } from "lucide-react";
import { useLetsTalk } from "@/components/nexivo/LetsTalk";
import { SITES } from "@/components/nexivo/WorkShowcase";
import { openCase } from "@/components/nexivo/CaseViewer";
import { NxCta, WHATSAPP, IconArrow, IconArrowUpRight, IconCheck, IconMail, IconWhatsApp, useInView, usePointerDepth, Deck } from "@/components/nexivo/NxBits";
import "@/styles/home.css";
import "@/styles/nx-pages.css";

import orb from "@/assets/home/orb.webp";
import chip from "@/assets/home/chip.webp";
import neonDash from "@/assets/svc/neon-dash.webp";
import clinicDash from "@/assets/home/work/sw-clinic-dash.webp";
import clinicPhone from "@/assets/home/work/sw-clinic-mobile.webp";
import nexposFloor from "@/assets/home/work/sw-nexpos-floor.webp";
import indHospitality from "@/assets/svc/ind-hospitality.webp";
import indCommerce from "@/assets/svc/ind-commerce.webp";
import indFactory from "@/assets/svc/ind-factory.webp";
import indMess from "@/assets/svc/ind-mess.webp";
import indOps from "@/assets/svc/ind-ai-ops.webp";
import indTeam from "@/assets/svc/ind-team.webp";

const site = (name: string) => SITES.find((s) => s.name === name)!;
const heroSite = site("Saffron & Smoke");
const fan = [site("Sultan Enterprises"), site("MS Property Hub"), site("Kova Skin")];

/* ---------- small building blocks ---------- */
const Ticks = ({ items }: { items: string[] }) => (
  <ul className="nxs-ticks">{items.map((t) => <li key={t}><IconCheck />{t}</li>)}</ul>
);

const Chat = () => (
  <div className="nxs-chat">
    <div className="nxs-chat-top"><i /><div><b>Nexivo AI agent</b><span>online · replies in 2s</span></div></div>
    <p className="me">Salam! Is there a table for 4 at 8pm?</p>
    <p className="ai">Yes 🙂 I’ve booked a table for 4 at 8:00 pm. Want me to add a birthday cake?</p>
    <p className="me">Yes please</p>
    <p className="ai ok">Done. Confirmation sent ✓</p>
  </div>
);

const Voice = ({ label = "AI receptionist · on call" }: { label?: string }) => (
  <div className="nxs-voice">
    <span className="nxs-voice-ico"><PhoneCall /></span>
    <div><b>{label}</b><span>01:42 · booking a visit</span></div>
    <span className="nxs-wave" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 5) * 0.12}s` }} />)}</span>
  </div>
);

/* ==========================================================
   HERO — a 3D scene of the three things we build
   ========================================================== */
const Hero = () => {
  const { open } = useLetsTalk();
  const scene = usePointerDepth<HTMLDivElement>();
  return (
    <section className="nxs-hero nxh-wrap">
      <div className="nxs-hero-copy">
        <span className="nxs-pill"><i />Services</span>
        <h1>We build the tech that <em className="nxh-grad-text">runs</em> your business.</h1>
        <p>AI agents, business software and websites. Designed, built and looked after by one team.</p>
        <div className="nxs-hero-btns">
          <button type="button" className="nxh-btn nxh-btn--grad nxh-btn--lg" onClick={open}><IconMail />Let’s talk</button>
          <a className="nxh-btn nxh-btn--glass nxh-btn--lg" href={WHATSAPP} target="_blank" rel="noreferrer"><IconWhatsApp />WhatsApp us</a>
        </div>
        <nav className="nxs-jump" aria-label="Jump to a service">
          <a href="#ai"><Bot />AI agents</a>
          <a href="#software"><ChartNoAxesCombined />Business software</a>
          <a href="#websites"><Globe />Websites</a>
        </nav>
      </div>

      <div className="nxs-scene" ref={scene} aria-hidden="true">
        <div className="nxs-stage">
          <div className="nxs-l nxs-l--orb" style={{ "--d": -40 } as CSSProperties}><img src={orb} alt="" /></div>
          <div className="nxs-l nxs-l--site" style={{ "--d": 22 } as CSSProperties}>
            <div className="nxs-browser"><span /><span /><span /><em>{heroSite.url}</em></div>
            <img src={heroSite.img} alt="" />
          </div>
          <div className="nxs-l nxs-l--dash" style={{ "--d": 30 } as CSSProperties}><img src={clinicDash} alt="" /></div>
          <div className="nxs-l nxs-l--chat" style={{ "--d": 46 } as CSSProperties}><div className="nxh-float"><Chat /></div></div>
          <div className="nxs-l nxs-l--voice" style={{ "--d": 60 } as CSSProperties}><div className="nxh-float-2"><Voice /></div></div>
          <div className="nxs-l nxs-l--tag" style={{ "--d": 52 } as CSSProperties}><div className="nxs-tag"><UserCheck />Lead qualified · added to CRM</div></div>
        </div>
      </div>
    </section>
  );
};

/* ==========================================================
   THE THREE THINGS WE SELL
   ========================================================== */
const Service = ({ id, n, accent, title, copy, ticks, tags, actions, art, flip }: {
  id: string; n: string; accent: string; title: ReactNode; copy: string; ticks: string[]; tags: string[];
  actions: ReactNode; art: ReactNode; flip?: boolean;
}) => {
  const [ref, inView] = useInView<HTMLElement>(0.12);
  return (
    <article id={id} ref={ref} className={`nxs-svc${flip ? " nxs-svc--flip" : ""}${inView ? " in" : ""}`} style={{ "--ac": accent } as CSSProperties}>
      <div className="nxs-svc-copy">
        <span className="nxs-num">{n}</span>
        <h2>{title}</h2>
        <p>{copy}</p>
        <Ticks items={ticks} />
        <div className="nxh-tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="nxs-svc-btns">{actions}</div>
      </div>
      <div className="nxs-svc-art">{art}</div>
    </article>
  );
};

const AiArt = () => (
  <div className="nxs-art nxs-art--ai">
    <img className="nxs-art-bg" src={orb} alt="" loading="lazy" decoding="async" />
    <div className="nxs-phone"><div className="nxs-phone-in"><Chat /></div></div>
    <div className="nxs-art-voice nxh-float-2"><Voice label="Outbound follow-up call" /></div>
    <div className="nxs-art-stat nxh-float"><b>24/7</b><span>answers on WhatsApp, Instagram, web &amp; phone</span></div>
  </div>
);

const SoftwareArt = () => (
  <div className="nxs-art nxs-art--sw">
    <img className="nxs-art-bg" src={chip} alt="" loading="lazy" decoding="async" />
    <img className="nxs-sw-back" src={nexposFloor} alt="" loading="lazy" decoding="async" />
    <img className="nxs-sw-front" src={clinicDash} alt="A clinic dashboard we built, with bookings and schedule" loading="lazy" decoding="async" />
    <img className="nxs-sw-phone nxh-float" src={clinicPhone} alt="" loading="lazy" decoding="async" />
  </div>
);

const WebArt = () => (
  <div className="nxs-art nxs-art--web">
    <img className="nxs-art-bg" src={neonDash} alt="" loading="lazy" decoding="async" />
    <div className="nxs-fan">
      {fan.map((s, i) => (
        <figure key={s.name} className={`nxs-fan-card nxs-fan-card--${i}`} onClick={() => openCase(s.slug)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && openCase(s.slug)} aria-label={`Open ${s.name}`}>
          <div className="nxs-browser"><span /><span /><span /><em>{s.url}</em></div>
          <img src={s.img} alt={`${s.name} — ${s.kind.toLowerCase()}`} loading="lazy" decoding="async" />
        </figure>
      ))}
    </div>
  </div>
);

const Services = () => {
  const { open } = useLetsTalk();
  return (
    <Deck as="section" className="nxh-wrap nxs-svcs" label="What we build">
      <Service
        id="ai" n="01" accent="#17deca"
        title={<>AI agents that <em className="nxh-teal">talk,</em> book and follow up.</>}
        copy="Chat and voice agents that answer customers, qualify leads and do the busywork your team repeats every day."
        ticks={["Replies in seconds, day and night", "Hands over to a human with full context", "Logs every chat and call to your CRM"]}
        tags={["WhatsApp & Instagram bots", "AI voice receptionist", "Lead qualification", "Workflow automation"]}
        actions={<><button type="button" className="nxh-btn nxh-btn--grad" onClick={open}>Get an AI agent <IconArrow /></button><a className="nxh-btn nxh-btn--ghost" href={WHATSAPP} target="_blank" rel="noreferrer"><IconWhatsApp />Try it on WhatsApp</a></>}
        art={<AiArt />}
      />
      <Service
        id="software" n="02" accent="#b8ff3d" flip
        title={<>Software shaped around <em className="nxh-teal">how you work.</em></>}
        copy="ERPs, CRMs, POS systems and dashboards built for your exact process, not a template you have to bend around."
        ticks={["Web, desktop and mobile apps", "Live dashboards for owners", "Works offline where it has to"]}
        tags={["ERP & CRM", "POS & inventory", "Client portals", "Data & dashboards"]}
        actions={<><button type="button" className="nxh-btn nxh-btn--grad" onClick={open}>Plan my software <IconArrow /></button><Link className="nxh-btn nxh-btn--ghost" to="/products">See our products <IconArrowUpRight /></Link></>}
        art={<SoftwareArt />}
      />
      <Service
        id="websites" n="03" accent="#ff4d5e"
        title={<>Websites that look <em className="nxh-teal">expensive</em> and load fast.</>}
        copy="Company sites, Shopify stores and portfolios with real design, fast pages and the basics of SEO done right."
        ticks={["Custom design, no templates", "Mobile first and fast", "Easy for your team to update"]}
        tags={["Company websites", "Shopify stores", "Portfolios", "Landing pages"]}
        actions={<><button type="button" className="nxh-btn nxh-btn--grad" onClick={open}>Start my website <IconArrow /></button><Link className="nxh-btn nxh-btn--ghost" to="/work">See our work <IconArrowUpRight /></Link></>}
        art={<WebArt />}
      />
    </Deck>
  );
};

/* ==========================================================
   CONNECTED — one flow from enquiry to report
   ========================================================== */
const STEPS = [
  { i: Megaphone, t: "Ad or enquiry" },
  { i: Bot, t: "AI agent replies" },
  { i: UserCheck, t: "Lead qualified" },
  { i: Users, t: "CRM updated" },
  { i: PhoneCall, t: "Follow-up call" },
  { i: CalendarCheck, t: "Booked" },
  { i: FileText, t: "Invoice sent" },
  { i: ChartNoAxesCombined, t: "Owner dashboard" },
];
const Connected = () => {
  const [ref, inView] = useInView<HTMLElement>(0.25);
  return (
    <section ref={ref} className={`nxh-wrap nxs-flow-sec${inView ? " in" : ""}`}>
      <div className="nxs-flow">
        <div className="nxs-flow-head">
          <h2>One connected system, <em className="nxh-grad-text">not</em> five apps.</h2>
          <p>Everything we build talks to each other, so nothing gets typed twice.</p>
        </div>
        <ol className="nxs-flow-track">
          <span className="nxs-flow-line" aria-hidden="true"><i /></span>
          {STEPS.map(({ i: Icon, t }, k) => (
            <li key={t} style={{ "--k": k } as CSSProperties}><span><Icon /></span><b>{t}</b></li>
          ))}
        </ol>
      </div>
    </section>
  );
};

/* ==========================================================
   WHO IT'S FOR
   ========================================================== */
const INDUSTRIES = [
  { img: indHospitality, t: "Restaurants & cafés", s: "POS, QR ordering, WhatsApp bookings" },
  { img: indCommerce, t: "Retail & e-commerce", s: "Shopify stores, inventory, order bots" },
  { img: indFactory, t: "Manufacturing", s: "Production, stock and floor dashboards" },
  { img: indMess, t: "Hostels & messes", s: "Meal plans, billing and attendance" },
  { img: indOps, t: "Sales & support teams", s: "AI agents, CRM and call follow-ups" },
  { img: indTeam, t: "Growing offices", s: "HR, invoicing and reporting on autopilot" },
];
const Industries = () => (
  <section className="nxh-wrap nxs-ind-sec">
    <div className="nxh-head">
      <h2 className="nxs-h2">Built for <em className="nxh-teal">real</em> businesses.</h2>
      <p className="nxs-sub">From the counter to the factory floor.</p>
    </div>
    <Deck className="nxs-ind" label="Industries">
      {INDUSTRIES.map((x) => (
        <figure key={x.t} className="nxs-ind-card">
          <img src={x.img} alt={x.t} loading="lazy" decoding="async" />
          <figcaption><b>{x.t}</b><span>{x.s}</span></figcaption>
        </figure>
      ))}
    </Deck>
  </section>
);

/* ==========================================================
   HOW WE WORK
   ========================================================== */
const PROCESS = [
  ["Audit", "We sit with your team and find what eats the most time."],
  ["Design", "You see the screens and the flow before we write code."],
  ["Build", "Weekly demos. You test real things, not slides."],
  ["Run", "We launch, train your team and keep improving it."],
];
const Process = () => (
  <section className="nxh-wrap nxs-steps-sec">
    <h2 className="nxs-h2">How we <em className="nxh-teal">work.</em></h2>
    <ol className="nxs-steps">
      {PROCESS.map(([t, c], i) => (
        <li key={t}><span className="nxs-step-n">0{i + 1}</span><b>{t}</b><p>{c}</p></li>
      ))}
    </ol>
  </section>
);

const ServicesPage = () => {
  useEffect(() => { document.title = "Services — AI agents, software & websites | Nexivo"; }, []);
  return (
    <div className="nxh nxs">
      <Hero />
      <Services />
      <Connected />
      <Industries />
      <Process />
      <NxCta line="Tell us what you want built. We’ll show you how." />
    </div>
  );
};
export default ServicesPage;
