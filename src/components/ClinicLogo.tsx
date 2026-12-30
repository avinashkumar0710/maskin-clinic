import React from 'react';

interface ClinicLogoProps {
  className?: string;
  size?: 'sm' | 'lg';
}

export const ClinicLogo: React.FC<ClinicLogoProps> = ({ className = '', size = 'sm' }) => {
  const isLg = size === 'lg';
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 180 110"
        className={isLg ? 'w-56 h-auto' : 'w-24 h-auto'}
        aria-label="M A Skin & Hair Clinic Logo"
      >
        {/* Subtle arched header */}
        <text
          x="90"
          y="16"
          textAnchor="middle"
          fill="#8b2c80"
          fontSize="8"
          fontWeight="600"
          letterSpacing="0.5"
        >
          Dr. Manoj Agarwala&apos;s
        </text>
        {/* Stylized profile + MA monogram */}
        <path
          d="M28 72 C22 52, 26 28, 44 22 C54 18, 60 28, 56 38 C53 45, 58 50, 56 56 C54 61, 48 63, 48 72 Z"
          fill="#b857ab"
          opacity="0.25"
        />
        <text
          x="90"
          y="74"
          textAnchor="middle"
          fill="#8b2c80"
          fontSize="58"
          fontWeight="800"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          letterSpacing="-3"
        >
          MA
        </text>
        {/* Diagonal syringe/laser accent line across A */}
        <line x1="112" y1="24" x2="146" y2="74" stroke="#6d1f64" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="112" cy="24" r="3" fill="#df3b78" />
        <text
          x="90"
          y="96"
          textAnchor="middle"
          fill="#6d1f64"
          fontSize="13.5"
          fontWeight="700"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          letterSpacing="0.2"
        >
          Skin &amp; Hair Clinic
        </text>
      </svg>
    </div>
  );
};
