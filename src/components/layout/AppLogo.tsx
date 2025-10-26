import type { SVGProps } from 'react';

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 5.5C15.3137 5.5 18 8.18629 18 11.5C18 14.8137 15.3137 17.5 12 17.5C8.68629 17.5 6 14.8137 6 11.5C6 8.18629 8.68629 5.5 12 5.5Z" stroke="hsl(var(--primary))" strokeWidth="2" />
      <path d="M12 17.5V20.5" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 3.5L7.5 2" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
      <path d="M15 3.5L16.5 2" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
