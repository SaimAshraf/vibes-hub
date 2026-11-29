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

import { GALLERY } from "@/data/workGallery";
import { CASES } from "@/data/workCases";
import { openCase } from "@/components/nexivo/CaseViewer";

export type SiteCategory = "company" | "portfolio" | "shopify";
export type Site = { slug: string; img: string; name: string; kind: string; url: string; category: SiteCategory; concept?: boolean };

/** Every website in the portfolio. Order = order shown on the Our work page. */
export const SITES: Site[] = [
  { slug: "ms-property", img: GALLERY["ms-property"][0], name: "MS Property Hub", kind: "Real estate + agent portal", url: "msproperty.pk", category: "company" },
  { slug: "sultan", img: GALLERY.sultan[0], name: "Sultan Enterprises", kind: "Courier website", url: "sultanenterprises.pk", category: "company" },
  { slug: "nexpos", img: sNexpos, name: "NexPOS", kind: "Company website", url: "nexposltd.com", category: "company" },
  { slug: "worqwize", img: sWorqwize, name: "WorqWize", kind: "SaaS website", url: "worqwize.com", category: "company", concept: true },
  { slug: "smash", img: sSmash, name: "Smash Club", kind: "Shopify store", url: "smashclub.pk", category: "shopify", concept: true },
  { slug: "iris", img: sIris, name: "Iris Vale", kind: "Portfolio", url: "irisvale.studio", category: "portfolio", concept: true },
  { slug: "ledgerly", img: sLedgerly, name: "Ledgerly", kind: "SaaS website", url: "ledgerly.io", category: "company", concept: true },
  { slug: "kova", img: sKova, name: "Kova Skin", kind: "Shopify store", url: "kovaskin.com", category: "shopify", concept: true },
  { slug: "saffron", img: sSaffron, name: "Saffron & Smoke", kind: "Restaurant", url: "saffronandsmoke.pk", category: "company", concept: true },
  { slug: "halden", img: sHalden, name: "Studio Halden", kind: "Portfolio", url: "studiohalden.com", category: "portfolio", concept: true },
  { slug: "northline", img: sNorthline, name: "Northline", kind: "Logistics company", url: "northline.pk", category: "company", concept: true },
  { slug: "roast", img: sRoast, name: "Roast Theory", kind: "Shopify store", url: "roasttheory.coffee", category: "shopify", concept: true },
  { slug: "meridian", img: sMeridian, name: "Meridian Hotel", kind: "Hospitality", url: "meridianhotel.pk", category: "company", concept: true },
  { slug: "fernhill", img: sFernhill, name: "Fernhill Advisory", kind: "Portfolio", url: "fernhill.co", category: "portfolio", concept: true },
];

/** A website card. Clicking it opens the case viewer with more screens and details. */
export const SiteCard = ({ s, eager = false, list }: { s: Site; eager?: boolean; list?: Site[] }) => (
  <button type="button" className="nxh-sc" onClick={() => openCase(s.slug, (list ?? SITES).map((x) => x.slug))} aria-label={`Open ${s.name} case study`}>
    <div className="nxh-sc-bar"><i /><i /><i /><span>{s.url}</span></div>
    <div className="nxh-sc-shot">
      <img src={s.img} alt={`${s.name} website`} loading={eager ? "eager" : "lazy"} decoding="async" width={1120} height={700} />
      <span className="nxh-sc-open"><em>{GALLERY[s.slug]?.length ?? 1} screens</em>View project</span>
    </div>
    <div className="nxh-sc-meta">
      <b>{s.name}</b>
      <span>{s.kind}{s.concept ? " · Concept" : ""}</span>
    </div>
  </button>
);

export const siteBySlug = (slug: string) => SITES.find((s) => s.slug === slug);
export const caseOf = (slug: string) => CASES[slug];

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
