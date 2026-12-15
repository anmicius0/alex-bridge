import type { SupabaseClient } from '@supabase/supabase-js';

export type Registration = {
  event_slug: string;
  event_title: string;
  created_at: string;
};

export type EventResult = { ok: boolean; error?: string };

/**
 * Port behind account-based event signup. Two adapters justify the seam:
 * Supabase (`registrations.server.ts`, table `registrations`) and an
 * in-memory one for tests. Adapters throw on infrastructure failure.
 */
export interface RegistrationStore {
  /** Newest first. */
  listForUser(userId: string): Promise<Registration[]>;
  isRegistered(userId: string, eventSlug: string): Promise<boolean>;
  /** `created` or `exists` (already registered). */
  register(
    userId: string,
    eventSlug: string,
    eventTitle: string
  ): Promise<'created' | 'exists'>;
  cancel(userId: string, eventSlug: string): Promise<void>;
  /** Full rows for the GDPR data export. */
  exportForUser(userId: string): Promise<Record<string, unknown>[]>;
}

export type RegistrationReader = Pick<
  RegistrationStore,
  'listForUser' | 'isRegistered'
>;

/**
 * Read-only Supabase adapter, safe for the browser client. Writes live in
 * `registrations.server.ts` so they never ship to the browser.
 */
export function createSupabaseRegistrationReader(
  supabase: Pick<SupabaseClient, 'from'>
): RegistrationReader {
  return {
    async listForUser(userId) {
      const { data, error } = await supabase
        .from('registrations')
        .select('event_slug, event_title, created_at')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
    async isRegistered(userId, eventSlug) {
      const { data, error } = await supabase
        .from('registrations')
        .select('event_slug')
        .eq('user_id', userId)
        .eq('event_slug', eventSlug)
        .maybeSingle();
      if (error) throw error;
      return Boolean(data);
    },
  };
}

/** In-memory adapter for tests. */
export function createMemoryRegistrations(
  now: () => Date = () => new Date()
): RegistrationStore {
  const rows: (Registration & { user_id: string })[] = [];
  const find = (userId: string, slug: string) =>
    rows.find((r) => r.user_id === userId && r.event_slug === slug);
  return {
    async listForUser(userId) {
      return rows
        .filter((r) => r.user_id === userId)
        .map((r) => ({
          event_slug: r.event_slug,
          event_title: r.event_title,
          created_at: r.created_at,
        }))
        .reverse();
    },
    async isRegistered(userId, slug) {
      return Boolean(find(userId, slug));
    },
    async register(userId, eventSlug, eventTitle) {
      if (find(userId, eventSlug)) return 'exists';
      rows.push({
        user_id: userId,
        event_slug: eventSlug,
        event_title: eventTitle,
        created_at: now().toISOString(),
      });
      return 'created';
    },
    async cancel(userId, eventSlug) {
      const index = rows.findIndex(
        (r) => r.user_id === userId && r.event_slug === eventSlug
      );
      if (index >= 0) rows.splice(index, 1);
    },
    async exportForUser(userId) {
      return rows.filter((r) => r.user_id === userId).map((r) => ({ ...r }));
    },
  };
}

/**
 * Registers a user for a known event. `isKnownEvent` decides which slugs
 * exist (calendar/schedule, holidays); unknown slugs are rejected.
 */
export async function registerForEvent(
  store: RegistrationStore,
  userId: string,
  eventSlug: string,
  eventTitle: string,
  isKnownEvent: (slug: string) => boolean | Promise<boolean>
): Promise<EventResult> {
  if (!(await isKnownEvent(eventSlug)))
    return { ok: false, error: 'Diese Veranstaltung ist nicht bekannt.' };
  try {
    await store.register(
      userId,
      eventSlug.slice(0, 200),
      eventTitle.slice(0, 300)
    );
  } catch {
    return {
      ok: false,
      error: 'Die Anmeldung ist fehlgeschlagen. Versuchen Sie es erneut.',
    };
  }
  return { ok: true };
}

export async function cancelRegistration(
  store: RegistrationStore,
  userId: string,
  eventSlug: string
): Promise<EventResult> {
  try {
    await store.cancel(userId, eventSlug);
  } catch {
    return {
      ok: false,
      error: 'Die Abmeldung ist fehlgeschlagen. Versuchen Sie es erneut.',
    };
  }
  return { ok: true };
}
