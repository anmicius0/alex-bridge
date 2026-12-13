import { getUser, createClient } from '@lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getUser();
  if (!user) return new Response('Nicht angemeldet', { status: 401 });

  const supabase = await createClient();
  const [profile, registrations] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
    supabase.from('registrations').select('*').eq('user_id', user.id),
  ]);

  const body = JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      email: user.email,
      profile: profile.data,
      registrations: registrations.data ?? [],
    },
    null,
    2
  );
  return new Response(body, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': 'attachment; filename="meine-daten.json"',
      'Cache-Control': 'private, no-store',
    },
  });
}
