import type { SupabaseClient } from '@supabase/supabase-js';
import {
  createSupabaseRegistrationReader,
  type RegistrationStore,
} from './registrations';

/** Server-only Supabase adapter: reads plus writes. */
export function createSupabaseRegistrations(
  supabase: Pick<SupabaseClient, 'from'>
): RegistrationStore {
  return {
    ...createSupabaseRegistrationReader(supabase),
    async register(_userId, eventSlug, eventTitle) {
      // user_id defaults to auth.uid() in the database; RLS re-checks it.
      const { error } = await supabase.from('registrations').insert({
        event_slug: eventSlug,
        event_title: eventTitle,
      });
      // 23505: already registered.
      if (error?.code === '23505') return 'exists';
      if (error) throw error;
      return 'created';
    },
    async cancel(userId, eventSlug) {
      const { error } = await supabase
        .from('registrations')
        .delete()
        .eq('user_id', userId)
        .eq('event_slug', eventSlug);
      if (error) throw error;
    },
    async exportForUser(userId) {
      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      return data ?? [];
    },
  };
}
