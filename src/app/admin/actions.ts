'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import type { FormState } from '@lib/account';
import { getKnownEvents, requireAdmin } from '@lib/admin';
import { toE164 } from '@lib/phone';

const text = (formData: FormData, key: string) =>
  String(formData.get(key) ?? '').trim();

const uuid = z.string().uuid();

/** Redirects to an admin page with a result flag, e.g. `?gespeichert=1`. */
function back(next: string, flag: string, value = '1'): never {
  const target =
    next.startsWith('/admin') && !next.startsWith('//') ? next : '/admin';
  const url = new URL(target, 'http://admin.invalid');
  url.searchParams.set(flag, value);
  redirect(`${url.pathname}${url.search}`);
}

function refresh() {
  revalidatePath('/admin', 'layout');
}

export async function cancelRegistration(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = Number(text(formData, 'id'));
  const next = text(formData, 'next');
  if (!Number.isSafeInteger(id) || id <= 0) back(next, 'fehler', 'abmelden');
  const { error } = await supabase
    .from('registrations')
    .delete()
    .eq('id', id);
  if (error) back(next, 'fehler', 'abmelden');
  refresh();
  back(next, 'gespeichert', 'abgemeldet');
}

export async function updateUserProfile(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const id = uuid.safeParse(text(formData, 'id'));
  if (!id.success) return { errors: { form: 'Das Konto ist nicht bekannt.' } };

  const values = {
    fullName: text(formData, 'fullName'),
    phoneCountry: text(formData, 'phoneCountry') || 'DE',
    phone: text(formData, 'phone'),
    dbvNumber: text(formData, 'dbvNumber'),
  };
  const errors: Record<string, string> = {};
  if (!values.fullName) errors.fullName = 'Geben Sie den Namen ein';
  else if (values.fullName.length > 120)
    errors.fullName = 'Der Name ist zu lang';
  const e164 = values.phone
    ? toE164(values.phoneCountry, values.phone)
    : undefined;
  if (!values.phone) errors.phone = 'Geben Sie die Telefonnummer ein';
  else if (!e164) errors.phone = 'Geben Sie eine gültige Telefonnummer ein';
  if (values.dbvNumber.length > 40)
    errors.dbvNumber = 'Die DBV-Nummer ist zu lang';
  if (Object.keys(errors).length > 0) return { errors, values };

  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: values.fullName,
      phone: e164,
      dbv_number: values.dbvNumber || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id.data);
  if (error) {
    return {
      errors: {
        form: 'Die Daten konnten nicht gespeichert werden. Versuchen Sie es erneut.',
      },
      values,
    };
  }
  refresh();
  return { values, message: 'Die Daten wurden gespeichert.' };
}

export async function registerUser(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.safeParse(text(formData, 'id'));
  if (!id.success) redirect('/admin/nutzer');
  const next = `/admin/nutzer/${id.data}`;
  const event = (await getKnownEvents()).find(
    (entry) => entry.slug === text(formData, 'eventSlug')
  );
  if (!event) back(next, 'fehler', 'veranstaltung');

  const { error } = await supabase.from('registrations').insert({
    user_id: id.data,
    event_slug: event.slug,
    event_title: event.title,
  });
  if (error?.code === '23505') back(next, 'fehler', 'doppelt');
  if (error) back(next, 'fehler', 'anmelden');
  refresh();
  back(next, 'gespeichert', 'angemeldet');
}

export async function setAdminRole(formData: FormData) {
  const { user, supabase } = await requireAdmin();
  const id = uuid.safeParse(text(formData, 'id'));
  if (!id.success) redirect('/admin/nutzer');
  const next = `/admin/nutzer/${id.data}`;
  const makeAdmin = text(formData, 'makeAdmin') === '1';
  if (!makeAdmin && id.data === user.id) back(next, 'fehler', 'selbst');

  const { error } = await supabase.rpc('admin_set_admin', {
    target: id.data,
    make_admin: makeAdmin,
  });
  if (error) back(next, 'fehler', 'rechte');
  refresh();
  back(next, 'gespeichert', makeAdmin ? 'admin' : 'kein-admin');
}

export async function deleteUser(formData: FormData) {
  const { user, supabase } = await requireAdmin();
  const id = uuid.safeParse(text(formData, 'id'));
  if (!id.success) redirect('/admin/nutzer');
  if (id.data === user.id) redirect(`/admin/nutzer/${id.data}`);

  const { error } = await supabase.rpc('admin_delete_user', {
    target: id.data,
  });
  if (error) back(`/admin/nutzer/${id.data}/loeschen`, 'fehler');
  refresh();
  back('/admin/nutzer', 'gespeichert', 'geloescht');
}
