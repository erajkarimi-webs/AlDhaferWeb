import React from 'react';
import { Award, Building2, CheckCircle2 } from 'lucide-react';
import { CLIENT_PARTNERS, LEADERSHIP_CREDENTIALS, SITE_IMAGES } from '../data/companyData';

interface LeadershipSectionProps {
  onOpenAbout?: () => void;
}

export const LeadershipSection: React.FC<LeadershipSectionProps> = ({ onOpenAbout }) => {
  return (
    <section
      id="leadership-proof"
      aria-labelledby="leadership-heading"
      className="bg-[#F8FAFC] border-y border-slate-200/80 py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Executive Quote Card */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.12em] text-[#004A87]">
                    Executive Leadership &amp; Metrology Proof
                  </p>
                  <h2
                    id="leadership-heading"
                    className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0A192F]"
                  >
                    Proven Results in the Omani Energy Sector
                  </h2>
                </div>
                <Award className="w-7 h-7 text-[#004A87] shrink-0" aria-hidden="true" />
              </div>

              <blockquote className="mt-7 text-lg sm:text-xl text-[#0A192F] font-medium leading-relaxed">
                &ldquo;99.95% accuracy is not just a claim; it is a proven, measurable result that
                directly impacts operational efficiency, fuel loss prevention, and regulatory
                compliance across Oman&apos;s fuel retail networks.&rdquo;
              </blockquote>

              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
                <div>
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-500">
                    OEM Certification
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0A192F]">
                    DOVER FS Milan (2018)
                  </dd>
                </div>
                <div>
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-500">
                    Safety &amp; Standards
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0A192F]">
                    ATEX Zone 0 · API MPMS
                  </dd>
                </div>
                <div>
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-slate-500">
                    Regional Footprint
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0A192F]">
                    Oman &amp; Saudi Arabia
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                  <img
                    src={SITE_IMAGES.gmPortrait}
                    alt="Dr. Akbar Karimi, PhD, PEng"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#0A192F]">
                    Dr. Akbar Karimi, PhD, PEng
                  </p>
                  <p className="text-sm text-slate-600">
                    General Manager &amp; Technical Lead, Al-Dhafer International
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:items-end gap-1.5">
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#D92D20] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0">
                  1,000+ Tanks Calibrated
                </span>
                {onOpenAbout && (
                  <button
                    type="button"
                    onClick={onOpenAbout}
                    className="text-xs font-semibold text-[#004A87] hover:text-[#0A192F] cursor-pointer"
                  >
                    Meet CEO, GM &amp; Technical Team &rarr;
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right: Academic Rigor & Regional Client Roster */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7">
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0A192F]">
                Technical &amp; Academic Pedigree
              </h3>
              <ul className="mt-4 space-y-3">
                {LEADERSHIP_CREDENTIALS.map((cred) => (
                  <li key={cred} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2
                      className="w-4 h-4 text-[#004A87] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0A192F]">
                  Trusted Energy &amp; Infrastructure Partners
                </h3>
                <Building2 className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {CLIENT_PARTNERS.map((partner) => (
                  <div
                    key={partner.name}
                    className="p-3 rounded-md bg-[#F8FAFC] border border-slate-200/80"
                  >
                    <p className="text-sm font-semibold text-[#0A192F] leading-tight">
                      {partner.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 leading-tight">{partner.sector}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
