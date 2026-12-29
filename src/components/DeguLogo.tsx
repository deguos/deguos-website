interface DeguLogoProps {
  className?: string;
}

export function DeguLogo({ className = 'w-7 h-7' }: DeguLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="degu-logo-grad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="degu-logo-hi" x1="18" y1="14" x2="46" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#93C5FD" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill="#0B0F17"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="2"
      />
      <path
        d="M19 16H33C42.941 16 50 22.82 50 32C50 41.18 42.941 48 33 48H19V16Z"
        stroke="url(#degu-logo-grad)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M27 24H33.5C38.47 24 42 27.4 42 32C42 36.6 38.47 40 33.5 40H27V24Z"
        fill="url(#degu-logo-hi)"
      />
      <path
        d="M14 23L22 32L14 41"
        stroke="#60A5FA"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
