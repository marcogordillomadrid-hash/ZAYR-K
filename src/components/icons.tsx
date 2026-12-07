import type { SVGProps } from 'react';

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.3,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
};

export const SearchIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width="20" height="20" {...props}>
    <circle cx="11" cy="11" r="6.25" />
    <path d="m15.6 15.6 3.9 3.9" />
  </svg>
);

export const UserIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width="20" height="20" {...props}>
    <circle cx="12" cy="8.4" r="3.6" />
    <path d="M4.9 20.2c.9-3.5 3.7-5.4 7.1-5.4s6.2 1.9 7.1 5.4" />
  </svg>
);

export const BagIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width="20" height="20" {...props}>
    <path d="M5.2 7.6h13.6l-.9 12.1H6.1z" />
    <path d="M9 7.6V6a3 3 0 0 1 6 0v1.6" />
  </svg>
);

export const MenuIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width="22" height="22" {...props}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const CloseIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width="18" height="18" {...props}>
    <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />
  </svg>
);

export const ArrowIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width="16" height="16" {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const TruckIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width="22" height="22" {...props}>
    <path d="M2.5 6.5h10.5v9.5H2.5z" />
    <path d="M13 10h4l3.5 3.2v2.8H13z" />
    <circle cx="6.5" cy="18" r="1.8" />
    <circle cx="17" cy="18" r="1.8" />
  </svg>
);

export const ShieldIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width="22" height="22" {...props}>
    <path d="M12 3.2 19 6v6.1c0 4.3-2.9 7.3-7 8.7-4.1-1.4-7-4.4-7-8.7V6z" />
    <path d="m8.8 11.9 2.3 2.3 4.2-4.4" />
  </svg>
);

export const HeadsetIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width="22" height="22" {...props}>
    <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
    <path d="M4.5 13.2h2.2v5.1H4.5zM17.3 13.2h2.2v5.1h-2.2z" />
    <path d="M19.5 18.3c0 1.9-1.6 3.2-3.6 3.2h-2.2" />
  </svg>
);

export const ReturnIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} width="22" height="22" {...props}>
    <path d="M4 10.5h11.2a4.3 4.3 0 0 1 0 8.6H9" />
    <path d="m7.8 6.4-3.9 4.1 3.9 4.1" />
  </svg>
);

export const iconMap = {
  truck: TruckIcon,
  shield: ShieldIcon,
  headset: HeadsetIcon,
  return: ReturnIcon,
} as const;
