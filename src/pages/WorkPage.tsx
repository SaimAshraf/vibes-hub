import { useEffect, useState } from "react";
import { NxCta } from "@/components/nexivo/NxBits";
import { SITES, SOFTWARE, SiteCard, SoftwareShowcase, type SiteCategory } from "@/components/nexivo/WorkShowcase";
import "@/styles/home.css";

type Filter = "all" | SiteCategory | "software";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "company", label: "Company websites" },
  { id: "shopify", label: "Shopify stores" },
  { id: "portfolio", label: "Portfolios" },
  { id: "software", label: "Software" },
];

const WorkPage = () => {
  const [filter, setFilter] = useState<Filter>("all");
  useEffect(() => { document.title = "Our Work — Websites & Software by Nexivo"; }, []);
  const sites = filter === "all" ? SITES : SITES.filter((s) => s.category === filter);
  const count = (f: Filter) => f === "all" ? SITES.length + SOFTWARE.length : f === "software" ? SOFTWARE.length : SITES.filter((s) => s.category === f).length;

  return (
    <div className="nxh nxh-wp">
      <header className="nxh-wrap nxh-wp-intro">
        <span className="nxh-kicker nxh-wp-kicker">Our work</span>
        <h1 className="nxh-wp-title">Websites and software, <em className="nxh-teal">built to be used.</em></h1>
        <p className="nxh-sub nxh-wp-lede">Company sites, portfolios, Shopify stores and the business software behind them — designed and built by Nexivo.</p>
        <div className="nxh-filters" role="tablist" aria-label="Filter our work">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} className={filter === f.id ? "on" : ""} onClick={() => setFilter(f.id)}>
              {f.label}<span>{count(f.id)}</span>
            </button>
          ))}
        </div>
      </header>

      {filter !== "software" && (
        <section className="nxh-wrap nxh-wp-grid" aria-label="Websites">
          {sites.map((s, i) => <SiteCard list={sites} key={s.name} s={s} eager={i < 2} />)}
        </section>
      )}

      {(filter === "all" || filter === "software") && (
        <section className="nxh-wrap nxh-wp-sw">
          <SoftwareShowcase />
        </section>
      )}

      <NxCta line="Want a website or system like these? Let’s talk." />
    </div>
  );
};

export default WorkPage;
