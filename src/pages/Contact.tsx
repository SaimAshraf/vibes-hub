import { useEffect, type CSSProperties } from "react";
import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { useLetsTalk } from "@/components/nexivo/LetsTalk";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, nexivoSocials, nexposSocials } from "@/data/site";
import { WHATSAPP, IconArrowUpRight, IconMail, IconWhatsApp, usePointerDepth, Deck } from "@/components/nexivo/NxBits";
import "@/styles/home.css";
import "@/styles/nx-pages.css";

import orb from "@/assets/home/orb.webp";
import chip from "@/assets/home/chip.webp";
import mark from "@/assets/home/nexivo-mark.png";
import npDash from "@/assets/home/nexpos-dashboard.webp";
import burger from "@/assets/np/burger-sh.webp";

/* ==========================================================
   HERO — headline + a 3D scene of a conversation starting
   ========================================================== */
const Hero = () => {
  const { open } = useLetsTalk();
  const scene = usePointerDepth<HTMLDivElement>();
  return (
    <section className="nxh-wrap nxc-hero">
      <div className="nxc-hero-copy">
        <span className="nxs-pill"><i />Contact</span>
        <h1>Tell us what should work <em className="nxh-grad-text">better.</em></h1>
        <p>Three quick taps and we have what we need. No long forms.</p>
        <div className="nxs-hero-btns">
          <button type="button" className="nxh-btn nxh-btn--grad nxh-btn--lg" onClick={open}><IconMail />Let’s talk</button>
          <a className="nxh-btn nxh-btn--glass nxh-btn--lg" href={WHATSAPP} target="_blank" rel="noreferrer"><IconWhatsApp />WhatsApp us</a>
        </div>
      </div>
      <div className="nxc-scene" ref={scene} aria-hidden="true">
        <div className="nxc-stage">
          <div className="nxs-l nxc-orb" style={{ "--d": -30 } as CSSProperties}><img src={orb} alt="" /></div>
          <div className="nxs-l nxc-msg nxc-msg--1" style={{ "--d": 30 } as CSSProperties}>
            <div className="nxc-bubble me"><b>You</b>We lose leads on WhatsApp after 9pm. Can you fix that?</div>
          </div>
          <div className="nxs-l nxc-msg nxc-msg--2" style={{ "--d": 50 } as CSSProperties}>
            <div className="nxc-bubble nx nxh-float"><img src={mark} alt="" /><div><b>Nexivo</b>Yes. An AI agent can answer, qualify and book them while you sleep. Want a quick call?</div></div>
          </div>
          <div className="nxs-l nxc-msg nxc-msg--3" style={{ "--d": 40 } as CSSProperties}>
            <div className="nxc-bubble me sm">Yes, tomorrow works 👍</div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ==========================================================
   START HERE — three image cards that open the Let’s talk flow
   ========================================================== */
const Start = () => {
  const { open } = useLetsTalk();
  const cards = [
    { n: "01", s: "AI & automation", t: "Find what to automate", img: orb },
    { n: "02", s: "Product demo", t: "See NexPOS or another product live", img: npDash, extra: burger },
    { n: "03", s: "Custom software", t: "Build around how you work", img: chip },
  ];
  return (
    <section className="nxh-wrap nxc-start-sec">
      <h2 className="nxs-h2">Where do you want to <em className="nxh-teal">start?</em></h2>
      <Deck className="nxc-start" label="Ways to start">
        {cards.map((c) => (
          <button key={c.n} type="button" className="nxc-card" onClick={open}>
            <img className="nxc-card-bg" src={c.img} alt="" loading="lazy" decoding="async" />
            {c.extra && <img className="nxc-card-extra nxh-float" src={c.extra} alt="" loading="lazy" decoding="async" />}
            <span className="nxc-card-n">{c.n}</span>
            <span className="nxc-card-foot">
              <small>{c.s}</small>
              <b>{c.t}</b>
            </span>
            <span className="nxc-card-arrow"><IconArrowUpRight /></span>
          </button>
        ))}
      </Deck>
    </section>
  );
};

/* ==========================================================
   DIRECT CHANNELS
   ========================================================== */
const Channels = () => (
  <section className="nxh-wrap nxc-ch-sec">
    <div className="nxc-ch">
      <a className="nxc-tile nxc-tile--big" href={`mailto:${EMAIL}`}><span><Mail /></span><small>Email</small><b>{EMAIL}</b></a>
      <a className="nxc-tile nxc-tile--big" href={`tel:${PHONE_TEL}`}><span><Phone /></span><small>Call</small><b>{PHONE_DISPLAY}</b></a>
      <a className="nxc-tile nxc-tile--wa" href={WHATSAPP} target="_blank" rel="noreferrer"><span><IconWhatsApp /></span><small>WhatsApp</small><b>Message us</b></a>
      <a className="nxc-tile" href={nexivoSocials.instagram} target="_blank" rel="noreferrer"><span><Instagram /></span><small>Instagram</small><b>@thenexivo_</b></a>
      <a className="nxc-tile" href={nexivoSocials.linkedin} target="_blank" rel="noreferrer"><span><Linkedin /></span><small>LinkedIn</small><b>Nexivo</b></a>
      <a className="nxc-tile" href={nexivoSocials.facebook} target="_blank" rel="noreferrer"><span><Facebook /></span><small>Facebook</small><b>Nexivo</b></a>
    </div>
    <div className="nxc-np">
      <span>Looking for <b>NexPOS</b>?</span>
      <a href={nexposSocials.instagram} target="_blank" rel="noreferrer"><Instagram />Instagram</a>
      <a href={nexposSocials.facebook} target="_blank" rel="noreferrer"><Facebook />Facebook</a>
      <a href={nexposSocials.linkedin} target="_blank" rel="noreferrer"><Linkedin />LinkedIn</a>
    </div>
  </section>
);

const Contact = () => {
  useEffect(() => { document.title = "Contact Nexivo — Start a Project"; }, []);
  return (
    <div className="nxh nxc">
      <Hero />
      <Start />
      <Channels />
    </div>
  );
};
export default Contact;
