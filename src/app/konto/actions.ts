'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient, getUser } from '@lib/supabase/server';
import { loginHref, safeNext, type FormState } from '@lib/account';
import {
  cancelRegistration as cancelRegistrationFor,
  registerForEvent as registerFor,
  type EventResult,
} from '@lib/registrations';
import { createSupabaseRegistrations } from '@lib/registrations.server';
import { getAllHolidays } from '@lib/collections';
import {
  getBerlinToday,
  getSessionsFor,
  isScheduledEventSlug,
  isScheduledSessionSlug,
  sessionSlug,
} from '@features/calendar/calendar';
import { formatDate } from '@lib/format';
import { toE164 } from '@lib/phone';
import { siteUrl } from '@lib/seo';
import { getKnownEvents } from '@lib/admin';
import { setFlash } from '@lib/flash.server';

const text = (formData: FormData, key: string) =>
  String(formData.get(key) ?? '').trim();

const email = z
  .string()
  .min(1, 'Geben Sie Ihre E-Mail-Adresse ein')
  .email('Geben Sie eine gültige E-Mail-Adresse ein');
const newPassword = z
  .string()
  .min(8, 'Das Passwort muss mindestens 8 Zeichen lang sein')
  .max(72, 'Das Passwort darf höchstens 72 Zeichen lang sein');

// Country + national number, stored as E.164. A number typed with a leading
// "+" is read as international. Validation runs in `parsePhone`.
function parsePhone(formData: FormData): {
  values: { phoneCountry: string; phone: string };
  e164?: string;
  error?: string;
} {
  const values = {
    phoneCountry: text(formData, 'phoneCountry') || 'DE',
    phone: text(formData, 'phone'),
  };
  if (!values.phone)
    return { values, error: 'Geben Sie Ihre Telefonnummer ein' };
  const e164 = toE164(values.phoneCountry, values.phone);
  if (!e164)
    return { values, error: 'Geben Sie eine gültige Telefonnummer ein' };
  return { values, e164 };
}

function issueErrors(error: z.ZodError) {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    errors[key] ??= issue.message;
  }
  return errors;
}

function fail(error: z.ZodError, values: Record<string, string>): FormState {
  return { errors: issueErrors(error), values };
}

/** Orders errors like the form fields so the summary reads top to bottom. */
function sortErrors(errors: Record<string, string>, order: string[]) {
  return Object.fromEntries(
    Object.entries(errors).sort(
      ([a], [b]) => order.indexOf(a) - order.indexOf(b)
    )
  );
}

async function origin() {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host');
  // Production always uses the canonical URL; request headers are spoofable.
  if (process.env.NODE_ENV === 'production' || !host) return siteUrl;
  const proto = h.get('x-forwarded-proto') ?? 'http';
  return `${proto}://${host}`;
}

const noAddress =
  'Wir kennen Ihre E-Mail-Adresse nicht mehr. Erstellen Sie Ihr Konto noch einmal.';

const SIGNUP_COOKIE = {
  maxAge: 60 * 60,
  path: '/konto',
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
} as const;

const confirmRedirect = async (next: string) =>
  `${await origin()}/auth/confirm?next=${encodeURIComponent(next)}`;

export async function signUp(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const phoneInput = parsePhone(formData);
  const values = {
    fullName: text(formData, 'fullName'),
    email: text(formData, 'email'),
    ...phoneInput.values,
  };
  const password = String(formData.get('password') ?? '');
  const nextPath = safeNext(text(formData, 'next'), '/');
  const parsed = z
    .object({
      fullName: z.string().min(1, 'Geben Sie Ihren Namen ein').max(120),
      email,
      password: newPassword,
    })
    .safeParse({ ...values, password });
  if (!parsed.success || phoneInput.error) {
    const errors: Record<string, string> = parsed.success
      ? {}
      : issueErrors(parsed.error);
    if (phoneInput.error) errors.phone = phoneInput.error;
    return {
      errors: sortErrors(errors, ['fullName', 'email', 'phone', 'password']),
      values,
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.fullName, phone: phoneInput.e164 },
      emailRedirectTo: await confirmRedirect(nextPath),
    },
  });
  if (error) {
    return {
      errors: {
        form: 'Die Registrierung ist fehlgeschlagen. Prüfen Sie Ihre Angaben und versuchen Sie es erneut',
      },
      values,
    };
  }
  // Supabase hides existing accounts: no error, but no identities.
  if (data.user?.identities?.length === 0) {
    return {
      errors: {
        form: 'Mit dieser E-Mail-Adresse gibt es schon ein Konto. Loggen Sie sich ein oder setzen Sie Ihr Passwort zurück, falls Sie es vergessen haben.',
      },
      values,
    };
  }
  // With e-mail confirmation off, Supabase returns a session: logged in now.
  if (data.session) {
    await setFlash('eingeloggt');
    redirect(nextPath);
  }
  const jar = await cookies();
  jar.set('signup_email', parsed.data.email, SIGNUP_COOKIE);
  jar.set('signup_next', nextPath, SIGNUP_COOKIE);
  redirect('/konto/bestaetigung');
}

