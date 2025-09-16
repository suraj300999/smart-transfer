import type { SVGProps } from 'react';

export function LyonLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 40"
      width="200"
      height="40"
      {...props}
    >
      <text
        x="10"
        y="30"
        fontFamily="serif"
        fontSize="30"
        fontWeight="bold"
        fill="hsl(var(--primary))"
      >
        LYON
      </text>
      <text
        x="110"
        y="30"
        fontFamily="sans-serif"
        fontSize="20"
        fontWeight="lighter"
        fill="hsl(var(--foreground))"
      >
        COLLEGE
      </text>
    </svg>
  );
}
