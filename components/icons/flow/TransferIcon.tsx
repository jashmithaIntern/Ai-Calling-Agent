import React from 'react';

const TransferIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <circle cx="8" cy="5" r="3" />
    <path d="M6.5 8.5C4.5 9 3 10.5 3 12.5v1" />
    <path d="m14 14-4-4" />
    <path d="m10 14 4-4" />
    <circle cx="16" cy="19" r="3" />
    <path d="M17.5 16.5c2 .5 3.5 2 3.5 4v1" />
  </svg>
);

export default TransferIcon;
