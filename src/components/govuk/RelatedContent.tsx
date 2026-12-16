import { Suits } from '@components/content/Suits';
import Link from 'next/link';
import { useId } from 'react';

export interface RelatedLink {
  label: string;
  href: string;
}

export interface RelatedSection {
  title: string;
  links: RelatedLink[];
}

export function RelatedContent({
  title = 'Verwandte Inhalte',
  links,
  sections = [],
}: {
  title?: string;
  links: RelatedLink[];
  sections?: RelatedSection[];
}) {
  const idPrefix = `related-content-${useId().replaceAll(':', '')}`;

  return (
    <aside className="app-related-items" aria-labelledby={`${idPrefix}-title`}>
      <h2 className="govuk-heading-s" id={`${idPrefix}-title`}>
        {title}
      </h2>
      <nav aria-labelledby={`${idPrefix}-title`}>
        <ul className="govuk-list">
          {links.map((item) => (
            <li className="govuk-!-margin-bottom-3" key={item.href}>
              <Link href={item.href} className="govuk-link">
                <Suits text={item.label} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {sections.map((section) => {
        const sectionId = `${idPrefix}-${section.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;

        return (
          <section key={section.title} className="app-related-items__section">
            <h3
              className="govuk-heading-s govuk-!-margin-bottom-2"
              id={sectionId}
            >
              {section.title}
            </h3>
            <nav aria-labelledby={sectionId}>
              <ul className="govuk-list">
                {section.links.map((item) => (
                  <li className="govuk-!-margin-bottom-3" key={item.href}>
                    <Link href={item.href} className="govuk-link">
                      <Suits text={item.label} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </section>
        );
      })}
    </aside>
  );
}
