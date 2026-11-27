// Post-build: make the static export fully relative so it works from any base URL.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const out = 'out';
const cssDir = join(out, '_next/static/css');
for (const f of readdirSync(cssDir)) {
  const p = join(cssDir, f);
  writeFileSync(p, readFileSync(p, 'utf8').replaceAll('url(./_next/static/media/', 'url(../media/').replaceAll('url(_next/static/media/', 'url(../media/'));
}
if (process.env.PREVIEW === '1') {
  for (const [dir, up] of [[out, ''], [join(out, 'cases'), '../']]) {
    for (const f of readdirSync(dir).filter((f) => f.endsWith('.html'))) {
      const p = join(dir, f);
      writeFileSync(p, readFileSync(p, 'utf8').replace(/href="\/icon\.svg([^"]*)"/g, `href="${up}icon.svg$1"`));
    }
  }
}
console.log('relative paths fixed');
