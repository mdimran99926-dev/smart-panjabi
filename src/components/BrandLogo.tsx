import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 210 56"
        className="h-9 w-auto md:h-10"
        role="img"
        aria-label="Smart Panjabi Shop"
      >
        {/* S M A R T bold wordmark */}
        <text
          x="105"
          y="29"
          textAnchor="middle"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          fontWeight="800"
          fontSize="28"
          letterSpacing="1.5"
          fill="#111827"
        >
          SMART
        </text>
        {/* Dynamic green and red swoosh crossing the A */}
        <path
          d="M 55 34 Q 104 4 155 18"
          fill="none"
          stroke="#65a30d"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 76 42 Q 96 18 118 22"
          fill="none"
          stroke="#dc2626"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* PANJABI SHOP subtitle */}
        <text
          x="114"
          y="46"
          textAnchor="middle"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          fontWeight="700"
          fontSize="10.5"
          letterSpacing="2.2"
          fill="#4b5563"
        >
          PANJABI SHOP
        </text>
      </svg>
    </div>
  );
};
