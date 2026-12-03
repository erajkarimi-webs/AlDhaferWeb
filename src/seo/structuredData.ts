/**
 * schema.org JSON-LD for each page. Injected into index.html at build time
 * (vite.config.ts) and per request by the Express server (server.ts).
 */

import { SITE, SITE_PAGES, SitePage, canonicalUrl } from '../data/siteContent';

type Json = Record<string, unknown>;

const ORG_ID = `${SITE.origin}/#organization`;
const WEBSITE_ID = `${SITE.origin}/#website`;
const LOGO_URL = `${SITE.origin}/assets/al-dhafer-logo.png`;

const PEOPLE: Json[] = [
  {
    '@type': 'Person',
    '@id': `${SITE.origin}/about#mohammad-omer`,
    name: 'Mohammad Abdulilah Saad Omer',
    jobTitle: 'Chief Executive Officer',
    worksFor: { '@id': ORG_ID },
  },
  {
    '@type': 'Person',
    '@id': `${SITE.origin}/about#akbar-karimi`,
    name: 'Dr. Akbar Karimi',
    honorificSuffix: 'PhD, PEng',
    jobTitle: 'General Manager & Technical Lead',
    worksFor: { '@id': ORG_ID },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Sharif University of Technology' },
  },
  {
    '@type': 'Person',
    '@id': `${SITE.origin}/about#arshad-ali`,
    name: 'Arshad Ali',
    jobTitle: 'Technical Supervisor',
    worksFor: { '@id': ORG_ID },
  },
];

const SERVICES: Json[] = [
  {
    '@type': 'Service',
    '@id': `${SITE.origin}/tank-calibration#service`,
    name: 'DOVER FS 3D Laser Tank Calibration',
    serviceType: 'Fuel tank calibration',
    description:
      'Non-intrusive 3D laser calibration of underground and aboveground fuel tanks with 99.95% volumetric accuracy in about 1.5 hours per tank, producing API MPMS strapping tables.',
    url: `${SITE.origin}/tank-calibration`,
  },
  {
    '@type': 'Service',
    '@id': `${SITE.origin}/tank-calibration#atg-service`,
    name: 'ProGauge ATG Audits & Smart Fuel Inventory',
    serviceType: 'Automatic tank gauging audit and wetstock reconciliation',
    description:
      'Automatic Tank Gauging (ATG) commissioning, audits, ATG datum alignment and wetstock shift reconciliation for fuel retail networks.',
    url: `${SITE.origin}/tank-calibration#atg-audits`,
  },
  {
    '@type': 'Service',
    '@id': `${SITE.origin}/civil-water#service`,
    name: 'Civil & Water Resources Engineering',
    serviceType: 'Water resources and civil engineering consultancy',
    description:
      'Hydrological and flood risk modeling, dam safety and multi-reservoir optimization, desalination and wastewater, and turnkey industrial structures.',
    url: `${SITE.origin}/civil-water`,
  },
  {
    '@type': 'Service',
    '@id': `${SITE.origin}/advisory-trading#feasibility`,
    name: 'Feasibility Studies & Technical Training',
    serviceType: 'Feasibility studies and engineering training',
    description:
      'Bankable feasibility studies, 2030 multi-energy station concepts and professional engineering / QHSE training.',
    url: `${SITE.origin}/advisory-trading`,
  },
  {
    '@type': 'Service',
    '@id': `${SITE.origin}/advisory-trading#trading`,
    name: 'Industrial & Petrochemical Trading',
    serviceType: 'Industrial supply and trading',
    description:
      'Supply of ATG and metrology hardware, petrochemicals, bitumen and industrial commodities with logistics and customs support.',
    url: `${SITE.origin}/advisory-trading`,
  },
].map((s) => ({
  ...s,
  provider: { '@id': ORG_ID },
  areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
}));

const PRODUCTS: Json[] = [
  {
    '@type': 'Product',
    '@id': `${SITE.origin}/products#product-atg`,
    name: 'ATG Systems & DOVER ProGauge 3D Ex Metrology',
    description: 'End-to-end ATEX-certified automatic tank gauging suites for fuel retail networks and terminals.',
    brand: { '@type': 'Brand', name: 'ProGauge' },
    category: 'Automatic tank gauging systems',
    url: `${SITE.origin}/products#product-atg`,
  },
  {
    '@type': 'Product',
    '@id': `${SITE.origin}/products#product-consoles`,
    name: 'ProGauge MagLink LX Series Consoles',
    description: 'MagLink LX4, LX Ultimate and LX Plus ATG consoles.',
    brand: { '@type': 'Brand', name: 'ProGauge' },
    category: 'ATG consoles',
    url: `${SITE.origin}/products#product-consoles`,
  },
  {
    '@type': 'Product',
    '@id': `${SITE.origin}/products#product-probes`,
    name: 'XMT Magnetostrictive Level Probes',
    description: 'XMT-SI-RF wireless, XMT-SI-RS485 and explosion-proof XMT-EXd tank level probes.',
    brand: { '@type': 'Brand', name: 'ProGauge' },
    category: 'Tank level probes',
    url: `${SITE.origin}/products#product-probes`,
  },
];

