import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DIGITAL_TOOLS_CATALOG, PageRoute } from '../data/companyData';

interface DigitalToolsPreviewSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const DigitalToolsPreviewSection: React.FC<DigitalToolsPreviewSectionProps> = ({
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>(DIGITAL_TOOLS_CATALOG[0].id);

  const activeTool =
    DIGITAL_TOOLS_CATALOG.find((item) => item.id === selectedId) ?? DIGITAL_TOOLS_CATALOG[0];
  const primaryShot = activeTool.screenshots[0];

  return (
    <section
      id="digital-tools-preview"
      aria-labelledby="digital-tools-preview-heading"
      className="bg-[#0A192F] text-white py-16 lg:py-24 relative overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 blueprint-grid opacity-50 pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.12em] text-slate-300">
              Proprietary AI-Backed Engineering &amp; Geospatial Platforms
            </p>
            <h2
              id="digital-tools-preview-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-white text-balance"
            >
              Digital Tools &amp; AI-Backed Digital Twins
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              AI twins for smart fuel inventory and retail risk alongside Aqua-AI water quality
              forecasting, Quantum-QS, and Hydro-Analyst analytics.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('digital-tools')}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#004A87] hover:bg-[#005aa3] text-white rounded-md self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore All 8 AI Platforms
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Platform Selector Tabs */}
        <div
          role="tablist"
          aria-label="Al-Dhafer AI Digital Tools and Digital Twins"
          className="flex flex-wrap gap-2 pb-6 border-b border-slate-700/80"
        >
          {DIGITAL_TOOLS_CATALOG.map((tool) => {
            const selected = tool.id === activeTool.id;
            return (
              <button
                key={tool.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedId(tool.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-white text-[#0A192F] border-white'
                    : 'bg-[#112645]/80 text-slate-200 border-slate-700 hover:border-slate-500 hover:text-white'
                }`}
              >
                {tool.name}
              </button>
            );
          })}
        </div>

        {/* Active Tool Showcase Panel */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-slate-300">
                {activeTool.badgeLabel}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                {activeTool.headline}
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {activeTool.description}
              </p>
            </div>

            <ul className="space-y-2.5 pt-2 border-t border-slate-700/80">
              {activeTool.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {activeTool.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-[#112645] border border-slate-700/80 rounded-md p-3"
                >
                  <dt className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-slate-400">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 text-xs font-bold text-white tabular-nums leading-snug">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-1 flex flex-wrap gap-4 items-center">
              <button
                type="button"
                onClick={() => onNavigate('digital-tools', activeTool.sectionId)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-white text-[#0A192F] hover:bg-slate-100 rounded-md cursor-pointer"
              >
                Inspect {activeTool.name} Screens ({activeTool.screenshots.length})
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#112645] border border-slate-700 rounded-lg overflow-hidden shadow-2xl">
              <div className="bg-slate-950 overflow-hidden">
                <img
                  src={primaryShot.image}
                  alt={primaryShot.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[430px] object-contain mx-auto block"
                />
              </div>
              <div className="px-4 py-3 border-t border-slate-700/80 flex items-center justify-between gap-4 text-xs text-slate-300">
                <span className="truncate font-medium">{primaryShot.label}</span>
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400 shrink-0">
                  {activeTool.screenshots.length > 1
                    ? `${activeTool.screenshots.length} Interactive Views`
                    : 'Live AI Console'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
