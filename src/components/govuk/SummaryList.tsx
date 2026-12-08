import type { ReactNode } from 'react';
import Link from 'next/link';

export interface SummaryListRow {
  key: string;
  value: ReactNode;
  action?: {
    href: string;
    label: string;
    visuallyHiddenText?: string;
  };
}

export function SummaryList({
  rows,
  noBorder = false,
}: {
  rows: SummaryListRow[];
  noBorder?: boolean;
}) {
  const hasAnyAction = rows.some((row) => Boolean(row.action));

  return (
    <dl
      className={`govuk-summary-list${noBorder ? ' govuk-summary-list--no-border' : ''}`}
    >
      {rows.map((row) => (
        <div
          key={row.key}
          className={`govuk-summary-list__row${
            hasAnyAction && !row.action
              ? ' govuk-summary-list__row--no-actions'
              : ''
          }`}
        >
          <dt className="govuk-summary-list__key">{row.key}</dt>
          <dd className="govuk-summary-list__value">{row.value}</dd>
          {row.action && (
            <dd className="govuk-summary-list__actions">
              <Link className="govuk-link" href={row.action.href}>
                {row.action.label}
                {row.action.visuallyHiddenText && (
                  <span className="govuk-visually-hidden">
                    {' '}
                    {row.action.visuallyHiddenText}
                  </span>
                )}
              </Link>
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}

export function SummaryCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: { href: string; label: string; visuallyHiddenText?: string };
  children: ReactNode;
}) {
  return (
    <div className="govuk-summary-card">
      <div className="govuk-summary-card__title-wrapper">
        <h2 className="govuk-summary-card__title">{title}</h2>
        {action && (
          <ul className="govuk-summary-card__actions">
            <li className="govuk-summary-card__action">
              <Link className="govuk-link" href={action.href}>
                {action.label}
                {action.visuallyHiddenText && (
                  <span className="govuk-visually-hidden">
                    {' '}
                    {action.visuallyHiddenText}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        )}
      </div>
      <div className="govuk-summary-card__content">{children}</div>
    </div>
  );
}
