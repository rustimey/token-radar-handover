/*
 * LAUNCH RADAR - the value model (one source of truth for program and page)
 * =======================================================================
 * What this board claims: for every protocol in the sealed snapshot that
 * has no token yet, an implied launch value - what its token would be
 * worth if its record stayed as it is - fitted from the protocols in the
 * same snapshot whose tokens already trade. It never predicts whether or
 * when a token is issued.
 *
 * WHO COUNTS AS PRE-TOKEN (triple-null): a protocol is a launch candidate
 * only when the snapshot records NO market cap AND NO Gecko id AND NO
 * token symbol for it. All three: a record that carries a symbol already
 * has a token, whatever the cap field says. Funnel on this snapshot: 758
 * protocols -> 614 record no market cap -> 342 pass triple-null (the
 * other 272 already carry a symbol or a Gecko id - Aave V3, Morpho Blue,
 * Ethena USDe, Sky Lending and their kin; they are listed on the Model
 * view as screened out, reason "already tokenised") -> the house's
 * watchlist screens (below) leave the ranked board.
 *
 * PEER FUNNEL (this snapshot): 758 protocols -> 144 record a token market
 * cap -> 132 after category sanity (CEX and Chain removed: exchange tokens
 * and base-layer gas assets are not DeFi protocol launches) -> 116 after
 * market-cap/TVL ratio hygiene (cap must be positive, ratio inside
 * (0.001, 1000); 16 removed, 14 of them with a recorded cap of exactly 0).
 *
 * ESTIMATOR: Huber/IRLS regression of log10(market cap) on the snapshot's
 * own figures, started from least squares and run for exactly 10 fixed
 * iterations (weights min(1, c/|residual|), c = 1.345 x 1.4826 x MAD), so
 * the fit is deterministic and big misses cannot drag it. Features:
 * log10(TVL); seven-day growth winsorised (change_7d clamped to
 * [-50%, +100%] and scaled by 1/50); log10(age in days since listed_at,
 * median age imputed when DefiLlama reports none); log10(chain count).
 * Category family intercepts are the shrunk mean of first-pass residuals,
 * n/(n+4); a family with fewer than 4 traded members gets NO shift at all
 * (its rows are marked * on the board and use the global fit alone).
 *
 * THE GROWTH TERM, HONESTLY: its fitted coefficient is -0.0126, so across
 * the whole winsorised range it moves an estimate by at most x1.03 either
 * way - on held-out data it is inert, and dropping it scored a hair better
 * in experiments (median error x3.313 vs x3.365). It stays in the feature
 * set because the record's seven-day growth is part of what this board is
 * asked to use, and because a near-zero fitted weight IS the finding: at
 * launch, size and age price a protocol; one hot or cold week does not.
 * No row's rank depends on it in any material way.
 *
 * VALIDATION (computed by this program on every run, shown on the Model
 * view): strict 5-fold cross-validation, every fitted quantity recomputed
 * inside each training fold - median error x3.365, 32.8% of held-out caps
 * inside a factor of 2, Spearman 0.337, top-decile precision 0.333; and a
 * temporal split (train on the 56 traded protocols listed before
 * 2025-01-23, test on the 29 listed later) - median error x5.604, 17.2%
 * within a factor of 2. Newer listings are harder; both numbers are
 * published, not hidden.
 *
 * THE BAND: each row's low/high is its fitted value shifted by the 20th
 * and 80th percentiles of out-of-fold residuals in its own TVL tercile -
 * the central ~60% of held-out outcomes (measured coverage 63-64%), i.e.
 * 3:2 odds that a comparable traded protocol's actual cap landed inside
 * its band. Why not the wider 80% band this board used before? Its low
 * edge was set by a handful of catastrophic held-out misses (caps that
 * collapsed 30x or more), which stretched the small-TVL segment's band to
 * 2.46 dex and made every row's range too wide to act on. The central-60%
 * band is the range a comparable launch actually landed in three times
 * out of five; the wider q10/q90 extremes are still published per segment
 * on the Model view, and each row also carries its segment's within-x2
 * probability as odds, so nothing about the tail is hidden.
 *
 * RISK SCORE: every row carries a 0-100 score built only from its own
 * record - a falling or parabolic 7-day TVL change, a short or unknown
 * listing age, a single-chain footprint, a category family with few
 * traded peers to learn from, and small absolute TVL each add points.
 * It prices how much can go wrong with the record, not the value.
 *
 * PRIORITY LENS: the 15 rows with the highest implied value weighted by
 * their segment's within-x2 probability are flagged PRIORITY - the
 * board's own shortlist of where a launch would matter most if it came.
 *
 * THE BOARD: the house's own watchlist definition (no token recorded, not
 * a wrapped, staked, bridged or exchange product, not a versioned name)
 * applied to all 342 triple-null pre-token protocols; the survivors are
 * ranked by implied value, and the screened-out are listed with reasons.
 */

