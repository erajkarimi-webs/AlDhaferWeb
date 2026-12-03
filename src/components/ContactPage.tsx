import React from 'react';
import { ArrowLeft, ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PAGE_BY_ROUTE, SITE } from '../data/siteContent';
import { PageRoute } from '../data/companyData';
import { ServiceDivision } from '../utils/inquiryLogic';

interface ContactPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: (preselectedDivision?: ServiceDivision) => void;
}

const DIVISIONS: { label: string; division: ServiceDivision }[] = [
  { label: 'Tank Calibration & ATG', division: 'tank-calibration' },
  { label: 'Civil & Water Engineering', division: 'civil-water' },
  { label: 'Feasibility & Training', division: 'advisory-training' },
  { label: 'Industrial Trading', division: 'industrial-trading' },
];

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, onOpenQuote }) => {
  const page = PAGE_BY_ROUTE.contact;

  const details = [
    {
      icon: MapPin,
      label: 'Headquarters',
      value: `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.countryName} (Postal Code ${SITE.address.postalCode})`,
    },
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Phone, label: 'Telephone', value: SITE.telephone, href: SITE.telephoneHref },
    { icon: Clock, label: 'Office Hours', value: SITE.hours },
  ];

  return (
    <div className="bg-white">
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
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-slate-300">
            Muscat Headquarters · Oman &amp; GCC
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {page.h1}
          </h1>
          <p className="mt-4 text-base text-slate-200 leading-relaxed max-w-2xl">
            Reach our engineering desk for technical proposals, site surveys, calibration
            scheduling, ATG supply or water engineering consultancy.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={() => onOpenQuote('tank-calibration')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#004A87] hover:bg-[#005aa3] rounded-md shadow-sm transition-colors cursor-pointer"
            >
              Request a Proposal
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <address className="not-italic lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
                <div className="flex items-center gap-2 text-[#004A87]">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] font-semibold">
                    {label}
                  </span>
                </div>
                {href ? (
                  <a
                    href={href}
                    className="mt-2 block text-[15px] font-semibold text-[#0A192F] hover:underline break-words"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-2 text-[15px] font-semibold text-[#0A192F] leading-snug">{value}</p>
                )}
              </div>
            ))}
          </address>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0A192F]">
              Request a proposal by division
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Include your company, project location and scope (number and type of tanks, or
              site / catchment details) so our engineers can respond with a firm proposal.
            </p>
            <ul className="mt-5 space-y-2.5">
              {DIVISIONS.map((d) => (
                <li key={d.division}>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(d.division)}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-[#0A192F] border border-slate-200 hover:border-[#004A87] hover:text-[#004A87] rounded-md transition-colors cursor-pointer"
                  >
                    {d.label}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
