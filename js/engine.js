// Predi engine: trains four classifiers in the browser and combines them.
// Training cases are generated (seeded) from the symptom profiles in data.js.

import { SYMPTOMS, DISEASES } from './data.js';

const F = SYMPTOMS.length;
const K = DISEASES.length;
const sIndex = Object.fromEntries(SYMPTOMS.map((s, i) => [s.id, i]));

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function softmax(v, temp = 1) {
  let m = -Infinity;
  for (const x of v) if (x > m) m = x;
  const e = v.map((x) => Math.exp((x - m) * temp));
  const s = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / s);
}

const argmax = (v) => v.reduce((bi, x, i, a) => (x > a[bi] ? i : bi), 0);

// ---------- synthetic case generation ----------
function makeSample(k, rand) {
  const prof = DISEASES[k].p;
  const dense = new Uint8Array(F);
  for (let tries = 0; tries < 20; tries++) {
    dense.fill(0);
    for (let f = 0; f < F; f++) {
      const p = prof[SYMPTOMS[f].id] ?? 0.012; // small background noise
      // users rarely report everything, so true symptoms are sometimes left out
      const reported = p > 0.012 ? p * 0.7 : p;
      if (rand() < reported) dense[f] = 1;
    }
    if (dense[sIndex.high_fever]) dense[sIndex.fever] = 1;
    let n = 0;
    for (let f = 0; f < F; f++) n += dense[f];
    if (n >= 2) break;
  }
  const idx = [];
  for (let f = 0; f < F; f++) if (dense[f]) idx.push(f);
  return { dense, idx, y: k };
}

function buildDataset(perClass, seed) {
  const rand = mulberry32(seed);
  const all = [];
  for (let k = 0; k < K; k++) for (let i = 0; i < perClass; i++) all.push(makeSample(k, rand));
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}

// ---------- Naive Bayes (Bernoulli) ----------
function trainNB(data, { alpha }) {
  const cnt = Array.from({ length: K }, () => new Float64Array(F));
  const nk = new Float64Array(K);
  for (const s of data) { nk[s.y]++; for (const f of s.idx) cnt[s.y][f]++; }
  const logT = [], log1m = [], base = [], prior = [];
  for (let k = 0; k < K; k++) {
    const lt = new Float64Array(F), l1 = new Float64Array(F);
    let b = 0;
    for (let f = 0; f < F; f++) {
      const th = (cnt[k][f] + alpha) / (nk[k] + 2 * alpha);
      lt[f] = Math.log(th); l1[f] = Math.log(1 - th); b += l1[f];
    }
    logT.push(lt); log1m.push(l1); base.push(b);
    prior.push(Math.log((nk[k] + 1) / (data.length + K)));
  }
  return (x) => {
    const sc = new Array(K);
    for (let k = 0; k < K; k++) {
      let s = prior[k] + base[k];
      for (let f = 0; f < F; f++) if (x[f]) s += logT[k][f] - log1m[k][f];
      sc[k] = s;
    }
    return softmax(sc);
  };
}

// ---------- Linear SVM (one-vs-rest, Pegasos) ----------
function trainSVM(data, { lambda }, seed = 7) {
  const rand = mulberry32(seed);
  const W = Array.from({ length: K }, () => new Float64Array(F + 1));
  const order = data.map((_, i) => i);
  let t = 0;
  for (let epoch = 0; epoch < 12; epoch++) {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    for (const oi of order) {
      const s = data[oi];
      t++;
      const eta = 1 / (lambda * t);
      for (let k = 0; k < K; k++) {
        const w = W[k];
        let dot = w[F];
        for (const f of s.idx) dot += w[f];
        const y = s.y === k ? 1 : -1;
        const shrink = 1 - eta * lambda;
        for (let f = 0; f <= F; f++) w[f] *= shrink;
        if (y * dot < 1) {
          w[F] += eta * y;
          for (const f of s.idx) w[f] += eta * y;
        }
      }
    }
  }
  return (x) => {
    const sc = new Array(K);
    for (let k = 0; k < K; k++) {
      let d = W[k][F];
      for (let f = 0; f < F; f++) if (x[f]) d += W[k][f];
      sc[k] = d;
    }
    return softmax(sc, 4);
  };
}