const DAY = 86400000;
const FIT_DROP_CATEGORIES = new Set(['CEX', 'Chain']);
const SCREEN_CATEGORIES = new Set(['Bridge', 'Canonical Bridge', 'Liquid Staking', 'Liquid Restaking', 'Restaked BTC', 'CEX']);
const VERSION_NAME = /\s(V\d+(\.\d+)?|v\d+(\.\d+)?|\d+\.\d+)$/;
const WRAPPED_WORD = /\b(wrapped|staked|staking)\b/i;
const EXCHANGE_PREFIXES = ['Binance', 'Coinbase', 'Bybit', 'Kraken', 'Bitget', 'OKX', 'Bitfinex', 'Gemini'];
const SHRINK_K = 4;
const HUBER_ITERATIONS = 10;

function median(xs) {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
function quantile(xs, t) {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.max(0, Math.floor(t * s.length)))];
}
function ageDays(p, asOfMs) {
  if (p.listed_at == null) return null;
  return Math.max(0, Math.floor((asOfMs - Date.parse(p.listed_at + 'T00:00:00Z')) / DAY));
}
function growthTerm(p) {
  const c = p.change_7d ?? 0;
  return Math.max(-50, Math.min(100, c)) / 50;
}
function fitContext(train, asOfMs) {
  return { medAge: median(train.map((p) => ageDays(p, asOfMs)).filter((a) => a != null)) };
}
function features(p, ctx, asOfMs) {
  return [
    1,
    Math.log10(p.tvl_usd),
    growthTerm(p),
    Math.log10((ageDays(p, asOfMs) ?? ctx.medAge) + 1),
    Math.log10(p.chains.length),
  ];
}
function solve(A, b) {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let piv = col;
    for (let r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
    [M[col], M[piv]] = [M[piv], M[col]];
    const d = M[col][col] || 1e-12;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = M[r][col] / d;
      for (let c = col; c <= n; c++) M[r][c] -= f * M[col][c];
    }
  }
  return M.map((row, i) => row[n] / (row[i] || 1e-12));
}
function wls(X, y, w) {
  const d = X[0].length;
  const A = Array.from({ length: d }, () => new Array(d).fill(0));
  const b = new Array(d).fill(0);
  for (let i = 0; i < X.length; i++) {
    for (let a = 0; a < d; a++) {
      b[a] += w[i] * X[i][a] * y[i];
      for (let c = 0; c < d; c++) A[a][c] += w[i] * X[i][a] * X[i][c];
    }
  }
  for (let a = 0; a < d; a++) A[a][a] += 1e-9;
  return solve(A, b);
}
const dot = (x, beta) => x.reduce((s, v, i) => s + v * beta[i], 0);

function huberBeta(X, y) {
  let beta = wls(X, y, X.map(() => 1));
  for (let it = 0; it < HUBER_ITERATIONS; it++) {
    const resid = y.map((v, i) => v - dot(X[i], beta));
    const med = median(resid);
    const scale = Math.max(1.4826 * median(resid.map((r) => Math.abs(r - med))), 1e-6);
    const c = 1.345 * scale;
    beta = wls(X, y, resid.map((r) => (Math.abs(r) <= c ? 1 : c / Math.abs(r))));
  }
  return beta;
}

// Fit the model on a set of traded protocols. Family offsets come from the
// first-pass residuals: shrunk n/(n+K), and exactly 0 for families with
// fewer than 4 members (the no-shift rule for small families).
function fitModel(train, asOfMs) {
  const ctx = fitContext(train, asOfMs);
  const X = train.map((p) => features(p, ctx, asOfMs));
  const y = train.map((p) => Math.log10(p.mcap_usd));
  const beta = huberBeta(X, y);
  const resid = new Map();
  train.forEach((p, i) => {
    if (!resid.has(p.category)) resid.set(p.category, []);
    resid.get(p.category).push(y[i] - dot(X[i], beta));
  });
  const offsets = new Map();
  const familyN = new Map();
  for (const [cat, rs] of resid) {
    familyN.set(cat, rs.length);
    offsets.set(cat, rs.length < 4 ? 0 : (rs.length / (rs.length + SHRINK_K)) * (rs.reduce((a, b) => a + b, 0) / rs.length));
  }
  return { beta, offsets, familyN, ctx };
}
function predictLog(model, p, asOfMs) {
  return dot(features(p, model.ctx, asOfMs), model.beta) + (model.offsets.get(p.category) ?? 0);
}
function decompose(model, p, asOfMs) {
  const x = features(p, model.ctx, asOfMs);
  const parts = {
    intercept: model.beta[0] * x[0],
    tvl: model.beta[1] * x[1],
    growth: model.beta[2] * x[2],
    age: model.beta[3] * x[3],
    chains: model.beta[4] * x[4],
    family: model.offsets.get(p.category) ?? 0,
  };
  parts.total = parts.intercept + parts.tvl + parts.growth + parts.age + parts.chains + parts.family;
  return parts;
}

