import React from 'react';

export default function BrandLogo({ className = '', compact = false }) {
  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src="/logo.png"
        alt="Ganesha Printing & Gifting"
        className={`w-auto object-contain object-left ${compact ? 'h-11 max-w-[15rem]' : 'h-16 max-w-[20rem]'}`}
      />
    </span>
  );
}
