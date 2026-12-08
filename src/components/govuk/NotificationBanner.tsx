import type { ReactNode } from 'react';

export function NotificationBanner({
  id = 'govuk-notification-banner-title',
  title = 'Hinweis',
  variant = 'default',
  children,
}: {
  id?: string;
  title?: string;
  variant?: 'default' | 'success';
  children: ReactNode;
}) {
  const isSuccess = variant === 'success';

  return (
    <div
      className={`govuk-notification-banner${
        isSuccess ? ' govuk-notification-banner--success' : ''
      }`}
      role={isSuccess ? 'alert' : 'region'}
      aria-labelledby={id}
      data-module="govuk-notification-banner"
    >
      <div className="govuk-notification-banner__header">
        <h2 className="govuk-notification-banner__title" id={id}>
          {title}
        </h2>
      </div>
      <div className="govuk-notification-banner__content">{children}</div>
    </div>
  );
}
