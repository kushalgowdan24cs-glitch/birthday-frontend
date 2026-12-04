import React from 'react';

/**
 * Reusable custom botanical blossom SVG in Ivory, Lavender, Sage Mist, and Champagne Gold.
 * Avoids bright/childish emoji colors and maintains a cohesive luxury botanical aesthetic.
 */
export function BotanicalBloom({
  petalColor = '#D9C9EB',
  innerPetalColor = '#F3EBDD',
  centerColor = '#E8C98D',
  leafColor = '#A9BBA5',
  size = 64,
  variant = 'lotus'
}) {
  if (variant === 'rose') {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
        {/* Sage leaves */}
        <path d="M40 42 C24 38, 14 48, 18 58 C28 56, 36 48, 40 42Z" fill={leafColor} opacity="0.85" />
        <path d="M40 42 C56 38, 66 48, 62 58 C52 56, 44 48, 40 42Z" fill={leafColor} opacity="0.85" />
        {/* Outer petals */}
        <circle cx="40" cy="24" r="14" fill={petalColor} opacity="0.85" />
        <circle cx="25" cy="36" r="13" fill={petalColor} opacity="0.9" />
        <circle cx="55" cy="36" r="13" fill={petalColor} opacity="0.9" />
        <circle cx="31" cy="50" r="13" fill={petalColor} opacity="0.88" />
        <circle cx="49" cy="50" r="13" fill={petalColor} opacity="0.88" />
        {/* Inner petals */}
        <circle cx="40" cy="38" r="13" fill={innerPetalColor} opacity="0.95" />
        <path d="M33 38 C33 32, 47 32, 47 38 C47 44, 35 45, 36 39 C36 35, 43 35, 43 39" stroke={centerColor} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx="40" cy="38" r="4" fill={centerColor} />
      </svg>
    );
  }

  if (variant === 'orchid') {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
        {/* Leaves */}
        <ellipse cx="22" cy="56" rx="12" ry="5" transform="rotate(-30 22 56)" fill={leafColor} opacity="0.85" />
        <ellipse cx="58" cy="56" rx="12" ry="5" transform="rotate(30 58 56)" fill={leafColor} opacity="0.85" />
        {/* 5 graceful elongated petals */}
        <ellipse cx="40" cy="20" rx="9" ry="17" fill={petalColor} opacity="0.92" />
        <ellipse cx="22" cy="36" rx="16" ry="9" transform="rotate(-18 22 36)" fill={petalColor} opacity="0.9" />
        <ellipse cx="58" cy="36" rx="16" ry="9" transform="rotate(18 58 36)" fill={petalColor} opacity="0.9" />
        <ellipse cx="29" cy="53" rx="9" ry="15" transform="rotate(28 29 53)" fill={innerPetalColor} opacity="0.92" />
        <ellipse cx="51" cy="53" rx="9" ry="15" transform="rotate(-28 51 53)" fill={innerPetalColor} opacity="0.92" />
        {/* Center */}
        <circle cx="40" cy="39" r="7" fill={centerColor} />
        <circle cx="40" cy="39" r="3.2" fill="#FBF7F0" />
      </svg>
    );
  }

  // Default lotus / botanical star blossom
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      {/* Subtle botanical leaves */}
      <path d="M40 52 C20 50, 12 62, 16 66 C26 66, 36 58, 40 52Z" fill={leafColor} opacity="0.85" />
      <path d="M40 52 C60 50, 68 62, 64 66 C54 66, 44 58, 40 52Z" fill={leafColor} opacity="0.85" />
      {/* 6 layered petals */}
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="40"
          cy="24"
          rx="8.5"
          ry="16"
          fill={petalColor}
          opacity="0.88"
          transform={`rotate(${angle} 40 40)`}
        />
      ))}
      {[30, 90, 150, 210, 270, 330].map((angle) => (
        <ellipse
          key={angle}
          cx="40"
          cy="28"
          rx="6"
          ry="11.5"
          fill={innerPetalColor}
          opacity="0.92"
          transform={`rotate(${angle} 40 40)`}
        />
      ))}
      <circle cx="40" cy="40" r="6.5" fill={centerColor} />
      <circle cx="40" cy="40" r="2.8" fill="#FBF7F0" />
    </svg>
  );
}

/**
 * Delicate Lavender & Champagne Gold Botanical Butterfly SVG
 */
export function BotanicalButterfly({ size = 34, primaryColor = '#D9C9EB', accentColor = '#E8C98D' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      {/* Left Wings */}
      <path d="M23 23 C14 8, 3 12, 7 23 C9 28, 17 27, 23 24Z" fill={primaryColor} opacity="0.92" />
      <path d="M23 25 C14 27, 9 36, 15 40 C20 42, 22 33, 23 26Z" fill={accentColor} opacity="0.85" />
      {/* Right Wings */}
      <path d="M25 23 C34 8, 45 12, 41 23 C39 28, 31 27, 25 24Z" fill={primaryColor} opacity="0.92" />
      <path d="M25 25 C34 27, 39 36, 33 40 C28 42, 26 33, 25 26Z" fill={accentColor} opacity="0.85" />
      {/* Body */}
      <rect x="23" y="16" width="2" height="18" rx="1" fill="#F3EBDD" />
      <path d="M23 16 Q19 10 16 11" stroke={accentColor} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M25 16 Q29 10 32 11" stroke={accentColor} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
