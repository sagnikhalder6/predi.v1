import { AREAS, SYMPTOMS, SYNONYMS, DISEASES, RED_FLAGS, regionAlert } from './data.js';
import { buildEngine, MODEL_INFO } from './engine.js';

const $ = (id) => document.getElementById(id);
const symById = Object.fromEntries(SYMPTOMS.map((s) => [s.id, s]));

const state = { profile: null, selected: new Set(), engine: null };

/* ---------- tiny DOM helper (never uses innerHTML, so user text is safe) ---------- */
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, '');
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) el.append(kid instanceof Node ? kid : document.createTextNode(kid));
  return el;
}
const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); };
const pct = (v) => `${Math.round(v * 100)}%`;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.id);
  toast.id = setTimeout(() => { t.hidden = true; }, 3200);
}

function goTo(el) {
  el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

/* ---------- engine (trained off the main flow so the page paints first) ---------- */
const engineReady = new Promise((resolve) => {
  const start = () => setTimeout(() => {
    state.engine = buildEngine();
    renderEngineTable();
    resolve(state.engine);
  }, 30);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
});

function renderEngineTable() {
  const { stats, sizes } = state.engine;
  const body = $('engine-body');
  clear(body);
  for (const m of MODEL_INFO) {
    body.append(h('tr', {}, h('td', {}, m.name), h('td', {}, m.how), h('td', { class: 'num' }, pct(stats[m.key]))));
  }
  $('engine-status').textContent = `Trained on ${sizes.train} simulated cases and tested on ${sizes.test} unseen ones.`;
}

/* ---------- step 1: profile ---------- */
const nameEl = $('f-name'), ageEl = $('f-age'), locEl = $('f-location');

const measureCtx = document.createElement('canvas').getContext('2d');
function fitInput(el) {
  const cs = getComputedStyle(el);
  measureCtx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  let text = el.value || el.placeholder || '';
  if (el.tagName === 'SELECT') text = el.options[el.selectedIndex].text;
  const extra = el.tagName === 'SELECT' ? parseFloat(cs.fontSize) * 0.75 : parseFloat(cs.fontSize) * 0.12;
  const w = measureCtx.measureText(text).width + extra + 4;
  el.style.width = `${Math.ceil(w)}px`;
}
const fitters = [nameEl, ageEl, $('f-gender'), locEl];
const fitAll = () => fitters.forEach(fitInput);
fitters.forEach((el) => { el.addEventListener('input', () => fitInput(el)); el.addEventListener('change', () => fitInput(el)); });
fitAll();
window.addEventListener('resize', fitAll);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);

$('profile-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const err = $('profile-error');
  const age = Number.parseInt(ageEl.value, 10);
  const location = locEl.value.trim();
  let msg = '';
  let focus = null;
  if (!Number.isFinite(age) || age < 0 || age > 120) { msg = 'Enter your age as a whole number from 0 to 120.'; focus = ageEl; }
  else if (!location) { msg = 'Enter your city or region so Predi can add local warnings.'; focus = locEl; }
  if (msg) { err.textContent = msg; err.hidden = false; focus.focus(); return; }
  err.hidden = true;
  state.profile = { name: nameEl.value.trim(), age, gender: $('f-gender').value, location };
  $('sym-name').textContent = state.profile.name ? `, ${state.profile.name}` : '';
  $('symptoms').hidden = false;
  renderChips();
  renderTray();
  goTo($('symptoms'));
  setTimeout(() => $('free-text').focus({ preventScroll: true }), reduceMotion ? 0 : 600);
});

/* ---------- step 2: symptoms ---------- */
const areaSel = $('area-filter');
areaSel.append(h('option', { value: 'all' }, 'All body areas'));
AREAS.forEach((a) => areaSel.append(h('option', { value: a.id }, a.label)));
areaSel.addEventListener('change', renderChips);

function renderChips() {
  const host = $('chip-groups');
  clear(host);
  const filter = areaSel.value;
  for (const area of AREAS) {
    if (filter !== 'all' && filter !== area.id) continue;
    const chips = h('div', { class: 'chips' });
    SYMPTOMS.filter((s) => s.area === area.id).forEach((s) => {
      chips.append(h('button', {
        type: 'button', class: 'chip', 'aria-pressed': String(state.selected.has(s.id)), 'data-id': s.id,
        onclick: () => toggle(s.id),
      }, s.label));
    });
    host.append(h('div', { class: 'chip-group' }, h('h4', {}, area.label), chips));
  }
}

function toggle(id) {
  if (state.selected.has(id)) state.selected.delete(id); else state.selected.add(id);
  syncSymptomUI();
}

function syncSymptomUI() {
  document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(state.selected.has(c.dataset.id))));
  renderTray();
}

