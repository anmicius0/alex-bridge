import Link from 'next/link';
import type { ReactNode } from 'react';

export function ActionLink({
  href,
  children,
  large = false,
}: {
  href: string;
  children: ReactNode;
  large?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`govuk-link app-action-link${large ? ' app-action-link--large' : ''}`}
    >
      <svg
        className="app-action-link__icon"
        xmlns="http://www.w3.org/2000/svg"
        width="27"
        height="27"
        viewBox="0 0 27 27"
        aria-hidden="true"
        focusable="false"
      >
        <circle
          cx="13.5"
          cy="13.5"
          r="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M7 13.5h12m-5-5 5 5-5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      <span className="app-action-link__text">{children}</span>
    </Link>
  );
}
