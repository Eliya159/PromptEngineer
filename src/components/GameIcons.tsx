import type {
  PromptMaterial,
  PromptObject,
  PromptTrait,
  PromptyHatId,
  PromptyPetId,
  PromptyTrailId,
  WorldId,
} from '../game/types';

export function TitleEmblemSvg() {
  return (
    <svg
      viewBox="0 0 500 144"
      className="w-full max-w-[460px] h-auto overflow-visible"
      role="img"
      aria-label="אדריכל הפרומפטים 3D"
      style={{ direction: 'ltr' }}
    >
      <defs>
        <filter id="titleDrop" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#0f172a" floodOpacity="0.28" />
        </filter>
      </defs>

      {/* Architectural Isometric Cube Crest (right side, nicely framed inside viewBox) */}
      <g transform="translate(422, 16)" filter="url(#titleDrop)">
        <polygon points="32,4 60,19 32,34 4,19" fill="#fbbf24" stroke="#14213d" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="60,19 60,51 32,66 32,34" fill="#2563eb" stroke="#14213d" strokeWidth="3.2" strokeLinejoin="round" />
        <polygon points="4,19 32,34 32,66 4,51" fill="#38bdf8" stroke="#14213d" strokeWidth="3.2" strokeLinejoin="round" />
        <path
          d="M32 10 L35 17 L42 19 L35 21 L32 28 L29 21 L22 19 L29 17 Z"
          fill="#ffffff"
        />
      </g>

      {/* Main Hebrew Display Title */}
      <g filter="url(#titleDrop)">
        <text
          x="212"
          y="64"
          textAnchor="middle"
          fontFamily="Rubik, Heebo, sans-serif"
          fontWeight="900"
          fontSize="43"
          fill="#ffffff"
          stroke="#14213d"
          strokeWidth="8"
          paintOrder="stroke fill"
        >
          אדריכל הפרומפטים
        </text>
      </g>

      {/* 3D Architectural Plaque Accent */}
      <g transform="translate(154, 86)" filter="url(#titleDrop)">
        <rect
          x="0"
          y="0"
          width="192"
          height="42"
          rx="12"
          fill="#f59e0b"
          stroke="#14213d"
          strokeWidth="3.5"
        />
        <text
          x="96"
          y="29"
          textAnchor="middle"
          fontFamily="Rubik, Heebo, sans-serif"
          fontWeight="900"
          fontSize="22"
          fill="#14213d"
        >
          3D · מעבדת AI
        </text>
      </g>
    </svg>
  );
}