// The peer funnel: which traded protocols the model may learn from.
function peerFunnel(protocols) {
  const traded = protocols.filter((p) => p.mcap_usd != null);
  const sane = traded.filter((p) => !FIT_DROP_CATEGORIES.has(p.category));
  const fit = sane.filter((p) => p.mcap_usd > 0 && p.mcap_usd / p.tvl_usd > 0.001 && p.mcap_usd / p.tvl_usd < 1000);
  return { fit, counts: { snapshot: protocols.length, traded: traded.length, sane: sane.length, fit: fit.length } };
}

// ---------------- validation (computed on every run) ----------------
function ranksOf(xs) {
  const order = xs.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
  const r = new Array(xs.length);
  let i = 0;
  while (i < order.length) {
    let j = i;
    while (j + 1 < order.length && order[j + 1][0] === order[i][0]) j++;
    const avg = (i + j) / 2 + 1;
    for (let t = i; t <= j; t++) r[order[t][1]] = avg;
    i = j + 1;
  }
  return r;
}
function scorePairs(pairs) {
  const errs = pairs.map(([a, p]) => Math.abs(a - p));
  const ra = ranksOf(pairs.map((x) => x[0]));
  const rp = ranksOf(pairs.map((x) => x[1]));
  const n = pairs.length;
  const ma = ra.reduce((a, b) => a + b, 0) / n;
  const mp = rp.reduce((a, b) => a + b, 0) / n;
  let cov = 0, va = 0, vp = 0;
  for (let i = 0; i < n; i++) { cov += (ra[i] - ma) * (rp[i] - mp); va += (ra[i] - ma) ** 2; vp += (rp[i] - mp) ** 2; }
  const topN = Math.max(1, Math.round(n * 0.1));
  const byA = [...pairs].sort((x, y) => y[0] - x[0]).slice(0, topN);
  const byP = [...pairs].sort((x, y) => y[1] - x[1]).slice(0, topN);
  let hits = 0;
  for (const pr of byP) if (byA.includes(pr)) hits++;
  return {
    n,
    medianErr: Math.pow(10, median(errs)),
    within2: pairs.filter(([a, p]) => Math.abs(a - p) <= Math.log10(2)).length / n,
    spearman: cov / Math.sqrt(va * vp),
    topDecile: hits / topN,
  };
}
function validate(fit, asOfMs) {
  const sorted = [...fit].sort((a, b) => (a.slug < b.slug ? -1 : 1));
  const folds = [[], [], [], [], []];
  sorted.forEach((p, i) => folds[i % 5].push(p));
  const cvPairs = [];
  const oof = [];
  for (let f = 0; f < 5; f++) {
    const train = folds.filter((_, j) => j !== f).flat();
    const m = fitModel(train, asOfMs);
    for (const p of folds[f]) {
      const pred = predictLog(m, p, asOfMs);
      cvPairs.push([Math.log10(p.mcap_usd), pred]);
      oof.push({ tvl: p.tvl_usd, resid: Math.log10(p.mcap_usd) - pred });
    }
  }
  const cv = scorePairs(cvPairs);
  // Temporal split: train on the older two-thirds by listed_at, test on the
  // newer third. Protocols with no listed date sit this one out.
  const dated = sorted.filter((p) => p.listed_at != null)
    .sort((a, b) => (a.listed_at < b.listed_at ? -1 : a.listed_at > b.listed_at ? 1 : a.slug < b.slug ? -1 : 1));
  const cut = Math.floor(dated.length * (2 / 3));
  const mT = fitModel(dated.slice(0, cut), asOfMs);
  const temporal = {
    ...scorePairs(dated.slice(cut).map((p) => [Math.log10(p.mcap_usd), predictLog(mT, p, asOfMs)])),
    trainN: cut,
    testN: dated.length - cut,
    splitDate: dated[cut].listed_at,
  };
  // Band segments: TVL terciles of the fit set. The band a row carries is
  // the central ~60% of out-of-fold residuals (q20/q80); the q10/q90
  // extremes are kept alongside for the Model view's transparency table,
  // and each segment's within-x2 probability is the odds source for rows.
  const tvls = oof.map((o) => o.tvl).sort((a, b) => a - b);
  const t1 = tvls[Math.floor(tvls.length / 3)];
  const t2 = tvls[Math.floor((2 * tvls.length) / 3)];
  const segOf = (tvl) => (tvl <= t1 ? 0 : tvl <= t2 ? 1 : 2);
  const segments = [0, 1, 2].map((s) => {
    const rs = oof.filter((o) => segOf(o.tvl) === s).map((o) => o.resid);
    const w2 = rs.filter((r) => Math.abs(r) <= Math.log10(2)).length / rs.length;
    const lo = quantile(rs, 0.2), hi = quantile(rs, 0.8);
    const cover = rs.filter((r) => r >= lo && r <= hi).length / rs.length;
    return {
      n: rs.length, q10: lo, q90: hi, extQ10: quantile(rs, 0.1), extQ90: quantile(rs, 0.9),
      cover, within2: w2, odds: w2 / (1 - w2),
    };
  });
  return { cv, temporal, segments, terciles: [t1, t2], segOf };
}

