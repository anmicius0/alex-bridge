import type { Ref } from 'react';

export interface ErrorSummaryItem {
  href: string;
  text: string;
}

export function ErrorSummary({
  title = 'Es liegt ein Problem vor',
  errors,
  summaryRef,
}: {
  title?: string;
  errors: ErrorSummaryItem[];
  summaryRef?: Ref<HTMLDivElement>;
}) {
  if (errors.length === 0) return null;

  return (
    <div
      ref={summaryRef}
      tabIndex={-1}
      className="govuk-error-summary"
      data-module="govuk-error-summary"
    >
      <div role="alert">
        <h2 className="govuk-error-summary__title">{title}</h2>
        <div className="govuk-error-summary__body">
          <ul className="govuk-list govuk-error-summary__list">
            {errors.map((error) => (
              <li key={error.href}>
                <a href={error.href}>{error.text}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
