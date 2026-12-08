import { cpSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const sourceDir = path.join(
  process.cwd(),
  'node_modules',
  'govuk-frontend',
  'dist',
  'govuk',
  'assets'
);
const targetDir = path.join(process.cwd(), 'public', 'govuk-assets');
const fontAssetsDir = path.join(sourceDir, 'fonts');

rmSync(targetDir, { recursive: true, force: true });
mkdirSync(targetDir, { recursive: true });
cpSync(sourceDir, targetDir, {
  recursive: true,
  filter: (source) => source !== fontAssetsDir,
});
console.log('Copied GOV.UK Frontend assets to public/govuk-assets');