// ---------------- the board's screens ----------------
// The house's watchlist definition, applied to every pre-token protocol.
// Returns null for a ranked candidate, or the reason it was screened out.
function screenReason(p) {
  if (SCREEN_CATEGORIES.has(p.category)) {
    return `Category ${p.category}: a bridged, staked or exchange product of assets that already trade, not a launch of its own.`;
  }
  if (VERSION_NAME.test(p.name)) {
    return 'Name ends in a version marker: a later version line of an existing protocol, not a first launch.';
  }
  if (WRAPPED_WORD.test(p.name)) {
    return 'Name marks it as a wrapped or staked product of an asset that already trades.';
  }
  for (const ex of EXCHANGE_PREFIXES) {
    if (p.name === ex || p.name.startsWith(ex + ' ')) {
      return `Exchange-branded product issued by ${ex}, not an independent protocol launch.`;
    }
  }
  return null;
}

// ---------------- farm plans ----------------
// A five-step, day-by-day schedule per protocol. The money is real and it
// adds up: a core position sized by the protocol's own TVL tier, a
// satellite position of half the core, a per-chain gas estimate for every
// transaction the plan calls for, and a closing line that nets position +
// gas into one exact all-in figure. Wording is assembled from per-group
// action fragments with deterministic per-protocol variation (a hash of
// the slug picks the phrasing and the cadence), so no two rows carry the
// same text. A protocol that runs on one chain only is told to deepen on
// that chain - never to "also use" the chain it is already on.
function fmtUsd(v) {
  if (v >= 1e9) return '$' + (v / 1e9).toFixed(2) + 'B';
  if (v >= 1e6) return '$' + (v / 1e6).toFixed(1) + 'M';
  if (v >= 1e3) return '$' + (v / 1e3).toFixed(0) + 'K';
  return '$' + v;
}
const GROUP_OF = (cat) => ({
  Dexs: 'dex',
  Lending: 'lending', 'Uncollateralized Lending': 'lending',
  Yield: 'yield', 'Yield Aggregator': 'yield', Farm: 'yield', 'Leveraged Farming': 'yield', 'Liquidity Manager': 'yield',
  CDP: 'cdp', 'CDP Manager': 'cdp', 'Algo-Stables': 'cdp', 'Dual-Token Stablecoin': 'cdp', 'Stablecoin Issuer': 'cdp', 'Stablecoin Wrapper': 'cdp',
  Derivatives: 'derivatives', Options: 'derivatives', 'Options Vault': 'derivatives', 'Interest Rate Derivatives': 'derivatives', 'Prediction Market': 'derivatives',
  'Basis Trading': 'basis',
  'Cross Chain Bridge': 'bridge',
  Restaking: 'staking', 'Staking Pool': 'staking',
  RWA: 'rwa',
  'Risk Curators': 'curator', 'Onchain Capital Allocator': 'curator', Indexes: 'curator', 'Collateral Management': 'curator', 'Collateral Markets': 'curator',
  Launchpad: 'launchpad',
}[cat] ?? 'generic');

