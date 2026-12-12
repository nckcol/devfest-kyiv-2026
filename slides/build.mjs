// Builds slides/index.html (a standalone viewer) from slides/src.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'src');
const deck = JSON.parse(readFileSync(join(src, 'deck.json'), 'utf8'));
const css = readFileSync(join(src, 'deck.css'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const slides = deck.order.map((id) => {
  let html = readFileSync(join(src, 'slides', `${id}.html`), 'utf8');
  html = html.replace(/<aside>[\s\S]*?<\/aside>/g, ''); // speaker notes stay private
  html = html.replace(/<x-embed style="([^"]*)">([\s\S]*?)<\/x-embed>/g,
    (_, style, doc) => `<iframe class="embed" style="${style}; border:0" srcdoc="${esc(doc)}" title="Animation"></iframe>`);
  return html.trim();
});

const fonts = Object.values(deck.faces).map((f) => `<link rel="stylesheet" href="${f.href}">`).join('\n');

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${deck.title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${fonts}
<style>
${css}
html, body { margin: 0; height: 100%; background: #000; overflow: hidden; }
#stage { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; transform-origin: 0 0; }
#stage > section { position: absolute; inset: 0; width: 1920px; height: 1080px; display: none; }
#stage > section.current { display: flex; }
#count { position: fixed; right: 16px; bottom: 12px; font: 14px/1 'Commissioner', Arial, sans-serif; color: #777; user-select: none; }
#nav { position: fixed; inset: 0; display: flex; }
#nav button { flex: 1; background: none; border: 0; cursor: pointer; }
#nav button:focus { outline: none; }
@media print {
  @page { size: 1920px 1080px; margin: 0; }
  html, body { overflow: visible; height: auto; background: #fff; }
  #stage { position: static; transform: none !important; width: auto; height: auto; }
  #stage > section { position: relative; display: flex !important; page-break-after: always; break-after: page; overflow: hidden; }
  .in, .fade { animation: none !important; }
  .fragment { opacity: 1 !important; }
  #count, #nav { display: none; }
}
</style>
</head>
<body>
<div id="stage">
${slides.join('\n')}
</div>
<div id="nav"><button aria-label="Previous slide" data-d="-1"></button><button aria-label="Next slide" data-d="1"></button></div>
<div id="count"></div>
<script>
const stage = document.getElementById('stage');
const all = [...stage.children];
let i = 0;
function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = 'scale(' + s + ') translate(-50%, -50%)';
}
function show(n) {
  i = Math.max(0, Math.min(all.length - 1, n));
  all.forEach((el, k) => el.classList.toggle('current', k === i));
  all[i].querySelectorAll('.fragment').forEach((f) => f.classList.remove('visible'));
  document.getElementById('count').textContent = (i + 1) + ' / ' + all.length;
  history.replaceState(null, '', '#' + (i + 1));
}
function step(d) {
  const frags = [...all[i].querySelectorAll('.fragment')];
  if (d > 0) { const next = frags.find((f) => !f.classList.contains('visible')); if (next) return next.classList.add('visible'); }
  show(i + d);
}
addEventListener('keydown', (e) => {
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) step(1);
  else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) step(-1);
  else if (e.key === 'Home') show(0);
  else if (e.key === 'End') show(all.length - 1);
  else return;
  e.preventDefault();
});
document.querySelectorAll('#nav button').forEach((b) => b.addEventListener('click', () => step(+b.dataset.d)));
addEventListener('resize', fit);
fit();
show((parseInt(location.hash.slice(1), 10) || 1) - 1);
</script>
</body>
</html>
`;
writeFileSync(join(here, 'index.html'), page);
console.log('slides/index.html: ' + slides.length + ' slides');