// ---------- Decision tree (Gini) ----------
function trainTree(data, { depth }) {
  function counts(ids) {
    const c = new Float64Array(K);
    for (const i of ids) c[data[i].y]++;
    return c;
  }
  const gini = (c, n) => { let g = 1; for (let k = 0; k < K; k++) g -= (c[k] / n) ** 2; return g; };
  function leaf(c, n) {
    const p = Array.from(c, (v) => (v + 0.05) / (n + 0.05 * K));
    return { p };
  }
  function build(ids, d) {
    const n = ids.length;
    const c = counts(ids);
    if (d >= depth || n < 4 || c.some((v) => v === n)) return leaf(c, n);
    const parent = gini(c, n);
    let best = null;
    for (let f = 0; f < F; f++) {
      const c1 = new Float64Array(K);
      let n1 = 0;
      for (const i of ids) if (data[i].dense[f]) { c1[data[i].y]++; n1++; }
      const n0 = n - n1;
      if (n1 < 2 || n0 < 2) continue;
      const c0 = Float64Array.from(c, (v, k) => v - c1[k]);
      const gain = parent - (n1 / n) * gini(c1, n1) - (n0 / n) * gini(c0, n0);
      if (!best || gain > best.gain) best = { f, gain };
    }
    if (!best || best.gain < 1e-4) return leaf(c, n);
    const yes = [], no = [];
    for (const i of ids) (data[i].dense[best.f] ? yes : no).push(i);
    return { f: best.f, yes: build(yes, d + 1), no: build(no, d + 1) };
  }
  const root = build(data.map((_, i) => i), 0);
  return (x) => {
    let node = root;
    while (node.f !== undefined) node = x[node.f] ? node.yes : node.no;
    return node.p;
  };
}

// ---------- Gradient boosting (softmax, depth-1 trees) ----------
function trainGB(data, { rounds, lr }) {
  const N = data.length;
  const Fm = Array.from({ length: N }, () => new Float64Array(K));
  const stumps = []; // per round: array of K stumps
  const scale = (K - 1) / K;
  for (let r = 0; r < rounds; r++) {
    const P = Fm.map((row) => softmax(Array.from(row)));
    const round = [];
    for (let k = 0; k < K; k++) {
      let totR = 0, totH = 0, totN = N;
      const s1 = new Float64Array(F), h1 = new Float64Array(F), n1 = new Float64Array(F);
      for (let i = 0; i < N; i++) {
        const p = P[i][k];
        const res = (data[i].y === k ? 1 : 0) - p;
        const h = p * (1 - p);
        totR += res; totH += h;
        for (const f of data[i].idx) { s1[f] += res; h1[f] += h; n1[f]++; }
      }
      let bf = -1, bg = -Infinity;
      for (let f = 0; f < F; f++) {
        const nn1 = n1[f], nn0 = totN - nn1;
        if (nn1 < 2 || nn0 < 2) continue;
        const g = (s1[f] * s1[f]) / nn1 + ((totR - s1[f]) ** 2) / nn0;
        if (g > bg) { bg = g; bf = f; }
      }
      if (bf < 0) { round.push(null); continue; }
      const vYes = (scale * s1[bf]) / (h1[bf] + 1e-6);
      const vNo = (scale * (totR - s1[bf])) / (totH - h1[bf] + 1e-6);
      const clamp = (v) => Math.max(-4, Math.min(4, v));
      const st = { f: bf, yes: lr * clamp(vYes), no: lr * clamp(vNo) };
      round.push(st);
      for (let i = 0; i < N; i++) Fm[i][k] += data[i].dense[bf] ? st.yes : st.no;
    }
    stumps.push(round);
  }
  return (x) => {
    const sc = new Array(K).fill(0);
    for (const round of stumps) {
      for (let k = 0; k < K; k++) {
        const st = round[k];
        if (st) sc[k] += x[st.f] ? st.yes : st.no;
      }
    }
    return softmax(sc);
  };
}

