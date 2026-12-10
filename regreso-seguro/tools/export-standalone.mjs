#!/usr/bin/env node
/**
 * Exportador de un solo archivo para Regreso Seguro.
 * Uso: node tools/export-standalone.mjs [salida.html]   (por defecto: regreso-seguro.html)
 * Incrusta CSS, JS, story.json, fotos y tipografías (base64). Sin enlaces externos.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(process.cwd(), process.argv[2] || resolve(root, 'regreso-seguro.html'));

const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const dataUri = (rel, base = root) => {
  const p = resolve(base, rel);
  return `data:${MIME[extname(p)]};base64,${readFileSync(p).toString('base64')}`;
};
const read = (rel) => readFileSync(resolve(root, rel), 'utf-8');
/* Evita cerrar el <script> por accidente dentro de JSON/JS incrustado */
const safeScript = (s) => s.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');

/* 1. story.json con imágenes incrustadas */
const story = JSON.parse(read('story.json'));
const inlineImg = (o, k) => { if (o[k]) o[k] = dataUri(o[k]); };
story.acts.forEach((a) => a.scenes.forEach((s) => inlineImg(s, 'image')));
if (story.overlays.jira) inlineImg(story.overlays.jira, 'src');
story.overlays.phones.forEach((p) => inlineImg(p, 'src'));

/* 2. CSS con tipografías incrustadas */
const css = read('styles/main.css').replace(/url\("\.\.\/([^"]+)"\)/g, (_, rel) => `url("${dataUri(rel)}")`);

/* 3. JS del motor */
const js = read('engine/app.js');

/* 4. Ensamblado a partir de index.html */
let html = read('index.html');
html = html.replace(/<link rel="icon" type="image\/svg\+xml" href="\.\/([^"]+)">/, (_, rel) => `<link rel="icon" type="image/svg+xml" href="${dataUri(rel)}">`);
html = html.replace(/<link rel="stylesheet" href="\.\/styles\/main\.css">/, () => `<style>\n${css}\n</style>`);
html = html.replace(/<script src="\.\/engine\/app\.js"><\/script>/, () => `<script>\n${safeScript(js)}\n</script>`);
html = html.replace(
  /\/\* STORY-LOADER:START \*\/[\s\S]*?\/\* STORY-LOADER:END \*\//,
  () => `window.RegresoSeguro.start(${safeScript(JSON.stringify(story))});`
);

/* 5. Verificaciones */
const problems = [];
if (/<link\b(?![^>]*href="data:)/i.test(html)) problems.push('quedó un <link>');
if (/\bsrc="(?!data:)/i.test(html) && /<script[^>]+src=/i.test(html)) problems.push('script externo');
if (/https?:\/\/(?!www\.w3\.org)/i.test(html.replace(/<meta name="description"[^>]*>/, ''))) problems.push('URL externa');
if (/\bIBM\b|carbon|plex/i.test(html.replace(/data:[^"')]+/g, ''))) problems.push('aparece IBM/Carbon/Plex');
if (/story\.json|\.\/assets|\.\.\/assets/.test(html.replace(/data:[^"')]+/g, ''))) problems.push('referencia a archivo local');
if (problems.length) { console.error('✖ Exportación con problemas: ' + problems.join(', ')); process.exit(1); }

writeFileSync(out, html, 'utf-8');
const mb = (Buffer.byteLength(html) / 1048576).toFixed(2);
console.log(`✔ ${out}\n  Tamaño: ${mb} MB`);