export function StarIcon({ filled, size = 20 }: { filled: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.4l2.9 5.88 6.5.94-4.7 4.58 1.11 6.47L12 17.21l-5.81 3.06 1.11-6.47-4.7-4.58 6.5-.94L12 2.4z"
        fill={filled ? '#facc15' : '#e2e8f0'}
        stroke={filled ? '#b45309' : '#94a3b8'}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ObjectIcon({ type, size = 22 }: { type: PromptObject; size?: number }) {
  switch (type) {
    case 'bridge':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 15h20v3H2z" fill="#3b82f6" stroke="#1e293b" strokeWidth="1.6" />
          <path d="M4 15c0-4 3.5-7 8-7s8 3 8 7" fill="none" stroke="#1e293b" strokeWidth="2" />
          <path d="M7 15v-5M12 15V8M17 15v-5" stroke="#1e293b" strokeWidth="1.6" />
        </svg>
      );
    case 'ladder':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 3v18M16 3v18" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 7h8M8 12h8M8 17h8" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'weight':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 8a3 3 0 116 0" fill="none" stroke="#1e293b" strokeWidth="2.2" />
          <path d="M6 9h12l2 11H4L6 9z" fill="#4f46e5" stroke="#1e293b" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="14.5" r="2" fill="#e0e7ff" />
        </svg>
      );
    case 'wall':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6h4v3h3V6h4v3h3V6h4v14H3V6z" fill="#7c3aed" stroke="#1e293b" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M3 13h18M9 13v7M15 13v7" stroke="#ddd6fe" strokeWidth="1.4" />
        </svg>
      );
    case 'lantern':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 8h8l1 10H7L8 8z" fill="#fef08a" stroke="#1e293b" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6 8l6-4 6 4M7 18h10v2H7z" fill="#d97706" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="13" r="2.2" fill="#f59e0b" />
        </svg>
      );
    case 'boat':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4v10M12 5l6 6h-6z" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M3 15h18l-2.2 4.5H5.2L3 15z" fill="#0891b2" stroke="#1e293b" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'trampoline':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9" ry="3.5" fill="#ec4899" stroke="#1e293b" strokeWidth="1.8" />
          <ellipse cx="12" cy="12" rx="5.5" ry="1.8" fill="#1e293b" />
          <path d="M5 14v5M12 15.5V19M19 14v5" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'umbrella':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 13a9 9 0 0118 0H3z" fill="#2563eb" stroke="#1e293b" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 4v14a2 2 0 01-4 0" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'parachute':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 11a9 8 0 0118 0H3z" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M5 11l7 8 7-8M12 11v8" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <rect x="9.5" y="18.5" width="5" height="3.2" rx="1" fill="#f59e0b" stroke="#1e293b" strokeWidth="1.4" />
        </svg>
      );
    case 'magnet':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 4v8a6 6 0 0012 0V4h-3.5v8a2.5 2.5 0 01-5 0V4H6z" fill="#ef4444" stroke="#1e293b" strokeWidth="1.7" strokeLinejoin="round" />
          <rect x="6" y="4" width="3.5" height="3.2" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.3" />
          <rect x="14.5" y="4" width="3.5" height="3.2" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.3" />
        </svg>
      );
    case 'shield':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l7.5 3.2V12c0 4.6-3.2 7.8-7.5 9.5C7.7 19.8 4.5 16.6 4.5 12V6.2L12 3z" fill="#67e8f9" stroke="#0e7490" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M12 6.5l4.2 1.8v3.6c0 2.7-1.7 4.7-4.2 5.9" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'rocket':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5c3 2.5 4.2 6 4.2 10.5H7.8C7.8 8.5 9 5 12 2.5z" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M7.8 11l-3 3.5h3M16.2 11l3 3.5h-3" fill="#ef4444" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="12" cy="9" r="1.8" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.2" />
          <path d="M10 15.5l2 5 2-5z" fill="#f97316" />
        </svg>
      );
    case 'anchor':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="5.2" r="2.2" fill="none" stroke="#1e293b" strokeWidth="1.9" />
          <path d="M12 7.5V20M8 10h8M5 14a7 7 0 0014 0" fill="none" stroke="#334155" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 14l2.2-1.8M19.5 14l-2.2-1.8" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'sail':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M11 3v14M11 4c6 2.5 8 7.5 8 11h-8z" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M3 17h18l-2.5 4h-13L3 17z" fill="#d97706" stroke="#78350f" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'tent':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4L3 19h18L12 4z" fill="#10b981" stroke="#065f46" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 11l-3.5 8h7L12 11z" fill="#fef3c7" stroke="#92400e" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'elevator':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.8" />
          <path d="M12 6l-2.5 3h5L12 6zM12 18l-2.5-3h5L12 18z" fill="#2563eb" />
          <path d="M8 12h8" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function MaterialIcon({ type, size = 20 }: { type: PromptMaterial; size?: number }) {
  switch (type) {
    case 'jelly':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 17c1-7 3-11 8-11s7 4 8 11H4z" fill="#f472b6" stroke="#831843" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 11c1-1.5 2.5-2 4-2" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'paper':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 3h8l4 4v14H6V3z" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14 3v4h4M9 11h6M9 15h6" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'wood':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="6" width="18" height="12" rx="2.5" fill="#d97706" stroke="#78350f" strokeWidth="1.8" />
          <path d="M3 12h18M7 9h5M12 15h6" stroke="#fef3c7" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'stone':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="5,18 3,11 9,5 17,6 21,12 18,18" fill="#94a3b8" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 5l3 6 6 1" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'iron':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" fill="#475569" stroke="#0f172a" strokeWidth="1.8" />
          <circle cx="8" cy="8" r="1.2" fill="#cbd5e1" />
          <circle cx="16" cy="8" r="1.2" fill="#cbd5e1" />
          <circle cx="8" cy="16" r="1.2" fill="#cbd5e1" />
          <circle cx="16" cy="16" r="1.2" fill="#cbd5e1" />
        </svg>
      );
    case 'ice':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12,3 20,8 18,19 6,19 4,8" fill="#67e8f9" stroke="#0e7490" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 3v16M4 8l8 4 8-4" stroke="#ecfeff" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'fabric':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7c3-2 6 2 9 0s5-2 7 0v10c-2-2-4-2-7 0s-6-2-9 0V7z" fill="#818cf8" stroke="#312e81" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 8v9M15 7v9" stroke="#e0e7ff" strokeWidth="1.3" strokeDasharray="2 2" />
        </svg>
      );
    case 'crystal':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12,2.5 19,8.5 16,20.5 8,20.5 5,8.5" fill="#c084fc" stroke="#581c87" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 2.5v18M5 8.5l7 3 7-3" stroke="#f3e8ff" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'titanium':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="#cbd5e1" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 3v18M4 7.5l8 4.5 8-4.5" stroke="#f8fafc" strokeWidth="1.4" fill="none" />
        </svg>
      );
    case 'rubber':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="#e11d48" stroke="#881337" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.6" fill="#fecdd3" stroke="#881337" strokeWidth="1.4" />
        </svg>
      );
    case 'tempered_glass':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.8" />
          <path d="M7 15L15 7M11 17l6-6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function TraitIcon({ type, size = 18 }: { type: PromptTrait; size?: number }) {
  switch (type) {
    case 'short':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 12h5m6 0h5M9 12l-2.5-2.5M9 12l-2.5 2.5M15 12l2.5-2.5M15 12l2.5 2.5" stroke="#ea580c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'long':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h18M6 9l-3 3 3 3M18 9l3 3-3 3" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'tall':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v18M9 6l3-3 3 3M9 18l3 3 3-3" stroke="#0d9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'heavy':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4v12m0 0l-4-4m4 4l4-4M5 20h14" stroke="#4338ca" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'light':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 5c-6 0-11 4-13 11l3 3c7-2 10-7 10-14zM6 19l8-8" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#bae6fd" />
        </svg>
      );
    case 'glowing':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" fill="#facc15" stroke="#a16207" strokeWidth="1.8" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2.2 2.2M16.8 16.8L19 19M19 5l-2.2 2.2M7.2 16.8L5 19" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'strong':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" fill="#fca5a5" stroke="#b91c1c" strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
      );
    case 'floating':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 2-2" fill="none" stroke="#0284c7" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M3 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="8" r="3.2" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.8" />
        </svg>
      );
    case 'bouncy':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 18c2-8 5-12 7-12s5 4 7 12" fill="none" stroke="#db2777" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M9 9l3-3 3 3" fill="none" stroke="#db2777" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="18" r="2.2" fill="#f472b6" stroke="#9d174d" strokeWidth="1.5" />
        </svg>
      );
    case 'fireproof':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3c2.5 3 5 5.8 5 9.5a5 5 0 01-10 0c0-2.5 1.3-4.6 2.6-6.2.4 1.6 1.5 2.4 2.4 2.4-1-2.2-.8-4.2 0-5.7z" fill="#fb923c" stroke="#9a3412" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M5 20h14" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'wide':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h18M3 12l4-4M3 12l4 4M21 12l-4-4M21 12l-4 4" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M9 7v10M15 7v10" stroke="#7dd3fc" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'magnetic':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 5v7a5 5 0 0010 0V5" fill="none" stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M4 9l2-2M20 9l-2-2M12 2v3" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'windproof':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9h12a2.5 2.5 0 10-2.5-2.5M3 13h16a2.5 2.5 0 11-2.5 2.5M3 17h8" fill="none" stroke="#0d9488" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'insulated':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l8 3.5V12c0 4.5-3.2 7.5-8 9-4.8-1.5-8-4.5-8-9V6.5L12 3z" fill="#fde68a" stroke="#b45309" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 7v10M8.5 11.5l3.5-2 3.5 2" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'flexible':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 17c2-9 6-9 8-4s6 5 8-6" fill="none" stroke="#7c3aed" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="4" cy="17" r="2" fill="#a78bfa" />
          <circle cx="20" cy="7" r="2" fill="#a78bfa" />
        </svg>
      );
  }
}

