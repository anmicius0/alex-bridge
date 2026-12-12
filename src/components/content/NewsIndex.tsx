import Link from 'next/link';
import {
  getEntryAttachments,
  getEntryDate,
  getEntryExcerpt,
  type CardEntry,
} from '@lib/content';
import { DateDisplay } from './DateDisplay';
import { getAttachmentMeta } from '@lib/attachments';
import { EmptyState } from './EmptyState';
import { Details } from '@components/govuk/Details';
import { Tag } from '@components/govuk/Tag';

/** GOV.UK attachment: descriptive link with file type and size. */
async function AttachmentMeta({ href }: { href: string }) {
  return <>{await getAttachmentMeta(href)}</>;
}

/** `Trumpfkontrolle-2027.pdf` becomes `Trumpfkontrolle 2027`. */
const getAttachmentTitle = (name: string) =>
  name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');

export function NewsIndex({
  title,
  sectionHeading,
  lede,
  entries,
  emptyText,
  emptyLink,
  archiveHeading,
  archiveEntries = [],
}: {
  title?: string;
  sectionHeading?: string;
  lede?: string;
  entries: CardEntry[];
  emptyText: string;
  emptyLink?: { href: string; label: string };
  archiveHeading?: string;
  archiveEntries?: CardEntry[];
}) {
  return (
    <>
      {title && <h1 className="govuk-heading-xl">{title}</h1>}
      {lede && <p className="govuk-body-l">{lede}</p>}

      {sectionHeading && (
        <h2 className="govuk-heading-m app-cards__heading--underline">
          {sectionHeading}
        </h2>
      )}

      {entries.length === 0 && (
        <EmptyState link={emptyLink}>{emptyText}</EmptyState>
      )}

      {entries.length > 0 && (
        <ul className="app-card-list">
          {entries.map((entry) => {
            const date = getEntryDate(entry);
            const excerpt = getEntryExcerpt(entry);
            const attachments = getEntryAttachments(entry);
            const href =
              entry.collection === 'file'
                ? undefined
                : `/${entry.collection}/${entry.id}`;
            const onlyAttachment =
              attachments?.length === 1 ? attachments[0] : undefined;

            return (
              <li className="app-card-list__item" key={entry.id}>
                <article className={href ? 'app-card-list__row' : undefined}>
                  <div className={href ? 'app-card-list__content' : undefined}>
                    {date && (
                      <p className="govuk-body-s govuk-!-margin-bottom-1">
                        <DateDisplay date={date} />
                      </p>
                    )}
                    <h3 className="govuk-heading-s app-cards__heading">
                      {href ? (
                        <Link href={href} className="govuk-link">
                          {entry.data.title}
                        </Link>
                      ) : onlyAttachment ? (
                        <a href={onlyAttachment.href} className="govuk-link">
                          {entry.data.title}
                        </a>
                      ) : (
                        entry.data.title
                      )}
                    </h3>
                    {onlyAttachment && (
                      <p className="govuk-body-s govuk-!-margin-bottom-1">
                        <AttachmentMeta href={onlyAttachment.href} />
                      </p>
                    )}
                    {excerpt && (
                      <p className="govuk-body app-card-list__description">
                        {excerpt.replace(/[.!?]+$/, '')}
                      </p>
                    )}
                  </div>
                  {attachments && attachments.length > 1 && (
                    <ul className="govuk-list govuk-list--bullet">
                      {attachments.map((attachment) => (
                        <li key={attachment.href}>
                          <a href={attachment.href} className="govuk-link">
                            {getAttachmentTitle(attachment.name)}
                          </a>{' '}
                          (<AttachmentMeta href={attachment.href} />)
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
      )}

      {archiveHeading && archiveEntries.length > 0 && (
        <section aria-label={archiveHeading}>
          <h2 className="govuk-heading-l govuk-!-margin-top-8">
            {archiveHeading}
          </h2>
          <Details summary={`${archiveHeading} anzeigen`}>
            <ul className="app-card-list">
              {archiveEntries.map((entry) => {
                const date = getEntryDate(entry);
                return (
                  <li className="app-card-list__item" key={entry.id}>
                    <div className="app-card-list__row">
                      <div className="app-card-list__content">
                        {date && (
                          <p className="govuk-body-s govuk-!-margin-bottom-1">
                            <DateDisplay date={date} />
                          </p>
                        )}
                        <h3 className="govuk-heading-s app-cards__heading">
                          <Link
                            className="govuk-link"
                            href={`/${entry.collection}/${entry.id}`}
                          >
                            {entry.data.title}
                          </Link>
                        </h3>
                        <Tag colour="grey">Abgeschlossen</Tag>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Details>
        </section>
      )}
    </>
  );
}
