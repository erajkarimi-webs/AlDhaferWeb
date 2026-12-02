import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageRoute } from '../data/companyData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: () => void;
}

type DropdownKey = 'services' | 'products' | 'technology' | null;

const SERVICE_LINKS: { label: string; sub: string; route: PageRoute; sectionId?: string }[] = [
  {
    label: 'Fuel Station Tank Scanning & Tank Calibration',
    sub: 'DOVER FS 3DLS · 99.95% Accuracy · API MPMS',
    route: 'tank-calibration',
    sectionId: '3d-laser-scanning',
  },
  {
    label: 'Smart Fuel Inventory Services',
    sub: 'ProGauge ATG Audits · Wetstock Reconciliation',
    route: 'tank-calibration',
    sectionId: 'atg-audits',
  },
  {
    label: 'Civil & Water Resources Engineering',
    sub: 'Hydrological Modeling · WWTP · Blue Horizon JV',
    route: 'civil-water',
    sectionId: 'hydrological-modeling',
  },
  {
    label: 'Feasibility Studies & Technical Training',
    sub: '2030 Multi-Energy Hubs · Bankable Advisory',
    route: 'advisory-trading',
    sectionId: 'feasibility-studies',
  },
  {
    label: 'Industrial & Petrochemical Trading',
    sub: 'Metrology Hardware · Petrochemical Supply',
    route: 'advisory-trading',
  },
];

const PRODUCT_LINKS: { label: string; sub: string; route: PageRoute; sectionId?: string }[] = [
  {
    label: 'ATG Systems',
    sub: 'End-to-End Automatic Tank Gauging Suites',
    route: 'products',
    sectionId: 'product-atg',
  },
  {
    label: 'Consoles',
    sub: 'ProGauge MagLink LX4 · LX Ultimate · LX Plus',
    route: 'products',
    sectionId: 'product-consoles',
  },
  {
    label: 'Probes',
    sub: 'XMT-SI-RF Wireless · RS485 · EXd Probes',
    route: 'products',
    sectionId: 'product-probes',
  },
  {
    label: 'Digital Twins',
    sub: 'TwinStream · FRetailRisk · FRetailPlanner · GeoEnergy',
    route: 'products',
    sectionId: 'product-digital-twins',
  },
];

const DIGITAL_TWIN_LINKS: { label: string; sub: string; sectionId: string }[] = [
  { label: 'TwinStream', sub: 'Fuel Inventory Digital Twin', sectionId: 'tool-twinstream' },
  { label: 'FRetailRisk', sub: 'Climate & Flood Risk Digital Twin', sectionId: 'tool-fretailrisk' },
  {
    label: 'FRetailPlanner',
    sub: 'PetroScope Fuel Network & CAPEX',
    sectionId: 'tool-fretailplanner',
  },
  {
    label: 'GeoEnergy Planner',
    sub: 'GeoEnergy · Lumina · Gravity Planners',
    sectionId: 'tool-geoenergy',
  },
];

