import React, { useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { SITE_IMAGES, TRUST_METRICS } from '../data/companyData';

interface HeroSectionProps {
  onOpenQuote: () => void;
  onExploreServices: () => void;
  onExploreDigitalTools: () => void;
}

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

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative bg-white pb-10 lg:pb-12 border-b border-slate-200/80"
    >
      {/* Full-Section Background Video Stage with Light, Clear Editorial Theme */}
      <div className="relative w-full min-h-[540px] lg:min-h-[600px] bg-[#E8EFF6] overflow-hidden flex items-center">
        <video
          ref={videoRef}
          src={SITE_IMAGES.heroDroneVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Minimal Airy Mist Edge Only — Full Bright Daylight Video Shows Through */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white/25 via-transparent to-transparent pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 lg:pt-14 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Left Copy Card — Transparent Frosted Glass Showing Aerial Video Behind */}
            <div className="lg:col-span-6">
              <div className="bg-white/40 backdrop-blur-[4px] border border-white/60 rounded-xl shadow-md p-6 sm:p-8">
                <div className="inline-flex items-center gap-2.5 mb-4 border-b border-[#0A192F]/20 pb-2">
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-2 bg-[#D92D20] shrink-0"
                  />
                  <span className="font-[family-name:var(--font-mono)] text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-[#0A192F] uppercase drop-shadow-[0_1px_4px_rgba(255,255,255,0.9)]">
                    Muscat, Oman · ISO &amp; API MPMS
                  </span>
                </div>

                <h1
                  id="hero-heading"
                  className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight text-[#0A192F] leading-[1.08] text-balance drop-shadow-[0_1px_6px_rgba(255,255,255,0.85)]"
                >
                  3D Laser Tank Calibration, Water Engineering &amp; AI Twins
                </h1>

                <p className="mt-3.5 text-sm sm:text-base font-medium text-[#0A192F]/95 leading-snug drop-shadow-[0_1px_6px_rgba(255,255,255,0.85)]">
                  <strong className="font-bold text-[#0A192F]">99.95%</strong> volumetric accuracy
                  across 1,000+ tanks for OOMCO, Al Maha &amp; Shell Oman.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenQuote}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#004A87] hover:bg-[#005aa3] rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004A87]"
                  >
                    Request a Quote
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onExploreDigitalTools}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A192F] bg-white/85 hover:bg-white border border-slate-300/90 hover:border-[#004A87] hover:text-[#004A87] rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004A87]"
                  >
                    Explore Technology
                  </button>

                  <button
                    type="button"
                    onClick={onExploreServices}
                    className="px-2 py-1 text-sm font-semibold text-[#0A192F] hover:text-[#004A87] underline underline-offset-4 whitespace-nowrap cursor-pointer drop-shadow-[0_1px_4px_rgba(255,255,255,0.9)]"
                  >
                    Services ↓
                  </button>
                </div>
              </div>
            </div>

            {/* Right Open Video Viewport + Subtle Light Playback Control */}
            <div className="lg:col-span-6 flex justify-end items-end">
              <button
                type="button"
                onClick={handleTogglePlayback}
                aria-label={isPlaying ? 'Pause aerial video' : 'Play aerial video'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white/90 hover:bg-white text-[#0A192F] text-xs font-semibold shadow-sm border border-slate-200/90 backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004A87]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Pause Video
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Play Video
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 4-Column Key Metrics Trust Bar */}
      <div className="relative z-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 -mt-10 lg:-mt-12">
        <div className="bg-white border border-slate-200 rounded-lg shadow-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="px-6 py-5 flex flex-col justify-between">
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