export function HatPreviewIcon({ hatId, size = 34 }: { hatId: PromptyHatId; size?: number }) {
  switch (hatId) {
    case 'none':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="12" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="14" cy="17" r="1.8" fill="#475569" />
          <circle cx="22" cy="17" r="1.8" fill="#475569" />
          <path d="M14 22c1.5 1.5 6.5 1.5 8 0" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'sunglasses':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <rect x="4" y="13" width="12" height="9" rx="2.5" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
          <rect x="20" y="13" width="12" height="9" rx="2.5" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
          <path d="M16 16h4" stroke="#0f172a" strokeWidth="2.5" />
          <path d="M7 16l3-1M23 16l3-1" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'chef':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path d="M10 20c-3 0-4-5-1-7 0-4 5-6 9-6s9 2 9 6c3 2 2 7-1 7H10z" fill="#ffffff" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
          <rect x="10" y="20" width="16" height="7" rx="1.5" fill="#f1f5f9" stroke="#334155" strokeWidth="2" />
        </svg>
      );
    case 'bunny':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <ellipse cx="13" cy="15" rx="4" ry="10" transform="rotate(-10 13 15)" fill="#ffffff" stroke="#334155" strokeWidth="2" />
          <ellipse cx="13" cy="15" rx="1.8" ry="6" transform="rotate(-10 13 15)" fill="#f472b6" />
          <ellipse cx="23" cy="15" rx="4" ry="10" transform="rotate(10 23 15)" fill="#ffffff" stroke="#334155" strokeWidth="2" />
          <ellipse cx="23" cy="15" rx="1.8" ry="6" transform="rotate(10 23 15)" fill="#f472b6" />
          <path d="M9 26h18" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'wizard':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <ellipse cx="18" cy="26" rx="13" ry="3.5" fill="#3730a3" stroke="#1e1b4b" strokeWidth="2" />
          <path d="M9 25L18 5l9 20H9z" fill="#4f46e5" stroke="#1e1b4b" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 13l1.1 2.4 2.5.3-1.8 1.7.5 2.5-2.3-1.2-2.3 1.2.5-2.5-1.8-1.7 2.5-.3z" fill="#facc15" />
        </svg>
      );
    case 'astronaut':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.2" />
          <path d="M10 16c2-5 14-5 16 0v3c-2 4-14 4-16 0v-3z" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.6" />
          <path d="M13 14c2-1 4-1 5 0" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'crown':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path d="M5 26L7 11l6 6 5-9 5 9 6-6 2 15H5z" fill="#facc15" stroke="#92400e" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="18" cy="21" r="2" fill="#ef4444" />
          <circle cx="11.5" cy="21.5" r="1.5" fill="#2563eb" />
          <circle cx="24.5" cy="21.5" r="1.5" fill="#10b981" />
        </svg>
      );
    case 'snorkel':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <rect x="6" y="14" width="18" height="10" rx="4" fill="#67e8f9" stroke="#0e7490" strokeWidth="2.2" />
          <path d="M27 8v15a3 3 0 01-3 3h-3" fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
          <circle cx="27" cy="8" r="2.2" fill="#facc15" />
        </svg>
      );
    case 'leaf_crown':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <ellipse cx="18" cy="22" rx="12" ry="5" fill="none" stroke="#15803d" strokeWidth="3" />
          <path d="M8 20l4-7 4 6M20 19l4-6 4 7" fill="#22c55e" stroke="#14532d" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="18" cy="17" r="3.2" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
        </svg>
      );
    case 'pirate':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path d="M4 25c3-10 9-14 14-14s11 4 14 14H4z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
          <path d="M5 24h26" stroke="#facc15" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="18" cy="18" r="3" fill="#facc15" />
        </svg>
      );
    case 'headphones':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path d="M8 20a10 10 0 0120 0" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <rect x="5" y="18" width="6" height="10" rx="2.5" fill="#22d3ee" stroke="#0f172a" strokeWidth="1.8" />
          <rect x="25" y="18" width="6" height="10" rx="2.5" fill="#22d3ee" stroke="#0f172a" strokeWidth="1.8" />
        </svg>
      );
    case 'cyber_visor':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path d="M4 14h28l-3 9H7l-3-9z" fill="#ec4899" stroke="#14213d" strokeWidth="2" strokeLinejoin="round" />
          <path d="M8 18h20" stroke="#22d3ee" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'jetpack':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <rect x="8" y="8" width="7" height="15" rx="3" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.8" />
          <rect x="21" y="8" width="7" height="15" rx="3" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.8" />
          <path d="M15 14h6" stroke="#f59e0b" strokeWidth="3" />
          <path d="M9.5 23l2 7 2-7M22.5 23l2 7 2-7" fill="#38bdf8" />
        </svg>
      );
  }
}

