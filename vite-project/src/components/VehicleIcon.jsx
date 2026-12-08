import React from 'react';

/**
 * Clean, studio-shaded Uber-style vehicle icons for Car, Auto, Van, and Driver.
 * Replaces system emojis across Activity, Choose a trip, and Booking Confirmation.
 */
export function VehicleIcon({ type = 'car', size = 44 }) {
  const normalized = type.toLowerCase();

  if (normalized.includes('auto')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="54" rx="22" ry="4" fill="#cbd5e1" opacity="0.65" />
        {/* Canopy */}
        <path
          d="M18 18C18 13.5 21.5 11 27 11H39C44.5 11 48 15 49 22L50 28H17L18 18Z"
          fill="#facc15"
        />
        <path d="M18 18H49L47 13H22L18 18Z" fill="#eab308" opacity="0.6" />
        {/* Windshield */}
        <path d="M36 15H44.5C46 15 47.5 18 48 24H36V15Z" fill="#bae6fd" />
        {/* Green Lower Body */}
        <path
          d="M13 28H50C52.5 28 54 30 54 33V43C54 45 52.5 46 50 46H15C12.5 46 11 44 11 41V31C11 29 12 28 13 28Z"
          fill="#15803d"
        />
        <rect x="14" y="31" width="18" height="10" rx="2" fill="#166534" />
        {/* Headlight */}
        <circle cx="51" cy="34" r="2.5" fill="#fef08a" />
        {/* Wheels */}
        <circle cx="20" cy="47" r="6" fill="#0f172a" />
        <circle cx="20" cy="47" r="2.5" fill="#cbd5e1" />
        <circle cx="46" cy="47" r="6" fill="#0f172a" />
        <circle cx="46" cy="47" r="2.5" fill="#cbd5e1" />
      </svg>
    );
  }

  if (normalized.includes('van') || normalized.includes('shuttle') || normalized.includes('school')) {
    const isSchool = normalized.includes('school');
    const bodyMain = isSchool ? '#f59e0b' : '#f8fafc';
    const bodySide = isSchool ? '#d97706' : '#e2e8f0';
    const stripe = isSchool ? '#0f172a' : '#1d4ed8';

    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="53" rx="24" ry="4" fill="#cbd5e1" opacity="0.7" />
        {/* Van Body */}
        <path
          d="M10 22C10 17.5 13.5 15 18 15H43C47 15 50 18 52 24L55 32V43C55 45 53.5 46 51 46H13C11 46 10 44.5 10 42V22Z"
          fill={bodyMain}
          stroke="#cbd5e1"
          strokeWidth="1.2"
        />
        {/* Side Shading */}
        <path d="M10 34H55V42C55 44.5 53.5 46 51 46H13C11 46 10 44.5 10 42V34Z" fill={bodySide} />
        {/* Accent Stripe */}
        <rect x="10" y="32" width="45" height="3" fill={stripe} />
        {/* Windows */}
        <rect x="14" y="19" width="10" height="9" rx="2" fill="#1e293b" />
        <rect x="26" y="19" width="10" height="9" rx="2" fill="#1e293b" />
        <path d="M39 19H46.5L50 28H39V19Z" fill="#334155" />
        {/* Headlight */}
        <rect x="52" y="36" width="3" height="4" rx="1" fill="#fef08a" />
        {/* Wheels */}
        <circle cx="20" cy="46" r="6" fill="#0f172a" />
        <circle cx="20" cy="46" r="2.6" fill="#e2e8f0" />
        <circle cx="45" cy="46" r="6" fill="#0f172a" />
        <circle cx="45" cy="46" r="2.6" fill="#e2e8f0" />
      </svg>
    );
  }

  if (normalized.includes('driver') || normalized.includes('chauffeur')) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="53" rx="23" ry="4" fill="#cbd5e1" opacity="0.65" />
        {/* Luxury Navy Sedan */}
        <path
          d="M11 33L18 20C19.5 17.5 22 16 25 16H40C43 16 45.5 17.5 47 20L53 31L56 34V43C56 44.8 54.5 46 52.5 46H11.5C9.5 46 8 44.8 8 43V36C8 34.5 9.2 33.4 11 33Z"
          fill="#0f172a"
        />
        <path d="M20 20H44L48 29H16L20 20Z" fill="#38bdf8" opacity="0.82" />
        <rect x="31" y="19" width="2" height="10" fill="#0f172a" />
        {/* Chrome Trim */}
        <rect x="10" y="34" width="44" height="1.8" rx="0.9" fill="#94a3b8" />
        {/* Headlight */}
        <rect x="52" y="36" width="3.5" height="3.5" rx="1" fill="#fef08a" />
        {/* Wheels */}
        <circle cx="19" cy="46" r="6" fill="#020617" />
        <circle cx="19" cy="46" r="2.8" fill="#cbd5e1" />
        <circle cx="45" cy="46" r="6" fill="#020617" />
        <circle cx="45" cy="46" r="2.8" fill="#cbd5e1" />
        {/* Driver Badge */}
        <circle cx="48" cy="15" r="7" fill="#1d4ed8" stroke="#ffffff" strokeWidth="1.8" />
        <circle cx="48" cy="15" r="3.2" stroke="#ffffff" strokeWidth="1.3" />
      </svg>
    );
  }

  // Default: Modern White/Silver Sedan Car (Uber Go style)
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <ellipse cx="32" cy="53" rx="23" ry="4" fill="#cbd5e1" opacity="0.7" />
      {/* Car Body */}
      <path
        d="M11 33L18 20.5C19.5 18 22 16.5 25 16.5H39C42 16.5 44.5 18 46.5 20.5L52.5 31L55.5 34V43C55.5 44.8 54 46 52 46H11.5C9.5 46 8 44.8 8 43V36C8 34.5 9.2 33.4 11 33Z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.4"
      />
      {/* Lower Shading */}
      <path d="M8 38H55.5V43C55.5 44.8 54 46 52 46H11.5C9.5 46 8 44.8 8 43V38Z" fill="#e2e8f0" />
      {/* Windows */}
      <path d="M20 20.5H43.5L47.5 29.5H16L20 20.5Z" fill="#1e293b" />
      <rect x="30.5" y="19.5" width="2.2" height="10.5" fill="#ffffff" />
      {/* Headlight */}
      <rect x="52" y="35" width="3.5" height="3.5" rx="1" fill="#fde047" />
      {/* Wheels */}
      <circle cx="19" cy="46" r="6" fill="#0f172a" />
      <circle cx="19" cy="46" r="2.7" fill="#cbd5e1" />
      <circle cx="45" cy="46" r="6" fill="#0f172a" />
      <circle cx="45" cy="46" r="2.7" fill="#cbd5e1" />
    </svg>
  );
}
