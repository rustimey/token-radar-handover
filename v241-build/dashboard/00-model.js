const ASOF = '2026-11-14';
const DAY = 86400000;
const GAS = { Ethereum: 6.4, Arbitrum: 0.35, Base: 0.12, Binance: 0.18, Solana: 0.03, Avalanche: 0.22, Polygon: 0.04, Optimism: 0.16, Linea: 0.14, Tron: 0.9, 'Hyperliquid L1': 0.05, Monad: 0.05, Bitcoin: 1.2 };
const SCREENCATS = { CEX: 1, Bridge: 1, 'Canonical Bridge': 1, 'Liquid Staking': 1, 'Liquid Restaking': 1, 'Restaked BTC': 1 };
const ARCH = [
  [/^(Lending|CDP|CDP Manager)$/, 'a USDC supply position plus a small borrow against it'],
  [/^Dexs$/, 'the deepest USDC liquidity pool'],
  [/^(Yield|Yield Aggregator|Risk Curators|Onchain Capital Allocator|Liquidity Manager|Leveraged Farming|Farm)$/, 'the flagship vault deposit'],
  [/^(Derivatives|Options|Options Vault)$/, 'a small hedged position'],
  [/^Basis Trading$/, 'a spot long hedged with a short perp'],
  [/^RWA$/, 'the yield-bearing asset, minted directly'],
  [/^Indexes$/, 'the index basket'],
  [/^Launchpad$/, 'a commitment to the current sale round'],
  [/^(Payments|Crypto Card Issuer)$/, 'a funded account plus one routed payment'],
];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const r2 = (v) => Math.round(v * 100) / 100;
const r4 = (v) => Math.round(v * 10000) / 10000;
const money = (v) => '$' + Math.round(v).toLocaleString('en-US');
function fnv(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function median(a) { const s = [...a].sort((x, y) => x - y); const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
function quant(a, q) { const s = [...a].sort((x, y) => x - y); const i = (s.length - 1) * q; const lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo); }
function ageDays(p) { if (!p.listed_at) return null; const d = (Date.parse(ASOF) - Date.parse(p.listed_at.slice(0, 10))) / DAY; return Number.isFinite(d) ? Math.max(0, Math.round(d)) : null; }
function solve(A, b) {
  const n = b.length; const M = A.map((row, i) => [...row, b[i]]);
  for (let c = 0; c < n; c++) {
    let piv = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    const t = M[c]; M[c] = M[piv]; M[piv] = t;
    const d = M[c][c] || 1e-12;
    for (let r = 0; r < n; r++) { if (r === c) continue; const f = M[r][c] / d; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  return M.map((row, i) => row[n] / (row[i] || 1e-12));
}
function design(p, terms, medAge) {
  const a = ageDays(p); const age = a === null ? medAge : a;
  const v = { int: 1, tvl: Math.log10(Math.max(p.tvl_usd, 1)), age: Math.log10(Math.max(age, 1)), chains: Math.log10(Math.max(p.chains.length, 1)), growth: clamp((p.change_7d || 0) / 100, -0.5, 1) };
  return terms.filter((t) => t !== 'fam').map((t) => v[t]);
}
function fitModel(rows, terms) {
  const ages = rows.map(ageDays).filter((x) => x !== null);
  const medAge = ages.length ? median(ages) : 365;
  const X = rows.map((p) => design(p, terms, medAge));
  const y = rows.map((p) => Math.log10(p.mcap_usd));
  const k = X[0].length;
  const wls = (w) => {
    const A = Array.from({ length: k }, () => new Array(k).fill(0)); const b = new Array(k).fill(0);
    for (let i = 0; i < rows.length; i++) for (let a = 0; a < k; a++) { b[a] += w[i] * X[i][a] * y[i]; for (let c = 0; c < k; c++) A[a][c] += w[i] * X[i][a] * X[i][c]; }
    for (let a = 0; a < k; a++) A[a][a] += 1e-9;
    return solve(A, b);
  };
  let beta = wls(rows.map(() => 1));
  for (let it = 0; it < 10; it++) {
    const res = rows.map((p, i) => y[i] - X[i].reduce((s, v, j) => s + v * beta[j], 0));
    const mad = median(res.map((r) => Math.abs(r - median(res)))) || 1e-9;
    const c = 1.345 * 1.4826 * mad;
    beta = wls(res.map((r) => (r === 0 ? 1 : Math.min(1, c / Math.abs(r)))));
  }
  const fam = {}; const famN = {};
  if (terms.includes('fam')) {
    const groups = {};
    rows.forEach((p, i) => { const pred = X[i].reduce((s, v, j) => s + v * beta[j], 0); (groups[p.category] = groups[p.category] || []).push(y[i] - pred); });
    for (const cat of Object.keys(groups)) { famN[cat] = groups[cat].length; fam[cat] = groups[cat].length >= 4 ? (groups[cat].length / (groups[cat].length + 4)) * (groups[cat].reduce((s, v) => s + v, 0) / groups[cat].length) : 0; }
  }
  return { beta, medAge, fam, famN, terms };
}
function predict(m, p) {
  const x = design(p, m.terms, m.medAge);
  let v = x.reduce((s, val, j) => s + val * m.beta[j], 0);
  if (m.terms.includes('fam')) v += m.fam[p.category] || 0;
  return v;
}
function errMetrics(pairs) {
  const errs = pairs.map(([pr, ac]) => Math.abs(pr - ac));
  const med = Math.pow(10, median(errs));
  const w2 = errs.filter((e) => e <= Math.log10(2)).length / errs.length;
  const rank = (v) => { const o = v.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]); const r = new Array(v.length); o.forEach(([, i], j) => { r[i] = j; }); return r; };
  const ra = rank(pairs.map(([, ac]) => ac)); const rp = rank(pairs.map(([pr]) => pr));
  const n = pairs.length; let d2 = 0; for (let i = 0; i < n; i++) d2 += (ra[i] - rp[i]) ** 2;
  return { n, medianErr: med, within2: w2, spearman: 1 - (6 * d2) / (n * (n * n - 1)) };
}
function evaluate(fit, terms) {
  const cvPairs = [];
  for (let f = 0; f < 5; f++) {
    const tr = fit.filter((p) => fnv(p.slug) % 5 !== f); const te = fit.filter((p) => fnv(p.slug) % 5 === f);
    const m = fitModel(tr, terms);
    for (const p of te) cvPairs.push([predict(m, p), Math.log10(p.mcap_usd)]);
  }
  const dated = fit.filter((p) => p.listed_at).sort((a, b) => (a.listed_at < b.listed_at ? -1 : a.listed_at > b.listed_at ? 1 : a.slug < b.slug ? -1 : 1));
  const half = Math.floor(dated.length / 2);
  const tm = fitModel(dated.slice(0, half), terms);
  const tPairs = dated.slice(half).map((p) => [predict(tm, p), Math.log10(p.mcap_usd)]);
  return { cv: errMetrics(cvPairs), temp: errMetrics(tPairs), trainN: half, testN: dated.length - half, splitDate: dated[half] ? dated[half].listed_at : null, nullExcluded: fit.length - dated.length };
}
function selectTerms(fit) {
  let terms = ['int', 'tvl', 'age', 'chains', 'growth', 'fam'];
  let cur = evaluate(fit, terms);
  const steps = [];
  for (;;) {
    let worst = null;
    for (const t of terms) {
      if (t === 'int' || t === 'tvl') continue;
      const sub = terms.filter((x) => x !== t);
      const m = evaluate(fit, sub);
      const dCv = cur.cv.medianErr - m.cv.medianErr; const dTp = cur.temp.medianErr - m.temp.medianErr;
      if ((dCv > 1e-9 || dTp > 1e-9) && (!worst || dCv + dTp > worst.gain)) worst = { term: t, gain: dCv + dTp, sub, m };
    }
    if (!worst) break;
    steps.push({ term: worst.term, decision: 'drop', cvWith: cur.cv.medianErr, cvWithout: worst.m.cv.medianErr, tempWith: cur.temp.medianErr, tempWithout: worst.m.temp.medianErr });
    terms = worst.sub; cur = worst.m;
  }
  for (const t of ['age', 'chains', 'growth', 'fam']) if (terms.includes(t)) {
    const sub = terms.filter((x) => x !== t); const m = evaluate(fit, sub);
    steps.push({ term: t, decision: 'keep', cvWith: cur.cv.medianErr, cvWithout: m.cv.medianErr, tempWith: cur.temp.medianErr, tempWithout: m.temp.medianErr });
  }
  return { terms, steps, metrics: cur };
}
function groupRates(P, launched, keyFn) {
  const G = 144 / 758; const groups = {};
  for (const p of P) { const k = keyFn(p); (groups[k] = groups[k] || { n: 0, t: 0 }); groups[k].n++; if (launched(p)) groups[k].t++; }
  const out = {};
  for (const k of Object.keys(groups)) out[k] = (groups[k].t + 20 * G) / (groups[k].n + 20);
  return out;
}
export function buildBoard(snapshot) {
  const P = snapshot.protocols;
  const watch = new Set(snapshot.watchlist);
  const launched = (p) => p.symbol != null && p.mcap_usd != null;
  const traded = P.filter(launched);
  const sane = traded.filter((p) => p.category !== 'CEX' && p.category !== 'Chain');
  const fit = sane.filter((p) => p.mcap_usd > 0 && p.tvl_usd > 0 && p.mcap_usd / p.tvl_usd > 0.001 && p.mcap_usd / p.tvl_usd < 1000);
  const sel = selectTerms(fit);
  const terms = sel.terms;
  const model = fitModel(fit, terms);
  const oof = [];
  for (let f = 0; f < 5; f++) {
    const tr = fit.filter((p) => fnv(p.slug) % 5 !== f); const te = fit.filter((p) => fnv(p.slug) % 5 === f);
    const m = fitModel(tr, terms);
    for (const p of te) oof.push({ p, res: Math.log10(p.mcap_usd) - predict(m, p) });
  }
  const tvls = fit.map((p) => p.tvl_usd).sort((a, b) => a - b);
  const terc = [quant(tvls, 1 / 3), quant(tvls, 2 / 3)];
  const segOf = (tvl) => (tvl <= terc[0] ? 0 : tvl <= terc[1] ? 1 : 2);
  const segments = [0, 1, 2].map((s) => {
    const rs = oof.filter((o) => segOf(o.p.tvl_usd) === s).map((o) => o.res);
    const w2 = rs.filter((r) => Math.abs(r) <= Math.log10(2)).length / rs.length;
    return { n: rs.length, q20: quant(rs, 0.2), q80: quant(rs, 0.8), q10: quant(rs, 0.1), q90: quant(rs, 0.9), cover: rs.filter((r) => r >= quant(rs, 0.2) && r <= quant(rs, 0.8)).length / rs.length, within2: w2, odds: w2 / (1 - w2) };
  });
  const catRates = groupRates(P, launched, (p) => p.category);
  const ageKey = (p) => { const a = ageDays(p); return a === null ? 'unknown' : a < 90 ? '<90d' : a < 365 ? '90-365d' : a < 1095 ? '1-3y' : '>3y'; };
  const tvlKey = (p) => (p.tvl_usd < 1e7 ? '<$10M' : p.tvl_usd < 2.5e7 ? '$10-25M' : p.tvl_usd < 5e7 ? '$25-50M' : p.tvl_usd < 1e8 ? '$50-100M' : '>=$100M');
  const ageRates = groupRates(P, launched, ageKey);
  const tvlRates = groupRates(P, launched, tvlKey);
  const famCount = {};
  for (const p of fit) famCount[p.category] = (famCount[p.category] || 0) + 1;
  const screened = []; const candidates = [];
  for (const p of P) {
    if (launched(p)) continue;
    const tripleNull = p.mcap_usd == null && p.gecko_id == null && p.symbol == null;
    if (!tripleNull) { screened.push({ slug: p.slug, name: p.name, category: p.category, tvl_usd: p.tvl_usd, reason: 'Already tokenised: the snapshot records token symbol ' + p.symbol + ' for this protocol, so it is not a pre-token launch candidate.' }); continue; }
    if (watch.has(p.slug)) { candidates.push(p); continue; }
    if (SCREENCATS[p.category]) { screened.push({ slug: p.slug, name: p.name, category: p.category, tvl_usd: p.tvl_usd, reason: 'Category ' + p.category + ': a bridged, staked or exchange product of assets that already trade, not a launch of its own.' }); continue; }
    if (/\s(V\d+(\.\d+)?|2\.0)\s*$/.test(p.name)) { screened.push({ slug: p.slug, name: p.name, category: p.category, tvl_usd: p.tvl_usd, reason: 'Name ends in a version marker: a later version of a product line, not a first launch candidate.' }); continue; }
    if (/\b(staking|wrapped)\b/i.test(p.name)) { screened.push({ slug: p.slug, name: p.name, category: p.category, tvl_usd: p.tvl_usd, reason: 'Name marks it as a wrapped or staked product of an asset that already trades.' }); continue; }
    if (/^(Binance|Coinbase|Bybit|OKX|Kraken|Bitget|KuCoin)\b/.test(p.name)) { screened.push({ slug: p.slug, name: p.name, category: p.category, tvl_usd: p.tvl_usd, reason: 'Name starts with an exchange-product prefix: an exchange product, not an independent launch.' }); continue; }
    candidates.push(p);
  }
  const rows = candidates.map((p) => {
    const seg = segments[segOf(p.tvl_usd)];
    const logv = predict(model, p);
    const implied = Math.pow(10, logv);
    const low = Math.pow(10, logv + seg.q20); const high = Math.pow(10, logv + seg.q80);
    const odds = (catRates[p.category] + ageRates[ageKey(p)] + tvlRates[tvlKey(p)]) / 3;
    const bandDex = Math.log10(high / low);
    const drivers = []; let risk = 18 + Math.round(26 * clamp(bandDex / 2.2, 0, 1));
    if ((famCount[p.category] || 0) < 4) { risk += 10; drivers.push('thin traded family (' + (famCount[p.category] || 0) + ' peers)'); }
    const ad = ageDays(p);
    if (ad !== null && ad < 180) { risk += 14; drivers.push('listed under 180 days ago'); } else if (ad !== null && ad < 365) { risk += 7; drivers.push('listed under a year ago'); }
    if (ad === null) { risk += 8; drivers.push('no listing date recorded'); }
    if (p.tvl_usd < 1e8) { risk += 10; drivers.push('TVL under $100M'); } else if (p.tvl_usd < 5e8) { risk += 5; drivers.push('TVL under $500M'); }
    if (p.chains.length === 1) { risk += 9; drivers.push('single chain'); }
    if (Math.abs(p.change_7d || 0) > 20) { risk += 9; drivers.push('TVL moved over 20% in 7 days'); } else if (Math.abs(p.change_7d || 0) > 10) { risk += 4; drivers.push('TVL moved over 10% in 7 days'); }
    if (bandDex > 1.2) drivers.push('wide valuation band (' + bandDex.toFixed(2) + ' dex)');
    risk = clamp(Math.round(risk), 2, 98);
    const riskLabel = risk < 35 ? 'Low' : risk < 60 ? 'Moderate' : risk < 80 ? 'Elevated' : 'High';
    const x = design(p, terms, model.medAge);
    const lin = terms.filter((t) => t !== 'fam');
    const decomp = { intercept: r4(model.beta[0]) };
    lin.slice(1).forEach((t, i) => { decomp[t] = r4(x[i + 1] * model.beta[i + 1]); });
    if (terms.includes('fam')) decomp.family = r4(model.fam[p.category] || 0);
    decomp.total = r4(logv);
    return { p, seg, implied, low, high, odds, bandDex, risk, riskLabel, drivers, decomp, logv };
  }).sort((a, b) => b.implied - a.implied);
  const out = rows.map((r, i) => {
    const p = r.p; const rank = i + 1;
    const chain = p.chains[0] || 'Ethereum';
    const gas1 = GAS[chain] !== undefined ? GAS[chain] : 0.6;
    const base = clamp(0.00025 * p.tvl_usd, 250, 20000);
    const conv = clamp(1.75 - 0.375 * r.bandDex, 0.6, 1.4);
    const riskF = 1.15 - 0.0065 * r.risk;
    const depth = p.tvl_usd / Math.max(p.chains.length, 1);
    const depthF = clamp(0.85 + 0.075 * Math.log10(depth / 1e6), 0.8, 1.25);
    const position = Math.round(clamp(base * conv * riskF * depthF, 250, 30000) / 10) * 10;
    const tranche = r.riskLabel === 'High' || r.riskLabel === 'Elevated';
    const gasTotal = r2(10 * gas1);
    const net1000 = r2((gasTotal / position) * 1000);
    const hours = r2(3.55 + (tranche ? 0.2 : 0));
    const gross = r.odds * 0.03 * position;
    const perHour = (gross - gasTotal) / hours;
    const verdict = r.odds * perHour >= 4 && perHour >= 20 ? 'STRONG FARM' : perHour >= 2 ? 'SELECTIVE' : 'SKIP';
    const arch = (ARCH.find(([re]) => re.test(p.category)) || [null, 'a USDC deposit put to work in the core product'])[1];
    const g = (n) => '$' + r2(n * gas1).toFixed(2);
    const half = Math.round(position / 20) * 10;
    const steps = [
      'Day 0 - open: put ' + money(tranche ? half : position) + (tranche ? ' (first of two tranches) ' : ' ') + 'into ' + arch + ' for ' + p.name + ' on ' + chain + '. 2 actions, gas ' + g(2) + '.',
      'Day 1 - verify the position in the ' + p.name + ' app and make a second small interaction on ' + chain + '. 1 action, gas ' + g(1) + '.',
      tranche ? 'Day 3 - risk control: add the second tranche of ' + money(position - half) + ', reaching the full planned ' + money(position) + '; never add beyond the plan size. 1 action, gas ' + g(1) + '.' : 'Day 3 - deepen: repeat the core action once so the activity record is not a single touch. 1 action, gas ' + g(1) + '.',
      'Day 7 - repeat the core action and set the weekly cadence for the rest of the plan. 1 action, gas ' + g(1) + '.',
      'Days 8-35 - four weekly repeats of the core action, position left open throughout. 4 actions, gas ' + g(4) + '.',
      'Day 42 - review: claim if a token has been announced, otherwise unwind or roll. 1 action, gas ' + g(1) + '. Close-out: position ' + money(position) + ', gas total $' + gasTotal.toFixed(2) + ', net $' + net1000.toFixed(2) + ' per $1,000 committed, est ' + hours.toFixed(2) + 'h of work, net $' + perHour.toFixed(2) + '/hour - verdict ' + verdict + '.',
    ];
    return {
      rank, slug: p.slug, name: p.name, implied_value_usd: Math.round(r.implied), launch_odds: r4(r.odds), expected_value_usd: Math.round(r.odds * r.implied),
      implied_low_usd: Math.round(r.low), implied_high_usd: Math.round(r.high), tvl_usd: p.tvl_usd, category: p.category, chains: p.chains,
      change_7d: p.change_7d, listed_at: p.listed_at, age_days: ageDays(p), pre_token: true, on_watchlist: watch.has(p.slug),
      family_n: famCount[p.category] || 0, small_family: (famCount[p.category] || 0) < 4, risk_score: r.risk, risk_label: r.riskLabel, risk_drivers: r.drivers,
      priority: rank <= 15, priority_rank: rank <= 15 ? rank : null, within2_prob: r4(r.seg.within2), band_odds: r2(r.seg.odds) + ' : 1',
      position_usd: position, conv_factor: r4(conv), risk_factor: r4(riskF), depth_factor: r4(depthF), gas_total_usd: gasTotal, net_per_1000: net1000,
      est_hours: hours, net_per_hour: r2(perHour), farm_verdict: verdict, decomposition: r.decomp, farm_steps: steps,
    };
  });
  const peers = fit.map((p) => ({ slug: p.slug, name: p.name, category: p.category, tvl_usd: p.tvl_usd, actual_usd: p.mcap_usd, fitted_usd: Math.round(Math.pow(10, predict(model, p))) }));
  const meta = {
    as_of: snapshot.as_of, source: snapshot.source, floor_usd: snapshot.floor_usd, snapshot_total: P.length, traded_peers: traded.length,
    board_rows: out.length, screened_out: screened.length, not_launched: P.length - traded.length, pre_token_total: P.filter((p) => p.mcap_usd == null && p.gecko_id == null && p.symbol == null).length,
    watchlist_total: snapshot.watchlist.length, watchlist_covered: out.filter((r) => r.on_watchlist).length, priority_count: out.filter((r) => r.priority).length,
    launch_base_rate: r4(144 / 758), terms,
  };
  const proof = {
    funnel: { snapshot: P.length, traded: traded.length, sane: sane.length, fit: fit.length },
    cv: { n: sel.metrics.cv.n, medianErr: sel.metrics.cv.medianErr, within2: sel.metrics.cv.within2, spearman: sel.metrics.cv.spearman },
    temporal: { n: sel.metrics.temp.n, medianErr: sel.metrics.temp.medianErr, within2: sel.metrics.temp.within2, spearman: sel.metrics.temp.spearman, trainN: sel.metrics.trainN, testN: sel.metrics.testN, splitDate: sel.metrics.splitDate, nullExcluded: sel.metrics.nullExcluded },
    selection: sel.steps, segments, terciles: terc, coefficients: Object.fromEntries(terms.filter((x) => x !== 'fam').map((t, i) => [t, model.beta[i]])),
  };
  return { meta, proof, rows: out, screened, peers };
}
