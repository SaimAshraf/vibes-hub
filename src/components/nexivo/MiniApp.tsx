import { memo, type CSSProperties } from "react";
import mark from "@/assets/home/nexivo-mark.png";

/* A small, designed app window used to show what each Nexivo product looks like. */
export type MiniAppData = {
  name: string;
  screen: string;
  accent: string;
  kpis: [string, string][];
  bars: number[];
  rows: [string, string, string][];
};

export const MiniApp = memo(({ d, className = "" }: { d: MiniAppData; className?: string }) => (
  <div className={`nxm ${className}`} style={{ "--ac": d.accent } as CSSProperties} aria-hidden="true">
    <div className="nxm-bar"><i /><i /><i /><span>{d.name}</span></div>
    <div className="nxm-body">
      <div className="nxm-side">
        <img src={mark} alt="" />
        <b className="on" /><b /><b /><b /><b />
      </div>
      <div className="nxm-main">
        <div className="nxm-top"><strong>{d.screen}</strong><em>● Live</em></div>
        <div className="nxm-kpis">
          {d.kpis.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}
        </div>
        <div className="nxm-chart">
          {d.bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
        </div>
        <div className="nxm-rows">
          {d.rows.map(([a, b, c]) => (
            <div key={a}><span>{a}</span><span>{b}</span><span className="nxm-pill">{c}</span></div>
          ))}
        </div>
      </div>
    </div>
  </div>
));

export const MINI: Record<string, MiniAppData> = {
  bizzops: {
    name: "BizzOps", screen: "Orders", accent: "#17deca",
    kpis: [["Orders today", "312"], ["In transit", "86"], ["Delivered", "94%"]],
    bars: [38, 52, 46, 70, 58, 84, 76, 92],
    rows: [["#BZ-2291", "Lahore · TCS", "Shipped"], ["#BZ-2290", "Karachi · Rider", "On the way"], ["#BZ-2289", "Islamabad · Leopards", "Packed"]],
  },
  fms: {
    name: "FMS", screen: "Batch trace", accent: "#b8ff3d",
    kpis: [["Batches today", "18"], ["Yield", "97.2%"], ["Cartons", "1,240"]],
    bars: [60, 72, 66, 80, 74, 88, 82, 90],
    rows: [["B-114", "Mango nectar", "QC passed"], ["GRN-552", "Sugar · 2 tons", "Received"], ["B-113", "420 cartons", "Packed"]],
  },
  "mess-erp": {
    name: "Mess ERP", screen: "Rooms & events", accent: "#ffb547",
    kpis: [["Rooms in use", "42/56"], ["Meals today", "318"], ["Events", "3"]],
    bars: [44, 58, 40, 66, 72, 54, 80, 68],
    rows: [["Room 12", "Guest checked in", "Active"], ["Hall A", "Dinner · 120 guests", "Confirmed"], ["#M-781", "Mess bill", "Paid"]],
  },
  pims: {
    name: "PIMS", screen: "Production", accent: "#8f84ff",
    kpis: [["Active batches", "7"], ["Low materials", "3"], ["Formula", "v4.2"]],
    bars: [30, 48, 62, 55, 70, 64, 78, 86],
    rows: [["P-0912", "Resin X2", "Mixing"], ["RM-041", "Titanium dioxide", "Low stock"], ["F-17", "Formula change", "Approved"]],
  },
};
