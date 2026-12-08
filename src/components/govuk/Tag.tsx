import type { ReactNode } from 'react';

export type TagColour =
  | 'default'
  | 'grey'
  | 'green'
  | 'teal'
  | 'blue'
  | 'purple'
  | 'magenta'
  | 'red'
  | 'orange'
  | 'yellow';

export function Tag({
  colour = 'default',
  className = '',
  children,
}: {
  colour?: TagColour;
  className?: string;
  children: ReactNode;
}) {
  const colourClass = colour === 'default' ? '' : ` govuk-tag--${colour}`;

  return (
    <strong
      className={`govuk-tag${colourClass}${className ? ` ${className}` : ''}`}
    >
      {children}
    </strong>
  );
}
