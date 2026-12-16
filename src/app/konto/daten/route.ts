import { getUser, createClient } from '@lib/supabase/server';
import { createSupabaseRegistrations } from '@lib/registrations.server';
import { createSupabaseQuizAnswers } from '@lib/quiz-progress.server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getUser();
  if (!user) return new Response('Nicht angemeldet', { status: 401 });

  const supabase = await createClient();
  const [profile, registrations, quizAnswers] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
    createSupabaseRegistrations(supabase)
      .exportForUser(user.id)
      .then(
        (rows) => ({ rows }),
        () => null
      ),
    createSupabaseQuizAnswers(supabase)
      .exportForUser(user.id)
      .then(
        (rows) => ({ rows }),
        () => null
      ),
  ]);
  if (profile.error || !registrations || !quizAnswers)
    return new Response('Der Export ist fehlgeschlagen', { status: 500 });

  const body = JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      email: user.email,
      profile: profile.data,
      registrations: registrations.rows,
      quizAnswers: quizAnswers.rows,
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
