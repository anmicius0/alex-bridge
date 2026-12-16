'use client';

import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { createClient } from '@lib/supabase/client';

/**
 * Browser-side session lookup; keeps statically rendered pages static.
 * Reads the local session via INITIAL_SESSION (display only; the server
 * enforces auth), so there is no network call per page.
 */
export function useAccountUser() {
  const [state, setState] = useState<{ user: User | null; ready: boolean }>({
    user: null,
    ready: false,
  });

  useEffect(() => {
    const supabase = createClient();
    let active = true;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setState({ user: session?.user ?? null, ready: true });
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  return state;
}

/** Whether the signed-in user is an admin; the database decides, not the UI. */
export function useIsAdmin(userId: string | undefined) {
  const [admin, setAdmin] = useState<{ id: string; value: boolean }>();
  useEffect(() => {
    if (!userId) return;
    let active = true;
    void createClient()
      .rpc('is_admin')
      .then(({ data }) => {
        if (active) setAdmin({ id: userId, value: data === true });
      });
    return () => {
      active = false;
    };
  }, [userId]);
  return Boolean(userId && admin?.id === userId && admin.value);
}
