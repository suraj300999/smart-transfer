import type { SVGProps } from 'react';

export function LyonLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 50"
      width="150"
      height="37.5"
      {...props}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@900&family=Roboto:wght@300&display=swap');
        `}
      </style>
      <text
        x="50%"
        y="25"
        dominantBaseline="middle"
        textAnchor="middle"
        fontFamily="'Merriweather', serif"
        fontSize="28"
        fontWeight="900"
        fill="hsl(var(--primary))"
        letterSpacing="0.1em"
      >
        LYON
      </text>
      <text
        x="50%"
        y="45"
        dominantBaseline="middle"
        textAnchor="middle"
        fontFamily="'Roboto', sans-serif"
        fontSize="12"
        fontWeight="300"
        fill="hsl(var(--foreground))"
        letterSpacing="0.3em"
      >
        COLLEGE
      </text>
    </svg>
  );
}
