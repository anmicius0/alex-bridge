// Upload supabase/templates/*.html and subjects.json to the Supabase project's
// Auth email templates (Management API). Source of truth is this repo; edits
// made in the dashboard are overwritten.
//
//   bun run scripts/push-email-templates.mjs
//
// Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_ACCESS_TOKEN (.env.local).
import { readFileSync, readdirSync } from 'node:fs';

const dir = new URL('../supabase/templates/', import.meta.url);
const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_ACCESS_TOKEN: token } =
  process.env;
if (!url || !token)
  throw new Error(
    'NEXT_PUBLIC_SUPABASE_URL and SUPABASE_ACCESS_TOKEN required'
  );
const ref = new URL(url).hostname.split('.')[0];

const subjects = JSON.parse(
  readFileSync(new URL('subjects.json', dir), 'utf8')
);
const body = {};
for (const file of readdirSync(dir).filter((f) => f.endsWith('.html'))) {
  const name = file.replace(/\.html$/, '');
  body[`mailer_templates_${name}_content`] = readFileSync(
    new URL(file, dir),
    'utf8'
  );
  if (subjects[name]) body[`mailer_subjects_${name}`] = subjects[name];
}

const res = await fetch(
  `https://api.supabase.com/v1/projects/${ref}/config/auth`,
  {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  }
);
if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
console.log(`Updated ${Object.keys(body).length} fields:`, Object.keys(body));
