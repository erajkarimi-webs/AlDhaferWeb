/**
 * Single source of truth for agent-facing content.
 *
 * Used by:
 *  - the Express server (server.ts): sitemap.xml, llms.txt, Markdown responses,
 *    per-page <title>/description/canonical and the static (pre-JS) HTML snapshot
 *  - the React app (App.tsx): URL <-> route mapping and document.title updates
 *  - WebMCP tools (src/webmcp.ts)
 *
 * Keep it framework-free (no React / DOM / Node imports).
 */

export const SITE = {
  origin: 'https://aldhaferinternational.com',
  name: 'Al-Dhafer International',
  legalName: 'Al-Dhafer International for Investment & Development LLC',
  tagline: '3D Laser Tank Calibration, Water Engineering & AI Twins',
  description:
    'Al-Dhafer International for Investment & Development LLC delivers 99.95% accurate DOVER 3D laser tank calibration, ATG systems, and civil & water resources engineering in Muscat, Oman.',
  email: 'info@aldhaferinternational.com',
  telephone: '+968-91175743',
  telephoneHref: 'tel:+96891175743',
  hours: 'Sunday–Thursday, 9:00 AM – 5:00 PM (Gulf Standard Time)',
  address: {
    street: 'Al Hail North St., Seeb',
    locality: 'Muscat',
    postalCode: '121',
    country: 'OM',
    countryName: 'Sultanate of Oman',
  },
  areaServed: ['Oman', 'Saudi Arabia', 'GCC'],
  /**
   * Official external profiles of the company (LinkedIn, Google Business Profile,
   * Facebook, Instagram, X, YouTube, business directories, Wikidata ...).
   * These are emitted as schema.org `sameAs` links. Only add URLs the company owns.
   */
  sameAs: [
    'https://www.linkedin.com/company/aldhafer-international-for-investment-and-development-llc/',
    'https://github.com/erajkarimi-webs',
  ] as string[],
  lastModified: '2026-12-03',
} as const;

export type SiteRoute =
  | 'home'
  | 'about'
  | 'contact'
  | 'products'
  | 'digital-tools'
  | 'tank-calibration'
  | 'civil-water'
  | 'advisory-trading'
  | 'terms'
  | 'privacy';

export interface SitePage {
  route: SiteRoute;
  path: string;
  /** Full <title> text. */
  title: string;
  /** Meta description. */
  description: string;
  /** The single <h1> for the page. */
  h1: string;
  /** Short label used in navigation lists / llms.txt. */
  label: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: number;
  /** Markdown body (without the leading H1). */
  markdown: string;
}

const CONTACT_MD = `## Contact

- **Company:** ${SITE.legalName}
- **Address:** ${SITE.address.street}, ${SITE.address.locality} ${SITE.address.postalCode}, ${SITE.address.countryName}
- **Email:** [${SITE.email}](mailto:${SITE.email})
- **Phone:** ${SITE.telephone}
- **Hours:** ${SITE.hours}
- **Request a proposal:** [${SITE.origin}/contact](${SITE.origin}/contact)`;

