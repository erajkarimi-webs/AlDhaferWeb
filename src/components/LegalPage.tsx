import React, { useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PAGE_BY_ROUTE } from '../data/siteContent';
import { PageRoute } from '../data/companyData';
import { markdownToHtml } from '../seo/markdown';

interface LegalPageProps {
  route: 'terms' | 'privacy';
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

/** Terms of Use / Privacy Policy, rendered from src/data/siteContent.ts. */
export const LegalPage: React.FC<LegalPageProps> = ({ route, onNavigate }) => {
  const page = PAGE_BY_ROUTE[route];
  const html = useMemo(() => markdownToHtml(page.markdown), [page]);

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest('a');
    const href = anchor?.getAttribute('href');
    if (!href || !href.startsWith('/')) return;
    const target = Object.values(PAGE_BY_ROUTE).find((p) => p.path === href);
    if (target) {
      e.preventDefault();
      onNavigate(target.route);
    }
  };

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
            Legal
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {page.h1}
          </h1>
          <p className="mt-4 text-base text-slate-200 leading-relaxed max-w-2xl">
            {page.description}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div
          onClick={handleContentClick}
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-[15px] leading-relaxed text-slate-700 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-[family-name:var(--font-display)] [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0A192F] [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1.5 [&_a]:text-[#004A87] [&_a]:underline [&_strong]:text-[#0A192F]"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </section>
    </div>
  );
};
