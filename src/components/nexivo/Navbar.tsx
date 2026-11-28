import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "@/assets/home/nexivo-mark.png";
import { useLetsTalk } from "./LetsTalk";
import { WHATSAPP, IconMail, IconWhatsApp } from "./NxBits";
import "@/styles/home.css";

const links = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products", end: true },
  { href: "/products/nexpos", label: "NexPOS" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { open: openTalk } = useLetsTalk();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock the page behind the open phone menu
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`nxh-vars nxn${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="nxn-bar">
        <Link to="/" className="nxn-logo" aria-label="Nexivo home">
          <img src={logo} alt="" width={32} height={32} />
          <span>NEXIVO</span>
        </Link>
        <nav className="nxn-links" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.href} to={l.href} end={l.end} className={({ isActive }) => (isActive ? "on" : "")}>{l.label}</NavLink>
          ))}
        </nav>
        <button type="button" className="nxh-btn nxh-btn--grad nxn-cta" onClick={openTalk}><IconMail />Let’s talk</button>
        <button type="button" className="nxn-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <i /><i />
        </button>
      </div>

      <div className="nxn-sheet" aria-hidden={!open}>
        <nav aria-label="Mobile">
          {[{ href: "/", label: "Home", end: true }, ...links].map((l, i) => (
            <NavLink key={l.href} to={l.href} end={l.end} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }} className={({ isActive }) => (isActive ? "on" : "")}>
              <small>0{i + 1}</small>{l.label}
            </NavLink>
          ))}
        </nav>
        <div className="nxn-sheet-cta">
          <button type="button" className="nxh-btn nxh-btn--grad nxh-btn--lg" tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); openTalk(); }}><IconMail />Let’s talk</button>
          <a className="nxh-btn nxh-btn--glass nxh-btn--lg" tabIndex={open ? 0 : -1} href={WHATSAPP} target="_blank" rel="noreferrer"><IconWhatsApp />WhatsApp</a>
        </div>
      </div>
    </header>
  );
};
