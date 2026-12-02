import { useState } from 'react';
import { AboutCompanyPage } from './components/AboutCompanyPage';
import { CoreDivisionsSection } from './components/CoreDivisionsSection';
import { DigitalToolsPage } from './components/DigitalToolsPage';
import { DigitalToolsPreviewSection } from './components/DigitalToolsPreviewSection';
import { DivisionDetailPages } from './components/DivisionDetailPages';
import { FaqSection } from './components/FaqSection';
import { FieldShowcaseSection } from './components/FieldShowcaseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar } from './components/Navbar';
import { ProductsPage } from './components/ProductsPage';
import { ProductsPreviewSection } from './components/ProductsPreviewSection';
import { QuoteModal } from './components/QuoteModal';
import { PageRoute } from './data/companyData';
import { ServiceDivision } from './utils/inquiryLogic';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [quoteOpen, setQuoteOpen] = useState<boolean>(false);
  const [quoteDivision, setQuoteDivision] = useState<ServiceDivision>('tank-calibration');

  const handleNavigate = (route: PageRoute, sectionId?: string) => {
    setActiveRoute(route);
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExploreServices = () => {
    const target = document.getElementById('core-capabilities');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenQuote = (division: ServiceDivision = 'tank-calibration') => {
    setQuoteDivision(division);
    setQuoteOpen(true);
  };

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
