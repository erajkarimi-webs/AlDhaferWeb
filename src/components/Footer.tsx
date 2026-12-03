import React, { useState } from 'react';
import { PageRoute } from '../data/companyData';
import {
  CORPORATE_INQUIRY_EMAIL,
  postEmailRequest,
  validateQuickEmail,
} from '../utils/inquiryLogic';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenQuote }) => {
  const [quickEmail, setQuickEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailSubmitted, setEmailSubmitted] = useState<string | null>(null);

  const handleQuickSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = quickEmail.trim();
    const err = validateQuickEmail(cleaned);
    if (err) {
      setEmailError(err);
      setEmailSubmitted(null);
      return;
    }

    setEmailError(null);
    setEmailSubmitted(null);
    setIsSending(true);

    try {
      const { httpOk, result } = await postEmailRequest({
        formType: 'callback',
        email: cleaned,
      });

      if (!httpOk || result.status !== 'success') {
        setEmailError(result.message);
        return;
      }

      setQuickEmail('');
      setEmailSubmitted(
        `Callback request sent to ${CORPORATE_INQUIRY_EMAIL} for ${cleaned}.`,
      );
    } catch {
      setEmailError(
        `Network error while sending callback request. Please contact ${CORPORATE_INQUIRY_EMAIL}.`,
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <footer
      id="contact-section"
      className="scroll-mt-20 bg-[#0A192F] text-slate-300 border-t border-slate-800"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Company brief & copyright */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" />
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm">
              Precision 3D laser tank calibration, smart fuel inventory, AI digital twins, and
              civil &amp; water engineering across Oman and the GCC.
            </p>
            <p className="text-xs text-slate-400 pt-2">
              © 2026 Al-Dhafer International for Investment &amp; Development LLC. All rights
              reserved.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tank-calibration')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Products (ATG · Probes)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('digital-tools')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Technology &amp; AI Twins
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Request Proposal
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services & Technology */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-white mb-4">
              Services &amp; Technology
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300/90">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tank-calibration', '3d-laser-scanning')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Fuel Station Tank Scanning &amp; Calibration
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tank-calibration', 'atg-audits')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Smart Fuel Inventory Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('digital-tools', 'tool-twinstream')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  TwinStream · FRetailRisk · FRetailPlanner
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('digital-tools', 'tool-aqua-ai')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Aqua-AI · Quantum-QS · Hydro-Analyst
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Details & Callback */}
          <div className="lg:col-span-3 space-y-3 text-sm">
            <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-white mb-4">
              Muscat Headquarters
            </h3>
            <p className="text-slate-300/90 leading-relaxed">
              Al Hail North St., Seeb, Muscat, Sultanate of Oman (Postal Code 121)
            </p>
            <p>
              <span className="text-slate-400">Email: </span>
              <a
                href="mailto:info@aldhaferinternational.com"
                className="text-white hover:underline"
              >
                info@aldhaferinternational.com
              </a>
            </p>
            <p>
              <span className="text-slate-400">Tel: </span>
              <a href="tel:+96891175743" className="text-white hover:underline tabular-nums">
                +968-91175743
              </a>
            </p>
            <p className="text-slate-400">Hours: Sun–Thu, 9:00 AM – 5:00 PM</p>

            <form onSubmit={handleQuickSubmit} noValidate className="pt-2 space-y-2">
              <input type="hidden" name="formType" value="callback" />
              <label htmlFor="footer-email" className="sr-only">
                Business email for engineering callback
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder="Your email for callback"
                  className="min-w-0 flex-1 px-3 py-2 text-xs bg-[#112645] border border-slate-700 rounded-md text-white placeholder:text-slate-400 focus:outline-none focus:border-[#004A87]"
                />
                <button
                  type="submit"
                  disabled={isSending}
                  className="px-3.5 py-2 text-xs font-semibold bg-[#004A87] hover:bg-[#005aa3] disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isSending ? 'Sending...' : 'Send'}
                </button>
              </div>
              {emailError && (
                <p role="alert" className="text-xs text-[#FCA5A5] leading-relaxed">
                  {emailError}
                </p>
              )}
              {emailSubmitted && (
                <p role="status" className="text-xs text-slate-200 leading-relaxed">
                  {emailSubmitted}
                </p>
              )}
            </form>
          </div>
        </div>

        <nav
          aria-label="Company and legal"
          className="mt-12 pt-6 border-t border-slate-800 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400"
        >
          {(
            [
              ['about', '/about', 'About Us'],
              ['contact', '/contact', 'Contact'],
              ['terms', '/terms', 'Terms of Use'],
              ['privacy', '/privacy', 'Privacy Policy'],
            ] as [PageRoute, string, string][]
          ).map(([route, href, label]) => (
            <a
              key={route}
              href={href}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate(route);
              }}
              className="hover:text-white transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};