// Typical all-in fee for one ordinary transaction, USD, by chain. Point
// estimates (not ranges) so a plan's gas lines can be summed exactly.
const GAS_USD = {
  Ethereum: 6.5, Arbitrum: 0.3, Base: 0.15, Optimism: 0.35, 'BNB Chain': 0.25,
  Binance: 0.25, Polygon: 0.05, Solana: 0.02, Avalanche: 0.6, Gnosis: 0.05, 'zkSync Era': 0.25,
  Linea: 0.3, Scroll: 0.3, Mantle: 0.2, Blast: 0.2, Mode: 0.15, Fantom: 0.1,
  Celo: 0.05, Metis: 0.15, Starknet: 0.15, Sui: 0.05, Aptos: 0.05, Tron: 0.4,
  Near: 0.02, Cosmos: 0.05, Osmosis: 0.05, Sei: 0.03, Injective: 0.03,
  Ink: 0.1, Unichain: 0.15, Berachain: 0.3, Sonic: 0.05, 'Hyperliquid L1': 0.05,
  Monad: 0.05, MegaETH: 0.05, Abstract: 0.1, Katana: 0.1, Plume: 0.1, Soneium: 0.15,
  Taiko: 0.2, Zircuit: 0.15, Swellchain: 0.15, Morph: 0.15, Fraxtal: 0.15,
  'World Chain': 0.15, 'X Layer': 0.1, Bitcoin: 1.5, Stacks: 0.3, TON: 0.05,
  Cardano: 0.2, Eclipse: 0.02, Bittensor: 0.05, 'Bittensor EVM': 0.05, BOB: 0.15,
  Corn: 0.1, Botanix: 0.3, Mezo: 0.3, Etherlink: 0.05, Lens: 0.05, Zora: 0.1,
};
const gasOf = (chain) => GAS_USD[chain] ?? 1.0;
const money = (v) => '$' + (Math.round(v * 100) / 100).toFixed(2).replace(/\.00$/, '');
const whole = (v) => '$' + Math.round(v);
function slugHash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}
// Core position by the protocol's own TVL tier; satellite is half of it.
function positionSizes(tvl) {
  const core = tvl >= 1e9 ? 500 : tvl >= 2.5e8 ? 350 : tvl >= 5e7 ? 250 : tvl >= 1e7 ? 150 : tvl >= 1e6 ? 75 : 40;
  return { core, satellite: Math.round(core / 2 / 5) * 5 };
}

