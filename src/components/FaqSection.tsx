import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HOME_FAQS } from '../data/companyData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(HOME_FAQS[0].id);
  const [showExtended, setShowExtended] = useState<boolean>(false);

  const visibleFaqs = showExtended ? HOME_FAQS : HOME_FAQS.slice(0, 3);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="technical-faq"
      aria-labelledby="faq-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.12em] text-[#004A87]">
              Technical Specifications &amp; Compliance
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#0A192F]"
            >
              Frequently Asked Questions
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowExtended((prev) => !prev)}
            className="text-sm font-semibold text-[#004A87] hover:text-[#0A192F] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0"
          >
            {showExtended ? 'Show Core Questions (3)' : 'View All Technical FAQs (6)'}
          </button>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {visibleFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `${faq.id}-panel`;
            return (
              <div key={faq.id} className="py-1">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004A87]"
                  >
                    <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-semibold text-[#0A192F]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#004A87]' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-6 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
