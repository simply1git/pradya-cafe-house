import React from 'react';

/**
 * Custom architectural arch crest & steaming cup monogram for Pradya Cafe House.
 */
export default function BrandMark({ className = 'w-11 h-11', dark = false }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="18"
        fill={dark ? '#140C08' : '#27170E'}
        stroke="#D97706"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M14 50V27C14 17.0589 22.0589 9 32 9C41.9411 9 50 17.0589 50 27V50"
        stroke="#F59E0B"
        strokeOpacity="0.28"
        strokeWidth="1.25"
      />
      <path
        d="M21 28H40V37C40 42.2467 35.7467 46.5 30.5 46.5C25.2533 46.5 21 42.2467 21 37V28Z"
        stroke="#FBBF24"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M40 31H43.5C45.7091 31 47.5 32.7909 47.5 35C47.5 37.2091 45.7091 39 43.5 39H40"
        stroke="#FBBF24"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M26 22.5C26 20.5 28 19.5 28 17.5M32.5 22.5C32.5 20.5 34.5 19.5 34.5 17.5"
        stroke="#FDE68A"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
