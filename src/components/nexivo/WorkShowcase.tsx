import type { CSSProperties } from "react";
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
import swNexpos from "@/assets/home/work/sw-nexpos-floor.webp";
import swClinicDash from "@/assets/home/work/sw-clinic-dash.webp";
import swClinicMobile from "@/assets/home/work/sw-clinic-mobile.webp";

import { GALLERY } from "@/data/workGallery";
import { CASES } from "@/data/workCases";
import { openCase } from "@/components/nexivo/CaseViewer";

export type SiteCategory = "company" | "portfolio" | "shopify";
export type Site = { slug: string; img: string; name: string; kind: string; url: string; category: SiteCategory; concept?: boolean };

/** Every website in the portfolio. Newest first: add new work at the top.
 *  The homepage strips and the Our work page both read this list, so one edit updates both. */
export const SITES: Site[] = [
  { slug: "worqwize-2", img: GALLERY["worqwize-2"][0], name: "WorqWize 2.0", kind: "SaaS website · 14 pages", url: "worqwize.com", category: "company", concept: true },
  { slug: "cubeone", img: GALLERY.cubeone[0], name: "Cube One", kind: "Software company website", url: "cubeone.io", category: "company", concept: true },
  { slug: "digitaldigitz", img: GALLERY.digitaldigitz[0], name: "DigitalDigitz", kind: "Group website", url: "digitaldigitz.com", category: "company", concept: true },
  { slug: "ms-property", img: GALLERY["ms-property"][0], name: "MS Property Hub", kind: "Real estate + agent portal", url: "msproperty.pk", category: "company" },
  { slug: "sultan", img: GALLERY.sultan[0], name: "Sultan Enterprises", kind: "Courier website", url: "sultanenterprises.pk", category: "company" },
  { slug: "nexpos", img: sNexpos, name: "NexPOS", kind: "Company website", url: "nexposltd.com", category: "company" },
  { slug: "worqwize", img: sWorqwize, name: "WorqWize 1.0", kind: "SaaS website", url: "worqwize.com", category: "company", concept: true },
  { slug: "smash", img: sSmash, name: "Smash Club", kind: "Shopify store", url: "smashclub.pk", category: "shopify", concept: true },
  { slug: "iris", img: sIris, name: "Iris Vale", kind: "Portfolio", url: "irisvale.studio", category: "portfolio", concept: true },
  { slug: "ledgerly", img: sLedgerly, name: "Ledgerly", kind: "SaaS website", url: "ledgerly.io", category: "company", concept: true },
  { slug: "kova", img: sKova, name: "Kova Skin", kind: "Shopify store", url: "kovaskin.com", category: "shopify", concept: true },
  { slug: "saffron", img: sSaffron, name: "Saffron & Smoke", kind: "Restaurant", url: "saffronandsmoke.pk", category: "company", concept: true },
  { slug: "halden", img: sHalden, name: "Studio Halden", kind: "Portfolio", url: "studiohalden.com", category: "portfolio", concept: true },
  { slug: "northline", img: sNorthline, name: "Northline", kind: "Logistics company", url: "northline.pk", category: "company", concept: true },
  { slug: "roast", img: sRoast, name: "Roast Theory", kind: "Shopify store", url: "roasttheory.coffee", category: "shopify", concept: true },
  { slug: "meridian", img: sMeridian, name: "Meridian Hotel", kind: "Hospitality", url: "meridianhotel.pk", category: "company", concept: true },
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

/** Software and products we've built. Each card opens the same case viewer. */
export type Soft = { slug: string; img: string; name: string; kind: string; url: string; line: string; tags: string[]; accent: string };
export const SOFTWARE: Soft[] = [
  { slug: "bricksand", img: GALLERY.bricksand[1], name: "Brick & Sand", kind: "Construction site register", url: "brick-sand-portal.vercel.app", line: "Site work, materials & live cost from the phone", tags: ["Mobile-first", "Live costs", "PDF reports"], accent: "#D2603F" },
  { slug: "nexpos", img: swNexpos, name: "NexPOS", kind: "Restaurant POS", url: "app.nexposltd.com", line: "Live floor, kitchen display, QR orders & reports", tags: ["Web app", "Tablet", "Offline"], accent: "#E3372D" },
  { slug: "bizzops", img: GALLERY.bizzops[0], name: "BizzOps", kind: "E-commerce ERP", url: "app.thebizzops.com", line: "Orders, stock, couriers, riders & finance", tags: ["ERP", "Rider app", "Courier APIs"], accent: "#17DECA" },
  { slug: "fms", img: GALLERY.fms[0], name: "FMS", kind: "Factory management", url: "fms.nexivo.app", line: "Recipes, batches, cartons & full traceability", tags: ["Production", "QC", "Purchasing"], accent: "#B8FF3D" },
  { slug: "mess-erp", img: GALLERY["mess-erp"][0], name: "Mess ERP", kind: "Hospitality operations", url: "mess.nexivo.app", line: "Rooms, halls, food, members & billing", tags: ["Rooms", "Events", "Billing"], accent: "#FFB547" },
  { slug: "pims", img: GALLERY.pims[0], name: "PIMS", kind: "Production inventory", url: "pims.nexivo.app", line: "Materials, formulas, batches & audit trail", tags: ["Formulas", "Batches", "Audit"], accent: "#8F84FF" },
  { slug: "clinic", img: swClinicDash, name: "Clinic Growth OS", kind: "Clinic growth system", url: "clinic.nexivo.app", line: "Bookings, patients, reviews & Google profile", tags: ["Website", "Dashboard", "Mobile"], accent: "#17DECA" },
];
const SOFT_ORDER = SOFTWARE.map((x) => x.slug);

export const SoftwareShowcase = ({ heading = true }: { heading?: boolean }) => (
  <div className="nxh-sw-block">
    {heading && (
      <div className="nxh-head nxh-head--sw">
        <div>
          <span className="nxh-kicker">Software development</span>
          <h2 className="nxh-h2 nxh-h2--sm">Software we’ve <em className="nxh-teal">built.</em></h2>
        </div>
        <p className="nxh-sub">Our own products and the systems behind real businesses. Tap one to look inside.</p>
      </div>
    )}
    <Deck className="nxh-sw-grid" label="Software we have built">
      {SOFTWARE.map((x) => (
        <button key={x.slug} type="button" className="nxh-sw-card" style={{ "--ac": x.accent } as CSSProperties}
          onClick={() => openCase(x.slug, SOFT_ORDER)} aria-label={`Open ${x.name}`}>
          <div className="nxh-sw-art">
            <div className="nxh-sw-win">
              <div className="nxh-sc-bar"><i /><i /><i /><span>{x.url}</span></div>
              <img src={x.img} alt={`${x.name} interface`} loading="lazy" decoding="async" />
            </div>
            {x.slug === "clinic" && <img className="nxh-sw-phone" src={swClinicMobile} alt="" loading="lazy" decoding="async" />}
            <span className="nxh-sc-open"><em>{GALLERY[x.slug]?.length ?? 1} screens</em>Look inside</span>
          </div>
          <div className="nxh-sw-info">
            <div><small>{x.kind}</small><b>{x.name}</b><span>{x.line}</span></div>
            <div className="nxh-sw-tags">{x.tags.map((t) => <i key={t}>{t}</i>)}</div>
          </div>
        </button>
      ))}
    </Deck>
  </div>
);
