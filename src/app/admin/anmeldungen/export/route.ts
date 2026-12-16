import { listRegistrations, listUsers, requireAdmin } from '@lib/admin';

export const dynamic = 'force-dynamic';

// Semicolon-separated with a BOM so German Excel opens it as UTF-8 columns.
// Leading = + - @ are prefixed with ' to stop spreadsheet formula injection.
const cell = (value: string | number | null | undefined) => {
  let text = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(text) && !/^\+\d[\d ]*$/.test(text))
    text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
};

export async function GET() {
  const { supabase } = await requireAdmin('/admin/anmeldungen');
  const [users, registrations] = await Promise.all([
    listUsers(supabase),
    listRegistrations(supabase),
  ]);
  const people = new Map(users.map((user) => [user.id, user]));
  const rows = [
    ['Veranstaltung', 'Kennung', 'Name', 'E-Mail', 'Telefon', 'Angemeldet am'],
    ...registrations
      .toSorted(
        (a, b) =>
          a.event_title.localeCompare(b.event_title, 'de') ||
          a.created_at.localeCompare(b.created_at)
      )
      .map((row) => {
        const person = people.get(row.user_id);
        return [
          row.event_title,
          row.event_slug,
          person?.full_name,
          person?.email,
          person?.phone,
          row.created_at,
        ];
      }),
  ];
  const body = '﻿' + rows.map((r) => r.map(cell).join(';')).join('\r\n');
  return new Response(body, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="anmeldungen.csv"',
      'Cache-Control': 'private, no-store',
    },
  });
}
