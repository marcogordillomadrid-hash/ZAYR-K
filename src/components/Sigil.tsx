import type { SVGProps } from 'react';

/** The ZK sigil: a geometric monogram used as the brand's graphic device. */
export default function Sigil(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M5 11h11L5 29h11" />
      <path d="M25 9v22" />
      <path d="M35 9l-10 11 10 11" />
    </svg>
  );
}
