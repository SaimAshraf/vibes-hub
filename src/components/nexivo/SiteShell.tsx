import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BootScreen, RouteProgress } from "./Motion";
import { LetsTalkProvider } from "./LetsTalk";
import { useReveal } from "./NxBits";
import { CaseViewerRoot } from "./CaseViewer";

export const SiteShell = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // deep links like /services#websites land on that section
      const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      return () => window.clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  useReveal(pathname);
  // after the first boot screen, page entrances start straight away
  useEffect(() => {
    const t = window.setTimeout(() => document.documentElement.style.setProperty("--boot", "0s"), 2400);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <LetsTalkProvider>
      <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
        <BootScreen />
        <RouteProgress trigger={pathname} />
        <Navbar />
        <main key={pathname} className="page-enter"><Outlet /></main>
        <Footer />
        <CaseViewerRoot key={`case-${pathname}`} />
      </div>
    </LetsTalkProvider>
  );
};
