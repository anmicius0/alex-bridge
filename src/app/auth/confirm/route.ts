import type { EmailOtpType } from '@supabase/supabase-js';
import { redirect } from 'next/navigation';
import type { NextRequest } from 'next/server';
import { createClient } from '@lib/supabase/server';
import { safeNext } from '@lib/account';
import { setFlash } from '@lib/flash.server';

async function confirmed(type: string | null, next: string) {
  // Password recovery lands on the new-password form, not a welcome message.
  if (type !== 'recovery' && !next.startsWith('/konto/passwort-neu'))
    await setFlash('bestaetigt');
  redirect(next);
}

/**
 * The email templates link here directly (same domain as the sender, which
 * spam filters prefer) and pass the app's redirect as `redirect_to`, e.g.
 * `https://bridge-mit-alexander.de/auth/confirm?next=%2Fkonto`. Supabase
 * falls back to the Site URL when no redirect was given.
 */
function parseRedirect(value: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return { origin: url.origin, next: url.searchParams.get('next') };
  } catch {
    return null;
  }
}

const OTP_TYPES: readonly EmailOtpType[] = [
  'email',
  'signup',
  'recovery',
  'invite',
  'magiclink',
  'email_change',
];
const otpType = (value: string | null) =>
  OTP_TYPES.find((type) => type === value) ?? null;

const isLocalhost = (origin: string) =>
  /^http:\/\/localhost(:\d+)?$/.test(origin);

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const tokenHash = searchParams.get('token_hash');
  const type = otpType(searchParams.get('type'));
  const redirectTo = parseRedirect(searchParams.get('redirect_to'));
  const fallback = type === 'recovery' ? '/konto/passwort-neu' : '/konto';
  const next = safeNext(searchParams.get('next') ?? redirectTo?.next, fallback);

  // Sign-ups from local development: hand the token to the dev server so the
  // session is created there, not on production. Only localhost is trusted.
  if (tokenHash && type && redirectTo && redirectTo.origin !== origin) {
    if (isLocalhost(redirectTo.origin)) {
      const target = new URL('/auth/confirm', redirectTo.origin);
      target.search = new URLSearchParams({
        token_hash: tokenHash,
        type,
        next,
      }).toString();
      redirect(target.toString());
    }
  }

  const code = searchParams.get('code');

  if (tokenHash && type) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });
    if (!error) await confirmed(type, next);
  } else if (code) {
    // Old emails ({{ .ConfirmationURL }}) redirect here with a PKCE code.
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) await confirmed(type, next);
  }
  redirect('/konto/anmelden?fehler=1');
}
