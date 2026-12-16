import { pageMetadata } from '@lib/seo';
import { redirect } from 'next/navigation';
import { PageShell } from '@components/layout/PageShell';
import { AccountForm } from '@components/konto/AccountForm';
import { loginHref } from '@lib/account';
import { getUser } from '@lib/supabase/server';
import { updatePassword } from '../actions';

export const metadata = pageMetadata({
  title: 'Neues Passwort festlegen',
  description: 'Neues Passwort festlegen',
  path: '/konto/passwort-neu',
  noindex: true,
});

export default async function Page() {
  const user = await getUser();
  if (!user) redirect(loginHref('/konto/passwort-neu'));

  return (
    <PageShell
      title="Neues Passwort festlegen"
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      <AccountForm
        id="new-password"
        username={user.email}
        action={updatePassword}
        submitLabel="Passwort speichern"
        fields={[
          {
            name: 'password',
            label: 'Neues Passwort',
            type: 'password',
            autoComplete: 'new-password',
            hint: 'Mindestens 8 Zeichen.',
          },
          {
            name: 'confirm',
            label: 'Neues Passwort wiederholen',
            type: 'password',
            autoComplete: 'new-password',
          },
        ]}
      />
    </PageShell>
  );
}