export const SITE_PAGES: SitePage[] = [
  {
    route: 'home',
    path: '/',
    title: 'Al-Dhafer International | 3D Laser Tank Calibration & Engineering Oman',
    description: SITE.description,
    h1: '3D Laser Tank Calibration, Water Engineering & AI Twins',
    label: 'Home',
    changefreq: 'weekly',
    priority: 1.0,
    markdown: `${SITE.legalName} is an engineering firm headquartered in Muscat, Oman. We deliver DOVER FS 3D laser tank calibration with **99.95% volumetric accuracy** across **1,000+ tanks** for OOMCO, Al Maha Petroleum and Shell Oman, plus civil & water resources engineering, feasibility studies, technical training and industrial trading across Oman and the GCC.

## Key facts

- 99.95% volumetric accuracy (≤ 0.05% residual band)
- About 1.5 hours per underground tank, no confined-space entry
- 22+ years of engineering leadership
- Clients: OOMCO (Oman Oil), Al Maha Petroleum, Shell Oman, Mazaya Fueling (KSA), Petroley & Petrolat (KSA), Modern Blue Horizon JV
- Standards: ISO & API MPMS, ATEX Zone 0 certified equipment

## Core divisions

1. **[Fuel Tank Scanning & Smart Inventory](${SITE.origin}/tank-calibration)** — DOVER FS 3DLS non-intrusive laser calibration, ProGauge ATG audits and wetstock reconciliation, TwinStream inventory twin.
2. **[Civil & Water Resources Engineering](${SITE.origin}/civil-water)** — flood risk modeling, dam rule curves, watershed digital twins, solar WWTP packages, turnkey industrial structures (Modern Blue Horizon JV).
3. **[Feasibility Studies & Training](${SITE.origin}/advisory-trading)** — 2030 multi-energy station concepts (fuel, EV, hydrogen, solar), bankable feasibility, hydrology and ATEX field training.
4. **[Industrial & Petrochemical Trading](${SITE.origin}/advisory-trading)** — OEM metrology, ATG and oilfield hardware; bitumen, EN590, petrochemicals and logistics.

## Products and digital tools

- [Products](${SITE.origin}/products): ProGauge ATG systems, MagLink LX consoles, XMT magnetostrictive probes, AI digital twins.
- [Digital tools](${SITE.origin}/digital-tools): TwinStream, FRetailRisk, FRetailPlanner (PetroScope), GeoEnergy Planner Suite, Aqua-AI, AquaCalcs, Quantum-QS, Hydro-Analyst Suite.

## Frequently asked questions

**How accurate is DOVER 3D laser underground tank calibration?**
DOVER FS 3DLS achieves 99.95% volumetric accuracy in about 1.5 hours per tank without confined-space entry, capturing shell ovality and tank tilt to generate API MPMS strapping tables.

**Which industries does Al-Dhafer International serve?**
Fuel retailers (OOMCO, Al Maha, Shell Oman, Mazaya Fueling, Petroley), petrochemical terminals, water authorities and industrial developers.

**Do you provide turnkey civil and water infrastructure consultancy?**
Yes. PhD and Chartered (PEng) engineers deliver flood modeling, dam optimization, wastewater systems, desalination and turnkey construction via the Modern Blue Horizon JV.

**Does Al-Dhafer International hold DOVER FS and ATEX certifications?**
Yes. Factory-trained by DOVER FS in Milan (2018); teams operate ATEX Zone 0 certified laser scanners meeting EN and ISO metrology standards.

**What is the warranty on 3D laser strapping tables?**
12 months, provided tank geometry and ground stability remain undisturbed.

## Company

- [About us](${SITE.origin}/about)
- [Contact](${SITE.origin}/contact)
- [Terms of use](${SITE.origin}/terms)
- [Privacy policy](${SITE.origin}/privacy)

${CONTACT_MD}`,
  },
  {
    route: 'about',
    path: '/about',
    title: 'About Al-Dhafer International | Engineering Firm in Muscat, Oman',
    description:
      'About Al-Dhafer International for Investment & Development LLC: leadership, credentials, client partners and product lines in tank calibration, ATG and water engineering.',
    h1: 'About Al-Dhafer International',
    label: 'About us',
    changefreq: 'monthly',
    priority: 0.9,
    markdown: `${SITE.legalName} is a Muscat-based engineering and investment company operating since 2017 across 3D laser tank calibration, ATG commissioning, civil & water resources engineering, feasibility advisory and industrial trading in Oman, Saudi Arabia and the wider GCC.

## Leadership

- **Mohammad Abdulilah Saad Omer — Chief Executive Officer.** B.Sc. Mechatronics Engineering (Caledonian College, Oman). Leads UST & AST 3D laser calibration and ATG field execution since 2017.
- **Dr. Akbar Karimi, PhD, PEng — General Manager & Technical Lead.** Ph.D. Water Resources (Sharif University of Technology), Chartered PEng. 22+ years; DOVER FS factory-trained 3DLS lead (Milan, 2018); 27 journal papers.
- **Arshad Ali — Technical Supervisor.** 22+ years in forecourt piping, STPs, dispensers and 3DLS supervision; formerly senior forecourt roles at Al Maha Petroleum (2012–2018).

## Client partners

- OOMCO (Oman Oil) — fuel retail network, Oman
- Al Maha Petroleum — fuel retail & depots, Oman
- Shell Oman — service stations, Oman
- Mazaya Fueling — downstream retail, Saudi Arabia
- Petroley & Petrolat — fuel distribution, Saudi Arabia
- Modern Blue Horizon — civil & construction JV, Oman

## Product lines

- DOVER FS ProGauge 3D Ex tank calibration (ATEX Zone 0, API MPMS strapping tables)
- ProGauge MagLink LX consoles and XMT magnetostrictive ATG probes
- Civil, hydraulic & water resources consultancy
- Feasibility studies, training & industrial supply

## Certifications

- ATEX certificate AR 17 ATEX 084 START ITALIANA (Directives 2014/34/UE · 2004/30/UE)
- EN 60079-0 · EN 60079-2 · EN 60079-28 · EN ISO 80079-36/-37

${CONTACT_MD}`,
  },
  {
    route: 'contact',
    path: '/contact',
    title: 'Contact Al-Dhafer International | Muscat, Oman',
    description:
      'Contact Al-Dhafer International in Muscat, Oman for tank calibration, ATG systems, water engineering and feasibility proposals. Email, phone, address and office hours.',
    h1: 'Contact Al-Dhafer International',
    label: 'Contact',
    changefreq: 'yearly',
    priority: 0.8,
    markdown: `Reach our Muscat headquarters for technical proposals, site surveys, calibration scheduling, ATG supply or engineering consultancy.

${CONTACT_MD}

## What to include in a proposal request

- Your name, company or authority, and corporate email
- Service division (tank calibration & ATG, civil & water engineering, feasibility & training, or industrial trading)
- Project location
- Scope: number and type of tanks (UST/AST, capacity), or site / catchment details`,
  },
  {
    route: 'tank-calibration',
    path: '/tank-calibration',
    title: 'DOVER 3D Laser Tank Calibration & ATG Services Oman | Al-Dhafer',
    description:
      'Non-intrusive DOVER FS 3D laser tank calibration with 99.95% volumetric accuracy in ~1.5 hours per tank, plus ProGauge ATG audits and wetstock reconciliation in Oman and KSA.',
    h1: 'Fuel Tank Scanning, 3D Laser Calibration & Smart Inventory',
    label: 'Tank calibration & ATG',
    changefreq: 'monthly',
    priority: 0.9,
    markdown: `Non-intrusive 3D laser calibration of underground (UST) and aboveground (AST) fuel tanks using the DOVER FS ProGauge 3D Ex scanner, producing API MPMS strapping tables.

## Specifications

| Item | Value |
| --- | --- |
| Primary metrology system | DOVER FS ProGauge 3D Ex laser scanner |
| Volumetric accuracy | 99.95% (≤ 0.05% residual band) |
| UST scan cycle | About 1.5 hours per underground tank |
| Aboveground capacity span | 25,000 L to 80,000+ L and terminal ASTs |
| Hazardous area compliance | ATEX Zone 0 approved · ISO & API MPMS |
| ATG integration | ProGauge and major forecourt consoles |
| Chart warranty | 12 months (undisturbed tank geometry) |
| Track record | 1,000+ tanks (OOMCO, Al Maha, Shell Oman & KSA) |

## Execution phases

1. Site safety & barricading (LEL gas-free clearance, ATEX isolation)
2. Manhole scanner setup
3. About 1.5 h point-cloud scan
4. Certified strapping table and calibration report

## Smart fuel inventory services

ProGauge ATG audits, console & dip-chart reconciliation, ATG datum alignment and wetstock shift reconciliation, plus the TwinStream inventory digital twin.

${CONTACT_MD}`,
  },
  {
    route: 'civil-water',
    path: '/civil-water',
    title: 'Civil & Water Resources Engineering Oman | Al-Dhafer International',
    description:
      'Hydrological & flood risk modeling, dam safety and reservoir optimization, desalination & wastewater, and turnkey industrial structures across Oman and the GCC.',
    h1: 'Civil & Water Resources Engineering',
    label: 'Civil & water engineering',
    changefreq: 'monthly',
    priority: 0.8,
    markdown: `PhD and Chartered (PEng) engineers delivering water security, flood resilience and infrastructure design.

## Practices

1. **Hydrological & flood risk modeling** (HEC-HMS, HEC-RAS, ArcGIS / QGIS) — catchment runoff, wadi flash-flood inundation mapping, urban stormwater master planning.
2. **Dam safety & multi-reservoir optimization** (WEAP, MODSIM, Aqua-AI) — operating rule curves under inflow uncertainty, spillway hydraulics, pumped-storage hydro siting.
3. **Desalination & decentralized wastewater** (RO process, solar WWTP, EIAs) — low-brine RO concepts, modular solar WWTP reuse packages, environmental assessments.
4. **Turnkey building & industrial structures** (Modern Blue Horizon International JV) — architecture, structural engineering and construction for warehouses, logistics hubs and commercial developments.

## Selected work

- Wadi Dayqah reservoir 3D model, catchment delineation and multi-dam TIN terrain siting
- Dam reservoir rule curves and watershed digital twin with demand-node balancing
- Arid-climate stormwater pipes, box culverts, dry wells and weir structures

${CONTACT_MD}`,
  },
  {
    route: 'advisory-trading',
    path: '/advisory-trading',
    title: 'Feasibility Studies, Training & Industrial Trading | Al-Dhafer International',
    description:
      'Bankable feasibility studies, 2030 multi-energy station concepts, professional engineering training, and industrial & petrochemical trading across Oman, the GCC and Asia.',
    h1: 'Feasibility Studies, Training & Industrial Trading',
    label: 'Feasibility, training & trading',
    changefreq: 'monthly',
    priority: 0.8,
    markdown: `## Bankable feasibility studies

- Strategic water & urban master planning (demand forecasting, watershed policy)
- Renewable energy & storage (pumped-storage hydro, solar/wind farms, gravity storage)
- Industrial manufacturing (base oil, composite materials, glaze powder factories)
- Waste-to-value, port logistics & petrochemical market-entry due diligence
- 2030 multi-energy mobility hubs (fuel, EV fast charging, hydrogen, solar)

## Professional engineering training

- Water/urban master planning (GIS, hydraulic modeling & AI)
- Feasibility study methodologies, financial modeling & risk assessment
- 3D laser tank calibration field execution & QHSE / scaffolding protocols
- Customized technical workshops for ministries and energy operators

## Industrial & petrochemical trading

- Supply & commissioning of ProGauge ATG consoles, probes and metrology sensors
- International sourcing of petrochemicals, bitumen, EN590 and base industrial commodities
- Agricultural & foodstuff bulk import/export logistics across Oman, Asia and Africa
- Customs clearance, technical documentation & after-sales support

${CONTACT_MD}`,
  },
  {
    route: 'products',
    path: '/products',
    title: 'ATG Systems, MagLink Consoles, Probes & Digital Twins | Al-Dhafer',
    description:
      'ATEX-certified ProGauge ATG systems, MagLink LX consoles, XMT magnetostrictive probes and AI digital twins for fuel retail networks and terminals in Oman and the GCC.',
    h1: 'ATG Systems, MagLink Consoles, Probes & Digital Twins',
    label: 'Products',
    changefreq: 'monthly',
    priority: 0.8,
    markdown: `ATEX-certified ProGauge automatic tank gauging hardware paired with Al-Dhafer AI digital twins.

## Product range

- **ATG systems & DOVER ProGauge 3D Ex metrology** — end-to-end automatic tank gauging suites.
- **Consoles — ProGauge MagLink LX series** — LX4, LX Ultimate and LX Plus.
- **Probes — XMT magnetostrictive level probes** — XMT-SI-RF wireless, XMT-SI-RS485 and explosion-proof XMT-EXd.
- **Digital twins** — TwinStream, FRetailRisk, FRetailPlanner and GeoEnergy planners.

## Certification

ATEX certificate AR 17 ATEX 084 START ITALIANA; EN 60079-0, EN 60079-2, EN 60079-28, EN ISO 80079-36/-37.

${CONTACT_MD}`,
  },
  {
    route: 'digital-tools',
    path: '/digital-tools',
    title: 'AI Digital Twins & Engineering Tools | Al-Dhafer International',
    description:
      'TwinStream, FRetailRisk, FRetailPlanner, GeoEnergy Planner, Aqua-AI, AquaCalcs, Quantum-QS and Hydro-Analyst: AI digital twins and engineering tools by Al-Dhafer International.',
    h1: 'AI Digital Twins & Engineering Tools',
    label: 'Digital tools',
    changefreq: 'monthly',
    priority: 0.7,
    markdown: `## Fuel retail & energy digital twins

- **TwinStream** — fuel inventory digital twin.
- **FRetailRisk** — climate & flood risk digital twin for fuel retail sites.
- **FRetailPlanner (PetroScope)** — fuel network planning & CAPEX.
- **GeoEnergy Planner Suite** — GeoEnergy, Lumina and Gravity energy planners.

## Water & engineering tools

- **Aqua-AI** — reservoir & lake water-quality forecaster.
- **Engineering Tools (AquaCalcs)** — 28+ verified engineering calculators.
- **Quantum-QS** — CESMM4 / FIDIC quantity surveying & project management.
- **Hydro-Analyst Suite** — HydroRobust, HydroScout drought analyzer and HydroStoch stochastic analyser.

${CONTACT_MD}`,
  },
  {
    route: 'terms',
    path: '/terms',
    title: 'Terms of Use | Al-Dhafer International',
    description:
      'Terms of use for the Al-Dhafer International for Investment & Development LLC website, including permitted use, intellectual property and governing law (Sultanate of Oman).',
    h1: 'Terms of Use',
    label: 'Terms of use',
    changefreq: 'yearly',
    priority: 0.3,
    markdown: `_Last updated: 3 December 2026_

These terms govern your use of ${SITE.origin} (the "Website"), operated by ${SITE.legalName} ("Al-Dhafer", "we", "us"), ${SITE.address.street}, ${SITE.address.locality} ${SITE.address.postalCode}, ${SITE.address.countryName}. By using the Website you accept these terms.

## 1. Information only

Content on the Website describes our services and products for general information. It is not an offer, a quotation or professional engineering advice. Specifications, accuracy figures and timelines depend on site conditions and are confirmed only in a signed proposal or contract.

## 2. Proposals and enquiries

Submitting a form or email does not create a contract. Any engagement is governed by the written proposal, purchase order or contract agreed between you and Al-Dhafer.

## 3. Intellectual property

Text, images, videos, logos, reports and software shown on the Website belong to Al-Dhafer or its licensors. You may view and share links to the Website and quote short excerpts with attribution. You may not copy, republish or use our content to train machine-learning models without written permission. Third-party trademarks (including DOVER, ProGauge, OOMCO, Al Maha and Shell) belong to their owners and are used only to describe our work.

## 4. Automated access

Search engines and AI assistants may access the Website to answer user questions and link to us, as described in our robots.txt. Automated access must not overload the Website or bypass access controls.

## 5. Acceptable use

Do not misuse the Website, attempt unauthorised access, submit false information, or send unsolicited marketing through our forms.

## 6. Disclaimer and liability

The Website is provided "as is". To the extent permitted by law, Al-Dhafer is not liable for losses arising from reliance on Website content or from temporary unavailability of the Website.

## 7. Links

Links to third-party sites are provided for convenience; we are not responsible for their content.

## 8. Privacy

How we handle personal data is described in our [Privacy Policy](${SITE.origin}/privacy).

## 9. Governing law

These terms are governed by the laws of the Sultanate of Oman, and the courts of Muscat have jurisdiction.

## 10. Contact

Questions about these terms: [${SITE.email}](mailto:${SITE.email}), ${SITE.telephone}.`,
  },
  {
    route: 'privacy',
    path: '/privacy',
    title: 'Privacy Policy | Al-Dhafer International',
    description:
      'How Al-Dhafer International collects, uses and protects personal data submitted through its website proposal and callback forms.',
    h1: 'Privacy Policy',
    label: 'Privacy policy',
    changefreq: 'yearly',
    priority: 0.3,
    markdown: `_Last updated: 3 December 2026_

${SITE.legalName} ("Al-Dhafer") respects your privacy. This policy explains what we collect through ${SITE.origin} and how we use it, in line with the Personal Data Protection Law of the Sultanate of Oman (Royal Decree 6/2022).

## What we collect

- **Proposal requests:** name, company or authority, corporate email, phone (optional), service division, project location and scope details you enter.
- **Callback requests:** your email address.
- **Technical data:** standard web server logs (IP address, browser type, pages requested, time), kept for security and troubleshooting.

We do not use advertising trackers and do not sell personal data.

## How we use it

To reply to your enquiry, prepare proposals, deliver contracted services, and keep the Website secure. Form submissions are delivered by email to ${SITE.email}.

## Sharing

We share personal data only with service providers that host the Website and email (acting on our instructions), or where required by law.

## Retention

Enquiry emails are kept for as long as needed to handle the enquiry and any resulting business relationship, then deleted. Server logs are kept for a limited period.

## Your rights

You may ask to access, correct or delete your personal data, or withdraw consent, by emailing [${SITE.email}](mailto:${SITE.email}).

## Contact

${SITE.legalName}, ${SITE.address.street}, ${SITE.address.locality} ${SITE.address.postalCode}, ${SITE.address.countryName}. Email: ${SITE.email}. Phone: ${SITE.telephone}.`,
  },
];

