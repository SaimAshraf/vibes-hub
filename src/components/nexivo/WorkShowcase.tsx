import { Link } from "react-router-dom";
import { Deck } from "@/components/nexivo/NxBits";
import sNexpos from "@/assets/home/work/site-nexpos-site.webp";
import sSmash from "@/assets/home/work/site-smash.webp";
import sIris from "@/assets/home/work/site-iris.webp";
import sLedgerly from "@/assets/home/work/site-ledgerly.webp";
import sKova from "@/assets/home/work/site-kova.webp";
import sNorthline from "@/assets/home/work/site-northline.webp";
import sWorqwize from "@/assets/home/work/site-worqwize.webp";
import sSaffron from "@/assets/home/work/site-saffron.webp";
import sRoast from "@/assets/home/work/site-roast.webp";
import sHalden from "@/assets/home/work/site-halden.webp";
import sMeridian from "@/assets/home/work/site-meridian.webp";
import sFernhill from "@/assets/home/work/site-fernhill.webp";
import swNexpos from "@/assets/home/work/sw-nexpos-floor.webp";
import swClinicDash from "@/assets/home/work/sw-clinic-dash.webp";
import swClinicMobile from "@/assets/home/work/sw-clinic-mobile.webp";

export type SiteCategory = "company" | "portfolio" | "shopify";
export type Site = { img: string; name: string; kind: string; url: string; category: SiteCategory; concept?: boolean; href?: string };

/** Every website in the portfolio. Order = order shown on the Our work page. */
export const SITES: Site[] = [
  { img: sNexpos, name: "NexPOS", kind: "Company website", url: "nexposltd.com", category: "company", href: "https://nexposltd.com" },
  { img: sWorqwize, name: "WorqWize", kind: "SaaS website", url: "worqwize.com", category: "company", concept: true },
  { img: sSmash, name: "Smash Club", kind: "Shopify store", url: "smashclub.pk", category: "shopify", concept: true },
  { img: sIris, name: "Iris Vale", kind: "Portfolio", url: "irisvale.studio", category: "portfolio", concept: true },
  { img: sLedgerly, name: "Ledgerly", kind: "SaaS website", url: "ledgerly.io", category: "company", concept: true },
  { img: sKova, name: "Kova Skin", kind: "Shopify store", url: "kovaskin.com", category: "shopify", concept: true },
  { img: sSaffron, name: "Saffron & Smoke", kind: "Restaurant", url: "saffronandsmoke.pk", category: "company", concept: true },
  { img: sHalden, name: "Studio Halden", kind: "Portfolio", url: "studiohalden.com", category: "portfolio", concept: true },
  { img: sNorthline, name: "Northline", kind: "Logistics company", url: "northline.pk", category: "company", concept: true },
  { img: sRoast, name: "Roast Theory", kind: "Shopify store", url: "roasttheory.coffee", category: "shopify", concept: true },
  { img: sMeridian, name: "Meridian Hotel", kind: "Hospitality", url: "meridianhotel.pk", category: "company", concept: true },
  { img: sFernhill, name: "Fernhill Advisory", kind: "Portfolio", url: "fernhill.co", category: "portfolio", concept: true },
];

export const SiteCard = ({ s, eager = false }: { s: Site; eager?: boolean }) => {
  const inner = (
    <>
      <div className="nxh-sc-bar"><i /><i /><i /><span>{s.url}</span></div>
      <div className="nxh-sc-shot"><img src={s.img} alt={`${s.name} website`} loading={eager ? "eager" : "lazy"} decoding="async" width={1120} height={700} /></div>
      <div className="nxh-sc-meta">
        <b>{s.name}</b>
        <span>{s.kind}{s.concept ? " · Concept" : ""}</span>
      </div>
    </>
  );
  return s.href
    ? <a className="nxh-sc" href={s.href} target="_blank" rel="noreferrer">{inner}</a>
    : <div className="nxh-sc">{inner}</div>;
};

/** "Software we've built" — real screenshots only. */
export const SoftwareShowcase = ({ heading = true }: { heading?: boolean }) => (
  <div className="nxh-sw-block">
    {heading && (
      <div className="nxh-head nxh-head--sw">
        <div>
          <span className="nxh-kicker">Software development</span>
          <h2 className="nxh-h2 nxh-h2--sm">Software we’ve <em className="nxh-teal">built.</em></h2>
        </div>
        <p className="nxh-sub">Dashboards, POS and booking systems running real businesses every day.</p>
      </div>
    )}
    <Deck className="nxh-sw-grid" label="Software we have built">
      <Link to="/products/nexpos" className="nxh-sw-card nxh-sw-card--np">
        <div className="nxh-sw-art"><img src={swNexpos} alt="NexPOS live floor, kitchen and orders dashboard" loading="lazy" decoding="async" /></div>
        <div className="nxh-sw-info">
          <div><b>NexPOS</b><span>Restaurant POS · live floor, kitchen display, orders &amp; reports</span></div>
          <div className="nxh-sw-tags"><i>Web app</i><i>Tablet</i><i>Admin</i></div>
        </div>
      </Link>
      <div className="nxh-sw-card nxh-sw-card--cl">
        <div className="nxh-sw-art">
          <img className="nxh-sw-desk" src={swClinicDash} alt="Clinic owner dashboard with bookings, visitors and schedule" loading="lazy" decoding="async" />
          <img className="nxh-sw-phone" src={swClinicMobile} alt="The same clinic dashboard on a phone" loading="lazy" decoding="async" />
        </div>
        <div className="nxh-sw-info">
          <div><b>Clinic Growth OS</b><span>Bookings, reviews &amp; Google profile for clinics</span></div>
          <div className="nxh-sw-tags"><i>Dashboard</i><i>Mobile</i><i>WhatsApp</i></div>
        </div>
      </div>
    </Deck>
  </div>
);
