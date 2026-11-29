import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CORE_DIVISIONS, DivisionCardData, PageRoute } from '../data/companyData';

interface CoreDivisionsSectionProps {
  onSelectDivision: (route: PageRoute) => void;
}

export const CoreDivisionsSection: React.FC<CoreDivisionsSectionProps> = ({
  onSelectDivision,
}) => {
  return (
    <section
      id="core-capabilities"
      aria-labelledby="capabilities-heading"
      className="bg-[#F8FAFC] border-y border-slate-200/80 py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.12em] text-[#004A87]">
              Services &amp; Engineering Divisions
            </p>
            <h2
              id="capabilities-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#0A192F] text-balance"
            >
              Core Engineering, Smart Inventory &amp; Industrial Services
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Integrated metrology, civil hydraulics, bankable advisory, and industrial supply
            engineered for Oman and GCC energy and infrastructure operators.
          </p>
        </div>

        {/* 2x2 Grid of Clean Corporate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CORE_DIVISIONS.map((card: DivisionCardData) => (
            <article
              key={card.id}
              className="group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-slate-300"
            >
              <div>
                {/* Real Documentary Photograph or 16:9 Engineering Infographic */}
                <div
                  className={`relative aspect-[16/9] overflow-hidden ${
                    card.imageFit === 'contain' ? 'bg-white' : 'bg-slate-900'
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.02] ${
                      card.imageFit === 'contain'
                        ? 'object-contain p-2'
                        : 'object-cover object-center'
                    }`}
                  />
                </div>
                <div className="bg-[#0A192F] text-white px-5 py-2.5 flex items-center justify-between text-xs border-b border-slate-200">
                  <span className="font-[family-name:var(--font-mono)] tracking-wider uppercase text-slate-200">
                    {card.number}. {card.metricLabel}
                  </span>
                  <span className="font-semibold tabular-nums">{card.metricValue}</span>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-xs font-medium text-[#004A87] tracking-wide">
                    {card.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#0A192F] tracking-tight">
                    {card.title}
                  </h3>

                  <ul className="mt-5 space-y-2.5 text-sm text-slate-600 leading-relaxed">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 bg-[#004A87] shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 font-medium">
                  {card.id === 'calibration-atg'
                    ? 'ATEX · API MPMS · ProGauge'
                    : card.id === 'civil-water'
                      ? 'HEC-RAS · WEAP · Blue Horizon JV'
                      : card.id === 'feasibility-training'
                        ? 'Oman · GCC · Asia · Africa'
                        : 'OEM Metrology · Petrochemicals'}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectDivision(card.route)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004A87] hover:text-[#0A192F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004A87]"
                >
                  Explore Division
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