function renderTray() {
  const list = $('tray-list');
  clear(list);
  [...state.selected].forEach((id) => {
    list.append(h('li', {}, symById[id].label,
      h('button', { type: 'button', 'aria-label': `Remove ${symById[id].label}`, onclick: () => toggle(id) }, '×')));
  });
  const n = state.selected.size;
  $('tray-count').textContent = String(n);
  $('tray-empty').hidden = n > 0;
  $('tray-note').hidden = n === 0 || n >= 3;
  $('run').disabled = n === 0;
  $('clear-symptoms').hidden = n === 0;
}

$('clear-symptoms').addEventListener('click', () => { state.selected.clear(); syncSymptomUI(); $('free-feedback').textContent = ''; });

/* ----- free-text parsing: normalise, map colloquial phrases, tolerate small typos ----- */
const PHRASES = Object.entries(SYNONYMS)
  .flatMap(([id, list]) => list.map((p) => ({ id, phrase: normalise(p) })))
  .sort((a, b) => b.phrase.length - a.phrase.length);

const NEGATIONS = ['no', 'not', 'without', 'never', 'dont', 'doesnt', 'havent', 'nothing'];
const STOP = new Set(['i', 'ive', 'im', 'have', 'has', 'had', 'a', 'an', 'and', 'with', 'since', 'for', 'days', 'day', 'week', 'weeks', 'hours', 'yesterday', 'today', 'feeling', 'feel', 'am', 'having', 'my', 'the', 'is', 'are', 'some', 'bit', 'little', 'very', 'too', 'much', 'been', 'got', 'getting', 'also', 'but', 'of', 'in', 'on', 'it', 'to', 'lot', 'really', 'quite', 'pain', 'then', 'now', 'last', 'two', 'three', 'one', 'few', 'morning', 'night', 'bad', 'mild', 'slight', 'slightly', 'severe', 'about', 'around', 'like', 'sort', 'kind', 'think', 'maybe', 'when', 'after', 'before', 'again', 'still', 'and', 'or', 'there', 'from', 'that', 'this', 'been', 'can', 'will', 'me', 'ill', 'sick']);

function normalise(s) {
  return s.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9\s-]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
}

function lev1(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function parseSymptoms(raw) {
  let text = ` ${normalise(raw)} `;
  const found = [];   // {id, said}
  const negated = [];
  for (const { id, phrase } of PHRASES) {
    const re = new RegExp(`(^|\\s)${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=\\s)`);
    let m;
    while ((m = re.exec(text))) {
      const start = m.index + m[1].length;
      const before = text.slice(0, start).trim().split(' ').slice(-3);
      const isNeg = before.some((w) => NEGATIONS.includes(w));
      (isNeg ? negated : found).push({ id, said: phrase });
      text = text.slice(0, start) + ' '.repeat(phrase.length) + text.slice(start + phrase.length);
    }
  }
  // fuzzy match leftover single words against single-word synonyms
  const singles = PHRASES.filter((p) => !p.phrase.includes(' ') && p.phrase.length >= 6);
  const leftovers = [];
  for (const tok of text.split(/\s+/).filter(Boolean)) {
    if (STOP.has(tok) || NEGATIONS.includes(tok) || tok.length < 4 || /^\d+$/.test(tok)) continue;
    const hit = tok.length >= 6 ? singles.find((p) => lev1(tok, p.phrase)) : null;
    if (hit) found.push({ id: hit.id, said: tok }); else leftovers.push(tok);
  }
  return { found, negated, leftovers };
}

$('free-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('free-text');
  const raw = input.value.trim();
  const fb = $('free-feedback');
  clear(fb);
  if (!raw) { fb.append(h('span', { class: 'warn' }, 'Type a symptom first, for example "sore throat and cough".')); input.focus(); return; }
  const { found, negated, leftovers } = parseSymptoms(raw);
  const added = [];
  found.forEach(({ id, said }) => {
    if (!state.selected.has(id)) added.push(`"${said}" as ${symById[id].label.toLowerCase()}`);
    state.selected.add(id);
  });
  syncSymptomUI();
  const parts = [];
  if (added.length) parts.push(h('span', { class: 'ok' }, `Added ${added.join(', ')}. `));
  else if (found.length) parts.push(h('span', { class: 'ok' }, 'Those symptoms are already in your list. '));
  if (negated.length) parts.push(h('span', {}, `Skipped ${[...new Set(negated.map((n) => symById[n.id].label.toLowerCase()))].join(', ')} because you said you do not have ${negated.length > 1 ? 'them' : 'it'}. `));
  if (leftovers.length) parts.push(h('span', { class: 'warn' }, `Could not match "${leftovers.join(' ')}". Try another word or pick it from the list.`));
  if (!found.length && !leftovers.length && !negated.length) parts.push(h('span', { class: 'warn' }, 'No symptoms recognised. Try simpler words or pick from the list.'));
  fb.append(...parts);
  if (found.length) input.value = '';
});

