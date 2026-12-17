import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  subtitle?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', subtitle }) => {
  const iconSizes = {
    sm: 'h-8 w-8 sm:h-9 sm:w-9',
    md: 'h-8 w-8 sm:h-11 sm:w-11',
    lg: 'h-12 w-12 sm:h-14 sm:w-14',
  };

  const titleSizes = {
    sm: 'text-sm sm:text-lg',
    md: 'text-base sm:text-xl',
    lg: 'text-xl sm:text-2xl',
  };

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 select-none min-w-0">
      <div
        className={`${iconSizes[size]} shrink-0 relative flex items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br from-medical-600 via-tealcare-600 to-vital-500 p-1.5 sm:p-2 shadow-card`}
      >
        <svg viewBox="0 0 36 36" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M18 5C11.5 9.5 8 15.2 8 21.2C8 26.7 12.5 31 18 31C23.5 31 28 26.7 28 21.2C28 15.2 24.5 9.5 18 5Z"
            fill="rgba(255,255,255,0.22)"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M18 11.5V24.5M12.5 18H23.5"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="18" cy="18" r="2.2" fill="#CCFBF1" />
        </svg>
      </div>
      <div className="min-w-0">
        <div
          className={`font-display font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap ${titleSizes[size]}`}
        >
          Natural <span className="text-medical-600 dark:text-emerald-400">Lifestyle</span>
        </div>
        {subtitle && (
          <p className="text-xs font-medium tracking-wide text-tealcare-700 uppercase">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
