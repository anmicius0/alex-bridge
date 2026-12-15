'use server';

import { headers } from 'next/headers';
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

function fail(error: z.ZodError, values: Record<string, string>): FormState {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    errors[key] ??= issue.message;
  }
  return { errors, values };
}

/** Orders errors like the form fields so the summary reads top to bottom. */
function sortErrors(errors: Record<string, string>, order: string[]) {
  const rank = (key: string) => {
    const i = order.indexOf(key);
    return i === -1 ? -1 : i;
  };
  return Object.fromEntries(
    Object.entries(errors).sort(([a], [b]) => rank(a) - rank(b))
  );
}

async function origin() {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host');
  const proto = h.get('x-forwarded-proto') ?? 'https';
  return `${proto}://${host}`;
}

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
  const parsed = z
    .object({
      fullName: z.string().min(1, 'Geben Sie Ihren Namen ein').max(120),
      email,
      password: newPassword,
    })
    .safeParse({ ...values, password });
  if (!parsed.success || phoneInput.error) {
    const result = parsed.success ? { errors: {} } : fail(parsed.error, values);
    const errors: Record<string, string> = { ...result.errors };
    if (phoneInput.error) errors.phone = phoneInput.error;
    return {
      errors: sortErrors(errors, ['fullName', 'email', 'phone', 'password']),
      values,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.fullName, phone: phoneInput.e164 },
      emailRedirectTo: `${await origin()}/auth/confirm?next=/konto`,
    },
  });
  if (error) {
    return {
      errors: {
        form: 'Die Registrierung ist fehlgeschlagen. Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.',
      },
      values,
    };
  }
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
    return {
      errors: {
        form:
          error.code === 'email_not_confirmed'
            ? 'Bitte bestätigen Sie zuerst Ihre E-Mail-Adresse über den Link in der E-Mail.'
            : 'E-Mail-Adresse oder Passwort ist nicht korrekt.',
      },
      values,
    };
  }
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
        form: 'Das Passwort konnte nicht geändert werden. Bitte versuchen Sie es erneut.',
      },
    };
  }
  redirect('/konto?passwort=geaendert');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/');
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
      : fail(parsed.error, values).errors!;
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
        form: 'Ihre Daten konnten nicht gespeichert werden. Bitte versuchen Sie es erneut.',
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
  eventSlug: string,
  eventTitle: string
): Promise<EventResult> {
  const user = await getUser();
  if (!user) return { ok: false, error: 'Melden Sie sich an.' };
  const store = createSupabaseRegistrations(await createClient());
  const result = await registerFor(
    store,
    user.id,
    eventSlug,
    eventTitle,
    isKnownEvent
  );
  if (result.ok) revalidatePath('/konto');
  return result;
}

export async function cancelRegistration(
  eventSlug: string
): Promise<EventResult> {
  const user = await getUser();
  if (!user) return { ok: false, error: 'Melden Sie sich an.' };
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
  courseTitle: string,
  dates: string[]
): Promise<EventResult & { dates?: string[] }> {
  const user = await getUser();
  if (!user) return { ok: false, error: 'Melden Sie sich an.' };
  const href = `/${courseSlug.replace(/^\//, '')}`;
  const today = getBerlinToday();
  const sessions = getSessionsFor(href);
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