// Per-group action fragments: open (day 1), prove (days 2-7, a second,
// smaller on-chain action or a zero-transaction check), cadence (the
// recurring action and how many times the plan books it).
const GROUP_ACTIONS = {
  dex: {
    open: (n, c, x) => `swap ${x} into the main ${n} pool on ${c} and add it as two-sided liquidity`,
    prove: (n, c, x) => `make one ${x} swap through ${n} on ${c}, so the wallet holds both a swap and an LP record`,
    proveGas: 1,
    cadence: (n, c) => `harvest the ${n} LP fees and re-centre the position on ${c}`,
    cadenceNoun: 'harvests',
  },
  lending: {
    open: (n, c, x) => `supply ${x} of a major stablecoin to ${n} on ${c}`,
    prove: (n, c, x) => `borrow under 25% of the supplied value on ${n} and repay it inside the week - a full lend-borrow-repay cycle costs cents of interest`,
    proveGas: 2,
    cadence: (n, c) => `top the ${n} supply on ${c} back up to the core size if rate moves or withdrawals shrank it`,
    cadenceNoun: 'top-ups',
  },
  yield: {
    open: (n, c, x) => `deposit ${x} into the flagship ${n} vault on ${c}`,
    prove: (n, c, x) => `claim the first ${n} reward accrual and restake it in the same vault`,
    proveGas: 2,
    cadence: (n, c) => `claim and restake the ${n} rewards on ${c}`,
    cadenceNoun: 'claim-and-restakes',
  },
  cdp: {
    open: (n, c, x) => `open a ${n} vault on ${c} with ${x} of collateral, keep the ratio above 200%, and mint a modest amount of its stablecoin`,
    prove: (n, c, x) => `use the minted ${n} stablecoin once in a listed market (a swap or a deposit), so minting and real usage are both on record`,
    proveGas: 1,
    cadence: (n, c) => `check the ${n} collateral ratio on ${c} and top up if it drifts under 200%`,
    cadenceNoun: 'ratio checks',
  },
  derivatives: {
    open: (n, c, x) => `post ${x} of margin on ${n} (${c}) and place one trade under $100 notional`,
    prove: (n, c, x) => `close that first ${n} trade and place a second small one, so an open and a realised result are both on record`,
    proveGas: 2,
    cadence: (n, c) => `trade small size on ${n} (${c}), each position under $150 notional`,
    cadenceNoun: 'small trades',
  },
  basis: {
    open: (n, c, x) => `deposit ${x} of stablecoins into the flagship ${n} basis vault on ${c} - the strategy holds the spot leg and the short hedge for you`,
    prove: (n, c, x) => `open the ${n} funding dashboard and confirm the hedge leg is on and funding is positive; a basis position that is not hedged is not the product - no transaction, $0.00 gas`,
    proveGas: 0,
    cadence: (n, c) => `review ${n} funding and its hedge report; add nothing in a month when funding has not stayed positive`,
    cadenceNoun: 'funding reviews',
    cadenceTx: 0,
  },
  bridge: {
    open: (n, c, x) => `bridge ${x} onto ${c} through ${n}`,
    prove: (n, c, x) => `bridge ${x} back the other way through ${n} a few days later, completing one round trip`,
    proveGas: 1,
    cadence: (n, c) => `run one ${n} round trip ending on ${c}, varying the amount slightly`,
    cadenceNoun: 'round trips',
  },
  staking: {
    open: (n, c, x) => `stake ${x} of the base asset through ${n} on ${c}`,
    prove: (n, c, x) => `claim the first ${n} staking reward on ${c} and leave the principal untouched`,
    proveGas: 1,
    cadence: (n, c) => `claim and re-stake the ${n} rewards on ${c}; never unstake inside the first 8 weeks`,
    cadenceNoun: 're-stakes',
  },
  rwa: {
    open: (n, c, x) => `complete the ${n} onboarding on ${c} and buy ${x} of its main real-world asset pool`,
    prove: (n, c, x) => `read the first ${n} monthly asset report and hold - for real-world assets the unbroken hold is the signal, no transaction, $0.00 gas`,
    proveGas: 0,
    cadence: (n, c) => `reinvest one ${n} yield payment on ${c} instead of withdrawing it`,
    cadenceNoun: 'reinvestments',
  },
  curator: {
    open: (n, c, x) => `allocate ${x} to a flagship vault curated by ${n} on ${c}`,
    prove: (n, c, x) => `read the latest rebalance note published by ${n} and confirm your allocation still matches it - a check, not a trade, $0.00 gas`,
    proveGas: 0,
    cadence: (n, c) => `review the ${n} allocation on ${c} against the curator's notes; move only if the curator exits a market`,
    cadenceNoun: 'allocation reviews',
    cadenceTx: 0,
  },
  launchpad: {
    open: (n, c, x) => `register on ${n} and take one ${x} allocation slot on ${c}`,
    prove: (n, c, x) => `hold the asset acquired through ${n} untouched - flipping it on day one erases the record this plan is building, $0.00 gas`,
    proveGas: 0,
    cadence: (n, c) => `join one ${n} sale or campaign on ${c}, keeping the ticket at the satellite size`,
    cadenceNoun: 'participations',
  },
  generic: {
    open: (n, c, x, cat) => `make ${n}'s core ${cat} action on ${c} with ${x}`,
    prove: (n, c, x) => `repeat the core ${n} action once at ${x}, so the record shows a returning user, not a one-off`,
    proveGas: 1,
    cadence: (n, c) => `repeat the core ${n} action on ${c} at the satellite size`,
    cadenceNoun: 'repeat actions',
  },
};

