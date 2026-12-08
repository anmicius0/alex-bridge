import * as sass from 'sass';
import { writeFileSync } from 'node:fs';
import path from 'node:path';

function stripAtRuleBlocks(css, prefixRegex) {
  let out = '';
  let i = 0;
  while (i < css.length) {
    const match = css.slice(i).match(prefixRegex);
    if (match && match.index === 0) {
      let j = i + match[0].length;
      while (j < css.length && css[j] !== '{') j++;
      if (j >= css.length) break;
      let depth = 0;
      while (j < css.length) {
        if (css[j] === '{') depth++;
        else if (css[j] === '}') {
          depth--;
          if (depth === 0) {
            j++;
            break;
          }
        }
        j++;
      }
      i = j;
      continue;
    }
    out += css[i];
    i++;
  }
  return out;
}

const result = sass.compile(path.join(process.cwd(), 'src/styles/govuk.scss'), {
  loadPaths: [path.join(process.cwd(), 'node_modules')],
  style: 'compressed',
  quietDeps: true,
  silenceDeprecations: [
    'import',
    'legacy-js-api',
    'global-builtin',
    'color-4-api',
  ],
});

let css = result.css;
css = stripAtRuleBlocks(css, /@media\s+zero\b/);
css = stripAtRuleBlocks(
  css,
  /@media\s+screen\s+and\s*\(min-width:\s*40\.0625em\)\s*and\s*\(min-width:\s*0\uFFFD?\)/
);
let balance = 0;
for (const ch of css) {
  if (ch === '{') balance++;
  else if (ch === '}') balance--;
  if (balance < 0)
    throw new Error('CSS brace balance went negative after stripping at-rules');
}
if (balance !== 0)
  throw new Error(`Unbalanced CSS braces after compilation: ${balance}`);
writeFileSync(path.join(process.cwd(), 'src/app/govuk-compiled.css'), css);
console.log('Compiled src/app/govuk-compiled.css cleanly');
