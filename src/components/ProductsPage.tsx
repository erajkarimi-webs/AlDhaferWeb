import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  ATEX_CERTIFICATION_DETAILS,
  PRODUCT_CATALOG,
  PageRoute,
  SITE_IMAGES,
} from '../data/companyData';
import { ServiceDivision } from '../utils/inquiryLogic';

interface ProductsPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: (preselectedDivision?: ServiceDivision) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const scrollToProduct = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white">
      {/* Dark Navy Products Hero */}
      <section className="bg-[#0A192F] text-white py-14 lg:py-20 relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 blueprint-grid opacity-70" />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Overview
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-slate-300">
                ATEX Metrology Hardware &amp; AI Software Products
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                ATG Systems, MagLink Consoles, Probes &amp; Digital Twins
              </h1>
              <p className="mt-4 text-base text-slate-200 leading-relaxed max-w-2xl">
                ATEX-certified ProGauge ATG consoles and magnetostrictive probes paired with
                Al-Dhafer AI-backed Digital Twins for fuel retail networks and terminals.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {PRODUCT_CATALOG.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToProduct(item.sectionId)}
                    className="px-4 py-2 text-xs font-semibold border border-white/25 hover:border-white hover:bg-white/10 rounded-md text-white transition-colors cursor-pointer"
                  >
                    {item.id === 'atg'
                      ? 'ATG Systems'
                      : item.id === 'consoles'
                        ? 'Consoles'
                        : item.id === 'probes'
                          ? 'Probes'
                          : 'Digital Twins'}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-lg p-3 border border-white/20 shadow-lg">
                <img
                  src={SITE_IMAGES.progaugeAtgSuite}
                  alt="DOVER ProGauge MagLink LX Console, XMT-SI-RF, XMT-SI-RS485 and XMT-EXd Probes architecture"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Specifications Grid */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {PRODUCT_CATALOG.map((product, idx) => (
            <article
              key={product.id}
              id={product.sectionId}
              className="scroll-mt-24 bg-white border border-slate-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                } ${
                  product.imageFit === 'contain-white'
                    ? 'bg-white border-b lg:border-b-0 lg:border-r border-slate-100 p-6 flex items-center justify-center'
                    : 'bg-slate-900 min-h-[280px] lg:min-h-full relative overflow-hidden'
                }`}
              >
                <div
                  className={
                    product.secondaryImage
                      ? 'w-full aspect-[16/10] flex items-center justify-center gap-4 overflow-hidden rounded-md'
                      : product.imageFit === 'contain-white'
                        ? 'w-full aspect-[16/10] overflow-hidden rounded-md flex items-center justify-center'
                        : 'w-full h-full min-h-[280px]'
                  }
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    referrerPolicy="no-referrer"
                    className={
                      product.secondaryImage
                        ? 'h-full max-w-[54%] w-auto object-contain'
                        : `w-full h-full ${
                            product.imageFit === 'contain-white'
                              ? 'object-contain'
                              : 'object-cover object-center'
                          }`
                    }
                  />
                  {product.secondaryImage && (
                    <img
                      src={product.secondaryImage}
                      alt={product.secondaryImageAlt || product.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full max-w-[42%] w-auto object-contain"
                    />
                  )}
                </div>
              </div>

              <div
                className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#004A87]">
                    {product.code} · {product.category}
                  </p>
                  <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0A192F] tracking-tight">
                    {product.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-slate-500">{product.tagline}</p>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">{product.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {product.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#004A87] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {product.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-slate-500">
                          {spec.label}
                        </dt>
                        <dd className="mt-1 text-xs font-semibold text-[#0A192F]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenQuote('industrial-trading')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#004A87] hover:bg-[#005aa3] text-white rounded-md cursor-pointer"
                  >
                    Request Hardware / License Quote
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(product.actionRoute, product.actionSectionId)}
                    className="text-xs font-semibold text-[#004A87] hover:text-[#0A192F] cursor-pointer"
                  >
                    {product.actionLabel} →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* European Standards & ATEX Certification Band */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#004A87]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Hazardous-Area Metrology Compliance
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#0A192F]">
                ATEX Zone 0 &amp; European EN Standards
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                All DOVER FS 3DLS scanners, ProGauge consoles, and probes comply with European
                ATEX directives for explosive hydrocarbon zones.
              </p>
              <dl className="pt-2 space-y-2 text-xs">
                {ATEX_CERTIFICATION_DETAILS.map((row) => (
                  <div key={row.label} className="border-t border-slate-200 pt-2">
                    <dt className="font-semibold text-[#0A192F]">{row.label}</dt>
                    <dd className="text-slate-600 font-[family-name:var(--font-mono)] mt-0.5">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-md p-3">
              <img
                src={SITE_IMAGES.atexCertificateTable}
                alt="ATEX safety certificate AR 17 ATEX 084 START ITALIANA and European Standards EN 60079 compliance table"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
