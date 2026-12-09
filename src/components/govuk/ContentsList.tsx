import Link from 'next/link';

export interface ContentsListItem {
  label: string;
  /** Omit for the current part: it renders as plain text, not a link. */
  href?: string;
}

/**
 * Table of contents in the GOV.UK guide style: a small `Inhalt` label above
 * a dashed list. The current part is plain text; every other part is a link.
 */
export function ContentsList({
  title = 'Inhalt',
  label = 'Inhalt dieser Seite',
  items,
}: {
  title?: string;
  /** Accessible name of the navigation landmark. */
  label?: string;
  items: ContentsListItem[];
}) {
  return (
    <nav
      className="app-contents-list govuk-!-margin-bottom-8"
      aria-label={label}
    >
      <h2 className="app-contents-list__title">{title}</h2>
      <ul className="app-contents-list__list">
        {items.map((item) => (
          <li className="app-contents-list__item" key={item.label}>
            <span className="app-contents-list__dash" aria-hidden="true" />
            {item.href ? (
              <Link className="govuk-link" href={item.href}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="true">{item.label}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
