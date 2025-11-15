import React from 'react';

const PinIcon: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2C13.1046 2 14 2.89543 14 4V10L17 13V15H7V13L10 10V4C10 2.89543 10.8954 2 12 2Z"
        fillOpacity="0.8"
      />
      <path d="M9 15V21H15V15H9Z" fillOpacity="0.6"/>
    </svg>
  );
};

export default PinIcon;
