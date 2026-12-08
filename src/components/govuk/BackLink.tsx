import Link from 'next/link';

export function BackLink({
  href,
  label = 'Zurück',
}: {
  href: string;
  label?: string;
}) {
  return (
    <Link href={href} className="govuk-back-link">
      {label}
    </Link>
  );
}