export function PetPreviewIcon({ petId, size = 34 }: { petId: PromptyPetId; size?: number }) {
  switch (petId) {
    case 'none':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="11" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M13 13l10 10" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'mini_drone':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path d="M8 11h20M18 11v5" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="18" cy="21" rx="9" ry="6.5" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
          <circle cx="18" cy="21" r="3" fill="#0f172a" />
          <circle cx="18" cy="21" r="1.4" fill="#67e8f9" />
        </svg>
      );
    case 'robo_fish':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <ellipse cx="19" cy="18" rx="9" ry="6" fill="#06b6d4" stroke="#0e7490" strokeWidth="2" />
          <polygon points="10,18 4,12 4,24" fill="#f59e0b" stroke="#92400e" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="23" cy="17" r="2" fill="#ffffff" />
        </svg>
      );
    case 'firefly_bot':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <ellipse cx="13" cy="13" rx="6" ry="3.5" transform="rotate(-25 13 13)" fill="#bbf7d0" stroke="#15803d" strokeWidth="1.6" />
          <ellipse cx="23" cy="13" rx="6" ry="3.5" transform="rotate(25 23 13)" fill="#bbf7d0" stroke="#15803d" strokeWidth="1.6" />
          <circle cx="14" cy="21" r="5" fill="#15803d" stroke="#14532d" strokeWidth="1.8" />
          <circle cx="22" cy="22" r="5.5" fill="#facc15" stroke="#a16207" strokeWidth="1.8" />
        </svg>
      );
    case 'cyber_cat':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <polygon points="10,14 13,6 17,13" fill="#ec4899" stroke="#1e1b4b" strokeWidth="1.6" />
          <polygon points="26,14 23,6 19,13" fill="#ec4899" stroke="#1e1b4b" strokeWidth="1.6" />
          <rect x="9" y="13" width="18" height="14" rx="4" fill="#1e1b4b" stroke="#ec4899" strokeWidth="1.8" />
          <rect x="13" y="18" width="3.5" height="3" rx="1" fill="#22d3ee" />
          <rect x="19.5" y="18" width="3.5" height="3" rx="1" fill="#22d3ee" />
        </svg>
      );
    case 'cosmic_star':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <ellipse cx="18" cy="18" rx="14" ry="5" transform="rotate(-25 18 18)" fill="none" stroke="#a855f7" strokeWidth="2.5" />
          <path d="M18 7l2.8 6 6.5.9-4.7 4.4 1.2 6.5L18 21.8 12.2 24.8l1.2-6.5-4.7-4.4 6.5-.9z" fill="#facc15" stroke="#a16207" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function TrailPreviewIcon({ trailId, size = 34 }: { trailId: PromptyTrailId; size?: number }) {
  switch (trailId) {
    case 'none':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="11" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M12 18h12" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'gold_stars':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="9" cy="24" r="3" fill="#fde047" />
          <circle cx="16" cy="19" r="4" fill="#facc15" stroke="#b45309" strokeWidth="1.4" />
          <path d="M25 8l1.8 4 4.2.6-3 3 .7 4.2-3.7-2-3.7 2 .7-4.2-3-3 4.2-.6z" fill="#facc15" stroke="#b45309" strokeWidth="1.5" />
        </svg>
      );
    case 'fire_sparks':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="9" cy="25" r="3.2" fill="#fb923c" />
          <circle cx="16" cy="20" r="4.2" fill="#f97316" />
          <path d="M24 8c3 4 5 7 5 11a5 5 0 01-10 0c0-3 2-6 5-11z" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
        </svg>
      );
    case 'cyber_cyan':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path d="M6 24L16 14l5 5 9-9" fill="none" stroke="#06b6d4" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="14" r="3" fill="#ec4899" />
          <circle cx="30" cy="10" r="3.5" fill="#22d3ee" />
        </svg>
      );
    case 'rainbow':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path d="M6 26a12 12 0 0124 0" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          <path d="M9 26a9 9 0 0118 0" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 26a6 6 0 0112 0" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
          <path d="M15 26a3 3 0 016 0" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}

