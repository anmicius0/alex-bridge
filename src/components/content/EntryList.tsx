import Link from 'next/link';
import type { ReactNode } from 'react';
import { InsetText } from '@components/govuk/InsetText';

export interface EntryListItem {
  title: string;
  href?: string;
  datetime?: string;
  timeLabel?: string;
  kicker?: string;
}

export function EntryList({
  items,
  emptyTitle,
  emptyText,
  actions,
}: {
  items: EntryListItem[];
  emptyTitle: string;
  emptyText?: string;
  actions?: ReactNode;
}) {
  if (!items.length) {
    return (
      <InsetText>
        <h2 className="govuk-heading-m">{emptyTitle}</h2>
        {emptyText && <p className="govuk-body">{emptyText}</p>}
        {actions}
      </InsetText>
    );
  }

  return (
    <table className="govuk-table">
      <thead className="govuk-table__head">
        <tr className="govuk-table__row">
          <th
            scope="col"
            className="govuk-table__header govuk-!-width-one-third"
          >
            Datum
          </th>
          <th scope="col" className="govuk-table__header">
            Eintrag
          </th>
        </tr>
      </thead>
      <tbody className="govuk-table__body">
        {items.map((item) => (
          <tr key={`${item.href}-${item.title}`} className="govuk-table__row">
            <td className="govuk-table__cell">
              {item.timeLabel ? (
                <time dateTime={item.datetime}>{item.timeLabel}</time>
              ) : (
                '—'
              )}
            </td>
            <td className="govuk-table__cell">
              {item.kicker && (
                <span className="govuk-caption-m">{item.kicker}</span>
              )}
              {item.href ? (
                <Link href={item.href} className="govuk-link">
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
