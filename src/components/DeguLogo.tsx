import { useId } from 'react';

interface DeguLogoProps {
  className?: string;
}

export function DeguLogo({ className = 'w-9 h-9' }: DeguLogoProps) {
  const uid = useId();
  const outerId = `${uid}-outer-facet`;
  const innerId = `${uid}-inner-facet`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 1000"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <polygon
          id={outerId}
          points="-145.90,-260.64 -43.46,-299.71 43.46,-299.71 128.52,-151.27 114.84,-78.03 92.38,-141.50 20.12,-260.16"
        />
        <polygon
          id={innerId}
          points="-145.90,-260.64 20.12,-260.16 92.38,-141.50 114.84,-78.03 65.04,-123.93 0.00,-220.61"
        />
      </defs>
      <g transform="translate(500, 500)">
        <g>
          <use href={`#${outerId}`} fill="#1D62DD" />
          <use href={`#${innerId}`} fill="#164EBB" />
        </g>
        <g transform="rotate(45)">
          <use href={`#${outerId}`} fill="#17B6ED" />
          <use href={`#${innerId}`} fill="#1297D3" />
        </g>
        <g transform="rotate(90)">
          <use href={`#${outerId}`} fill="#36D6C7" />
          <use href={`#${innerId}`} fill="#2BB9B2" />
        </g>
        <g transform="rotate(135)">
          <use href={`#${outerId}`} fill="#2EC97E" />
          <use href={`#${innerId}`} fill="#28AA6D" />
        </g>
        <g transform="rotate(180)">
          <use href={`#${outerId}`} fill="#9CD85E" />
          <use href={`#${innerId}`} fill="#84BE4F" />
        </g>
        <g transform="rotate(225)">
          <use href={`#${outerId}`} fill="#FCC94E" />
          <use href={`#${innerId}`} fill="#F3AE3E" />
        </g>
        <g transform="rotate(270)">
          <use href={`#${outerId}`} fill="#FC825F" />
          <use href={`#${innerId}`} fill="#EF6351" />
        </g>
        <g transform="rotate(315)">
          <use href={`#${outerId}`} fill="#E42A6F" />
          <use href={`#${innerId}`} fill="#C91A5E" />
        </g>
      </g>
    </svg>
  );
}
