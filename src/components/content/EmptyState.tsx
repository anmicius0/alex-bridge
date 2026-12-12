import Link from 'next/link';

/** Says what is missing and, where useful, where to go next. Plain body text. */
export function EmptyState({
  children,
  link,
}: {
  children: string;
  link?: { href: string; label: string };
}) {
  return (
    <>
      <p className="govuk-body">{children}</p>
      {link && (
        <p className="govuk-body">
          <Link className="govuk-link" href={link.href}>
            {link.label}
          </Link>
        </p>
      )}
    </>
  );
}
