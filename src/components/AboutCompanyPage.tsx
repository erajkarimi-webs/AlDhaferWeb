import React from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  ATEX_CERTIFICATION_DETAILS,
  CLIENT_PARTNERS,
  COMPANY_PRODUCT_LINES,
  PageRoute,
  SITE_IMAGES,
  TEAM_LEADERSHIP,
} from '../data/companyData';
import { ServiceDivision } from '../utils/inquiryLogic';

interface AboutCompanyPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: (preselectedDivision?: ServiceDivision) => void;
}

export const AboutCompanyPage: React.FC<AboutCompanyPageProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  return (
    <div className="bg-white">
      {/* Dark Navy Corporate Identity Hero */}
      <section className="bg-[#0A192F] text-white py-14 lg:py-20 relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 blueprint-grid opacity-70" />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-slate-300">
                Corporate Profile · Muscat, Sultanate of Oman
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                Al-Dhafer International for Investment &amp; Development LLC
              </h1>
              <p className="mt-4 text-base text-slate-200 leading-relaxed max-w-2xl">
                Muscat-based engineering firm uniting ATEX 3D laser tank calibration and ATG
                systems with water resources engineering, feasibility advisory, and AI digital
                platforms across Oman and the GCC.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onOpenQuote('tank-calibration')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#004A87] hover:bg-[#005aa3] text-white rounded-md cursor-pointer"
                >
                  Request Corporate Proposal
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tank-calibration', '3d-laser-scanning')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 rounded-md cursor-pointer"
                >
                  Inspect 3DLS Field Gallery
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#112645]/95 border border-slate-700/80 rounded-lg p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-700 pb-4">
                  <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-slate-300">
                    Corporate Credentials
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <dl className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-slate-400">ATEX Machine Cert.</dt>
                    <dd className="mt-1 font-[family-name:var(--font-mono)] font-semibold text-white">
                      AR 17 ATEX 084
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-400">Calibrated Fleet</dt>
                    <dd className="mt-1 font-[family-name:var(--font-mono)] font-semibold text-white">
                      1,000+ Fuel Tanks
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-400">Civil &amp; JV Partner</dt>
                    <dd className="mt-1 font-semibold text-white">Modern Blue Horizon</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-400">Regional Presence</dt>
                    <dd className="mt-1 font-semibold text-white">Oman &amp; Saudi Arabia</dd>
                  </div>
                </dl>
                <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-700">
                  DOVER FS ProGauge 3DLS &amp; MagLink LX specialist operating under Shell-CBRE and
                  PDO HSE compliance passports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Leadership & Key Engineering Personnel (Strictly CEO, GM, Technical Supervisor) */}
      <section
        id="company-leadership"
        aria-labelledby="about-leadership-heading"
        className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#004A87]">
              <Users className="w-4 h-4" aria-hidden="true" />
              Executive &amp; Technical Leadership
            </div>
            <h2
              id="about-leadership-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0A192F]"
            >
              Leadership &amp; Certified Field Supervision
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Mechatronics management, PhD water resources expertise, and 22+ years of Omani
              forecourt engineering supervision.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {TEAM_LEADERSHIP.map((member) => (
              <article
                key={member.name}
                className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-slate-200 bg-slate-100 shrink-0">
                      <img
                        src={member.photo}
                        alt={`${member.name} — ${member.role}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#004A87]">
                        {member.role}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#0A192F] leading-snug">
                        {member.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-medium text-slate-500 leading-relaxed">
                    {member.credentials}
                  </p>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{member.summary}</p>

                  <ul className="mt-5 space-y-2.5 pt-4 border-t border-slate-100">
                    {member.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#004A87] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="font-[family-name:var(--font-mono)] text-slate-500">
                    {member.safetyPassports}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products & Core Services Breakdown */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#004A87]">
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                  Products &amp; Integrated Solutions
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0A192F]">
                  Certified Metrology Hardware &amp; Engineering Services
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Al-Dhafer International supplies, installs, calibrates, and audits complete
                  petroleum station inventory ecosystems alongside heavy civil and water modeling
                  consultancy.
                </p>
              </div>

              <div className="space-y-4">
                {COMPANY_PRODUCT_LINES.map((prod) => (
                  <div
                    key={prod.title}
                    className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 flex items-start justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#0A192F]">
                        {prod.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(prod.route, prod.sectionId)}
                      className="text-xs font-semibold text-[#004A87] hover:text-[#0A192F] whitespace-nowrap shrink-0 cursor-pointer mt-0.5"
                    >
                      View &rarr;
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg overflow-hidden p-4">
                <img
                  src={SITE_IMAGES.progaugeAtgSuite}
                  alt="DOVER ProGauge MagLink LX console, XMT-SI-RF/RS485 and XMT-EXd magnetostrictive probes, and station forecourt telemetry architecture"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain rounded"
                />
                <div className="pt-4 mt-4 border-t border-slate-100">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#004A87]">
                    DOVER FS ProGauge ATG Ecosystem
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-[#0A192F]">
                    MagLink LX Consoles &amp; XMT Magnetostrictive Level Probes
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Seamless wireless (XMT-SI-RF), wired (XMT-SI-RS485), and explosion-proof
                    (XMT-EXd) tank probes paired with multi-tank MagLink LX reconciliation consoles.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 5-Stage Idea-to-Future Engineering Workflow */}
          <div className="mt-10 bg-[#F8FAFC] border border-slate-200 rounded-lg p-6 sm:p-8">
            <div className="max-w-3xl mb-5">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#004A87]">
                From Concept to Field Resilience
              </p>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#0A192F]">
                Our 5-Stage Engineering Delivery Lifecycle (Idea &rarr; Protect)
              </h3>
            </div>
            <div className="rounded-md overflow-hidden border border-slate-200 bg-white">
              <img
                src={SITE_IMAGES.engineeringWorkflow}
                alt="Al-Dhafer Engineering Lifecycle: Idea, Design, Analyze, Build, Protect"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* HSSE & European ATEX Standards + Client Footprint */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Official ATEX Certification Exhibit */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#004A87]">
                  HSSE &amp; Equipment Compliance
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#0A192F]">
                  European ATEX Safety Certification (3D Laser Scanner)
                </h2>
              </div>
              <Award className="w-6 h-6 text-[#004A87] shrink-0" aria-hidden="true" />
            </div>

            <div className="mt-5 rounded-md border border-slate-200 bg-white p-3">
              <img
                src={SITE_IMAGES.atexCertificateTable}
                alt="European Standards and ATEX Safety Certificate AR 17 ATEX 084 START ITALIANA for 3D laser scan machine"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>

            <dl className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-100 text-xs">
              {ATEX_CERTIFICATION_DETAILS.map((row) => (
                <div key={row.label}>
                  <dt className="font-[family-name:var(--font-mono)] uppercase tracking-wider text-slate-500">
                    {row.label}
                  </dt>
                  <dd className="mt-1 font-semibold text-[#0A192F] leading-relaxed">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Clients & Services Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0A192F]">
                  Trusted Regional Energy &amp; JV Partners
                </h3>
                <Building2 className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CLIENT_PARTNERS.map((partner) => (
                  <div
                    key={partner.name}
                    className="p-3 rounded-md bg-[#F8FAFC] border border-slate-200/80"
                  >
                    <p className="text-sm font-semibold text-[#0A192F]">{partner.name}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{partner.sector}</p>
                  </div>
                ))}
              </div>
            </div>

        <div className="bg-[#0A192F] text-white rounded-lg p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-[family-name:var(--font-mono)] uppercase tracking-wider text-slate-300">
                <Layers className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                Headquarters · Muscat, Oman
              </div>
              <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                Al Hail North St., Seeb, Muscat, Sultanate of Oman (Postal Code 121) · Email:{' '}
                <a
                  href="mailto:info@aldhaferinternational.com"
                  className="text-white font-semibold underline"
                >
                  info@aldhaferinternational.com
                </a>{' '}
                · Tel: +968-91175743
              </p>

              {/* LinkedIn Button Integration */}
              <div className="mt-4 pt-4 border-t border-slate-700/80 flex items-center justify-between flex-wrap gap-3">
                <a
                  href="https://www.linkedin.com/company/aldhafer-international-for-investment-and-development-llc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-200 hover:text-white transition-colors bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-md"
                >
                  <svg className="w-4 h-4 fill-current text-[#38BDF8]" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                  </svg>
                  <span>Official LinkedIn Profile</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote('civil-water')}
                className="mt-5 w-full py-2.5 px-4 text-sm font-semibold bg-[#004A87] hover:bg-[#005aa3] text-white rounded-md cursor-pointer"
              >
                Schedule Consultation with Our Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
