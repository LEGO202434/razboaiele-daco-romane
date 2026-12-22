// Build: bundle src → js/app.js (one classic script, works on file://), copy CSS, prerender index.html.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const r = (p) => path.join(root, p);

if (!fs.existsSync(r('css/fonts.css'))) await import(pathToFileURL(r('tools/fonts.mjs')).href);

await esbuild.build({
  entryPoints: [r('src/main.js')], bundle: true, format: 'iife', target: ['es2020'], minify: !process.argv.includes('--dev'),
  sourcemap: false, outfile: r('js/app.js'), legalComments: 'eof', logLevel: 'warning',
});
fs.copyFileSync(r('src/style.css'), r('css/style.css'));
await esbuild.build({
  entryPoints: [r('src/pages/client.js')], bundle: true, format: 'iife', target: ['es2020'], minify: true, outfile: r('js/pages.js'), logLevel: 'warning',
});
fs.copyFileSync(r('src/pages.css'), r('css/pages.css'));

const { pages: encPages } = await import(pathToFileURL(r('src/pages/content/index.js')).href + '?t=' + Date.now());
const { picture } = await import(pathToFileURL(r('src/pages/art.js')).href);
const { learnHTML, storyHTML } = await import(pathToFileURL(r('src/ui/markup.js')).href + '?t=' + Date.now());
let html = fs.readFileSync(r('src/index.template.html'), 'utf8');
html = html.replace('{{LEARN}}', () => learnHTML({ pages: encPages, art: (k) => picture(k, 'assets/art/') })).replace('{{STORY}}', storyHTML);
fs.writeFileSync(r('index.html'), html);
// Encyclopedia pages
{
  const bust = '?t=' + Date.now();
  const { pageHTML, hubHTML } = await import(pathToFileURL(r('src/pages/render.js')).href + bust);
  const { pages } = await import(pathToFileURL(r('src/pages/content/index.js')).href + bust);
  fs.mkdirSync(r('pagini'), { recursive: true });
  for (const f of fs.readdirSync(r('pagini'))) if (f.endsWith('.html')) fs.unlinkSync(r('pagini/' + f));
  pages.forEach((p, i) => fs.writeFileSync(r(`pagini/${p.slug}.html`), pageHTML(p, pages, i)));
  fs.writeFileSync(r('pagini/index.html'), hubHTML(pages));
  console.log('built ', pages.length, 'encyclopedia pages + hub');
}
const kb = (f) => (fs.statSync(r(f)).size / 1024).toFixed(0) + ' KB';
console.log('built  js/app.js', kb('js/app.js'), ' index.html', kb('index.html'), ' css/style.css', kb('css/style.css'));
