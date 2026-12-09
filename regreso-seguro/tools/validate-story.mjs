#!/usr/bin/env node
/**
 * Validador de story.json para Regreso Seguro.
 * Uso: node tools/validate-story.mjs [ruta/a/story.json]
 * Reglas: ver docs/03-plan-de-construccion.md (Fase 5).
 */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const file = resolve(process.cwd(), process.argv[2] || resolve(here, '../story.json'));
const baseDir = dirname(file);

const ALLOWED_BEATS = new Set([
  'ordinary-world', 'trigger', 'friction', 'refusal', 'criteria',
  'solution-in-context', 'differentiators', 'new-world', 'next-step'
]);
const ALLOWED_STATUS = new Set(['sourced', 'client-validated', 'illustrative', 'needs-verification']);
const EXPECTED_STEPS = 15;
const MAX_WORDS = 45;
const FORBIDDEN_WORLD = [/\bibm\b/i, /\bcarbon\b/i, /\bplex\b/i];

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

let story;
try {
  story = JSON.parse(readFileSync(file, 'utf-8'));
} catch (e) {
  console.error(`✖ No se pudo leer ${file}: ${e.message}`);
  process.exit(1);
}

/* ---- meta ---- */
const HEADER_TAG = 'Que volver a casa no signifique elegir entre la seguridad y el auto';
if (!story.meta) err('Falta "meta"');
else {
  if (story.meta.brand !== 'Regreso Seguro') err('meta.brand debe ser "Regreso Seguro"');
  if (story.meta.tagline !== HEADER_TAG) err('meta.tagline no coincide con el header aprobado');
  if (story.meta.title !== `Regreso Seguro - ${HEADER_TAG}`) err('meta.title no coincide con el header aprobado');
  if (story.meta.language !== 'es') err('meta.language debe ser "es"');
}

/* ---- claims ---- */
const claimIds = new Set();
(story.claims || []).forEach((c, i) => {
  if (!c.id) return err(`claims[${i}] sin id`);
  if (claimIds.has(c.id)) err(`Afirmación duplicada: ${c.id}`);
  claimIds.add(c.id);
  if (!c.statement) err(`${c.id}: falta statement`);
  if (!ALLOWED_STATUS.has(c.status)) err(`${c.id}: estado inválido "${c.status}"`);
  if (!c.source && c.status !== 'illustrative') warn(`${c.id}: sin fuente`);
  if (c.status === 'needs-verification') warn(`${c.id}: marcada como needs-verification`);
});

/* ---- helpers ---- */
const words = (t) => t.trim().split(/\s+/).filter(Boolean).length;
const fileExists = (rel) => existsSync(resolve(baseDir, rel));
const usedClaims = new Set();

/* ---- gate ---- */
if (!story.gate) err('Falta "gate"');
else {
  if (!story.gate.question) err('gate.question vacío');
  if (story.gate.afterStep !== 6) err(`gate.afterStep debe ser 6 (es ${story.gate.afterStep})`);
  (story.gate.claimRefs || []).forEach((r) => {
    if (!claimIds.has(r)) err(`gate: afirmación desconocida ${r}`);
    usedClaims.add(r);
  });
}

/* ---- actos ---- */
const flat = [];
if (!Array.isArray(story.acts) || story.acts.length !== 3) err('Debe haber exactamente 3 actos');
(story.acts || []).forEach((act, ai) => {
  if (act.number !== ai + 1) warn(`Acto ${ai}: number=${act.number}, esperado ${ai + 1}`);
  (act.scenes || []).forEach((scene) => {
    if (!scene.alt) err(`Escena "${scene.name}": falta alt`);
    if (!scene.image) err(`Escena "${scene.name}": falta image`);
    else if (!fileExists(scene.image)) err(`Escena "${scene.name}": no existe ${scene.image}`);
    (scene.steps || []).forEach((step) => flat.push({ act, scene, step, n: flat.length + 1 }));
  });
});

if (flat.length !== EXPECTED_STEPS) err(`Debe haber ${EXPECTED_STEPS} pasos (hay ${flat.length})`);