export const PAGE_BY_ROUTE: Record<SiteRoute, SitePage> = Object.fromEntries(
  SITE_PAGES.map((p) => [p.route, p]),
) as Record<SiteRoute, SitePage>;

export function normalizePath(pathname: string): string {
  let p = pathname.split('?')[0].split('#')[0] || '/';
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  if (p === '/index.html' || p === '/home') p = '/';
  return p.toLowerCase();
}

export function findPageByPath(pathname: string): SitePage | undefined {
  const p = normalizePath(pathname);
  return SITE_PAGES.find((page) => page.path === p);
}

export function routeToPath(route: SiteRoute): string {
  return PAGE_BY_ROUTE[route]?.path ?? '/';
}

export function canonicalUrl(page: SitePage): string {
  return page.path === '/' ? `${SITE.origin}/` : `${SITE.origin}${page.path}`;
}

/** URL of the Markdown alternate for a page (/index.md, /about.md, ...). */
export function markdownPath(page: SitePage): string {
  return page.path === '/' ? '/index.md' : `${page.path}.md`;
}

export function pageToMarkdown(page: SitePage): string {
  return `# ${page.h1}\n\n> ${page.description}\n\nCanonical URL: ${canonicalUrl(page)}\n\n${page.markdown.trim()}\n`;
}
