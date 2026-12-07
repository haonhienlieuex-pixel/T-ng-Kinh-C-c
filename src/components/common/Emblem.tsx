import React from 'react';

interface EmblemProps {
  size?: number;
}

export const Emblem: React.FC<EmblemProps> = ({ size = 28 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="7"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.35"
      />
      <path
        d="M6 14.5L18 7.5L30 14.5"
        stroke="var(--accent-gold)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.5V26.5M26.5 14.5V26.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M12.5 24.5C14.4 23.2 16.4 23.2 18 24.5C19.6 23.2 21.6 23.2 23.5 24.5V17.5C21.6 16.3 19.6 16.3 18 17.5C16.4 16.3 14.4 16.3 12.5 17.5V24.5Z"
        stroke="var(--accent-gold)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M18 17.5V24.5" stroke="var(--accent-gold)" strokeWidth="1.4" />
    </svg>
  );
};
