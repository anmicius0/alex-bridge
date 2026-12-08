import type { ReactNode } from 'react';

export function InsetText({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`govuk-inset-text${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  );
}