const frictions = {};
const mirrors = {};
flat.forEach(({ act, scene, step, n }) => {
  const id = `Paso ${n} (${step.beat})`;
  if (!ALLOWED_BEATS.has(step.beat)) err(`${id}: beat inválido`);
  if (!step.text) return err(`${id}: falta text`);

  const wc = words(step.text);
  if (wc > MAX_WORDS) err(`${id}: ${wc} palabras (máx. ${MAX_WORDS})`);

  if (step.camera) {
    if (!step.meaning) err(`${id}: movimiento de cámara sin "meaning"`);
    const c = step.camera;
    if (!Array.isArray(c.zoom) || c.zoom.length !== 2) err(`${id}: camera.zoom debe ser [inicio, fin]`);
    if (!Array.isArray(c.focus) || c.focus.length !== 2) err(`${id}: camera.focus debe ser [x, y]`);
  } else err(`${id}: falta camera`);

  /* Afirmaciones */
  (step.claimRefs || []).forEach((r) => {
    if (!claimIds.has(r)) err(`${id}: afirmación desconocida ${r}`);
    usedClaims.add(r);
  });
  if (/\d{2,}/.test(step.text.replace(/\b\d{1,2}:\d{2}\b/g, '')) && !(step.claimRefs || []).length) {
    warn(`${id}: tiene cifras sin claimRefs`);
  }

  /* Acto I: sin nombre de producto */
  if (act.number === 1 && /regreso\s+seguro/i.test(step.text)) {
    err(`${id}: el Acto I no puede nombrar "Regreso Seguro"`);
  }
  FORBIDDEN_WORLD.forEach((re) => { if (re.test(step.text)) err(`${id}: término prohibido ${step.text.match(re)[0]}`); });

  /* Síntomas y espejos */
  if (step.beat === 'friction') {
    if (!step.symptom) err(`${id}: friction sin "symptom"`);
    else frictions[step.symptom] = n;
  }
  if (step.beat === 'solution-in-context') {
    if (!step.mirrors) err(`${id}: solution-in-context sin "mirrors"`);
    else mirrors[step.mirrors] = n;
  }
  if (step.special && !['jira', 'phones', 'funding-ask', 'funding-close'].includes(step.special)) {
    err(`${id}: special desconocido "${step.special}"`);
  }
});

Object.keys(frictions).forEach((s) => {
  if (!mirrors[s]) err(`Síntoma ${s} (paso ${frictions[s]}) no tiene espejo en el Acto II`);
  else if (mirrors[s] <= frictions[s]) err(`Espejo de ${s} debe ir después del síntoma`);
});
Object.keys(mirrors).forEach((s) => { if (!frictions[s]) err(`Espejo "${s}" sin síntoma en el Acto I`); });

/* Orden de espejos igual al de síntomas */
const sOrder = Object.keys(frictions).sort((a, b) => frictions[a] - frictions[b]).join('');
const mOrder = Object.keys(mirrors).sort((a, b) => mirrors[a] - mirrors[b]).join('');
if (sOrder !== mOrder) err(`Orden de espejos (${mOrder}) distinto al de síntomas (${sOrder})`);

/* Paso 13 espeja el paso 1 */
const s13 = flat[12];
if (!s13 || s13.step.mirrorOf !== 1) err('El paso 13 debe declarar "mirrorOf": 1');

/* Afirmaciones sin usar */
claimIds.forEach((c) => { if (!usedClaims.has(c)) warn(`Afirmación ${c} no se usa en pantalla (respaldo para el Q&A)`); });

/* ---- overlays ---- */
const ov = story.overlays || {};
if (ov.jira) {
  if (!ov.jira.src || !fileExists(ov.jira.src)) err(`Gráfico Jira inexistente: ${ov.jira.src}`);
  if (!ov.jira.alt) err(`Gráfico Jira sin alt: ${ov.jira.src}`);
}
(ov.phones || []).forEach((p) => {
  if (!p.src || !fileExists(p.src)) err(`Captura MVP inexistente: ${p.src}`);
  if (!p.alt) err(`Captura MVP sin alt: ${p.src}`);
});
if ((ov.phones || []).length !== 3) err('Se esperan 3 capturas del MVP');
const F = ov.funding;
if (!F) err('Falta overlays.funding');
else if (F.raised + F.ask !== F.total) err(`Fondeo inconsistente: ${F.raised} + ${F.ask} ≠ ${F.total}`);

/* ---- salida ---- */
console.log(`\nValidando ${file}`);
console.log(`Pasos: ${flat.length} · Afirmaciones: ${claimIds.size}`);
if (warnings.length) { console.log(`\n⚠ ${warnings.length} advertencia(s):`); warnings.forEach((w) => console.log('  • ' + w)); }
if (errors.length) {
  console.log(`\n✖ ${errors.length} error(es):`); errors.forEach((e) => console.log('  • ' + e));
  console.log('\nValidación FALLIDA\n');
  process.exit(1);
}
console.log('\n✔ Validación OK\n');
