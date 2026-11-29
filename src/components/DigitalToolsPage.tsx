import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Maximize2, X } from 'lucide-react';
import {
  DIGITAL_TOOLS_CATALOG,
  DigitalToolCategory,
  DigitalToolItem,
  PageRoute,
} from '../data/companyData';
import { ServiceDivision } from '../utils/inquiryLogic';

interface DigitalToolsPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: (preselectedDivision?: ServiceDivision) => void;
}

type ToolFilter = 'all' | DigitalToolCategory;

const FILTER_TABS: { id: ToolFilter; label: string }[] = [
  { id: 'all', label: 'All Platforms (8)' },
  { id: 'digital-twins', label: 'Digital Twins' },
  { id: 'energy-planners', label: 'GeoEnergy & Energy Planners' },
  { id: 'aqua-engineering', label: 'Aqua-AI & Engineering Tools' },
  { id: 'hydro-qs', label: 'Quantum-QS & Hydro-Analyst' },
];

export const DigitalToolsPage: React.FC<DigitalToolsPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const [activeFilter, setActiveFilter] = useState<ToolFilter>('all');
  const [selectedScreenshot, setSelectedScreenshot] = useState<{
    toolName: string;
    label: string;
    image: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedScreenshot(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredTools =
    activeFilter === 'all'
      ? DIGITAL_TOOLS_CATALOG
      : DIGITAL_TOOLS_CATALOG.filter((tool) => tool.category === activeFilter);

  const jumpToTool = (sectionId: string) => {
    setActiveFilter('all');
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  return (
    <div className="bg-white">
      {/* Hero Banner */}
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

          <div className="max-w-4xl">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-slate-300">
              AI-Backed Digital Platforms · Digital Twins &amp; Engineering Intelligence
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              Al-Dhafer Digital Twins &amp; AI Engineering Tools Suite
            </h1>
            <p className="mt-4 text-base text-slate-200 leading-relaxed max-w-3xl">
              Proprietary AI platforms spanning wetstock digital twins, fuel retail climate and
              CAPEX planners, GeoEnergy spatial siting, Aqua-AI reservoir forecasting, Quantum-QS,
              and Hydro-Analyst.
            </p>

            {/* Quick Tool Jump Strip */}
            <div className="mt-7 flex flex-wrap gap-2">
              {DIGITAL_TOOLS_CATALOG.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => jumpToTool(tool.sectionId)}
                  className="px-3.5 py-2 text-xs font-semibold text-white border border-white/25 hover:border-white hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                >
                  {tool.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Full Platform Catalog */}
      <section id="digital-twins" className="py-12 lg:py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#0A192F]">
                Live Platform Interfaces &amp; Analytical Modules
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Click any platform screenshot below to inspect its interface at full resolution.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-slate-200 rounded-lg">
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0A192F] text-white'
                        : 'text-slate-600 hover:text-[#0A192F] hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 space-y-10">
            {filteredTools.map((tool: DigitalToolItem) => (
              <article
                key={tool.id}
                id={tool.sectionId}
                className="scroll-mt-24 bg-white border border-slate-200 rounded-lg p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Platform Summary & Metrics */}
                  <div className="lg:col-span-5 space-y-4">
                    <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#004A87]">
                      {tool.badgeLabel}
                    </p>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0A192F]">
                      {tool.name}
                    </h3>
                    <p className="text-sm font-semibold text-slate-700">{tool.headline}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{tool.description}</p>

                    <ul className="pt-2 space-y-2">
                      {tool.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#004A87] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    <dl className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
                      {tool.metrics.map((metric) => (
                        <div key={metric.label} className="bg-[#F8FAFC] border border-slate-200/80 rounded-md p-3">
                          <dt className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-slate-500">
                            {metric.label}
                          </dt>
                          <dd className="mt-1 text-xs font-bold text-[#0A192F] tabular-nums">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenQuote(
                            tool.category === 'digital-twins' ? 'tank-calibration' : 'civil-water',
                          )
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#004A87] hover:bg-[#005aa3] text-white rounded-md cursor-pointer"
                      >
                        Request {tool.name} Demo / Deployment
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Right AI-Backed Screenshot Showcase */}
                  <div className="lg:col-span-7 space-y-4">
                    {tool.screenshots.length === 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedScreenshot({
                            toolName: tool.name,
                            ...tool.screenshots[0],
                          })
                        }
                        className="group w-full text-left bg-[#0A192F] border border-slate-200 rounded-lg overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004A87]"
                      >
                        <div className="relative bg-slate-950 overflow-hidden">
                          <img
                            src={tool.screenshots[0].image}
                            alt={tool.screenshots[0].alt}
                            referrerPolicy="no-referrer"
                            className="w-full h-auto max-h-[430px] object-contain mx-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                          />
                        </div>
                        <div className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-slate-200 bg-[#0A192F]">
                          <span className="font-medium truncate">{tool.screenshots[0].label}</span>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-[family-name:var(--font-mono)] text-slate-300 shrink-0">
                            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Inspect Full View
                          </span>
                        </div>
                      </button>
                    ) : (
                      <div className="space-y-4">
                        {/* Primary Large Screenshot */}
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedScreenshot({
                              toolName: tool.name,
                              ...tool.screenshots[0],
                            })
                          }
                          className="group w-full text-left bg-[#0A192F] border border-slate-200 rounded-lg overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004A87]"
                        >
                          <div className="relative bg-slate-950 overflow-hidden">
                            <img
                              src={tool.screenshots[0].image}
                              alt={tool.screenshots[0].alt}
                              referrerPolicy="no-referrer"
                              className="w-full h-auto max-h-[430px] object-contain mx-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                            />
                          </div>
                          <div className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-slate-200 bg-[#0A192F]">
                            <span className="font-medium truncate">
                              {tool.screenshots[0].label}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-[family-name:var(--font-mono)] text-slate-300 shrink-0">
                              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Inspect
                            </span>
                          </div>
                        </button>

                        {/* Companion Module Screenshots */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {tool.screenshots.slice(1).map((shot) => (
                            <button
                              key={shot.label}
                              type="button"
                              onClick={() =>
                                setSelectedScreenshot({
                                  toolName: tool.name,
                                  ...shot,
                                })
                              }
                              className="group w-full text-left bg-[#F8FAFC] border border-slate-200 rounded-lg overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004A87]"
                            >
                              <div className="aspect-[16/9] bg-slate-950 overflow-hidden flex items-center justify-center">
                                <img
                                  src={shot.image}
                                  alt={shot.alt}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                                />
                              </div>
                              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-[#0A192F] border-t border-slate-200 bg-white">
                                <span className="font-semibold truncate">{shot.label}</span>
                                <Maximize2
                                  className="w-3.5 h-3.5 text-slate-500 shrink-0"
                                  aria-hidden="true"
                                />
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Screenshot Inspection Lightbox */}
      {selectedScreenshot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedScreenshot.toolName} full screen preview`}
          className="fixed inset-0 z-50 bg-[#0A192F]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedScreenshot(null)}
        >
          <div
            className="w-full max-w-6xl bg-white rounded-lg overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#0A192F] text-white flex items-center justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-300">
                  {selectedScreenshot.toolName}
                </p>
                <p className="text-sm font-semibold">{selectedScreenshot.label}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedScreenshot(null)}
                aria-label="Close platform preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/25 hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-slate-950 max-h-[82vh] overflow-auto">
              <img
                src={selectedScreenshot.image}
                alt={selectedScreenshot.alt}
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
