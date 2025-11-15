import React from 'react';

const OfflineIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <path d="M17.5 22h-11a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2z" />
    <path d="M12 18h.01" />
    <path d="M7 11h1" />
    <path d="M11 11h1" />
    <path d="M15 11h1" />
    <path d="M7 15h1" />
    <path d="M11 15h1" />
    <path d="M15 15h1" />
    <path d="m2 2 20 20" />
  </svg>
);

export default OfflineIcon;
