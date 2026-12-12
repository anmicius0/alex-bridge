import type { ReactNode } from 'react';
import {
  Breadcrumbs,
  type BreadcrumbItem,
} from '@components/govuk/Breadcrumbs';
import { BackLink } from '@components/govuk/BackLink';

export interface PageHeaderBand {
  title: string;
  description?: string;
}

export function PageShell({
  width = 'two-thirds',
  breadcrumbs,
  backHref,
  backLabel,
  headerBand,
  title,
  lead,
  meta,
  sidebar,
  children,
}: {
  width?: 'two-thirds' | 'full';
  breadcrumbs?: BreadcrumbItem[];
  backHref?: string;
  backLabel?: string;
  headerBand?: PageHeaderBand;
  /** Content-page template: H1 row, then content and sidebar side by side. */
  title?: string;
  /** First paragraph under the title, plain body text. */
  lead?: string;
  /** Semantic extras between the title and the content, e.g. a date. */
  meta?: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
}) {
  if (headerBand) {
    return (
      <>
        {breadcrumbs && (
          <div className="app-breadcrumb-band">
            <div className="govuk-width-container">
              <div className="govuk-grid-row">
                <div className="govuk-grid-column-full">
                  <Breadcrumbs items={breadcrumbs} />
                </div>
              </div>
            </div>
          </div>
        )}
        <main
          className="govuk-main-wrapper govuk-!-padding-top-0"
          id="main-content"
          tabIndex={-1}
        >
          <div className="app-page-header govuk-!-margin-bottom-9">
            <div className="govuk-width-container">
              {!breadcrumbs && backHref && (
                <BackLink href={backHref} label={backLabel} />
              )}
              <div className="govuk-grid-row">
                <div className="govuk-grid-column-two-thirds">
                  <h1 className="govuk-heading-xl">{headerBand.title}</h1>
                  {headerBand.description && (
                    <p className="govuk-body-l">{headerBand.description}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="govuk-width-container">
            {width === 'two-thirds' ? (
              <div className="govuk-grid-row">
                <div className="govuk-grid-column-two-thirds">{children}</div>
                {sidebar && (
                  <div className="govuk-grid-column-one-third">{sidebar}</div>
                )}
              </div>
            ) : (
              children
            )}
          </div>
        </main>
      </>
    );
  }

  const isStandalone = !breadcrumbs && !backHref;
  const isContentPage = title !== undefined && width === 'two-thirds';

  return (
    <div className="govuk-width-container">
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      {!breadcrumbs && backHref && (
        <BackLink href={backHref} label={backLabel} />
      )}
      <main
        className={`govuk-main-wrapper${isStandalone ? ' govuk-main-wrapper--l' : ''}`}
        id="main-content"
        tabIndex={-1}
      >
        {/* Forms portal their error summary here, above the H1 */}
        <div id="error-summary-slot" />
        {isContentPage && (
          <div className="govuk-grid-row">
            <div className="govuk-grid-column-two-thirds">
              <h1 className="govuk-heading-xl govuk-!-margin-bottom-6 app-content-title">
                {title}
              </h1>
              {meta}
            </div>
          </div>
        )}
        {width === 'two-thirds' ? (
          <div className="govuk-grid-row">
            <div className="govuk-grid-column-two-thirds">
              {isContentPage && lead && <p className="govuk-body">{lead}</p>}
              {children}
            </div>
            {sidebar && (
              <div className="govuk-grid-column-one-third">{sidebar}</div>
            )}
          </div>
        ) : (
          children
        )}
      </main>
    </div>
  );
}