const ENGINEERING_TOOL_LINKS: { label: string; sub: string; sectionId: string }[] = [
  {
    label: 'Aqua-AI',
    sub: 'Reservoir & Lake Quality Forecaster',
    sectionId: 'tool-aqua-ai',
  },
  {
    label: 'Engineering Tools',
    sub: 'AquaCalcs 28+ Verified Calculators',
    sectionId: 'tool-engineering-tools',
  },
  { label: 'Quantum-QS', sub: 'CESMM4 · FIDIC Quantity Surveying', sectionId: 'tool-quantum-qs' },
  {
    label: 'Hydro-Analyst',
    sub: 'HydroRobust · HydroScout · HydroStoch',
    sectionId: 'tool-hydro-analyst',
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigate,
  onOpenQuote,
}) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<DropdownKey>('services');
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navigateAndClose = (route: PageRoute, sectionId?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  const scrollToContact = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
    const contactEl = document.getElementById('contact-section');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onOpenQuote();
    }
  };

  const isServicesActive =
    activeRoute === 'tank-calibration' ||
    activeRoute === 'civil-water' ||
    activeRoute === 'advisory-trading';

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Company Logo -> Home */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            navigateAndClose('home');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004A87] rounded-sm shrink-0"
          aria-label="Al-Dhafer International Home"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zone 2: Buyer-Journey Top-Level Navigation (Services · Products · Technology · About · Contact) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {/* 1. Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
              }
              aria-expanded={openDropdown === 'services'}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004A87] ${
                isServicesActive || openDropdown === 'services'
                  ? 'text-[#0A192F] font-semibold'
                  : 'text-slate-600 hover:text-[#0A192F]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                  isServicesActive ? 'bg-[#004A87] opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {openDropdown === 'services' && (
              <div
                role="menu"
                aria-label="Services Submenu"
                className="absolute left-0 top-full mt-2 w-[360px] bg-white border border-slate-200 rounded-lg shadow-xl p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-500">
                    Engineering &amp; Field Services
                  </span>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('home', 'core-capabilities')}
                    className="text-xs font-semibold text-[#004A87] hover:underline cursor-pointer"
                  >
                    All Services
                  </button>
                </div>
                <div className="mt-1 space-y-0.5">
                  {SERVICE_LINKS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      onClick={() => navigateAndClose(item.route, item.sectionId)}
                      className="w-full text-left px-3 py-2.5 rounded-md hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
                    >
                      <p className="text-sm font-semibold text-[#0A192F] group-hover:text-[#004A87]">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 2. Products Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'products' ? null : 'products'))
              }
              aria-expanded={openDropdown === 'products'}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004A87] ${
                activeRoute === 'products' || openDropdown === 'products'
                  ? 'text-[#0A192F] font-semibold'
                  : 'text-slate-600 hover:text-[#0A192F]'
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'products' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                  activeRoute === 'products' ? 'bg-[#004A87] opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {openDropdown === 'products' && (
              <div
                role="menu"
                aria-label="Products Submenu"
                className="absolute left-0 top-full mt-2 w-[330px] bg-white border border-slate-200 rounded-lg shadow-xl p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-500">
                    Metrology Hardware &amp; Software
                  </span>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('products')}
                    className="text-xs font-semibold text-[#004A87] hover:underline cursor-pointer"
                  >
                    Products Catalog
                  </button>
                </div>
                <div className="mt-1 space-y-0.5">
                  {PRODUCT_LINKS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      onClick={() => navigateAndClose(item.route, item.sectionId)}
                      className="w-full text-left px-3 py-2.5 rounded-md hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
                    >
                      <p className="text-sm font-semibold text-[#0A192F] group-hover:text-[#004A87]">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. Technology Dropdown (AI Digital Twins, Engineering Platforms & 3DLS Metrology) */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'technology' ? null : 'technology'))
              }
              aria-expanded={openDropdown === 'technology'}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004A87] ${
                activeRoute === 'digital-tools' || openDropdown === 'technology'
                  ? 'text-[#0A192F] font-semibold'
                  : 'text-slate-600 hover:text-[#0A192F]'
              }`}
            >
              <span>Technology</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'technology' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                  activeRoute === 'digital-tools' ? 'bg-[#004A87] opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {openDropdown === 'technology' && (
              <div
                role="menu"
                aria-label="Technology Submenu"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[560px] bg-white border border-slate-200 rounded-lg shadow-xl p-3 z-50"
              >
                <div className="px-2 pb-2.5 border-b border-slate-100 flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-500">
                    Proprietary AI Technology &amp; Digital Twins
                  </span>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('digital-tools')}
                    className="text-xs font-semibold text-[#004A87] hover:underline cursor-pointer"
                  >
                    Explore All Platforms →
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2.5">
                  <div>
                    <p className="px-2.5 pb-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#004A87]">
                      Digital Twins
                    </p>
                    <div className="space-y-0.5">
                      {DIGITAL_TWIN_LINKS.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          role="menuitem"
                          onClick={() => navigateAndClose('digital-tools', item.sectionId)}
                          className="w-full text-left px-2.5 py-2 rounded-md hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
                        >
                          <p className="text-sm font-semibold text-[#0A192F] group-hover:text-[#004A87]">
                            {item.label}
                          </p>
                          <p className="text-xs text-slate-500">{item.sub}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-l border-slate-100 pl-3">
                    <p className="px-2.5 pb-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#004A87]">
                      Engineering &amp; AI Platforms
                    </p>
                    <div className="space-y-0.5">
                      {ENGINEERING_TOOL_LINKS.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          role="menuitem"
                          onClick={() => navigateAndClose('digital-tools', item.sectionId)}
                          className="w-full text-left px-2.5 py-2 rounded-md hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
                        >
                          <p className="text-sm font-semibold text-[#0A192F] group-hover:text-[#004A87]">
                            {item.label}
                          </p>
                          <p className="text-xs text-slate-500">{item.sub}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 pt-2.5 border-t border-slate-100 px-2 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Field Metrology Core: <strong className="text-[#0A192F]">DOVER FS 3DLS · ATEX</strong>
                  </span>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => navigateAndClose('tank-calibration', '3d-laser-scanning')}
                    className="text-xs font-semibold text-[#004A87] hover:underline cursor-pointer shrink-0"
                  >
                    Inspect 3DLS Tech →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 4. About */}
          <button
            type="button"
            onClick={() => navigateAndClose('about')}
            aria-current={activeRoute === 'about' ? 'page' : undefined}
            className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004A87] ${
              activeRoute === 'about'
                ? 'text-[#0A192F] font-semibold'
                : 'text-slate-600 hover:text-[#0A192F]'
            }`}
          >
            About
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                activeRoute === 'about' ? 'bg-[#004A87] opacity-100' : 'opacity-0'
              }`}
            />
          </button>

          {/* 5. Contact */}
          <button
            type="button"
            onClick={scrollToContact}
            className="relative py-2 text-sm font-medium text-slate-600 hover:text-[#0A192F] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004A87]"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0A192F] hover:bg-[#004A87] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004A87]"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-200 text-[#0A192F] hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 max-h-[82vh] overflow-y-auto"
        >
          {/* Mobile Services */}
          <div>
            <button
              type="button"
              onClick={() => setMobileGroup((g) => (g === 'services' ? null : 'services'))}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#0A192F] min-h-[44px] cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileGroup === 'services' ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileGroup === 'services' && (
              <div className="pl-3 space-y-1 pb-2">
                {SERVICE_LINKS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigateAndClose(item.route, item.sectionId)}
                    className="w-full text-left px-3 py-2 rounded-md text-xs text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Products */}
          <div className="border-t border-slate-100 pt-1">
            <button
              type="button"
              onClick={() => setMobileGroup((g) => (g === 'products' ? null : 'products'))}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#0A192F] min-h-[44px] cursor-pointer"
            >
              <span>Products</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileGroup === 'products' ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileGroup === 'products' && (
              <div className="pl-3 space-y-1 pb-2">
                {PRODUCT_LINKS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigateAndClose(item.route, item.sectionId)}
                    className="w-full text-left px-3 py-2 rounded-md text-xs text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {item.label} — {item.sub}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Technology */}
          <div className="border-t border-slate-100 pt-1">
            <button
              type="button"
              onClick={() =>
                setMobileGroup((g) => (g === 'technology' ? null : 'technology'))
              }
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#0A192F] min-h-[44px] cursor-pointer"
            >
              <span>Technology (Digital Twins &amp; AI)</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileGroup === 'technology' ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileGroup === 'technology' && (
              <div className="pl-3 space-y-1 pb-2">
                {[...DIGITAL_TWIN_LINKS, ...ENGINEERING_TOOL_LINKS].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigateAndClose('digital-tools', item.sectionId)}
                    className="w-full text-left px-3 py-2 rounded-md text-xs text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {item.label} — {item.sub}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('about')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold border-t border-slate-100 min-h-[44px] cursor-pointer ${
              activeRoute === 'about'
                ? 'bg-[#F8FAFC] text-[#004A87]'
                : 'text-[#0A192F] hover:bg-slate-50'
            }`}
          >
            About
          </button>

          <button
            type="button"
            onClick={scrollToContact}
            className="w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold text-[#0A192F] hover:bg-slate-50 border-t border-slate-100 min-h-[44px] cursor-pointer"
          >
            Contact
          </button>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0A192F] hover:bg-[#004A87] rounded-md min-h-[44px] cursor-pointer"
            >
              Request a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
