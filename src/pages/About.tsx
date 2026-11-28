import { useEffect, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { founders } from "@/data/team";
import { NxCta, IconArrow, useInView, usePointerDepth, Deck } from "@/components/nexivo/NxBits";
import "@/styles/home.css";
import "@/styles/nx-pages.css";

import mark from "@/assets/home/nexivo-mark.png";
import orb from "@/assets/home/orb.webp";
import chip from "@/assets/home/chip.webp";
import flow from "@/assets/home/flow.webp";
import neonCity from "@/assets/svc/neon-city.webp";
import teamPhoto from "@/assets/svc/ind-ai-ops.webp";
import opsPhoto from "@/assets/svc/ind-team.webp";

/* ==========================================================
   HERO — the Nexivo mark inside 3D orbit rings
   ========================================================== */
const Hero = () => {
  const scene = usePointerDepth<HTMLDivElement>();
  return (
    <section className="nxh-wrap nxa-hero">
      <div className="nxa-hero-copy">
        <span className="nxs-pill"><i />About Nexivo</span>
        <h1>We build outcomes. <em className="nxh-grad-text">The technology follows.</em></h1>
        <p>Nexivo is an AI, automation and business software company. We build systems that help businesses win customers, serve them and run with less manual work.</p>
        <div className="nxa-acro">
          <span><b>N</b>ext</span><span><b>V</b>ision</span><span><b>O</b>rganization</span>
        </div>
      </div>
      <div className="nxa-scene" ref={scene} aria-hidden="true">
        <div className="nxs-l nxa-orb" style={{ "--d": -30 } as CSSProperties}><img src={orb} alt="" /></div>
        <div className="nxa-stage">
          <div className="nxa-rings">
            <span className="nxa-ring nxa-ring--1"><i /></span>
            <span className="nxa-ring nxa-ring--2"><i /></span>
            <span className="nxa-ring nxa-ring--3"><i /></span>
          </div>
          <div className="nxs-l nxa-mark" style={{ "--d": 50 } as CSSProperties}><img className="nxh-float" src={mark} alt="" /></div>
        </div>
      </div>
    </section>
  );
};

/* ==========================================================
   PHOTO BAND + POINT OF VIEW
   ========================================================== */
const View = () => {
  const [ref, inView] = useInView<HTMLElement>(0.2);
  return (
    <section ref={ref} className={`nxh-wrap nxa-view-sec${inView ? " in" : ""}`}>
      <div className="nxa-photo">
        <img src={teamPhoto} alt="A Nexivo team working through a client’s live operations" loading="lazy" decoding="async" />
        <div className="nxa-photo-tag"><i />Built in Pakistan, for real operations</div>
      </div>
      <div className="nxa-view">
        <small>Our point of view</small>
        <p>Code sits underneath what we build, but it’s not what we lead with. We connect the <em className="nxh-teal">customer conversation</em> to the <em className="nxh-teal">system running the business</em>, and measure the result in work nobody has to chase anymore.</p>
      </div>
    </section>
  );
};

/* ==========================================================
   PRINCIPLES — four image cards
   ========================================================== */
const PRINCIPLES = [
  { img: orb, t: "Outcome first", c: "We start with the work that should move faster, not the tech." },
  { img: flow, t: "Connected by design", c: "No isolated tools. No dead-end data." },
  { img: neonCity, t: "Built for reality", c: "Local context and workflows tested under pressure." },
  { img: chip, t: "Clear over clever", c: "Powerful systems should still feel obvious to use." },
];
const Principles = () => (
  <section className="nxh-wrap nxa-pr-sec">
    <div className="nxh-head">
      <h2 className="nxs-h2">What we <em className="nxh-teal">believe.</em></h2>
      <p className="nxs-sub">Four rules behind every system we ship.</p>
    </div>
    <Deck className="nxa-pr" label="Principles">
      {PRINCIPLES.map((p, i) => (
        <article key={p.t} className="nxa-pr-card">
          <img src={p.img} alt="" loading="lazy" decoding="async" />
          <span>0{i + 1}</span>
          <div><b>{p.t}</b><p>{p.c}</p></div>
        </article>
      ))}
    </Deck>
  </section>
);

/* ==========================================================
   WHAT WE DO — three lines, each into the right page
   ========================================================== */
const DOES = [
  { to: "/services#ai", t: "AI agents", c: "Chat and voice agents, automations" },
  { to: "/services#software", t: "Business software", c: "ERP, CRM, POS, dashboards" },
  { to: "/services#websites", t: "Websites", c: "Company sites, Shopify, portfolios" },
  { to: "/products", t: "Our products", c: "NexPOS, BizzOps, FMS, Mess ERP, PIMS" },
];
const Does = () => (
  <section className="nxh-wrap nxa-does-sec">
    <div className="nxa-does">
      <img className="nxa-does-bg" src={opsPhoto} alt="" loading="lazy" decoding="async" />
      <h2 className="nxs-h2">What we <em className="nxh-teal">do.</em></h2>
      <div className="nxa-does-list">
        {DOES.map((d) => (
          <Link key={d.t} to={d.to}><b>{d.t}</b><span>{d.c}</span><IconArrow /></Link>
        ))}
      </div>
    </div>
  </section>
);

/* ==========================================================
   THE PEOPLE
   ========================================================== */
const People = () => (
  <section className="nxh-wrap nxa-team-sec">
    <div className="nxh-head">
      <h2 className="nxs-h2">The people <em className="nxh-teal">behind it.</em></h2>
      <Link to="/team" className="nxh-btn nxh-btn--ghost">Meet the founders <IconArrow /></Link>
    </div>
    <Deck className="nxa-team" label="Founders">
      {founders.map((f) => (
        <Link key={f.name} to="/team" className="nxa-face">
          <img src={f.img} alt={f.name} loading="lazy" decoding="async" />
          <div><b>{f.short}</b><span>{f.role}</span></div>
        </Link>
      ))}
    </Deck>
  </section>
);

const About = () => {
  useEffect(() => { document.title = "About Nexivo — Next Vision Organization"; }, []);
  return (
    <div className="nxh nxa">
      <Hero />
      <View />
      <Principles />
      <Does />
      <People />
      <NxCta />
    </div>
  );
};
export default About;
