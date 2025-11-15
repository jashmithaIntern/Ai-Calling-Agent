import React from 'react';

const DevanagariIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        className={className}
        viewBox="0 0 100 100" 
        fill="currentColor" 
        xmlns="http://www.w3.org/2000/svg"
    >
        <text 
            x="50" 
            y="70" 
            fontFamily="Arial, sans-serif" 
            fontSize="70" 
            textAnchor="middle"
        >
            अ
        </text>
    </svg>
);

export default DevanagariIcon;
