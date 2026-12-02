import React from 'react';

export default function TeknasLogo({ light = true, showTagline = false, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`inline-flex items-center ${
          light ? '' : 'bg-white px-3 py-1.5 rounded-[2px]'
        }`}
      >
        <img
          src="/assets/teknas-logo.webp"
          alt="TEKNAS"
          className="h-12 sm:h-14 w-auto object-contain"
        />
      </div>
      {showTagline && (
        <span
          className={`hidden sm:inline font-heading text-[10px] tracking-[0.24em] uppercase ${
            light ? 'text-[#050505]/70' : 'text-[#A6A6A6]'
          }`}
        >
          FOR A BETTER BUILT
        </span>
      )}
    </div>
  );
}
