export const MobiMarketLogo = ({ size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
    <defs>
      <linearGradient id="lg1" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6C63FF"/>
        <stop offset="1" stopColor="#00C8FF"/>
      </linearGradient>
    </defs>
    <rect width="44" height="44" rx="13" fill="url(#lg1)"/>
    <rect x="14" y="10" width="16" height="24" rx="3.5" stroke="white" strokeWidth="1.8" fill="none"/>
    <rect x="17" y="30" width="10" height="2" rx="1" fill="white"/>
    <rect x="19" y="13" width="6" height="1.5" rx="0.75" fill="white"/>
    <circle cx="22" cy="12.5" r="0.8" fill="white"/>
    <path d="M19 19h6M19 22h4" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

export const SunIcon = ({ size = 20, color = "#FFD000" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="4" fill={color}/>
    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
      stroke={color} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const MoonIcon = ({ size = 20, color = "#8B9FD4" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill={color} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const BuyerIllustration = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="28" r="16" fill="#6C63FF" opacity="0.9"/>
    <ellipse cx="50" cy="58" rx="18" ry="14" fill="#6C63FF" opacity="0.7"/>
    <rect x="34" y="52" width="32" height="28" rx="8" fill="#6C63FF" opacity="0.65"/>
    <rect x="56" y="55" width="22" height="28" rx="6" fill="#9B8FFF"/>
    <path d="M60 55 C60 49 74 49 74 55" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M62 66h10M62 71h7" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M66 52 C72 48 78 54 74 58" stroke="#6C63FF" strokeWidth="4" strokeLinecap="round" fill="none"/>
  </svg>
);

export const SellerIllustration = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="28" r="16" fill="#00C9A7" opacity="0.9"/>
    <rect x="32" y="52" width="36" height="28" rx="8" fill="#00C9A7" opacity="0.65"/>
    <rect x="56" y="44" width="20" height="34" rx="5" fill="#00C9A7"/>
    <rect x="59" y="48" width="14" height="22" rx="3" fill="#00EEBB" opacity="0.5"/>
    <rect x="62" y="73" width="8" height="2" rx="1" fill="white"/>
    <circle cx="66" cy="30" r="8" fill="#00D4FF" opacity="0.8"/>
    <text x="62" y="34" fontSize="11" fill="white" fontWeight="bold">$</text>
    <path d="M55 55 C50 48 44 50 44 56" stroke="#00C9A7" strokeWidth="4" strokeLinecap="round" fill="none"/>
  </svg>
);

export const PhoneMock = ({ brandColor = "#6C63FF", accent = "#fff", label = "" }) => (
  <svg viewBox="0 0 70 130" width="70" height="130" fill="none">
    <defs>
      <linearGradient id={`pmg${label}`} x1="0" y1="0" x2="70" y2="130" gradientUnits="userSpaceOnUse">
        <stop stopColor={brandColor} stopOpacity="0.9"/>
        <stop offset="1" stopColor={brandColor} stopOpacity="0.5"/>
      </linearGradient>
      <linearGradient id={`scg${label}`} x1="0" y1="0" x2="60" y2="110" gradientUnits="userSpaceOnUse">
        <stop stopColor={accent} stopOpacity="0.15"/>
        <stop offset="1" stopColor={brandColor} stopOpacity="0.05"/>
      </linearGradient>
    </defs>
    <rect x="3" y="2" width="64" height="126" rx="11" fill={`url(#pmg${label})`}/>
    <rect x="7" y="7" width="56" height="100" rx="7" fill={`url(#scg${label})`} stroke="white" strokeWidth="0.5" strokeOpacity="0.2"/>
    <rect x="22" y="3" width="26" height="5" rx="2.5" fill={brandColor}/>
    <rect x="26" y="4" width="4" height="3" rx="1.5" fill="white" opacity="0.3"/>
    <rect x="14" y="22" width="42" height="3" rx="1.5" fill="white" opacity="0.35"/>
    <rect x="14" y="30" width="28" height="2" rx="1" fill="white" opacity="0.2"/>
    <rect x="14" y="40" width="42" height="32" rx="6" fill="white" opacity="0.08"/>
    <rect x="14" y="78" width="20" height="2" rx="1" fill="white" opacity="0.2"/>
    <rect x="14" y="84" width="30" height="2" rx="1" fill="white" opacity="0.15"/>
    <rect x="14" y="90" width="18" height="2" rx="1" fill="white" opacity="0.15"/>
    <rect x="24" y="112" width="22" height="3" rx="1.5" fill="white" opacity="0.4"/>
    <rect x="0" y="30" width="2" height="10" rx="1" fill="white" opacity="0.2"/>
    <rect x="0" y="44" width="2" height="10" rx="1" fill="white" opacity="0.2"/>
    <rect x="68" y="36" width="2" height="14" rx="1" fill="white" opacity="0.2"/>
  </svg>
);
