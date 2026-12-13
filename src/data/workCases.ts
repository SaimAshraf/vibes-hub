/* Case-study details shown when a project in "Our work" is opened. */
export type WorkCase = {
  year: string;
  where: string;
  accent: string;
  summary: string;
  built: string[];
  pages: string[];
  stack: string[];
  stats: [string, string][];
};

export const CASES: Record<string, WorkCase> = {
  "worqwize-2": {
    year: "2026", where: "Field-service SaaS", accent: "#7C3AED",
    summary: "WorqWize 2.0: the full website rebuild. A light, product-led site of 14 pages that takes a field-service team from first call to paid invoice, built in Next.js.",
    built: ["Homepage that walks the job from first call to final invoice", "Platform tour with live dispatch, mobile app and invoicing", "Pages by trade and by role: HVAC, electrical, plumbing, construction", "Pricing by team size, About, FAQ, Resources and a demo booking flow"],
    pages: ["Home", "From first call to invoice", "The platform", "Built for the trades", "Customers", "Platform", "Solutions by industry", "Pricing", "Roles", "About", "Book a demo"],
    stack: ["Next.js", "React", "14 pages", "Motion"],
    stats: [["14", "pages"], ["2.0", "after the v1 concept"], ["8", "steps from call to invoice"]],
  },
  cubeone: {
    year: "2026", where: "Custom software company", accent: "#2563EB",
    summary: "A homepage redesign for Cube One, a custom software and AI company, so buyers see real product work, a clear process and proof before they book a call.",
    built: ["Hero with live product screens and a release card", "Services explorer from custom software to AI and cloud", "Featured work, client logos and company numbers", "Four-step process, industries, guides and a contact close"],
    pages: ["Hero", "Services", "Clients & featured work", "Numbers", "How we work", "Industries", "Guides", "Contact"],
    stack: ["Website", "Motion", "Product UI", "Vercel"],
    stats: [["21+", "years shown"], ["41+", "projects shown"], ["10", "sections"]],
  },
  digitaldigitz: {
    year: "2026", where: "Rawalpindi", accent: "#17C4C4",
    summary: "One homepage for a group of four businesses: electric bikes and charging, POS and biometric devices, a software house and a marketing agency.",
    built: ["Isometric hero that maps all four businesses", "A tour of each business with its own products", "Work showcase: Jazz Mosafir and an enterprise ERP", "Who we serve, guides and a WhatsApp-first contact form"],
    pages: ["Hero", "Four businesses", "The group so far", "Our work", "How a project runs", "Who we serve", "Guides", "Contact"],
    stack: ["Website", "3D illustration", "WhatsApp"],
    stats: [["4", "businesses on one site"], ["8", "sections"], ["1", "contact flow for all"]],
  },
  bricksand: {
    year: "2026", where: "Land development, Islamabad", accent: "#B5452B",
    summary: "A site register for a land development and road construction company. Site engineers log the work and materials from their phone; admins see the cost of every task, site and project as it happens.",
    built: ["Projects split into sites (roads, drains, sewerage)", "Site tasks with stretch, stage, materials, rates and photos", "Live cost per task, material, site and project", "PDF and Excel reports, two roles, light and dark mode"],
    pages: ["On the phone", "Projects", "Sites in a project", "Site tasks", "One site task", "Adding work on the phone", "Materials and stock", "Reports"],
    stack: ["Web app", "Mobile-first", "Supabase", "PDF reports"],
    stats: [["2", "roles: admin & engineer"], ["Live", "cost per project"], ["99%", "used on the phone"]],
  },
  "ms-property": {
    year: "2026", where: "DHA & Clifton, Karachi", accent: "#C9A14A",
    summary: "A premium real-estate website for buyers, tenants and overseas Pakistanis, plus a private agent portal that runs listings, clients and commissions.",
    built: ["Buy / rent search with live filters and map", "Property pages with paperwork checks and visit booking", "Agent portal: pipeline, clients, money and listings", "WhatsApp-first enquiries with Urdu touches"],
    pages: ["Home", "Who we are", "Homes for sale", "Sea-facing homes", "Area guide", "Renting", "Overseas buyers", "Sell or let", "Search results", "Property detail", "Paperwork & payments", "Agent overview", "Clients & access", "Post a listing", "Mobile"],
    stack: ["React", "Admin portal", "WhatsApp", "Maps"],
    stats: [["15", "screens designed"], ["2", "sides: public & agents"], ["1", "portal for the whole team"]],
  },
  sultan: {
    year: "2026", where: "Hazara Town, Quetta", accent: "#E3141B",
    summary: "A courier website that lets customers book, track and pay from their phone, from a Quetta counter to anywhere in the world.",
    built: ["Shipment tracking by number", "Instant quotes by destination and weight", "Online booking and pickup requests", "Invoices and COD for e-commerce sellers"],
    pages: ["Home", "Track, quote & book", "What we deliver", "Gifts from Quetta", "Coverage & transit", "How it works", "Visit us", "Book a pickup", "Mobile"],
    stack: ["Website", "Tracking", "Quotes", "WhatsApp"],
    stats: [["6", "destination regions"], ["4", "self-service tools"], ["1–7", "day transit table"]],
  },
  nexpos: {
    year: "2026", where: "Pakistan", accent: "#E3372D",
    summary: "The website and the product behind it: a restaurant POS with live floor, kitchen display, QR ordering and owner reports.",
    built: ["Marketing site with pricing and demo booking", "Live floor and table management", "Kitchen display and order flow", "Owner dashboard and modules"],
    pages: ["Website", "Modules", "Live dashboard", "Owner view", "Live floor"],
    stack: ["Web app", "Tablet", "Offline sync", "FBR / PRA"],
    stats: [["22", "modules"], ["3", "portals"], ["Rs 2,999", "from / month"]],
  },
  worqwize: {
    year: "2026", where: "Field-service SaaS", accent: "#8F6BFF",
    summary: "WorqWize 1.0, the first homepage concept for a field-service platform: one command centre for jobs, technicians, quotes and invoices.",
    built: ["Story-led homepage with product walkthrough", "Feature sections for each team", "Live product UI in the page", "Pricing and demo call to action"],
    pages: ["Hero", "Operations", "Features", "Product UI", "Request to revenue", "Who it's for", "Numbers", "Call to action"],
    stack: ["Marketing site", "Product UI", "Motion"],
    stats: [["10k+", "jobs shown in demo"], ["8", "sections"], ["1", "clear CTA path"]],
  },
  smash: {
    year: "2026", where: "Lahore", accent: "#E8361E",
    summary: "A loud, fast burger store: order in three taps, then watch the rider come to you.",
    built: ["Menu with quick add to cart", "Deals and combos", "Live order tracking", "Delivery zones and free-delivery banner"],
    pages: ["Home", "Menu", "Live tracking"], stack: ["Shopify", "Delivery app"], stats: [["30", "min delivery promise"], ["3", "taps to order"], ["4", "menu categories"]],
  },
  iris: {
    year: "2026", where: "Berlin", accent: "#B98CFF",
    summary: "Portfolio for a 3D and motion studio, built to show launch work at full size and win tech clients.",
    built: ["Full-bleed project grid", "Services with timelines", "Case cards with motion", "Booking status in the nav"],
    pages: ["Home", "Recent launches", "Services"], stack: ["Portfolio", "WebGL-ready"], stats: [["48", "launches shown"], ["3", "service lines"], ["1", "booking CTA"]],
  },
  ledgerly: {
    year: "2026", where: "SaaS", accent: "#4B5BFF",
    summary: "Finance software site that explains invoices, payroll and forecasts with real product UI instead of stock art.",
    built: ["Product-led hero", "Bento feature grid", "Pricing in PKR", "Free-trial flow"],
    pages: ["Home", "Features", "Pricing"], stack: ["SaaS site", "Product UI"], stats: [["3", "plans"], ["4", "core features"], ["0", "stock photos"]],
  },
  kova: {
    year: "2026", where: "Skincare", accent: "#6C8A5B",
    summary: "A calm skincare store built around a three-step ritual, with subscriptions and ingredient-first product pages.",
    built: ["Ritual-based shopping", "Product page with sizes and refills", "Subscribe and save", "Reviews and ingredients"],
    pages: ["Home", "The ritual", "Product page"], stack: ["Shopify", "Subscriptions"], stats: [["4.9★", "rating shown"], ["14", "products"], ["15%", "subscribe saving"]],
  },
  saffron: {
    year: "2026", where: "Islamabad", accent: "#E0A23B",
    summary: "A charcoal restaurant site with a warm, editorial menu and table booking straight to WhatsApp.",
    built: ["Story-led hero", "Menu by kitchen", "Table booking", "Private dining"],
    pages: ["Home", "Menu", "Reservations"], stack: ["Website", "WhatsApp booking"], stats: [["40", "years of recipes"], ["2–40", "guests per booking"], ["4", "menu sections"]],
  },
  halden: {
    year: "2026", where: "Lahore · Dubai", accent: "#A47A44",
    summary: "Portfolio for an interior studio: big photography, project index and a clear four-step process.",
    built: ["Project index", "Filterable gallery", "Process section", "Enquiry flow"],
    pages: ["Home", "Selected work", "Process"], stack: ["Portfolio", "CMS"], stats: [["5", "featured projects"], ["4", "process steps"], ["1", "lead designer per job"]],
  },
  northline: {
    year: "2026", where: "Karachi", accent: "#FF8A1F",
    summary: "Logistics company site with tracking up front, services by shipment type and city coverage.",
    built: ["Tracking in the hero", "Shipment timeline", "Service cards", "Coverage list"],
    pages: ["Home", "Tracking", "Services"], stack: ["Website", "Tracking API"], stats: [["120+", "cities"], ["98.6%", "on-time shown"], ["4", "services"]],
  },
  roast: {
    year: "2026", where: "Coffee", accent: "#F2A93B",
    summary: "Bold coffee store with weekly roasts and a build-your-own subscription.",
    built: ["Weekly roast drop", "Product cards with tasting notes", "Subscription builder", "Free-delivery logic"],
    pages: ["Home", "Weekly roasts", "Subscription"], stack: ["Shopify", "Subscriptions"], stats: [["3", "roasts a week"], ["48h", "roast to door"], ["15%", "subscriber saving"]],
  },
  meridian: {
    year: "2026", where: "Lahore", accent: "#9A7A4E",
    summary: "A quiet-luxury hotel site with room booking, dining and spa, made to feel like the stay itself.",
    built: ["Availability search", "Room pages with rates", "Dining and spa", "Offers"],
    pages: ["Home", "Rooms", "Amenities"], stack: ["Website", "Booking engine"], stats: [["48", "rooms"], ["3", "room types"], ["4", "amenities"]],
  },
  bizzops: {
    year: "2026", where: "E-commerce ERP", accent: "#17DECA",
    summary: "Orders, inventory, warehouses, couriers, riders, finance and the whole team in one connected operation, built for brands selling across Shopify, Instagram and WhatsApp.",
    built: ["Live order desk across every sales channel", "Multi-warehouse stock with low-stock alerts", "Courier and own-rider dispatch with a live map", "COD reconciliation, ledger and staff tasks"],
    pages: ["Overview", "Orders", "Live riders", "Inventory"],
    stack: ["12 modules", "Web app", "Rider app", "Courier APIs"],
    stats: [["12", "modules"], ["PKR 27k", "per month"], ["4 wks", "to go live"]],
  },
  fms: {
    year: "2026", where: "Food & beverage factories", accent: "#B8FF3D",
    summary: "A factory system that traces every ingredient from supplier and GRN to recipe, batch, carton, invoice and ledger.",
    built: ["Live production board by line and batch", "Full batch trace: supplier to customer", "Version-controlled recipes with costing", "Purchase orders, GRN and supplier scores"],
    pages: ["Production today", "Batch trace", "Recipes & costing", "Purchase orders"],
    stack: ["12 modules", "Web app", "QC logs", "Barcode cartons"],
    stats: [["12", "modules"], ["PKR 15k", "per month"], ["100%", "batch traceability"]],
  },
  "mess-erp": {
    year: "2026", where: "Messes & officers’ institutes", accent: "#FFB547",
    summary: "One accountable system for rooms, guests, food, halls and events, member billing and facilities.",
    built: ["Live room board with check-in and billing", "Halls and events calendar", "Food & POS with member messing", "Monthly member billing and dues"],
    pages: ["Overview", "Room board", "Halls & events", "Member billing"],
    stack: ["10 modules", "Guest QR portal", "Cloud or on-premise"],
    stats: [["10", "modules"], ["PKR 30k", "per month"], ["6 wks", "to go live"]],
  },
  pims: {
    year: "2026", where: "Industrial & chemical plants", accent: "#8F84FF",
    summary: "Materials, formulas, production batches and compliance controlled from one source of truth, with a tamper-evident audit trail.",
    built: ["Plant dashboard with batch stages", "Formula versions with side-by-side changes", "Tamper-evident audit trail", "Materials, lots and reorder levels"],
    pages: ["Plant overview", "Formula versions", "Audit trail", "Materials"],
    stack: ["12 modules", "Web app", "Role-based access", "Audit chain"],
    stats: [["12", "modules"], ["PKR 15k", "per month"], ["4 wks", "to go live"]],
  },
  clinic: {
    year: "2026", where: "Clinics & practices", accent: "#17DECA",
    summary: "A growth system for clinics: a booking website, an owner dashboard for appointments and patients, and review and Google-profile tools.",
    built: ["Clinic website with online booking", "Owner dashboard for appointments and patients", "Review requests and replies", "Google Business profile insights"],
    pages: ["Owner dashboard", "Reviews", "Google profile", "Clinic website", "Dashboard on mobile", "Booking on mobile"],
    stack: ["Website", "Dashboard", "WhatsApp", "Google profile"],
    stats: [["6", "screens shown"], ["24/7", "online booking"], ["1", "dashboard for owners"]],
  },
};
