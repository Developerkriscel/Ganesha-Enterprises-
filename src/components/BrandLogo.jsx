import React from 'react';

export default function BrandLogo({ className = '', compact = false }) {
  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src="/logo.png"
        alt="Ganesha Printing & Gifting"
        className={`w-auto object-contain object-left ${compact ? 'h-14 max-w-[17rem]' : 'h-20 max-w-[24rem]'}`}
      />
    </span>
  );
}
