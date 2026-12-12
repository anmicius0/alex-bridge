import { formatDate, type DateStyle } from '@lib/format';

export function DateDisplay({
  date,
  style = 'long',
}: {
  date: Date | string;
  style?: DateStyle;
}) {
  return (
    <time dateTime={new Date(date).toISOString().slice(0, 10)}>
      {formatDate(date, style)}
    </time>
  );
}
