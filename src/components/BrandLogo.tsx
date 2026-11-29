import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light' }) => {
  return (
    <span className="inline-flex items-center whitespace-nowrap shrink-0">
      <img
        src="/assets/al-dhafer-logo.png"
        alt="Al-Dhafer International for Investment & Development LLC"
        className={
          variant === 'dark'
            ? 'h-14 sm:h-16 w-auto object-contain shrink-0 brightness-125 contrast-105'
            : 'h-12 lg:h-[52px] w-auto object-contain shrink-0'
        }
      />
    </span>
  );
};
