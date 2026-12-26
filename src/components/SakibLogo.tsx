import React from "react";

interface SakibLogoProps {
  inverted?: boolean;
  className?: string;
}

export function SakibLogo({ inverted = false, className = "" }: SakibLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="4" fill="#C8102E" />
        <path
          d="M11 27L16.5 13H22.5L17 27H11Z"
          fill="white"
        />
        <path
          d="M19 27L24.5 13H29L23.5 27H19Z"
          fill="white"
          fillOpacity="0.82"
        />
        <rect x="9" y="29" width="22" height="2.2" fill="white" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`text-xl font-extrabold tracking-tight ${
            inverted ? "text-white" : "text-brand-navy"
          }`}
        >
          SAKIB<span className="text-brand-red">STEEL</span>
        </span>
        <span
          className={`text-[10px] font-semibold tracking-[0.22em] uppercase mt-0.5 ${
            inverted ? "text-slate-300" : "text-brand-slate"
          }`}
        >
          LIMITED
        </span>
      </div>
    </div>
  );
}
