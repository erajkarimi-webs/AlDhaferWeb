import { useCallback, useEffect, useState } from 'react';
import { AboutCompanyPage } from './components/AboutCompanyPage';
import { ContactPage } from './components/ContactPage';
import { CoreDivisionsSection } from './components/CoreDivisionsSection';
import { DigitalToolsPage } from './components/DigitalToolsPage';
import { DigitalToolsPreviewSection } from './components/DigitalToolsPreviewSection';
import { DivisionDetailPages } from './components/DivisionDetailPages';
import { FaqSection } from './components/FaqSection';
import { FieldShowcaseSection } from './components/FieldShowcaseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LeadershipSection } from './components/LeadershipSection';
import { LegalPage } from './components/LegalPage';
import { Navbar } from './components/Navbar';
import { ProductsPage } from './components/ProductsPage';
import { ProductsPreviewSection } from './components/ProductsPreviewSection';
import { QuoteModal } from './components/QuoteModal';
import { PageRoute } from './data/companyData';
import {
  PAGE_BY_ROUTE,
  SitePage,
  canonicalUrl,
  findPageByPath,
  markdownPath,
} from './data/siteContent';
import { ServiceDivision } from './utils/inquiryLogic';
import { NAVIGATE_EVENT, OPEN_QUOTE_EVENT } from './webmcp';

const routeFromLocation = (): PageRoute =>
  findPageByPath(window.location.pathname)?.route ?? 'home';

const scrollToSection = (sectionId: string) => {
  window.setTimeout(() => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 60);
};

/** Keep <title>, description and canonical in sync with the current page. */
const applyPageMeta = (page: SitePage) => {
  document.title = page.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl(page));
  document
    .querySelector('link[rel="alternate"][type="text/markdown"]')
    ?.setAttribute('href', markdownPath(page));
  document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl(page));
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', page.title);
  document
    .querySelector('meta[property="og:description"]')
    ?.setAttribute('content', page.description);
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(routeFromLocation);
  const [quoteOpen, setQuoteOpen] = useState<boolean>(false);
  const [quoteDivision, setQuoteDivision] = useState<ServiceDivision>('tank-calibration');

  const handleNavigate = useCallback((route: PageRoute, sectionId?: string) => {
    const path = PAGE_BY_ROUTE[route]?.path ?? '/';
    const url = `${path}${sectionId ? `#${sectionId}` : ''}`;
    if (`${window.location.pathname}${window.location.hash}` !== url) {
      window.history.pushState({ route }, '', url);
    }
    setActiveRoute(route);
    if (sectionId) {
      scrollToSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleExploreServices = () => {
    const target = document.getElementById('core-capabilities');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenQuote = useCallback((division: ServiceDivision = 'tank-calibration') => {
    setQuoteDivision(division);
    setQuoteOpen(true);
  }, []);

  useEffect(() => {
    // Deep link on first load (e.g. /tank-calibration#atg-audits).
    const initialHash = window.location.hash.slice(1);
    if (initialHash) scrollToSection(initialHash);

    const onPopState = () => {
      setActiveRoute(routeFromLocation());
      const hash = window.location.hash.slice(1);
      if (hash) scrollToSection(hash);
    };
    // Dispatched by the WebMCP tools in src/webmcp.ts.
    const onAgentNavigate = (e: Event) => {
      const { route, sectionId } = (e as CustomEvent<{ route: PageRoute; sectionId?: string }>)
        .detail;
      handleNavigate(route, sectionId);
    };
    const onAgentOpenQuote = (e: Event) => {
      const { division } = (e as CustomEvent<{ division?: ServiceDivision }>).detail ?? {};
      handleOpenQuote(division ?? 'tank-calibration');
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener(NAVIGATE_EVENT, onAgentNavigate);
    window.addEventListener(OPEN_QUOTE_EVENT, onAgentOpenQuote);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener(NAVIGATE_EVENT, onAgentNavigate);
      window.removeEventListener(OPEN_QUOTE_EVENT, onAgentOpenQuote);
    };
  }, [handleNavigate, handleOpenQuote]);

  useEffect(() => {
    applyPageMeta(PAGE_BY_ROUTE[activeRoute]);
  }, [activeRoute]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#0A192F]">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onOpenQuote={() => handleOpenQuote('tank-calibration')}
      />

      <main className="flex-1">
        {activeRoute === 'home' ? (
          <>
            <HeroSection
              onOpenQuote={() => handleOpenQuote('tank-calibration')}
              onExploreServices={handleExploreServices}
              onExploreDigitalTools={() => handleNavigate('digital-tools')}
            />
            <CoreDivisionsSection onSelectDivision={handleNavigate} />
            <FieldShowcaseSection />
            <ProductsPreviewSection onNavigate={handleNavigate} />
            <DigitalToolsPreviewSection onNavigate={handleNavigate} />
            <LeadershipSection
              onOpenAbout={() => handleNavigate('about', 'company-leadership')}
            />
            <FaqSection />
          </>
        ) : activeRoute === 'about' ? (
          <AboutCompanyPage
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
          />
        ) : activeRoute === 'contact' ? (
          <ContactPage onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        ) : activeRoute === 'terms' || activeRoute === 'privacy' ? (
          <LegalPage route={activeRoute} onNavigate={handleNavigate} />
        ) : activeRoute === 'products' ? (
          <ProductsPage
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
          />
        ) : activeRoute === 'digital-tools' ? (
          <DigitalToolsPage
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
          />
        ) : (
          <DivisionDetailPages
            route={activeRoute}
            onBackHome={() => handleNavigate('home')}
            onOpenQuote={handleOpenQuote}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenQuote={() => handleOpenQuote('tank-calibration')}
      />

      <QuoteModal
        isOpen={quoteOpen}
        initialDivision={quoteDivision}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