// ---------- model selection ----------
const accuracy = (predict, data) => {
  let ok = 0;
  for (const s of data) if (argmax(predict(s.dense)) === s.y) ok++;
  return ok / data.length;
};

function gridSearch(trainFn, grid, fit, val, all) {
  let best = grid[0], bestAcc = -1;
  for (const params of grid) {
    const a = accuracy(trainFn(fit, params), val);
    if (a > bestAcc) { bestAcc = a; best = params; }
  }
  return { params: best, model: trainFn(all, best), valAccuracy: bestAcc };
}

export const MODEL_INFO = [
  { key: 'svm', name: 'Support Vector Machine', how: 'Finds the boundary that best separates each condition from the rest.' },
  { key: 'tree', name: 'Decision Tree', how: 'Asks a chain of yes/no questions about symptoms.' },
  { key: 'gb', name: 'Gradient Boosting', how: 'Adds many small decision rules, each correcting the last.' },
  { key: 'nb', name: 'Naïve Bayes', how: 'Weighs how often each symptom appears with each condition.' },
];

export function buildEngine() {
  const data = buildDataset(70, 2025);
  const half = Math.floor(data.length / 2);
  const train = data.slice(0, half);       // 50% training
  const test = data.slice(half);           // 50% testing
  const cut = Math.floor(train.length * 0.7);
  const fit = train.slice(0, cut);         // 70% of training: fit
  const val = train.slice(cut);            // 30% of training: validate

  const models = {
    svm: gridSearch(trainSVM, [{ lambda: 0.001 }, { lambda: 0.01 }, { lambda: 0.1 }], fit, val, train),
    tree: gridSearch(trainTree, [{ depth: 6 }, { depth: 10 }, { depth: 14 }], fit, val, train),
    gb: gridSearch(trainGB, [{ rounds: 20, lr: 0.4 }, { rounds: 30, lr: 0.25 }], fit, val, train),
    nb: gridSearch(trainNB, [{ alpha: 0.5 }, { alpha: 1 }, { alpha: 2 }], fit, val, train),
  };
  const stats = {};
  for (const info of MODEL_INFO) stats[info.key] = accuracy(models[info.key].model, test);
  const total = Object.values(stats).reduce((a, b) => a + b, 0);
  const weights = Object.fromEntries(Object.entries(stats).map(([k, v]) => [k, v / total]));

  function vector(ids) {
    const x = new Uint8Array(F);
    for (const id of ids) if (id in sIndex) x[sIndex[id]] = 1;
    if (x[sIndex.high_fever]) x[sIndex.fever] = 1;
    return x;
  }

  function predict(selectedIds) {
    const x = vector(selectedIds);
    const per = {};
    const agg = new Array(K).fill(0);
    for (const info of MODEL_INFO) {
      const p = models[info.key].model(x);
      const top = argmax(p);
      per[info.key] = { top, prob: p[top] };
      for (let k = 0; k < K; k++) agg[k] += weights[info.key] * p[k];
    }
    const ranked = agg.map((p, k) => ({ k, p })).sort((a, b) => b.p - a.p);
    const best = ranked[0], second = ranked[1];
    const agreeing = MODEL_INFO.filter((m) => per[m.key].top === best.k).length;
    const profile = Object.entries(DISEASES[best.k].p).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const selected = new Set(selectedIds);
    const coverage = profile.reduce((s, [id, p]) => s + (selected.has(id) ? p : 0), 0) / profile.reduce((s, [, p]) => s + p, 0);
    const margin = (best.p - second.p) / best.p;
    const agreement = agreeing / MODEL_INFO.length;
    const confidence = Math.min(0.99, best.p * (0.6 + 0.4 * agreement) * (0.6 + 0.4 * coverage) * (0.7 + 0.3 * margin));
    return { ranked, per, agreeing, coverage, margin, confidence, topProb: best.p };
  }

  return { predict, stats, weights, sizes: { train: train.length, test: test.length, cases: data.length } };
}

export { argmax };
