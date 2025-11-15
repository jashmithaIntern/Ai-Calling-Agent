import React from 'react';

const BiometricsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 11v-1a2 2 0 0 1 4 0v1" />
    <path d="M12 11h-1a2 2 0 1 0 0 4h1" />
    <path d="M12 11h4a2 2 0 1 1 0 4h-4" />
    <path d="M8 11a2 2 0 1 1-4 0v1a2 2 0 1 1 4 0v-1" />
    <rect x="3" y="11" width="18" height="8" rx="2" />
  </svg>
);

export default BiometricsIcon;
