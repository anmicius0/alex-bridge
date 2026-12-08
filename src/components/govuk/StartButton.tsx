import Link from 'next/link';

export function StartButton({
  href,
  label,
  inverse = false,
}: {
  href: string;
  label: string;
  inverse?: boolean;
}) {
  return (
    <Link
      href={href}
      role="button"
      draggable={false}
      className={`govuk-button govuk-button--start${inverse ? ' govuk-button--inverse' : ''}`}
      data-module="govuk-button"
    >
      {label}
      <svg
        className="govuk-button__start-icon"
        xmlns="http://www.w3.org/2000/svg"
        width="17.5"
        height="19"
        viewBox="0 0 33 40"
        aria-hidden="true"
        focusable="false"
      >
        <path fill="currentColor" d="M0 0h13l20 20-20 20H0l20-20z" />
      </svg>
    </Link>
  );
}