export function StickerBadgeIcon({
  stickerId,
  unlocked,
  size = 54,
}: {
  stickerId: string;
  unlocked: boolean;
  size?: number;
}) {
  if (!unlocked) {
    return (
      <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r="24" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 4" />
        <rect x="20" y="25" width="16" height="13" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
        <path d="M23 25v-4a5 5 0 0110 0v4" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="28" cy="31.5" r="1.8" fill="#64748b" />
      </svg>
    );
  }

  const renderArt = () => {
    switch (stickerId) {
      case 'jelly_chef':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#fce7f3" stroke="#db2777" strokeWidth="3" />
            <path d="M14 37c2-11 6-17 14-17s12 6 14 17H14z" fill="#f472b6" stroke="#9d174d" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M20 26c2-2.5 5-3.5 8-3.5" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="28" cy="17" r="3.5" fill="#ef4444" stroke="#991b1b" strokeWidth="1.6" />
          </>
        );
      case 'origami_artist':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#f1f5f9" stroke="#475569" strokeWidth="3" />
            <polygon points="12,30 42,16 31,40 25,31" fill="#ffffff" stroke="#334155" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M25 31L42 16" stroke="#94a3b8" strokeWidth="1.8" />
          </>
        );
      case 'ice_skater':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#ecfeff" stroke="#0891b2" strokeWidth="3" />
            <polygon points="28,11 40,20 36,38 20,38 16,20" fill="#67e8f9" stroke="#0e7490" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M28 11v27M16 20l12 7 12-7" stroke="#ffffff" strokeWidth="2" fill="none" />
          </>
        );
      case 'tiny_titanic':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
            <g transform="rotate(-18 28 28)">
              <path d="M14 27h28l-4 9H18l-4-9z" fill="#475569" stroke="#0f172a" strokeWidth="2" />
              <rect x="24" y="17" width="5" height="10" fill="#ef4444" stroke="#0f172a" strokeWidth="1.8" />
            </g>
            <path d="M10 38c4 0 4-3 8-3s4 3 8 3 4-3 8-3 4 3 8 3" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'melted_puddle':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="3" />
            <ellipse cx="28" cy="36" rx="15" ry="5.5" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
            <path d="M28 13c5 7 7 11 7 14a7 7 0 01-14 0c0-3 2-7 7-14z" fill="#7dd3fc" stroke="#0369a1" strokeWidth="2" />
          </>
        );
      case 'ai_guesser':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
            <rect x="16" y="18" width="24" height="20" rx="5" fill="#2563eb" stroke="#14213d" strokeWidth="2.2" />
            <text x="28" y="33" textAnchor="middle" fontFamily="Rubik, sans-serif" fontWeight="900" fontSize="16" fill="#facc15">
              ?
            </text>
            <line x1="28" y1="18" x2="28" y2="12" stroke="#14213d" strokeWidth="2.2" />
            <circle cx="28" cy="11" r="2.8" fill="#f59e0b" />
          </>
        );
      case 'perfect_3star':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
            <path d="M28 11l4 8 9 1.3-6.5 6.3 1.5 9L28 31l-8 4.6 1.5-9L15 20.3 24 19z" fill="#facc15" stroke="#a16207" strokeWidth="2.2" strokeLinejoin="round" />
          </>
        );
      case 'free_writer':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#dbeafe" stroke="#2563eb" strokeWidth="3" />
            <path d="M16 36l4-11 14-14 7 7-14 14-11 4z" fill="#fbbf24" stroke="#14213d" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M31 14l7 7" stroke="#14213d" strokeWidth="2" />
          </>
        );
      case 'river_captain':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#cffafe" stroke="#0891b2" strokeWidth="3" />
            <path d="M27 12v17M27 13l12 10H27z" fill="#ffffff" stroke="#14213d" strokeWidth="2" strokeLinejoin="round" />
            <path d="M13 31h30l-4 8H17l-4-8z" fill="#d97706" stroke="#78350f" strokeWidth="2.2" strokeLinejoin="round" />
          </>
        );
      case 'lava_jumper':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#ffedd5" stroke="#ea580c" strokeWidth="3" />
            <path d="M14 39L24 20h8l10 19H14z" fill="#57534e" stroke="#292524" strokeWidth="2" strokeLinejoin="round" />
            <path d="M24 20c1-4 3-7 4-9 2 3 4 5 4 9" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
            <circle cx="28" cy="14" r="3" fill="#facc15" />
          </>
        );
      case 'storm_breaker':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#ede9fe" stroke="#7c3aed" strokeWidth="3" />
            <path d="M12 29a16 16 0 0132 0H12z" fill="#4f46e5" stroke="#1e1b4b" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M28 13v24a4 4 0 01-8 0" fill="none" stroke="#1e1b4b" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="17" cy="16" r="2.8" fill="#fb923c" />
            <circle cx="40" cy="15" r="2.4" fill="#facc15" />
          </>
        );
      case 'combo_architect':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#dbeafe" stroke="#2563eb" strokeWidth="3" />
            <rect x="13" y="21" width="13" height="14" rx="3" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="2" />
            <rect x="30" y="21" width="13" height="14" rx="3" fill="#10b981" stroke="#065f46" strokeWidth="2" />
            <path d="M26 28h4" stroke="#14213d" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'triple_master':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
            <path d="M14 35l4-16 10 8 10-8 4 16H14z" fill="#facc15" stroke="#92400e" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="28" cy="15" r="3" fill="#ef4444" />
          </>
        );
      case 'ice_explorer':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
            <path d="M28 11v34M13 20l30 16M43 20L13 36" stroke="#0284c7" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="28" cy="28" r="4.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
          </>
        );
      case 'space_commander':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="3" />
            <circle cx="28" cy="28" r="10" fill="#818cf8" stroke="#312e81" strokeWidth="2" />
            <ellipse cx="28" cy="28" rx="18" ry="5.5" transform="rotate(-22 28 28)" fill="none" stroke="#facc15" strokeWidth="3" />
          </>
        );
      case 'short_bridge':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#ffedd5" stroke="#ea580c" strokeWidth="3" />
            <rect x="10" y="30" width="16" height="6" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="2" />
            <path d="M32 24l6 6m0-6l-6 6" stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" />
          </>
        );
      case 'wind_umbrella':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#ede9fe" stroke="#7c3aed" strokeWidth="3" />
            <path d="M14 22a14 10 0 0028 0H14z" fill="#8b5cf6" stroke="#4c1d95" strokeWidth="2.2" />
            <path d="M28 22v16a3 3 0 01-6 0" fill="none" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
          </>
        );
      case 'burned_wood':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
            <path d="M28 11c5 7 9 11 9 18a9 9 0 01-18 0c0-4 2-8 5-12 1 3 2 5 4 5-1-4-1-8 0-11z" fill="#f97316" stroke="#9a3412" strokeWidth="2" />
            <rect x="16" y="36" width="24" height="5" rx="2" fill="#78350f" />
          </>
        );
      case 'heavy_chute':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
            <rect x="18" y="24" width="20" height="14" rx="2.5" fill="#475569" stroke="#0f172a" strokeWidth="2.2" />
            <path d="M28 12v10m-4-4l4 4 4-4" stroke="#0284c7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        );
      case 'world1_champ':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
            <ellipse cx="28" cy="34" rx="15" ry="5" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
            <polygon points="28,12 36,28 20,28" fill="#16a34a" stroke="#14532d" strokeWidth="2" strokeLinejoin="round" />
          </>
        );
      case 'ocean_diver':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#cffafe" stroke="#0284c7" strokeWidth="3" />
            <circle cx="28" cy="28" r="11" fill="#06b6d4" stroke="#0e7490" strokeWidth="2.2" />
            <circle cx="24" cy="26" r="2.5" fill="#e0f2fe" />
            <circle cx="32" cy="26" r="2.5" fill="#e0f2fe" />
            <circle cx="38" cy="17" r="3" fill="#67e8f9" />
          </>
        );
      case 'jungle_explorer':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
            <path d="M28 40V22" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M28 22c-9-4-14 0-14 4 6 0 10-1 14-4zm0 0c9-4 14 0 14 4-6 0-10-1-14-4zm0 0c-4-9 0-12 0-12s4 3 0 12z" fill="#22c55e" stroke="#14532d" strokeWidth="1.6" />
          </>
        );
      case 'cyber_legend':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#1e1b4b" stroke="#ec4899" strokeWidth="3" />
            <rect x="20" y="16" width="16" height="24" rx="2" fill="#334155" stroke="#22d3ee" strokeWidth="2" />
            <path d="M23 22h10M23 28h10M23 34h10" stroke="#f472b6" strokeWidth="2.2" strokeLinecap="round" />
          </>
        );
      case 'speedrun_racer':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
            <circle cx="28" cy="30" r="12" fill="#ffffff" stroke="#14213d" strokeWidth="2.4" />
            <path d="M28 30V22M28 30l5 3M24 14h8" stroke="#ea580c" strokeWidth="2.4" strokeLinecap="round" />
          </>
        );
      case 'speedrun_gold':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
            <path d="M21 12l7 10 7-10" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
            <circle cx="28" cy="32" r="10" fill="#facc15" stroke="#92400e" strokeWidth="2.2" />
            <text x="28" y="36" textAnchor="middle" fontFamily="Rubik, sans-serif" fontWeight="900" fontSize="11" fill="#92400e">1</text>
          </>
        );
      case 'pet_friend':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#ccfbf1" stroke="#0d9488" strokeWidth="3" />
            <path d="M16 18h24M28 18v5" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="28" cy="30" rx="11" ry="8" fill="#14b8a6" stroke="#115e59" strokeWidth="2.2" />
            <circle cx="28" cy="30" r="3.5" fill="#fef08a" />
          </>
        );
      case 'rank_master':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="3" />
            <path d="M16 34l12-10 12 10M16 25l12-10 12 10" fill="none" stroke="#7c3aed" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case 'wind_tamer':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#ccfbf1" stroke="#0d9488" strokeWidth="3" />
            <path d="M10 22h22a5 5 0 10-5-5M10 30h30a5 5 0 11-5 5M10 38h16" fill="none" stroke="#0f766e" strokeWidth="3.2" strokeLinecap="round" />
          </>
        );
      case 'lift_engineer':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
            <rect x="16" y="13" width="24" height="30" rx="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.4" />
            <path d="M28 19l-5 6h10l-5-6zM28 37l-5-6h10l-5 6z" fill="#2563eb" />
          </>
        );
      case 'storm_master':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#d1fae5" stroke="#0f766e" strokeWidth="3" />
            <path d="M14 28a10 10 0 0118-5 8 8 0 0110 8H14a6 6 0 010-3z" fill="#0d9488" stroke="#115e59" strokeWidth="2" />
            <path d="M29 31l-5 8h6l-4 7" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case 'patent_spark':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#f3e8ff" stroke="#9333ea" strokeWidth="3" />
            <path d="M28 11c-6.5 0-11 4.8-11 10.6 0 4 2.2 6.8 4.4 9.1 1.2 1.2 1.8 2.5 1.8 4.3h9.6c0-1.8.6-3.1 1.8-4.3 2.2-2.3 4.4-5.1 4.4-9.1 0-5.8-4.5-10.6-11-10.6z" fill="#facc15" stroke="#6b21a8" strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="22" y="36" width="12" height="5" rx="2" fill="#a855f7" stroke="#581c87" strokeWidth="1.6" />
            <path d="M28 16l1.5 3.3 3.5.5-2.5 2.4.6 3.5L28 24l-3.1 1.7.6-3.5-2.5-2.4 3.5-.5z" fill="#ffffff" />
          </>
        );
      case 'patent_alchemist':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#fce7f3" stroke="#db2777" strokeWidth="3" />
            <path d="M23 13h10v7l8.5 15a4 4 0 01-3.5 6H18a4 4 0 01-3.5-6L23 20v-7z" fill="#f472b6" stroke="#831843" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M18 33h20l-2 6H20l-2-6z" fill="#c084fc" />
            <circle cx="25" cy="27" r="2.1" fill="#ffffff" />
            <circle cx="31" cy="22" r="1.7" fill="#fef08a" />
            <line x1="21" y1="13" x2="35" y2="13" stroke="#831843" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );
      case 'patent_tester':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#ecfeff" stroke="#0891b2" strokeWidth="3" />
            <path d="M28 11l13 5.5v10c0 8.5-5.5 14.5-13 17.5-7.5-3-13-9-13-17.5v-10L28 11z" fill="#22d3ee" stroke="#0e7490" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M21 28l5 5 10-11" fill="none" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case 'patent_grandmaster':
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#fef3c7" stroke="#d97706" strokeWidth="3.2" />
            <path d="M12 36l4-16 8 7 4-13 4 13 8-7 4 16H12z" fill="#facc15" stroke="#92400e" strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="14" y="36" width="28" height="5" rx="2" fill="#a855f7" stroke="#581c87" strokeWidth="1.6" />
            <circle cx="28" cy="27" r="2.6" fill="#ec4899" />
            <circle cx="19" cy="30" r="2" fill="#06b6d4" />
            <circle cx="37" cy="30" r="2" fill="#06b6d4" />
          </>
        );
      case 'sandbox_inventor':
      default:
        return (
          <>
            <circle cx="28" cy="28" r="24" fill="#d1fae5" stroke="#059669" strokeWidth="3" />
            <polygon points="28,12 41,19 28,26 15,19" fill="#fbbf24" stroke="#14213d" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="41,19 41,34 28,41 28,26" fill="#2563eb" stroke="#14213d" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="15,19 28,26 28,41 15,34" fill="#38bdf8" stroke="#14213d" strokeWidth="2" strokeLinejoin="round" />
          </>
        );
    }
  };

  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
      {renderArt()}
    </svg>
  );
}

