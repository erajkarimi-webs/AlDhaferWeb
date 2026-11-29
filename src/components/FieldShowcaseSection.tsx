import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { FIELD_PHOTO_GALLERY, FIRQ_EXECUTION_PHASES } from '../data/companyData';

export const FieldShowcaseSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(2); // Start on Phase 03 full scan showcase
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [sweepProgress, setSweepProgress] = useState<number>(78);

  const activePhase = FIRQ_EXECUTION_PHASES[activeIndex];

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setSweepProgress((prev) => {
        if (prev >= 100) return 15;
        return prev + 1.5;
      });
    }, 80);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handlePhaseSelect = (idx: number) => {
    setActiveIndex(idx);
    if (idx === 0) setSweepProgress(12);
    if (idx === 1) setSweepProgress(44);
    if (idx === 2) setSweepProgress(86);
  };

  const scanBeamAngle =
    activeIndex === 0 ? -40 : activeIndex === 1 ? -12 : -55 + (sweepProgress / 100) * 110;

  return (
    <section
      id="field-execution"
      aria-labelledby="field-execution-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.12em] text-[#004A87]">
            Field Case Study · Nizwa &amp; Oman Forecourts
          </p>
          <h2
            id="field-execution-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#0A192F] text-balance"
          >
            Field Execution: Firq Fuel Station 3D Laser Calibration
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Eliminating tank downtime and confined-space entry risks through high-speed DOVER 3D
            laser scanning.
          </p>
        </div>

        {/* 3 Step Phase Selectors Flanking the Showcase */}
        <div
          role="tablist"
          aria-label="Firq Fuel Station Calibration Phases"
          className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-5"
        >
          {FIRQ_EXECUTION_PHASES.map((phase, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handlePhaseSelect(idx)}
                className={`text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004A87] ${
                  isSelected
                    ? 'bg-[#0A192F] border-[#0A192F] text-white'
                    : 'bg-[#F8FAFC] border-slate-200 text-[#0A192F] hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider ${
                      isSelected ? 'text-[#D92D20]' : 'text-[#004A87]'
                    }`}
                  >
                    {phase.telemetry.status}
                  </span>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-xs tabular-nums ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {phase.duration}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold leading-snug">{phase.title}</p>
              </button>
            );
          })}
        </div>

        {/* Wide Interactive Showcase Container (1000px max-width, real field photo + live LiDAR simulation) */}
        <div
          data-testid="firq-interactive-showcase"
          className="max-w-[1000px] mx-auto rounded-xl bg-[#0F172A] border border-slate-800 shadow-lg overflow-hidden"
        >
          {/* Showcase Viewport Header Bar */}
          <div className="px-5 py-3 bg-[#0A192F] border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-slate-300 font-[family-name:var(--font-mono)]">
              <span className="font-semibold text-white">DOVER FS 3DLS Field Execution</span>
              <span aria-hidden="true">·</span>
              <span>{activePhase.code} Verification</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause laser scan motion' : 'Play laser scan motion'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium bg-slate-800 text-slate-100 hover:bg-slate-700 transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Animate
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSweepProgress(15);
                  setIsPlaying(true);
                }}
                aria-label="Reset scan sweep"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          {/* 3-Column Field Evidence + Interactive Cross-Section + Readout */}
          <div className="relative w-full bg-[#0A192F] blueprint-grid flex flex-col justify-between p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left: Real Site Photograph for Selected Phase */}
              <div className="lg:col-span-4 rounded-lg overflow-hidden border border-slate-700/80 bg-[#06101F] flex flex-col justify-between">
                <div className="relative h-[260px] lg:h-[310px] w-full bg-[#06101F]">
                  <img
                    src={activePhase.photo}
                    alt={activePhase.photoAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="px-3.5 py-2.5 bg-[#112645] border-t border-slate-700/80">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] text-slate-200 leading-snug">
                    {activePhase.photoCaption}
                  </p>
                </div>
              </div>

              {/* Center: Interactive Underground Tank Point-Cloud Cross-Section */}
              <div className="lg:col-span-4 flex flex-col justify-center bg-[#06101F]/70 border border-slate-800 rounded-lg p-3">
                <svg
                  viewBox="0 0 460 320"
                  className="w-full h-full max-h-[300px]"
                  role="img"
                  aria-label="Interactive cross-section of Firq underground fuel tank 3D laser calibration showing manhole scanner mast and LiDAR point cloud sweep"
                >
                  {/* Forecourt concrete apron line */}
                  <line x1="16" y1="68" x2="444" y2="68" stroke="#475569" strokeWidth="2" />
                  <text
                    x="16"
                    y="24"
                    fill="#94A3B8"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    FORECOURT (+0.00 m)
                  </text>
                  <text
                    x="444"
                    y="24"
                    textAnchor="end"
                    fill="#94A3B8"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    NO CONFINED ENTRY
                  </text>

                  {/* Safety cones */}
                  <polygon points="88,68 95,48 102,68" fill="#D92D20" />
                  <polygon points="358,68 365,48 372,68" fill="#D92D20" />

                  {/* Manhole collar */}
                  <rect
                    x="206"
                    y="68"
                    width="48"
                    height="52"
                    fill="#112645"
                    stroke="#64748B"
                    strokeWidth="2"
                  />

                  {/* Tripod above manhole */}
                  <line x1="194" y1="68" x2="230" y2="26" stroke="#CBD5E1" strokeWidth="2.5" />
                  <line x1="266" y1="68" x2="230" y2="26" stroke="#CBD5E1" strokeWidth="2.5" />
                  <rect x="220" y="18" width="20" height="10" rx="2" fill="#004A87" />

                  {/* Underground cylindrical tank */}
                  <path
                    d="M 65 130 C 32 130, 32 272, 65 272 L 395 272 C 428 272, 428 130, 395 130 Z"
                    fill="#0F223D"
                    stroke="#38BDF8"
                    strokeOpacity={activeIndex === 0 ? 0.35 : 0.75}
                    strokeWidth="2.2"
                  />

                  {/* Axis */}
                  <line
                    x1="50"
                    y1="201"
                    x2="410"
                    y2="205"
                    stroke="#64748B"
                    strokeDasharray="5 5"
                    strokeWidth="1.2"
                  />

                  {/* Mast lowered (Phase 2 & 3) */}
                  {activeIndex >= 1 && (
                    <g>
                      <line x1="230" y1="28" x2="230" y2="182" stroke="#E2E8F0" strokeWidth="3" />
                      <rect
                        x="220"
                        y="178"
                        width="20"
                        height="24"
                        rx="3"
                        fill="#004A87"
                        stroke="#93C5FD"
                        strokeWidth="1.5"
                      />
                      <circle cx="230" cy="190" r="3.5" fill="#D92D20" />
                    </g>
                  )}

                  {/* Active Laser Cone Sweep */}
                  {activeIndex >= 1 && (
                    <g opacity={activeIndex === 1 ? 0.45 : 0.75}>
                      <polygon
                        points={`230,190 ${230 + Math.sin((scanBeamAngle * Math.PI) / 180) * 165 - 28},270 ${
                          230 + Math.sin((scanBeamAngle * Math.PI) / 180) * 165 + 28
                        },270`}
                        fill="#D92D20"
                        fillOpacity="0.2"
                      />
                      <line
                        x1="230"
                        y1="190"
                        x2={230 + Math.sin((scanBeamAngle * Math.PI) / 180) * 165}
                        y2="270"
                        stroke="#D92D20"
                        strokeWidth="1.8"
                      />
                      <line
                        x1="230"
                        y1="190"
                        x2={230 - Math.sin((scanBeamAngle * Math.PI) / 180) * 150}
                        y2="132"
                        stroke="#38BDF8"
                        strokeWidth="1.4"
                        strokeDasharray="4 3"
                      />
                    </g>
                  )}

                  {/* Point-Cloud Rings (Phase 3) */}
                  {activeIndex === 2 && (
                    <g fill="#38BDF8" opacity="0.85">
                      {Array.from({ length: 15 }).map((_, idx) => {
                        const xPos = 72 + idx * 22.5;
                        const visible = (idx / 14) * 100 <= sweepProgress;
                        if (!visible) return null;
                        return (
                          <g key={xPos}>
                            <circle cx={xPos} cy="134" r="2" />
                            <circle cx={xPos} cy="162" r="1.5" fill="#93C5FD" />
                            <circle cx={xPos} cy="240" r="1.5" fill="#93C5FD" />
                            <circle cx={xPos} cy="268" r="2" />
                          </g>
                        );
                      })}
                    </g>
                  )}

                  <text
                    x="65"
                    y="304"
                    fill="#CBD5E1"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    OVALITY: ±0.2 mm
                  </text>
                  <text
                    x="395"
                    y="304"
                    textAnchor="end"
                    fill="#93C5FD"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    1 mm STRAPPING TABLE
                  </text>
                </svg>
              </div>

              {/* Right: Phase Engineering Readout Card */}
              <div className="lg:col-span-4 bg-[#112645]/95 border border-slate-700/80 rounded-lg p-4 text-white flex flex-col justify-between gap-3">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-300">
                    {activePhase.code} · {activePhase.duration}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-[15px] font-bold text-white">
                    {activePhase.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    {activePhase.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5 border-t border-slate-700 pt-2.5">
                    {activePhase.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-200 leading-snug"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 bg-[#D92D20] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tabular Telemetry Grid */}
                <dl className="grid grid-cols-2 gap-2.5 pt-2.5 border-t border-slate-700 text-xs">
                  <div>
                    <dt className="text-[11px] text-slate-400">Point Cloud</dt>
                    <dd className="font-[family-name:var(--font-mono)] font-semibold text-white tabular-nums mt-0.5">
                      {activePhase.telemetry.pointsCollected}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-400">Compliance</dt>
                    <dd className="font-[family-name:var(--font-mono)] font-semibold text-white tabular-nums mt-0.5">
                      {activePhase.telemetry.tolerance}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Bottom Progress Scrub Bar */}
            <div className="mt-4 pt-3 border-t border-slate-800/90 flex items-center justify-between gap-4">
              <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#004A87] transition-all duration-100"
                  style={{
                    width: `${activeIndex === 0 ? 18 : activeIndex === 1 ? 45 : sweepProgress}%`,
                  }}
                />
              </div>
              <span className="font-[family-name:var(--font-mono)] text-xs text-slate-300 tabular-nums shrink-0">
                {activePhase.telemetry.status}
              </span>
            </div>
          </div>
        </div>

        {/* Real Site, Setup & Calibration Results Evidence Strip */}
        <div className="max-w-[1000px] mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FIELD_PHOTO_GALLERY.map((item) => (
            <div
              key={item.title}
              className="bg-[#F8FAFC] border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between"
            >
              <div
                className={`aspect-[4/3] w-full overflow-hidden ${
                  item.fit === 'contain' ? 'bg-white p-2' : 'bg-slate-900'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${
                    item.fit === 'contain' ? 'object-contain' : 'object-cover object-[center_58%]'
                  }`}
                />
              </div>
              <div className="p-3.5 border-t border-slate-200 bg-white">
                <p className="font-[family-name:var(--font-display)] text-xs font-bold text-[#0A192F]">
                  {item.title}
                </p>
                <p className="mt-1 text-[11px] text-slate-600 leading-snug">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
