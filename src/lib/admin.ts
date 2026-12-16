import { notFound, redirect } from 'next/navigation';
import { loginHref } from '@lib/account';
import { getAllHolidays } from '@lib/collections';
import { formatDate } from '@lib/format';
import { createClient, getUser } from '@lib/supabase/server';
import {
  getBerlinToday,
  getCourseHrefs,
  getSchedule,
  sessionSlug,
} from '@features/calendar/calendar';

/**
 * Gate for every admin page, route handler and server action: logged out
 * goes to the login, non-admins get a 404 so the area stays hidden.
 */
export async function requireAdmin(path = '/admin') {
  const user = await getUser();
  if (!user) redirect(loginHref(path));
  const supabase = await createClient();
  const { data } = await supabase.rpc('is_admin');
  if (data !== true) notFound();
  return { user, supabase };
}

type Supabase = Awaited<ReturnType<typeof createClient>>;

export type AdminUser = {
  id: string;
  email: string | null;
  created_at: string;
  last_sign_in_at: string | null;
  email_confirmed: boolean;
  full_name: string | null;
  phone: string | null;
  dbv_number: string | null;
  is_admin: boolean;
  registration_count: number;
};

export type AdminRegistration = {
  id: number;
  user_id: string;
  event_slug: string;
  event_title: string;
  note: string | null;
  created_at: string;
};

export async function listUsers(supabase: Supabase): Promise<AdminUser[]> {
  const { data, error } = await supabase.rpc('admin_list_users');
  if (error) throw error;
  return (data ?? []) as AdminUser[];
}

export async function listRegistrations(
  supabase: Supabase,
  userId?: string
): Promise<AdminRegistration[]> {
  let query = supabase
    .from('registrations')
    .select('id, user_id, event_slug, event_title, note, created_at')
    .order('created_at', { ascending: false });
  if (userId) query = query.eq('user_id', userId);
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as AdminRegistration[];
}

export type KnownEvent = {
  slug: string;
  title: string;
  /** ISO date; courses use their next session. */
  date?: string;
};

/** Upcoming events people can be registered for, soonest first. */
export async function getKnownEvents(
  today = getBerlinToday()
): Promise<KnownEvent[]> {
  const schedule = getSchedule();
  const events: KnownEvent[] = [];
  for (const href of getCourseHrefs(schedule)) {
    const entries = schedule.filter((entry) => entry.href === href);
    const courseTitle = entries[0]?.series ?? entries[0]?.title ?? href;
    const upcoming = entries.filter((entry) => entry.date >= today);
    if (upcoming.length === 0) continue;
    events.push({
      slug: href.replace(/^\//, ''),
      title: courseTitle,
      date: upcoming[0]?.date,
    });
    for (const entry of upcoming) {
      const topic = entry.shortTopic ? ` – ${entry.shortTopic}` : '';
      events.push({
        slug: sessionSlug(href, entry.date),
        title:
          `${courseTitle}: ${formatDate(entry.date, 'full')}${topic}`.slice(
            0,
            300
          ),
        date: entry.date,
      });
    }
  }
  for (const holiday of await getAllHolidays()) {
    const date = getBerlinToday(holiday.data.time);
    if (date >= today)
      events.push({
        slug: `holiday/${holiday.id}`,
        title: holiday.data.title,
        date,
      });
  }
  return events.sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''));
}

export type EventGroup = {
  slug: string;
  title: string;
  /** Date used for ordering; undefined for events without a known date. */
  date?: string;
  upcoming: boolean;
  registrations: AdminRegistration[];
};

/** Registrations grouped by event: upcoming first by date, then the rest. */
export async function groupByEvent(
  registrations: AdminRegistration[]
): Promise<EventGroup[]> {
  const today = getBerlinToday();
  const dates = new Map(
    (await getKnownEvents(today)).map((event) => [event.slug, event.date])
  );
  const groups = new Map<string, EventGroup>();
  for (const registration of registrations) {
    const slug = registration.event_slug;
    let group = groups.get(slug);
    if (!group) {
      const date = dates.get(slug);
      group = {
        slug,
        title: registration.event_title,
        date,
        upcoming: date !== undefined,
        registrations: [],
      };
      groups.set(slug, group);
    }
    group.registrations.push(registration);
  }
  return [...groups.values()].sort(
    (a, b) =>
      Number(b.upcoming) - Number(a.upcoming) ||
      (a.date ?? '').localeCompare(b.date ?? '') ||
      a.title.localeCompare(b.title, 'de')
  );
}
