import React, { useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { SITE_IMAGES, TRUST_METRICS } from '../data/companyData';

interface HeroSectionProps {
  onOpenQuote: () => void;
  onExploreServices: () => void;
  onExploreDigitalTools: () => void;
}

const HERO_DISCIPLINES = [
  {
    title: '3DLS · Al Maha & Shell Oman',
    image: SITE_IMAGES.alMahaStation,
    alt: 'Real field deployment of DOVER FS 3DLS laser calibration tripod at an Al Maha Petroleum station in Oman',
  },
  {
    title: 'UST Metrology · OOMCO',
    image: SITE_IMAGES.oomcoStation,
    alt: 'DOVER FS 3DLS laser calibration over an underground fuel tank manhole at an OOMCO station',
  },
  {
    title: 'Dam & Water Engineering',
    image: SITE_IMAGES.riverEngineering,
    alt: 'Integrated dam spillway, river basin corridor, and water infrastructure engineering visualization',
  },
  {
    title: '2030 Multi-Energy & WWTP',
    image: SITE_IMAGES.multiEnergyStation2,
    alt: '2030 Multi-Energy mobility station concept with fuel, EV charging, hydrogen H2, and solar canopy',
  },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenQuote,
  onExploreServices,
  onExploreDigitalTools,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.currentTime >= 5.2) {
      video.currentTime = 0;
      if (isPlaying && video.paused) {
        void video.play();
      }
    }
  };

  return (
    <section aria-labelledby="hero-heading" className="relative bg-white pb-10 lg:pb-14">
      {/* Dark Navy Industrial Canvas with Full-Bleed Oman Drone Video */}
      <div className="relative bg-[#0A192F] text-white overflow-hidden">
        <video
          ref={videoRef}
          src={SITE_IMAGES.heroDroneVideo}
          poster={SITE_IMAGES.alMahaStation}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Calibrated Scrims for High-Contrast Typography While Preserving Aerial View */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A192F]/95 via-[#0A192F]/82 to-[#0A192F]/60 lg:to-[#0A192F]/35 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A192F]/60 via-transparent to-[#0A192F]/85 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 blueprint-grid opacity-25 pointer-events-none"
        />

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-22 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2.5 self-start mb-5 border-b border-white/25 pb-2">
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 bg-[#D92D20] shrink-0"
                />
                <span className="font-[family-name:var(--font-mono)] text-[11px] sm:text-xs font-medium tracking-[0.12em] text-slate-100 uppercase">
                  MUSCAT, SULTANATE OF OMAN • ISO &amp; API MPMS COMPLIANT
                </span>
              </div>

              <h1
                id="hero-heading"
                className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.12] text-balance max-w-2xl"
              >
                Precision 3D Laser Tank Calibration, Water Engineering &amp; AI Digital Twins
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-xl">
                <strong className="font-semibold text-white">99.95%</strong> volumetric accuracy
                for OOMCO, Al Maha, and Shell Oman—uniting ATG hardware, smart inventory, water
                engineering, and AI digital twins.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#004A87] hover:bg-[#005aa3] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Request Technical Proposal
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreDigitalTools}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0A192F]/60 border border-white/45 hover:border-white hover:bg-white/15 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore AI Digital Tools
                </button>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="text-sm font-medium text-slate-100 hover:text-white underline underline-offset-4 whitespace-nowrap cursor-pointer"
                >
                  View Services ↓
                </button>
              </div>
            </div>

            {/* Right Open Aerial Viewport Anchor + Subtle Video Control */}
            <div className="lg:col-span-5 flex lg:justify-end items-end min-h-[48px] lg:min-h-[260px]">
              <div className="inline-flex items-center gap-2.5 bg-[#0A192F]/75 backdrop-blur-sm border border-white/20 rounded-md px-3 py-1.5">
                <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-200">
                  Oman Forecourt Network · 3DLS Aerial
                </span>
                <button
                  type="button"
                  onClick={handleTogglePlayback}
                  aria-label={isPlaying ? 'Pause header aerial video' : 'Play header aerial video'}
                  className="inline-flex items-center justify-center w-7 h-7 rounded bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Compact Multi-Discipline Strip Anchored Cleanly Below Hero Copy */}
          <div className="mt-9 pt-5 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {HERO_DISCIPLINES.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-md bg-[#0A192F]/80 backdrop-blur-sm border border-white/15 p-2"
              >
                <div className="w-16 h-11 rounded overflow-hidden shrink-0 bg-slate-900 border border-white/10">
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium text-slate-100 leading-snug">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlapping 4-Column Key Metrics Trust Bar */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 -mt-12 lg:-mt-14">
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="px-6 py-5 lg:py-6 flex flex-col justify-between">
              <div className="flex items-baseline gap-2">
                <span
                  className={`font-[family-name:var(--font-display)] font-bold tracking-tight tabular-nums ${
                    metric.accent
                      ? 'text-2xl sm:text-[28px] text-[#D92D20]'
                      : metric.value.length > 18
                        ? 'text-base sm:text-[17px] leading-snug text-[#0A192F]'
                        : 'text-2xl sm:text-[26px] text-[#0A192F]'
                  }`}
                >
                  {metric.value}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-slate-600 leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
