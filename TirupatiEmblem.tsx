import React from "react";

interface Props {
  className?: string;
}

/**
 * Refined Sri Venkateswara Sacred Namam (Tilak) emblem SVG
 * Crafted for navbar brand lockup and official temple receipts
 */
export function TirupatiEmblem({ className = "w-8 h-8" }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Tirupati Balaji Sacred Namam Emblem"
    >
      <defs>
        <linearGradient id="goldRing" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5C443" />
          <stop offset="50%" stopColor="#C99316" />
          <stop offset="100%" stopColor="#9A4800" />
        </linearGradient>
        <linearGradient id="bgAura" x1="32" y1="0" x2="32" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="100%" stopColor="#FBF0D1" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#bgAura)" stroke="url(#goldRing)" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="25" stroke="#E5C67E" strokeWidth="1" strokeDasharray="2 2.5" />
      {/* Base golden lotus pedestal */}
      <path
        d="M22 46C25 49 28.5 50 32 50C35.5 50 39 49 42 46C38.5 47 35 46.5 32 45C29 46.5 25.5 47 22 46Z"
        fill="#C99316"
      />
      {/* Sacred White/Ivory Urdhva Pundra (Namam) */}
      <path
        d="M19 16C19.5 26 20 35 23.5 40C26 43.5 29 45 32 45C35 45 38 43.5 40.5 40C44 35 44.5 26 45 16L40 16C39.2 26 38.5 33 36.2 36.5C34.8 38.6 33.4 39.5 32 39.5C30.6 39.5 29.2 38.6 27.8 36.5C25.5 33 24.8 26 24 16H19Z"
        fill="#C25B00"
      />
      {/* Inner saffron highlight stroke */}
      <path
        d="M21.2 17.5C21.7 26.8 22.3 34.4 25 38.4C27 41.3 29.4 42.6 32 42.6C34.6 42.6 37 41.3 39 38.4C41.7 34.4 42.3 26.8 42.8 17.5"
        stroke="#FDE68A"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Central Sacred Kumkum / Srichurnam flame */}
      <path
        d="M32 14C30.4 18.8 29.6 25.8 29.6 31.2C29.6 35 30.7 37.2 32 38C33.3 37.2 34.4 35 34.4 31.2C34.4 25.8 33.6 18.8 32 14Z"
        fill="#B42318"
      />
      {/* Top tiny auspicious dot */}
      <circle cx="32" cy="10.5" r="2" fill="#C99316" />
    </svg>
  );
}