export function WorldEmblemIcon({ worldId, size = 34 }: { worldId: WorldId; size?: number }) {
  switch (worldId) {
    case 1:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#dcfce7" stroke="#15803d" strokeWidth="2.4" />
          <path d="M8 26c4-3 20-3 24 0l-3 6H11l-3-6z" fill="#b45309" stroke="#78350f" strokeWidth="1.6" />
          <ellipse cx="20" cy="24" rx="12" ry="4" fill="#22c55e" stroke="#15803d" strokeWidth="1.6" />
          <polygon points="20,9 26,20 14,20" fill="#16a34a" stroke="#14532d" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 2:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.4" />
          <polygon points="20,7 28,22 20,31 12,22" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M20 7v24M12 22l8-4 8 4" stroke="#ffffff" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case 3:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#ffedd5" stroke="#c2410c" strokeWidth="2.4" />
          <polygon points="9,31 17,14 23,14 31,31" fill="#57534e" stroke="#292524" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M17 14c1-3 2-5 3-6 2 2 3 4 3 6" fill="#f97316" stroke="#c2410c" strokeWidth="1.5" />
          <circle cx="20" cy="11" r="2.2" fill="#facc15" />
        </svg>
      );
    case 4:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#e0e7ff" stroke="#4338ca" strokeWidth="2.4" />
          <circle cx="20" cy="20" r="7.5" fill="#6366f1" stroke="#312e81" strokeWidth="1.8" />
          <ellipse cx="20" cy="20" rx="13.5" ry="4" transform="rotate(-22 20 20)" fill="none" stroke="#facc15" strokeWidth="2.4" />
        </svg>
      );
    case 5:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#cffafe" stroke="#0284c7" strokeWidth="2.4" />
          <path d="M13 30V18m7 12V13m7 17V20" stroke="#f43f5e" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="15" cy="12" r="2.4" fill="#38bdf8" />
          <circle cx="26" cy="13" r="1.8" fill="#38bdf8" />
        </svg>
      );
    case 6:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#dcfce7" stroke="#15803d" strokeWidth="2.4" />
          <path d="M20 31V18" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
          <path d="M20 18c-7-3-11 0-11 3 5 0 8-1 11-3zm0 0c7-3 11 0 11 3-5 0-8-1-11-3zm0 0c-3-7 0-9 0-9s3 2 0 9z" fill="#16a34a" stroke="#14532d" strokeWidth="1.4" />
        </svg>
      );
    case 7:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#1e1b4b" stroke="#ec4899" strokeWidth="2.4" />
          <rect x="13" y="12" width="14" height="19" rx="1.8" fill="#334155" stroke="#22d3ee" strokeWidth="1.8" />
          <path d="M16 17h8M16 22h8M16 27h8" stroke="#f472b6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 8:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#d1fae5" stroke="#0d9488" strokeWidth="2.4" />
          <path d="M9 19h15a3.2 3.2 0 10-3.2-3.2M9 24h21a3 3 0 11-3 3" fill="none" stroke="#0f766e" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M21 20l-3 6h4l-2 5" fill="none" stroke="#f59e0b" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function SpecialCardArt({
  cardId,
  unlocked,
  size = 64,
}: {
  cardId: string;
  unlocked: boolean;
  size?: number;
}) {
  if (!unlocked) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <rect x="6" y="4" width="52" height="56" rx="10" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="5 4" />
        <text x="32" y="40" textAnchor="middle" fontFamily="Rubik, sans-serif" fontWeight="900" fontSize="24" fill="#64748b">
          ?
        </text>
      </svg>
    );
  }

  const art = () => {
    switch (cardId) {
      case 'card_golden_prompty':
        return (
          <>
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
            <rect x="18" y="20" width="28" height="24" rx="6" fill="#facc15" stroke="#92400e" strokeWidth="2.4" />
            <circle cx="26" cy="31" r="3" fill="#14213d" />
            <circle cx="38" cy="31" r="3" fill="#14213d" />
            <path d="M26 38c3 2.5 9 2.5 12 0" fill="none" stroke="#14213d" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M22 20l4-8 6 5 6-5 4 8" fill="#fbbf24" stroke="#92400e" strokeWidth="2" strokeLinejoin="round" />
          </>
        );
      case 'card_rainbow_bridge':
        return (
          <>
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#dbeafe" stroke="#2563eb" strokeWidth="3" />
            <path d="M10 44a22 22 0 0144 0" fill="none" stroke="#ef4444" strokeWidth="4" />
            <path d="M14 44a18 18 0 0136 0" fill="none" stroke="#f59e0b" strokeWidth="4" />
            <path d="M18 44a14 14 0 0128 0" fill="none" stroke="#10b981" strokeWidth="4" />
            <path d="M22 44a10 10 0 0120 0" fill="none" stroke="#3b82f6" strokeWidth="4" />
            <rect x="8" y="42" width="48" height="6" rx="2" fill="#1e3a8a" />
          </>
        );
      case 'card_frost_dragon':
        return (
          <>
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
            <polygon points="32,10 46,28 32,52 18,28" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M32 10v42M18 28l14-6 14 6" stroke="#ffffff" strokeWidth="2.2" fill="none" />
            <circle cx="32" cy="28" r="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          </>
        );
      case 'card_lava_phoenix':
        return (
          <>
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#ffedd5" stroke="#ea580c" strokeWidth="3" />
            <path d="M32 12c7 8 14 14 14 25a14 14 0 01-28 0c0-7 4-13 8-18 1 5 4 7 6 7-2-5-2-10 0-14z" fill="#f97316" stroke="#9a3412" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M32 28c4 4 6 8 6 12a6 6 0 01-12 0c0-4 2-8 6-12z" fill="#facc15" />
          </>
        );
      case 'card_cosmic_rocket':
        return (
          <>
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#1e1b4b" stroke="#6366f1" strokeWidth="3" />
            <path d="M32 11c7 6 10 14 10 25H22c0-11 3-19 10-25z" fill="#e2e8f0" stroke="#312e81" strokeWidth="2" strokeLinejoin="round" />
            <path d="M22 30l-7 8h7M42 30l7 8h-7" fill="#f43f5e" stroke="#312e81" strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="32" cy="25" r="4.5" fill="#38bdf8" stroke="#1e3a8a" strokeWidth="2" />
            <path d="M27 38l5 12 5-12z" fill="#f97316" />
          </>
        );
      case 'card_jelly_king':
        return (
          <>
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#fce7f3" stroke="#db2777" strokeWidth="3" />
            <path d="M14 48c2-15 7-22 18-22s16 7 18 22H14z" fill="#f472b6" stroke="#9d174d" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M21 26l4-10 7 6 7-6 4 10H21z" fill="#facc15" stroke="#92400e" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="26" cy="38" r="2.2" fill="#14213d" />
            <circle cx="38" cy="38" r="2.2" fill="#14213d" />
          </>
        );
      case 'card_magnet_wizard':
        return (
          <>
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#fee2e2" stroke="#dc2626" strokeWidth="3" />
            <path d="M18 16v18a14 14 0 0028 0V16h-8v18a6 6 0 01-12 0V16h-8z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="18" y="16" width="8" height="7" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
            <rect x="38" y="16" width="8" height="7" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
            <path d="M32 10l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#facc15" />
          </>
        );
      default:
        return (
          <>
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#f3e8ff" stroke="#9333ea" strokeWidth="3" />
            <path d="M13 44l5-22 14 11 14-11 5 22H13z" fill="#facc15" stroke="#7e22ce" strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="32" cy="35" r="3.5" fill="#a855f7" />
            <circle cx="21" cy="36" r="2.5" fill="#38bdf8" />
            <circle cx="43" cy="36" r="2.5" fill="#ec4899" />
          </>
        );
    }
  };

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {art()}
    </svg>
  );
}

