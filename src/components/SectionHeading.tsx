import React from 'react';

interface MenuSectionHeadingProps {
  index: string;
  menuTitle: string;
  subsectionTitle: string;
  headingId: string;
  theme?: 'light' | 'dark';
  rightSlot?: React.ReactNode;
}

export const MenuSectionHeading: React.FC<MenuSectionHeadingProps> = ({
  index,
  menuTitle,
  subsectionTitle,
  headingId,
  theme = 'light',
  rightSlot,
}) => {
  const isDark = theme === 'dark';

  return (
    <div
      className={`flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 mb-10 border-b ${
        isDark ? 'border-slate-700/80' : 'border-slate-200'
      }`}
    >
      <div>
        <div className="flex items-baseline gap-3">
          <span
            className={`font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.14em] uppercase tabular-nums ${
              isDark ? 'text-[#38BDF8]' : 'text-[#004A87]'
            }`}
          >
            {index}
          </span>
          <span
            aria-hidden="true"
            className={`h-[1px] w-8 ${isDark ? 'bg-slate-600' : 'bg-slate-300'}`}
          />
          <span
            className={`font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Main Section
          </span>
        </div>

        {/* Tier 1: Dominant Bold Menu Title (40px–50px ExtraBold) */}
        <h2
          id={headingId}
          className={`mt-2 font-[family-name:var(--font-display)] text-4xl sm:text-[44px] lg:text-[50px] font-extrabold tracking-tight leading-[1.02] ${
            isDark ? 'text-white' : 'text-[#0A192F]'
          }`}
        >
          {menuTitle}
        </h2>

        {/* Tier 2: Immediate Subsection Descriptor (18px–22px Semibold) */}
        <p
          className={`mt-2.5 font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold tracking-tight ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subsectionTitle}
        </p>
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
};

interface SubsectionHeadingProps {
  parentLabel: string;
  title: string;
  headingId: string;
  align?: 'left' | 'center';
  rightSlot?: React.ReactNode;
}

export const SubsectionHeading: React.FC<SubsectionHeadingProps> = ({
  parentLabel,
  title,
  headingId,
  align = 'left',
  rightSlot,
}) => {
  if (align === 'center') {
    return (
      <div className="max-w-2xl mx-auto text-center mb-10">
        <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#004A87]">
          {parentLabel}
        </p>
        {/* Tier 2: Subsection Title (22px–26px Bold — clearly subordinate to 50px Menu Title) */}
        <h3
          id={headingId}
          className="mt-1.5 font-[family-name:var(--font-display)] text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight text-[#0A192F] text-balance"
        >
          {title}
        </h3>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-8 border-b border-slate-200/80">
      <div>
        <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#004A87]">
          {parentLabel}
        </p>
        {/* Tier 2: Subsection Title (22px–26px Bold) */}
        <h3
          id={headingId}
          className="mt-1.5 font-[family-name:var(--font-display)] text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight text-[#0A192F]"
        >
          {title}
        </h3>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
};
