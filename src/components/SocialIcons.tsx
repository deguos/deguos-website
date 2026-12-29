import { useId } from 'react';

interface SocialIconProps {
  className?: string;
}

export function SocioonIcon({ className = 'h-10 w-10' }: SocialIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <circle cx="256" cy="256" r="218" fill="#1D84F6" />
      <path
        d="M 146 286 A 118 118 0 0 0 366 286"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="36"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AsaniIcon({ className = 'h-10 w-10' }: SocialIconProps) {
  const gradId = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#13B8A6" />
          <stop offset="50%" stopColor="#0A8CE6" />
          <stop offset="100%" stopColor="#056BE8" />
        </linearGradient>
      </defs>
      <circle cx="256" cy="256" r="250" fill={`url(#${gradId})`} />
      <path
        d="M 162 175
           C 168 128, 202 100, 244 100
           L 244 128
           C 278 128, 312 102, 328 62
           C 328 118, 286 158, 228 160
           L 232 130
           C 202 132, 180 148, 162 175 Z"
        fill="#FFFFFF"
      />
      <path
        d="M 222 178
           C 272 206, 312 276, 290 388
           L 319 401
           L 308 432
           L 275 416
           L 284 385
           C 298 292, 266 236, 216 212 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-10 w-10' }: SocialIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"
        fill="#0866FF"
      />
      <path
        d="M355.53 327.69l11-71.69h-68.78v-46.55c0-19.61 9.61-38.73 40.41-38.73h31.28v-61s-28.38-4.84-55.52-4.84c-56.67 0-93.67 34.33-93.67 96.48V256h-63v71.69h63V501c12.63 1.98 25.56 3 38.75 3s26.12-1.02 38.75-3V327.69h57.78z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function YouTubeIcon({ className = 'h-10 w-10' }: SocialIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M491.3 151.8c-5.6-21.1-22.2-37.7-43.3-43.3C409.8 98 256 98 256 98s-153.8 0-192 10.5c-21.1 5.6-37.7 22.2-43.3 43.3C10.2 190 10.2 256 10.2 256s0 66 10.5 104.2c5.6 21.1 22.2 37.7 43.3 43.3C102.2 414 256 414 256 414s153.8 0 192-10.5c21.1-5.6 37.7-22.2 43.3-43.3 10.5-38.2 10.5-104.2 10.5-104.2s0-66-10.5-104.2z"
        fill="#FF0033"
      />
      <polygon points="206,323 334,256 206,189" fill="#FFFFFF" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-10 w-10' }: SocialIconProps) {
  const glowId = useId();
  const blueId = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glowId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
        <radialGradient id={blueId} cx="10%" cy="10%" r="80%">
          <stop offset="0%" stopColor="#285AEB" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#285AEB" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="13" ry="13" fill={`url(#${glowId})`} />
      <rect x="4" y="4" width="56" height="56" rx="13" ry="13" fill={`url(#${blueId})`} />
      <rect
        x="13"
        y="13"
        width="38"
        height="38"
        rx="10"
        ry="10"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.6"
      />
      <circle
        cx="32"
        cy="32"
        r="8.8"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.6"
      />
      <circle cx="42.5" cy="21.5" r="2.3" fill="#ffffff" />
    </svg>
  );
}

export function ElementIcon({ className = 'h-10 w-10' }: SocialIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <circle cx="256" cy="256" r="256" fill="#10B47C" />
      <g fill="none" stroke="#FFFFFF" strokeWidth="38" strokeLinecap="round">
        <path d="M 228 118 A 112 112 0 0 1 338 228" />
        <path d="M 394 228 A 112 112 0 0 1 284 338" />
        <path d="M 284 394 A 112 112 0 0 1 174 284" />
        <path d="M 118 284 A 112 112 0 0 1 228 174" />
      </g>
    </svg>
  );
}