/* ---------- step 3: run + results ---------- */
$('run').addEventListener('click', async () => {
  const btn = $('run');
  btn.disabled = true;
  btn.textContent = 'Running…';
  const engine = state.engine || await engineReady;
  const ids = [...state.selected];
  const result = engine.predict(ids);
  renderResults(result, ids, engine);
  btn.textContent = 'Run assessment';
  btn.disabled = state.selected.size === 0;
  $('results').hidden = false;
  goTo($('results'));
  setTimeout(() => $('results').focus({ preventScroll: true }), reduceMotion ? 0 : 500);
});

function renderResults(r, ids, engine) {
  const { profile } = state;
  const top = DISEASES[r.ranked[0].k];
  const month = new Date().getMonth() + 1;
  const who = [profile.name, `${profile.age}`, profile.gender === 'other' ? null : profile.gender, profile.location].filter(Boolean);
  $('res-for').textContent = `${profile.name ? `${profile.name}, based` : 'Based'} on ${ids.length} symptom${ids.length === 1 ? '' : 's'} reported by a ${profile.age}-year-old in ${profile.location}, the most likely condition is:`;
  $('res-title').textContent = top.name;
  $('res-desc').textContent = top.description;

  // confidence
  const c = r.confidence;
  $('conf-num').textContent = pct(c);
  const word = c < 0.35 ? 'Low confidence' : c < 0.65 ? 'Moderate confidence' : 'High confidence';
  $('conf-word').textContent = word;
  $('conf-rule').setAttribute('aria-label', `${pct(c)} confidence`);
  const fill = $('conf-fill');
  fill.style.width = '0%';
  requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.width = pct(c); }));
  $('cp-agree').textContent = `${r.agreeing} of 4 models`;
  $('cp-margin').textContent = pct(r.margin);
  $('cp-cover').textContent = pct(r.coverage);

  // alternatives
  const alt = $('alt-list');
  clear(alt);
  r.ranked.slice(1, 5).forEach(({ k, p }) => {
    alt.append(h('li', {},
      h('span', { class: 'alt-name' }, DISEASES[k].name),
      h('span', { class: 'alt-pct' }, pct(p)),
      h('span', { class: 'bar', 'aria-hidden': 'true' }, h('span', { style: `width:${Math.max(2, p * 100)}%` }))));
  });

  // region
  const region = regionAlert(profile.location, profile.age, month);
  $('region-text').textContent = region.text;
  $('region-note').textContent = region.recognised
    ? `Based on ${region.regionLabel} and the current month.`
    : `Predi has no detailed data for "${profile.location}", so this is a general seasonal note.`;

  // precautions + seek care
  const prec = $('prec-list');
  clear(prec);
  top.precautions.forEach((p) => prec.append(h('li', {}, p)));
  $('seek-text').textContent = top.seek;
  $('urgency-text').textContent = { low: 'This condition is usually mild.', moderate: 'This condition usually needs a doctor if it does not improve.', high: 'This condition can become serious without treatment, so get checked soon.' }[top.urgency];

  // red flags (independent of the models)
  const flags = RED_FLAGS.filter((f) => f.test(state.selected)).map((f) => f.text);
  const rf = $('redflag');
  clear(rf);
  if (flags.length) {
    rf.append(h('strong', {}, 'Some of what you reported can be serious'), ...flags.map((t) => h('p', {}, t)), h('p', {}, 'Please seek medical care today, or call your local emergency number if it is getting worse.'));
    rf.hidden = false;
  } else rf.hidden = true;

  // per-model table
  const body = $('models-body');
  clear(body);
  MODEL_INFO.forEach((m) => {
    const o = r.per[m.key];
    body.append(h('tr', {}, h('td', {}, m.name), h('td', {}, DISEASES[o.top].name), h('td', { class: 'num' }, pct(o.prob)), h('td', { class: 'num' }, pct(engine.weights[m.key]))));
  });
}

/* ---------- step 4: next actions ---------- */
function resetAll() {
  state.selected.clear();
  state.profile = null;
  $('profile-form').reset();
  fitAll();
  $('free-text').value = '';
  clear($('free-feedback'));
  areaSel.value = 'all';
  $('symptoms').hidden = true;
  $('results').hidden = true;
}

$('modify').addEventListener('click', () => { goTo($('symptoms')); setTimeout(() => $('free-text').focus({ preventScroll: true }), reduceMotion ? 0 : 500); });

$('new-assessment').addEventListener('click', () => {
  resetAll();
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  setTimeout(() => nameEl.focus({ preventScroll: true }), reduceMotion ? 0 : 500);
});

$('exit').addEventListener('click', () => {
  resetAll();
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  toast('Cleared. Nothing was stored.');
});
