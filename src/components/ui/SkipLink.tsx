import React from 'react';

interface SkipLinkProps {
  targetId: string;
  className?: string;
}

const SkipLink: React.FC<SkipLinkProps> = ({ targetId, className = '' }) => {
  return (
    <a
      href={`#${targetId}`}
      className={`
        sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 
        bg-primary text-white px-4 py-2 rounded-md z-50 focus:outline-none
        ${className}
      `}
    >
      Skip to content
    </a>
  );
};

export default SkipLink;