export async function signIn(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const values = {
    email: text(formData, 'email'),
    next: text(formData, 'next'),
  };
  const password = String(formData.get('password') ?? '');
  const parsed = z
    .object({
      email,
      password: z.string().min(1, 'Geben Sie Ihr Passwort ein'),
    })
    .safeParse({ email: values.email, password });
  if (!parsed.success) return fail(parsed.error, values);

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    if (error.code === 'email_not_confirmed') {
      await supabase.auth.resend({
        type: 'signup',
        email: parsed.data.email,
        options: {
          emailRedirectTo: await confirmRedirect(safeNext(values.next, '/')),
        },
      });
      return {
        errors: {
          form: 'Ihre E-Mail-Adresse ist noch nicht bestätigt. Wir haben Ihnen gerade eine neue E-Mail mit dem Bestätigungslink gesendet. Öffnen Sie den Link darin, dann sind Sie eingeloggt.',
        },
        values,
      };
    }
    return {
      errors: {
        form: 'E-Mail-Adresse oder Passwort ist nicht korrekt. Prüfen Sie Ihre Eingabe oder setzen Sie Ihr Passwort zurück.',
      },
      values,
    };
  }
  await setFlash('eingeloggt');
  redirect(safeNext(values.next));
}

export async function requestPasswordReset(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const values = { email: text(formData, 'email') };
  const parsed = z.object({ email }).safeParse(values);
  if (!parsed.success) return fail(parsed.error, values);

  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${await origin()}/auth/confirm?next=/konto/passwort-neu`,
  });
  // Same answer whether or not the account exists.
  return {
    values,
    message:
      'Falls ein Konto mit dieser E-Mail-Adresse existiert, haben wir Ihnen einen Link zum Zurücksetzen gesendet.',
  };
}

export async function updatePassword(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const password = String(formData.get('password') ?? '');
  const confirm = String(formData.get('confirm') ?? '');
  const parsed = z.object({ password: newPassword }).safeParse({ password });
  if (!parsed.success) return fail(parsed.error, {});
  if (password !== confirm)
    return { errors: { confirm: 'Die Passwörter stimmen nicht überein' } };

  const user = await getUser();
  if (!user) redirect(loginHref('/konto/passwort-neu'));
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    const messages: Record<string, string> = {
      same_password:
        'Das neue Passwort muss sich von Ihrem bisherigen Passwort unterscheiden',
      weak_password:
        'Das Passwort ist zu schwach. Wählen Sie ein längeres Passwort mit Buchstaben und Zahlen',
    };
    const message = error.code ? messages[error.code] : undefined;
    if (message) return { errors: { password: message } };
    return {
      errors: {
        form: 'Das Passwort konnte nicht geändert werden. Versuchen Sie es erneut',
      },
    };
  }
  redirect('/konto?passwort=geaendert');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  await setFlash('ausgeloggt');
  redirect('/');
}

export async function resendConfirmation(_prev: FormState): Promise<FormState> {
  const jar = await cookies();
  const address = jar.get('signup_email')?.value;
  if (!address) return { errors: { form: noAddress } };
  const supabase = await createClient();
  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: address,
    options: {
      emailRedirectTo: await confirmRedirect(
        safeNext(jar.get('signup_next')?.value, '/')
      ),
    },
  });
  if (error) {
    return {
      errors: {
        form: 'Die E-Mail konnte gerade nicht gesendet werden. Warten Sie einen Moment und versuchen Sie es erneut',
      },
    };
  }
  return { message: 'Wir haben die E-Mail erneut gesendet.' };
}

export async function updateProfile(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await getUser();
  if (!user) redirect(loginHref('/konto'));
  const phoneInput = parsePhone(formData);
  const values = {
    fullName: text(formData, 'fullName'),
    ...phoneInput.values,
    dbvNumber: text(formData, 'dbvNumber'),
  };
  const parsed = z
    .object({
      fullName: z.string().min(1, 'Geben Sie Ihren Namen ein').max(120),
      dbvNumber: z.string().max(40, 'Die DBV-Nummer ist zu lang'),
    })
    .safeParse(values);
  if (!parsed.success || phoneInput.error) {
    const errors: Record<string, string> = parsed.success
      ? {}
      : issueErrors(parsed.error);
    if (phoneInput.error) errors.phone = phoneInput.error;
    return {
      errors: sortErrors(errors, ['fullName', 'phone', 'dbvNumber']),
      values,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: parsed.data.fullName,
      phone: phoneInput.e164,
      dbv_number: parsed.data.dbvNumber || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id);
  if (error) {
    return {
      errors: {
        form: 'Ihre Daten konnten nicht gespeichert werden. Versuchen Sie es erneut',
      },
      values,
    };
  }
  revalidatePath('/konto');
  return { values, message: 'Ihre Daten wurden gespeichert.' };
}

async function isKnownEvent(slug: string) {
  if (isScheduledEventSlug(slug)) return true;
  if (isScheduledSessionSlug(slug, getBerlinToday())) return true;
  const holiday = /^holiday\/(.+)$/.exec(slug)?.[1];
  return Boolean(
    holiday && (await getAllHolidays()).some((entry) => entry.id === holiday)
  );
}

export async function registerForEvent(
  eventSlug: string
): Promise<EventResult> {
  const user = await getUser();
  if (!user) return { ok: false, error: 'Loggen Sie sich ein.' };
  // The title comes from the server's own schedule, never from the client.
  const known = (await getKnownEvents()).find(
    (event) => event.slug === eventSlug
  );
  if (!known)
    return { ok: false, error: 'Diese Veranstaltung ist nicht bekannt.' };
  const store = createSupabaseRegistrations(await createClient());
  const result = await registerFor(
    store,
    user.id,
    eventSlug,
    known.title,
    isKnownEvent
  );
  if (result.ok) revalidatePath('/konto');
  return result;
}

export async function cancelRegistration(
  eventSlug: string
): Promise<EventResult> {
  const user = await getUser();
  if (!user) return { ok: false, error: 'Loggen Sie sich ein.' };
  const store = createSupabaseRegistrations(await createClient());
  const result = await cancelRegistrationFor(store, user.id, eventSlug);
  if (result.ok) revalidatePath('/konto');
  return result;
}

/**
 * Saves the chosen sessions of a course series: registers newly checked
 * dates and cancels registered dates that are no longer checked. Past dates
 * are never touched. `courseSlug` is e.g. `kurse/blitzseminare`.
 */
export async function saveSessionRegistrations(
  courseSlug: string,
  dates: string[]
): Promise<EventResult & { dates?: string[] }> {
  const user = await getUser();
  if (!user) return { ok: false, error: 'Loggen Sie sich ein.' };
  const href = `/${courseSlug.replace(/^\//, '')}`;
  const today = getBerlinToday();
  const sessions = getSessionsFor(href);
  const courseTitle = sessions[0]?.series ?? sessions[0]?.title ?? href;
  const upcoming = sessions.filter((entry) => entry.date >= today);
  if (
    !Array.isArray(dates) ||
    !dates.every((date) => upcoming.some((entry) => entry.date === date))
  )
    return { ok: false, error: 'Ein gewählter Termin ist nicht bekannt.' };

  const store = createSupabaseRegistrations(await createClient());
  const wanted = new Set(dates);
  try {
    // One read for all current registrations, then the independent
    // per-date writes (distinct slugs) run together.
    const current = new Set(
      (await store.listForUser(user.id)).map((row) => row.event_slug)
    );
    await Promise.all(
      upcoming.map((entry) => {
        const slug = sessionSlug(href, entry.date);
        const registered = current.has(slug);
        if (wanted.has(entry.date) && !registered) {
          const topic = entry.shortTopic ? ` – ${entry.shortTopic}` : '';
          return store.register(
            user.id,
            slug,
            `${courseTitle}: ${formatDate(entry.date, 'full')}${topic}`.slice(
              0,
              300
            )
          );
        }
        if (!wanted.has(entry.date) && registered)
          return store.cancel(user.id, slug);
        return undefined;
      })
    );
  } catch {
    return {
      ok: false,
      error:
        'Die Anmeldung konnte nicht gespeichert werden. Versuchen Sie es erneut.',
    };
  }
  revalidatePath('/konto');
  return {
    ok: true,
    dates: upcoming.map((e) => e.date).filter((d) => wanted.has(d)),
  };
}

export async function cancelRegistrationForm(formData: FormData) {
  await cancelRegistration(text(formData, 'eventSlug'));
}

export async function deleteAccount() {
  const user = await getUser();
  if (!user) redirect(loginHref('/konto'));
  const supabase = await createClient();
  const { error } = await supabase.rpc('delete_own_account');
  if (error) redirect('/konto/loeschen?fehler=1');
  await supabase.auth.signOut();
  redirect('/konto/geloescht');
}