const SOFTWARE: Json[] = [
  ['TwinStream', 'Fuel inventory digital twin.', 'tool-twinstream'],
  ['FRetailRisk', 'Climate and flood risk digital twin for fuel retail sites.', 'tool-fretailrisk'],
  ['FRetailPlanner (PetroScope)', 'Fuel network planning and CAPEX tool.', 'tool-fretailplanner'],
  ['GeoEnergy Planner Suite', 'GeoEnergy, Lumina and Gravity energy planners.', 'tool-geoenergy'],
  ['Aqua-AI', 'Reservoir and lake water-quality forecaster.', 'tool-aqua-ai'],
  ['AquaCalcs', '28+ verified engineering calculators.', 'tool-engineering-tools'],
  ['Quantum-QS', 'CESMM4 / FIDIC quantity surveying and project management.', 'tool-quantum-qs'],
  ['Hydro-Analyst Suite', 'HydroRobust, HydroScout and HydroStoch hydrological analysers.', 'tool-hydro-analyst'],
].map(([name, description, anchor]) => ({
  '@type': 'SoftwareApplication',
  '@id': `${SITE.origin}/digital-tools#${anchor}`,
  name,
  description,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: `${SITE.origin}/digital-tools#${anchor}`,
  publisher: { '@id': ORG_ID },
}));

const FAQ: Json = {
  '@type': 'FAQPage',
  '@id': `${SITE.origin}/#faq`,
  mainEntity: [
    [
      'How accurate is DOVER 3D laser underground tank calibration?',
      'DOVER FS 3DLS achieves 99.95% volumetric accuracy in about 1.5 hours per tank without confined-space entry, capturing shell ovality and tank tilt to generate API MPMS strapping tables.',
    ],
    [
      'Which industries does Al-Dhafer International serve in Oman?',
      'We serve major fuel retailers (OOMCO, Al Maha, Shell Oman, plus Mazaya Fueling and Petroley in Saudi Arabia), petrochemical terminals, water authorities, and industrial developers.',
    ],
    [
      'Do you provide turnkey civil and water infrastructure consultancy?',
      'Yes. Our PhD and Chartered (PEng) engineers deliver flood modeling, dam optimization, wastewater systems, desalination, and turnkey construction via Modern Blue Horizon JV.',
    ],
    [
      'Does Al-Dhafer International hold DOVER FS and ATEX certifications?',
      'Yes. Factory-trained by DOVER FS in Milan (2018), our teams operate ATEX Zone 0 certified laser scanners meeting European EN and ISO metrology standards.',
    ],
    [
      'What is the warranty duration on 3D laser strapping tables?',
      'All strapping tables carry a 12-month accuracy warranty, provided tank physical geometry and ground stability remain undisturbed.',
    ],
  ].map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

function organizationNode(): Json {
  const node: Json = {
    '@type': ['Organization', 'LocalBusiness', 'EngineeringFirm'],
    '@id': ORG_ID,
    name: SITE.legalName,
    legalName: SITE.legalName,
    alternateName: SITE.name,
    url: `${SITE.origin}/`,
    logo: { '@type': 'ImageObject', url: LOGO_URL },
    image: LOGO_URL,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.telephone,
    priceRange: 'On request',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE.email,
        telephone: SITE.telephone,
        areaServed: ['OM', 'SA'],
        availableLanguage: ['English', 'Arabic'],
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
    founder: { '@id': `${SITE.origin}/about#akbar-karimi` },
    employee: PEOPLE.map((p) => ({ '@id': p['@id'] })),
    knowsAbout: [
      'DOVER FS 3D Laser Tank Calibration',
      'Automatic Tank Gauging (ATG)',
      'API MPMS strapping tables',
      'Water Resources Engineering',
      'Hydrological Modeling',
      'Flood Risk Modeling',
      'Feasibility Studies',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Engineering services and products',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@id': s['@id'] },
      })),
    },
  };
  if (SITE.sameAs.length) {
    node.sameAs = [...SITE.sameAs];
  }
  return node;
}

function webPageType(page: SitePage): string {
  if (page.route === 'about') return 'AboutPage';
  if (page.route === 'contact') return 'ContactPage';
  if (page.route === 'products' || page.route === 'digital-tools') return 'CollectionPage';
  return 'WebPage';
}

export function buildStructuredData(page: SitePage): Json {
  const url = canonicalUrl(page);
  const home = SITE_PAGES[0];

  const breadcrumb: Json = {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: home.label, item: canonicalUrl(home) },
      ...(page.route === 'home'
        ? []
        : [{ '@type': 'ListItem', position: 2, name: page.label, item: url }]),
    ],
  };

  const webPage: Json = {
    '@type': webPageType(page),
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    headline: page.h1,
    description: page.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    dateModified: SITE.lastModified,
  };

  const graph: Json[] = [
    organizationNode(),
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE.origin}/`,
      name: SITE.name,
      description: SITE.description,
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
    },
    webPage,
    breadcrumb,
    ...PEOPLE,
  ];

  switch (page.route) {
    case 'home':
      graph.push(...SERVICES, ...PRODUCTS, FAQ);
      webPage.mainEntity = { '@id': ORG_ID };
      break;
    case 'tank-calibration':
      graph.push(SERVICES[0], SERVICES[1]);
      webPage.mainEntity = { '@id': SERVICES[0]['@id'] };
      break;
    case 'civil-water':
      graph.push(SERVICES[2]);
      webPage.mainEntity = { '@id': SERVICES[2]['@id'] };
      break;
    case 'advisory-trading':
      graph.push(SERVICES[3], SERVICES[4]);
      break;
    case 'products':
      graph.push(...PRODUCTS);
      break;
    case 'digital-tools':
      graph.push(...SOFTWARE);
      break;
    case 'about':
    case 'contact':
      webPage.mainEntity = { '@id': ORG_ID };
      break;
    default:
      break;
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