export function AchievementBadgeIcon({
  achievementId,
  tier,
  unlocked,
  size = 56,
}: {
  achievementId: string;
  tier: 'bronze' | 'silver' | 'gold' | 'legend';
  unlocked: boolean;
  size?: number;
}) {
  const rimColors = {
    bronze: { bg: '#ffedd5', stroke: '#c2410c', ribbon: '#ea580c' },
    silver: { bg: '#f1f5f9', stroke: '#475569', ribbon: '#64748b' },
    gold: { bg: '#fef3c7', stroke: '#b45309', ribbon: '#f59e0b' },
    legend: { bg: '#f3e8ff', stroke: '#6b21a8', ribbon: '#9333ea' },
  }[tier];

  const bg = unlocked ? rimColors.bg : '#f1f5f9';
  const stroke = unlocked ? rimColors.stroke : '#cbd5e1';
  const ink = unlocked ? rimColors.stroke : '#94a3b8';

  const emblem = () => {
    switch (achievementId) {
      case 'ach_first_step':
        return (
          <path
            d="M28 15l3.5 7.5 8 1-6 5.5 1.5 8L28 33l-7 4 1.5-8-6-5.5 8-1z"
            fill={unlocked ? '#f97316' : '#cbd5e1'}
            stroke={ink}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        );
      case 'ach_streak_5':
        return (
          <path
            d="M28 13c4 6 9 9.5 9 16a9 9 0 01-18 0c0-4 2.5-8 5-11 0 3 2 4.5 3.5 4.5-1-3-1-6.5.5-9.5z"
            fill={unlocked ? '#fb923c' : '#cbd5e1'}
            stroke={ink}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        );
      case 'ach_streak_10':
        return (
          <>
            <path
              d="M28 11l4 8.5 9 1-6.5 6 2 9.5-8.5-4.5L19.5 36l2-9.5L15 20.5l9-1z"
              fill={unlocked ? '#facc15' : '#cbd5e1'}
              stroke={ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <text
              x="28"
              y="28"
              textAnchor="middle"
              fontFamily="Rubik, sans-serif"
              fontWeight="900"
              fontSize="10"
              fill={unlocked ? '#78350f' : '#64748b'}
            >
              10
            </text>
          </>
        );
      case 'ach_precision_15':
        return (
          <>
            <circle cx="28" cy="27" r="11" fill="none" stroke={ink} strokeWidth="2.4" />
            <circle cx="28" cy="27" r="5.5" fill={unlocked ? '#38bdf8' : '#cbd5e1'} stroke={ink} strokeWidth="1.8" />
            <path d="M28 12v5M28 37v5M13 27h5M38 27h5" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
          </>
        );
      case 'ach_all_materials':
        return (
          <>
            <polygon points="28,12 40,19 40,33 28,40 16,33 16,19" fill={unlocked ? '#06b6d4' : '#cbd5e1'} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
            <polygon points="28,18 35,22 35,30 28,34 21,30 21,22" fill={unlocked ? '#a5f3fc' : '#e2e8f0'} />
          </>
        );
      case 'ach_all_traits':
        return (
          <>
            <path d="M18 35l4-18 6 7 6-7 4 18H18z" fill={unlocked ? '#c084fc' : '#cbd5e1'} stroke={ink} strokeWidth="1.9" strokeLinejoin="round" />
            <circle cx="28" cy="14" r="3" fill={unlocked ? '#facc15' : '#94a3b8'} />
          </>
        );
      case 'ach_all_objects':
        return (
          <>
            <polygon points="28,12 41,19 28,26 15,19" fill={unlocked ? '#f472b6' : '#cbd5e1'} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="41,19 41,33 28,40 28,26" fill={unlocked ? '#a855f7' : '#94a3b8'} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="15,19 28,26 28,40 15,33" fill={unlocked ? '#38bdf8' : '#cbd5e1'} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
          </>
        );
      case 'ach_world_half':
        return (
          <>
            <path d="M16 36l6-18 6 9 6-9 6 18H16z" fill={unlocked ? '#3b82f6' : '#cbd5e1'} stroke={ink} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M22 25h12" stroke={unlocked ? '#ffffff' : '#94a3b8'} strokeWidth="2.2" />
          </>
        );
      case 'ach_all_96':
        return (
          <>
            <path d="M13 35l4-16 7 7 4-13 4 13 7-7 4 16H13z" fill={unlocked ? '#facc15' : '#cbd5e1'} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="28" cy="28" r="2.6" fill={unlocked ? '#a855f7' : '#94a3b8'} />
          </>
        );
      case 'ach_patent_pro':
        return (
          <>
            <path d="M23 13h10v7l8 14a3.5 3.5 0 01-3 5H18a3.5 3.5 0 01-3-5l8-14v-7z" fill={unlocked ? '#a855f7' : '#cbd5e1'} stroke={ink} strokeWidth="1.9" strokeLinejoin="round" />
            <circle cx="25" cy="29" r="2" fill={unlocked ? '#fef08a' : '#e2e8f0'} />
            <circle cx="31" cy="33" r="2" fill={unlocked ? '#67e8f9' : '#e2e8f0'} />
          </>
        );
      case 'ach_speed_trio':
        return (
          <>
            <circle cx="28" cy="29" r="11" fill={unlocked ? '#fb923c' : '#cbd5e1'} stroke={ink} strokeWidth="2" />
            <path d="M28 29v-6.5M28 29l4.5 2.5M24 14h8" stroke={unlocked ? '#ffffff' : '#64748b'} strokeWidth="2.4" strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <path d="M18 16h20v8c0 6-4.5 10-10 10s-10-4-10-10v-8z" fill={unlocked ? '#10b981' : '#cbd5e1'} stroke={ink} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M28 34v5M21 39h14" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
      {/* Hexagonal Prestige Shield */}
      <polygon
        points="28,3 50,15 50,41 28,53 6,41 6,15"
        fill={bg}
        stroke={stroke}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {emblem()}
    </svg>
  );
}
