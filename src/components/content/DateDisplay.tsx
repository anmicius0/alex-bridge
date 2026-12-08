export function DateDisplay({ date, className = '' }: { date: Date | string; className?: string }) {
  const parsed = new Date(date);
  const isValid = !Number.isNaN(parsed.valueOf());
  const formattedDate = isValid ? parsed.toLocaleDateString('de-DE', { year: 'numeric', month: 'long', day: 'numeric' }) : String(date);
  const isoDate = isValid ? parsed.toISOString().split('T')[0] : undefined;
  return <time dateTime={isoDate} className={className}>{formattedDate}</time>;
}
