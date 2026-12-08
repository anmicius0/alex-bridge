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
  sidebar,
  children,
}: {
  width?: 'two-thirds' | 'full';
  breadcrumbs?: BreadcrumbItem[];
  backHref?: string;
  backLabel?: string;
  headerBand?: PageHeaderBand;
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
      </main>
    </div>
  );
}
