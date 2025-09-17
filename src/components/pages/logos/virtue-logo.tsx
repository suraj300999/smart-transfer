import type { SVGProps } from 'react';

export function VirtueLogo(props: SVGProps<SVGSVGElement>) {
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
        fontFamily="sans-serif"
        fontSize="24"
        fontWeight="bold"
        fill="hsl(var(--primary))"
      >
        VIRTUE
      </text>
      <text
        x="105"
        y="30"
        fontFamily="sans-serif"
        fontSize="24"
        fontWeight="normal"
        fill="hsl(var(--foreground))"
      >
        ANALYTICS
      </text>
    </svg>
  );
}
