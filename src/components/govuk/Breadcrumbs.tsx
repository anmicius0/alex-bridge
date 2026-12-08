import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  inverse = false,
}: {
  items: BreadcrumbItem[];
  inverse?: boolean;
}) {
  return (
    <nav
      className={`govuk-breadcrumbs govuk-breadcrumbs--collapse-on-mobile govuk-!-display-none-print${inverse ? ' govuk-breadcrumbs--inverse' : ''}`}
      aria-label="Brotkrümelnavigation"
    >
      <ol className="govuk-breadcrumbs__list">
        {items.map((item, idx) => (
          <li
            key={`${item.label}-${idx}`}
            className="govuk-breadcrumbs__list-item"
            aria-current={!item.href ? 'page' : undefined}
          >
            {item.href ? (
              <Link className="govuk-breadcrumbs__link" href={item.href}>
                {item.label}
              </Link>
            ) : (
              item.label
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
