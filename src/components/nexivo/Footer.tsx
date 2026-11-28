import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import logo from "@/assets/home/nexivo-mark.png";
import { useLetsTalk } from "./LetsTalk";
import { WHATSAPP, IconMail, IconWhatsApp } from "./NxBits";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, nexivoSocials, nexposSocials } from "@/data/site";
import "@/styles/home.css";

const EXPLORE = [
  ["/", "Home"], ["/services", "Services"], ["/products", "Products"], ["/products/nexpos", "NexPOS"], ["/work", "Our work"],
];
const COMPANY = [["/about", "About"], ["/team", "Team"], ["/contact", "Contact"]];

const Socials = ({ s, label }: { s: typeof nexivoSocials; label: string }) => (
  <div className="nxf-soc">
    <span>{label}</span>
    <a href={s.instagram} target="_blank" rel="noreferrer" aria-label={`${label} on Instagram`}><Instagram /></a>
    <a href={s.linkedin} target="_blank" rel="noreferrer" aria-label={`${label} on LinkedIn`}><Linkedin /></a>
    <a href={s.facebook} target="_blank" rel="noreferrer" aria-label={`${label} on Facebook`}><Facebook /></a>
  </div>
);

export const Footer = () => {
  const { open } = useLetsTalk();
  return (
    <footer className="nxh-vars nxf">
      <div className="nxf-in">
        <div className="nxf-brand">
          <Link to="/" className="nxf-logo"><img src={logo} alt="" width={40} height={40} /><span><b>NEXIVO</b><small>Next · Vision · Organization</small></span></Link>
          <p>Intelligence connected to <em>real operations.</em></p>
          <div className="nxf-btns">
            <button type="button" className="nxh-btn nxh-btn--grad" onClick={open}><IconMail />Let’s talk</button>
            <a className="nxh-btn nxh-btn--glass" href={WHATSAPP} target="_blank" rel="noreferrer"><IconWhatsApp />WhatsApp</a>
          </div>
        </div>
        <nav className="nxf-col" aria-label="Explore">
          <small>Explore</small>
          {EXPLORE.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}
        </nav>
        <nav className="nxf-col" aria-label="Company">
          <small>Company</small>
          {COMPANY.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}
        </nav>
        <div className="nxf-col nxf-reach">
          <small>Get in touch</small>
          <a href={`mailto:${EMAIL}`}><Mail />{EMAIL}</a>
          <a href={`tel:${PHONE_TEL}`}><Phone />{PHONE_DISPLAY}</a>
          <Socials s={nexivoSocials} label="Nexivo" />
          <Socials s={nexposSocials} label="NexPOS" />
        </div>
      </div>
      <div className="nxf-bar">
        <span>© {new Date().getFullYear()} Nexivo AI (Private) Limited</span>
        <span className="nxf-live"><i />All systems operational</span>
      </div>
    </footer>
  );
};