function farmSteps(p) {
  const n = p.name;
  const chains = p.chains;
  const c0 = chains[0];
  const multi = chains.length > 1;
  const c1 = multi ? chains[1] : null;
  const g = GROUP_ACTIONS[GROUP_OF(p.category)] ?? GROUP_ACTIONS.generic;
  const { core, satellite } = positionSizes(p.tvl_usd);
  const h = slugHash(p.slug);
  const weeks = [8, 10, 12][h % 3];
  const cadenceTimes = 2 + (h % 3); // 2-4 booked cadence transactions
  const small = [20, 25, 30][Math.floor(h / 3) % 3];
  const gas0 = gasOf(c0);
  const gasSat = gasOf(multi ? c1 : c0);
  const proveGasTotal = g.proveGas * gas0;
  const cadenceTx = g.cadenceTx === 0 ? 0 : 1; // reviews/reads are not transactions and carry no gas
  const cadenceGasTotal = cadenceTx ? cadenceTimes * gas0 : 0;
  const gasTotal = gas0 + proveGasTotal + gasSat + cadenceGasTotal;
  const txCount = 1 + g.proveGas + 1 + (cadenceTx ? cadenceTimes : 0);
  const allIn = core + satellite + gasTotal;
  const day1 = [
    `Day 1: ${g.open(n, c0, whole(core), p.category)} - one transaction, gas about ${money(gas0)} at typical ${c0} fees, 15 minutes including wallet setup.`,
    `Day 1 - open the core position: ${g.open(n, c0, whole(core), p.category)}. Budget ${money(gas0)} of gas on ${c0} for the single transaction.`,
    `Day 1: start with the core position - ${g.open(n, c0, whole(core), p.category)}; gas about ${money(gas0)} on ${c0}, a quarter of an hour all in.`,
  ][h % 3];
  const prove = [
    `Days 2-7: ${g.prove(n, c0, whole(small))}${g.proveGas ? ` - ${g.proveGas} transaction${g.proveGas > 1 ? 's' : ''}, gas about ${money(proveGasTotal)}.` : '.'}`,
    `Inside the first week: ${g.prove(n, c0, whole(small))}${g.proveGas ? ` (${g.proveGas} transaction${g.proveGas > 1 ? 's' : ''}, about ${money(proveGasTotal)} of gas).` : '.'}`,
    `Days 2-7, second move: ${g.prove(n, c0, whole(small))}${g.proveGas ? ` - gas about ${money(proveGasTotal)} across ${g.proveGas} transaction${g.proveGas > 1 ? 's' : ''}.` : '.'}`,
  ][Math.floor(h / 5) % 3];
  const satelliteStep = multi
    ? `Week 2: open the satellite position - ${whole(satellite)} of the same ${n} activity on ${c1}, its second chain, so the record spans both networks; one transaction, gas about ${money(gasSat)} on ${c1}. Position after this step: ${whole(core + satellite)} (${whole(core)} core + ${whole(satellite)} satellite).`
    : `Week 2: deepen on ${c0} - ${n} runs on ${c0} only, so add the ${whole(satellite)} satellite there instead of splitting across chains; one transaction, gas about ${money(gasSat)}. Position after this step: ${whole(core + satellite)} (${whole(core)} core + ${whole(satellite)} satellite).`;
  const cadence = cadenceTx
    ? `Weeks 3-${weeks}: ${g.cadence(n, c0)} - booked ${cadenceTimes} times over the plan, gas about ${money(gas0)} each, ${money(cadenceGasTotal)} in total. Governance and announcement channels get one 30-minute read a month; at ${fmtUsd(p.tvl_usd)} of TVL, a token decision would surface there first.`
    : `Weeks 3-${weeks}: ${g.cadence(n, c0)} - booked ${cadenceTimes} times over the plan; it is a read, not a trade, so it adds no gas. Governance and announcement channels get the same monthly read; at ${fmtUsd(p.tvl_usd)} of TVL, a token decision would surface there first.`;
  const netting = `Net commitment for ${n}: ${whole(core)} core + ${whole(satellite)} satellite + ${money(gasTotal)} of gas across ${txCount} planned transactions = ${money(allIn)} all-in over about ${weeks} weeks. No single step needs more than ${whole(core)} at once, and the position can be wound down on ${c0} at any point.`;
  return [day1, prove, satelliteStep, cadence, netting];
}

// ---------------- risk score ----------------
// 0-100, higher is riskier. Built only from the protocol's own record:
// 7-day TVL momentum (a hard fall, or a parabolic rise), listing age,
// chain footprint, how many traded peers its category family offers the
// fit, and absolute size. The weights are fixed and stated here so the
// score can be recomputed by hand from any row's fields.
function riskFor(p, asOfMs, familyN) {
  let s = 0;
  const ch = p.change_7d;
  if (ch == null) s += 10;
  else {
    if (ch < 0) s += Math.min(20, -ch * 0.7);
    if (ch > 40) s += Math.min(8, (ch - 40) * 0.13);
  }
  const age = ageDays(p, asOfMs);
  s += age == null ? 12 : age < 90 ? 16 : age < 365 ? 10 : age < 730 ? 5 : 2;
  s += p.chains.length <= 1 ? 12 : p.chains.length === 2 ? 8 : p.chains.length <= 4 ? 5 : 2;
  s += familyN <= 0 ? 14 : familyN <= 3 ? 11 : familyN <= 8 ? 7 : familyN <= 20 ? 4 : 2;
  s += p.tvl_usd < 1e6 ? 16 : p.tvl_usd < 1e7 ? 12 : p.tvl_usd < 5e7 ? 8 : p.tvl_usd < 2.5e8 ? 5 : 2;
  const score = Math.max(1, Math.min(99, Math.round(s)));
  const label = score <= 30 ? 'Low' : score <= 50 ? 'Moderate' : score <= 70 ? 'Elevated' : 'High';
  return { score, label };
}

