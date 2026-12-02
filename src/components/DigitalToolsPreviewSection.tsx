import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DIGITAL_TOOLS_CATALOG, PageRoute } from '../data/companyData';
import { MenuSectionHeading } from './SectionHeading';

interface DigitalToolsPreviewSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const DigitalToolsPreviewSection: React.FC<DigitalToolsPreviewSectionProps> = ({
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>(DIGITAL_TOOLS_CATALOG[0].id);
  const [shotIndex, setShotIndex] = useState<number>(0);

  const activeTool =
    DIGITAL_TOOLS_CATALOG.find((item) => item.id === selectedId) ?? DIGITAL_TOOLS_CATALOG[0];
  const primaryShot = activeTool.screenshots[shotIndex] ?? activeTool.screenshots[0];

  const handleSelectTool = (toolId: string) => {
    setSelectedId(toolId);
    setShotIndex(0);
  };

  return (
    <section
      id="digital-tools-preview"
      aria-labelledby="digital-tools-preview-heading"
      className="bg-[#0A192F] text-white py-14 lg:py-20 relative overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 blueprint-grid opacity-50 pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <MenuSectionHeading
          index="03"
          menuTitle="Technology"
          subsectionTitle="AI Digital Twins & Engineering Intelligence"
          headingId="digital-tools-preview-heading"
          theme="dark"
          rightSlot={
            <button
              type="button"
              onClick={() => onNavigate('digital-tools')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#004A87] hover:bg-[#005aa3] text-white rounded-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              All 8 Platforms
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          }
        />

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
                onClick={() => handleSelectTool(tool.id)}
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

        {/* Visual-First Stage: 4-Col Lean Brief + 8-Col Live Screen Gallery */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#38BDF8]">
                {activeTool.badgeLabel}
              </p>
              <h4 className="mt-2 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-white leading-snug">
                {activeTool.headline}
              </h4>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {activeTool.description}
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 pt-2 border-t border-slate-700/80">
              {activeTool.metrics.slice(0, 2).map((metric) => (
                <div
                  key={metric.label}
                  className="bg-[#112645] border border-slate-700/80 rounded-md px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <dt className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-slate-400">
                    {metric.label}
                  </dt>
                  <dd className="text-xs font-bold text-white tabular-nums">{metric.value}</dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              onClick={() => onNavigate('digital-tools', activeTool.sectionId)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-white text-[#0A192F] hover:bg-slate-100 rounded-md cursor-pointer"
            >
              Inspect {activeTool.name} ({activeTool.screenshots.length}{' '}
              {activeTool.screenshots.length > 1 ? 'Views' : 'View'})
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-8 space-y-3">
            <div className="bg-[#112645] border border-slate-700 rounded-lg overflow-hidden shadow-2xl">
              <div className="bg-slate-950 overflow-hidden">
                <img
                  src={primaryShot.image}
                  alt={primaryShot.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[470px] object-contain mx-auto block"
                />
              </div>
              <div className="px-4 py-3 border-t border-slate-700/80 flex items-center justify-between gap-4 text-xs text-slate-300">
                <span className="truncate font-medium">{primaryShot.label}</span>
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400 shrink-0 tabular-nums">
                  View {Math.min(shotIndex + 1, activeTool.screenshots.length)} /{' '}
                  {activeTool.screenshots.length}
                </span>
              </div>
            </div>

            {activeTool.screenshots.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {activeTool.screenshots.map((shot, idx) => {
                  const active = idx === shotIndex;
                  return (
                    <button
                      key={shot.label}
                      type="button"
                      onClick={() => setShotIndex(idx)}
                      className={`text-left rounded-md overflow-hidden border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#38BDF8] bg-[#112645]'
                          : 'border-slate-700/80 bg-[#06101F] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[16/9] bg-slate-950 overflow-hidden">
                        <img
                          src={shot.image}
                          alt={shot.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <p className="px-2.5 py-1.5 text-[11px] font-medium text-slate-200 truncate">
                        {shot.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