// ---------------- build the board ----------------
function buildBoard(snapshot) {
  const asOfMs = Date.parse(snapshot.as_of + 'T00:00:00Z');
  const { fit, counts } = peerFunnel(snapshot.protocols);
  const model = fitModel(fit, asOfMs);
  const v = validate(fit, asOfMs);
  const peers = fit
    .map((p) => ({
      slug: p.slug, name: p.name, category: p.category, tvl_usd: p.tvl_usd,
      actual_usd: p.mcap_usd, fitted_usd: Math.round(Math.pow(10, predictLog(model, p, asOfMs))),
    }))
    .sort((a, b) => (a.slug < b.slug ? -1 : 1));

  // Pre-token means triple-null: no market cap, no Gecko id, no token
  // symbol recorded. A record that carries a symbol already has a token,
  // whatever the cap field says; those records are screened out with that
  // reason stated, never ranked.
  const tokenised = snapshot.protocols.filter((p) => p.mcap_usd == null && (p.gecko_id != null || p.symbol != null));
  const preToken = snapshot.protocols.filter((p) => p.mcap_usd == null && p.gecko_id == null && p.symbol == null);
  const screened = [];
  for (const p of tokenised) {
    screened.push({
      slug: p.slug, name: p.name, category: p.category, tvl_usd: p.tvl_usd,
      reason: p.symbol != null
        ? `Already tokenised: the snapshot records token symbol ${p.symbol} for this protocol, so it is not a pre-token launch candidate.`
        : 'Already tokenised: the snapshot records a Gecko listing id for this protocol, so it is not a pre-token launch candidate.',
    });
  }
  const candidates = [];
  for (const p of preToken) {
    const reason = screenReason(p);
    if (reason) screened.push({ slug: p.slug, name: p.name, category: p.category, tvl_usd: p.tvl_usd, reason });
    else candidates.push(p);
  }
  screened.sort((a, b) => b.tvl_usd - a.tvl_usd || (a.slug < b.slug ? -1 : 1));

  const rows = candidates.map((p) => {
    const pred = predictLog(model, p, asOfMs);
    const seg = v.segments[v.segOf(p.tvl_usd)];
    const implied = Math.min(100000000000000, Math.max(1, Math.round(Math.pow(10, pred))));
    const low = Math.min(implied, Math.max(1, Math.round(Math.pow(10, pred + seg.q10))));
    const high = Math.max(implied, Math.min(100000000000000, Math.round(Math.pow(10, pred + seg.q90))));
    const familyN = model.familyN.get(p.category) ?? 0;
    const parts = decompose(model, p, asOfMs);
    for (const key of Object.keys(parts)) parts[key] = Math.round(parts[key] * 10000) / 10000;
    const risk = riskFor(p, asOfMs, familyN);
    return {
      slug: p.slug,
      name: p.name,
      rank: 0,
      implied_value_usd: implied,
      implied_low_usd: low,
      implied_high_usd: high,
      tvl_usd: p.tvl_usd,
      category: p.category,
      chains: p.chains,
      change_7d: p.change_7d,
      listed_at: p.listed_at,
      age_days: ageDays(p, asOfMs),
      pre_token: true,
      on_watchlist: snapshot.watchlist.includes(p.slug),
      family_n: familyN,
      small_family: familyN < 4,
      risk_score: risk.score,
      risk_label: risk.label,
      priority: false,
      priority_rank: 0,
      within2_prob: Math.round(seg.within2 * 1000) / 1000,
      band_odds: seg.odds.toFixed(2) + ' : 1',
      decomposition: parts,
      farm_steps: farmSteps(p),
    };
  });
  rows.sort((a, b) => b.implied_value_usd - a.implied_value_usd || (a.slug < b.slug ? -1 : 1));
  rows.forEach((r, i) => { r.rank = i + 1; });
  // Priority lens: the 15 strongest expected launches - implied value
  // weighted by the row's own within-x2 probability.
  const byPriority = [...rows].sort((a, b) =>
    b.implied_value_usd * b.within2_prob - a.implied_value_usd * a.within2_prob || (a.slug < b.slug ? -1 : 1));
  byPriority.slice(0, 15).forEach((r, i) => { r.priority = true; r.priority_rank = i + 1; });

  const covered = rows.filter((r) => r.on_watchlist).length;
  return {
    meta: {
      as_of: snapshot.as_of,
      source: snapshot.source,
      floor_usd: snapshot.floor_usd,
      watchlist_total: snapshot.watchlist.length,
      watchlist_covered: covered,
      board_rows: rows.length,
      screened_out: screened.length,
      pre_token_total: preToken.length,
      priority_count: rows.filter((r) => r.priority).length,
    },
    proof: {
      funnel: counts,
      cv: v.cv,
      temporal: v.temporal,
      segments: v.segments,
      terciles: v.terciles,
    },
    rows,
    screened,
    peers,
  };
}

export { buildBoard, peerFunnel, fitModel, predictLog, validate, farmSteps, screenReason, riskFor };
export default { buildBoard };
