const D = window.RADAR_DATA;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtUsd = (v) => v == null ? '—' : v >= 1e9 ? '$' + (v / 1e9).toFixed(2) + 'B' : v >= 1e6 ? '$' + (v / 1e6).toFixed(1) + 'M' : v >= 1e3 ? '$' + (v / 1e3).toFixed(0) + 'K' : '$' + Math.round(v);
const fmtPct = (v) => v == null ? '—' : (v > 0 ? '+' : '') + v.toFixed(1) + '%';
const fmtX = (v) => 'x' + v.toFixed(2);
const state = { k: 'rank', dir: 1, q: '', cat: '', verdict: '', preOnly: true };
const COLS = [['rank', 'Rank', 0], ['name', 'Protocol', 0], ['category', 'Category', 0], ['tvl_usd', 'TVL', 1], ['implied_value_usd', 'Implied value', 1], ['launch_odds', 'Launch odds', 1], ['expected_value_usd', 'Exp. value', 1], ['implied_low_usd', 'Band', 1], ['risk_score', 'Risk', 1], ['position_usd', 'Position', 1], ['net_per_hour', '$/hour', 1], ['farm_verdict', 'Verdict', 0]];
const vClass = (v) => v === 'STRONG FARM' ? 'v-strong' : v === 'SELECTIVE' ? 'v-selective' : 'v-skip';
function filtered() {
  let rows = D.rows.filter((r) => (!state.verdict || r.farm_verdict === state.verdict) && (!state.cat || r.category === state.cat) && (!state.q || (r.name + ' ' + r.slug + ' ' + r.category).toLowerCase().includes(state.q)));
  const k = state.k;
  return [...rows].sort((a, b) => { const x = a[k], y = b[k]; return (x < y ? -1 : x > y ? 1 : a.slug < b.slug ? -1 : 1) * state.dir; });
}
function renderBoard() {
  const cats = [...new Set(D.rows.map((r) => r.category))].sort();
  const rows = filtered();
  const cv = D.proof.cv, tp = D.proof.temporal, m = D.meta;
  const vc = (v) => D.rows.filter((r) => r.farm_verdict === v).length;
  const prio = D.rows.filter((r) => r.priority).sort((a, b) => a.priority_rank - b.priority_rank);
  let traded = '';
  if (!state.preOnly) traded = D.peers.map((p) => `<tr class="traded"><td class="rank">—</td><td><span class="pname">${esc(p.name)}</span><span class="badge traded">TRADED</span><br><span class="slug">${esc(p.slug)} — yardstick, already launched</span></td><td>${esc(p.category)}</td><td class="num mono">${fmtUsd(p.tvl_usd)}</td><td class="num value">${fmtUsd(p.actual_usd)}</td><td class="num">—</td><td class="num">—</td><td class="num band">fitted ${fmtUsd(p.fitted_usd)}</td><td class="num">—</td><td class="num">—</td><td class="num">—</td><td class="num">—</td></tr>`).join('');
  $('#view-board').innerHTML = `
  <div class="strip">
    <span class="chip good">Integrity: <b>${m.snapshot_total} = ${m.traded_peers} traded peers + ${m.board_rows} board rows + ${m.screened_out} screened out</b></span>
    <span class="chip good">Watchlist <b>${m.watchlist_covered}/${m.watchlist_total}</b></span>
    <span class="chip">CV median error <b>${fmtX(cv.medianErr)}</b> · temporal <b>${fmtX(tp.medianErr)}</b></span>
    <span class="chip">Verdicts: <b>${vc('STRONG FARM')} strong · ${vc('SELECTIVE')} selective · ${vc('SKIP')} skip</b></span>
    <span class="chip">Band = central ~60% of held-out outcomes (<b>3 : 2 odds</b>)</span>
  </div>
  <div class="prio-panel"><b>Priority screen</b> — the board's top ${prio.length} by implied value, before any hand-picking.
    <div class="prio-grid">${prio.slice(0, 8).map((r) => `<a class="prio-card" href="#detail/${esc(r.slug)}"><span class="prio-rank">#${r.priority_rank}</span><span class="prio-name">${esc(r.name)}</span><span class="prio-meta">${fmtUsd(r.implied_value_usd)} implied · odds ${(r.launch_odds * 100).toFixed(0)}% · EV ${fmtUsd(r.expected_value_usd)} · risk ${r.risk_score} ${esc(r.risk_label)}${r.on_watchlist ? ' · watchlist' : ''}</span></a>`).join('')}</div>
  </div>
  <div class="controls">
    <input type="search" id="f-q" placeholder="Search name, slug, category…" value="${esc(state.q)}">
    <select id="f-cat"><option value="">All categories</option>${cats.map((c) => `<option ${c === state.cat ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
    <select id="f-v"><option value="">All verdicts</option>${['STRONG FARM', 'SELECTIVE', 'SKIP'].map((v) => `<option ${v === state.verdict ? 'selected' : ''}>${v}</option>`).join('')}</select>
    <label><input type="checkbox" id="f-pre" ${state.preOnly ? 'checked' : ''}> pre-token only</label>
    <span class="count-line">${rows.length} of ${D.rows.length} ranked shown${state.preOnly ? '' : ' + ' + D.peers.length + ' traded yardsticks'}</span>
  </div>
  <table><thead><tr>${COLS.map(([k, l, n]) => `<th data-k="${k}" class="${n ? 'num' : ''}">${l}${state.k === k ? (state.dir === 1 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr></thead>
  <tbody>${rows.map((r) => `<tr>
    <td class="rank">${r.rank}</td>
    <td><a class="pname" href="#detail/${esc(r.slug)}">${esc(r.name)}</a>${r.small_family ? '<span class="star" title="Fewer than 4 traded peers in category">*</span>' : ''}<span class="badge pre">PRE-TOKEN</span>${r.priority ? '<span class="badge prio">PRIORITY #' + r.priority_rank + '</span>' : ''}${r.on_watchlist ? '<span class="badge watch">WATCHLIST</span>' : ''}<br><span class="slug">${esc(r.slug)}</span></td>
    <td>${esc(r.category)}</td>
    <td class="num mono">${fmtUsd(r.tvl_usd)}</td>
    <td class="num value">${fmtUsd(r.implied_value_usd)}</td>
    <td class="num mono">${(r.launch_odds * 100).toFixed(1)}%</td>
    <td class="num mono">${fmtUsd(r.expected_value_usd)}</td>
    <td class="num band">${fmtUsd(r.implied_low_usd)} – ${fmtUsd(r.implied_high_usd)}</td>
    <td class="num mono risk-${r.risk_label.toLowerCase()}">${r.risk_score} ${esc(r.risk_label)}</td>
    <td class="num mono">${fmtUsd(r.position_usd)}</td>
    <td class="num mono">$${r.net_per_hour.toFixed(2)}</td>
    <td class="${vClass(r.farm_verdict)}">${r.farm_verdict}</td></tr>`).join('')}${traded}</tbody></table>
  <p class="footnote">* Fewer than 4 traded peers in its category — treat the family context as thin. Click a protocol for its decomposition, sizing and full farm plan. Change 7d is shown in the detail view; it is not a model input — the dual held-out selection tested the 7-day growth term as a candidate and dropped it for worsening the temporal split (full experiment numbers in the ablation table on the Model view).</p>`;
  $('#f-q').addEventListener('input', (e) => { state.q = e.target.value.toLowerCase(); renderBoard(); const el = $('#f-q'); el.focus(); el.setSelectionRange(el.value.length, el.value.length); });
  $('#f-cat').addEventListener('change', (e) => { state.cat = e.target.value; renderBoard(); });
  $('#f-v').addEventListener('change', (e) => { state.verdict = e.target.value; renderBoard(); });
  $('#f-pre').addEventListener('change', (e) => { state.preOnly = e.target.checked; renderBoard(); });
  document.querySelectorAll('#view-board thead th').forEach((th) => th.addEventListener('click', () => { const k = th.dataset.k; if (state.k === k) state.dir *= -1; else { state.k = k; state.dir = 1; } if (k === 'rank') state.dir = 1; renderBoard(); }));
}
function renderDetail(slug) {
  const r = D.rows.find((x) => x.slug === slug); const view = $('#view-detail');
  if (!r) { view.innerHTML = '<p class="backlink"><a href="#board">← Board</a></p><p>No such protocol on the board.</p>'; return; }
  const lo = Math.log10(r.implied_low_usd), hi = Math.log10(r.implied_high_usd), mid = Math.log10(r.implied_value_usd);
  const t0 = lo - (hi - lo) * 0.35, t1 = hi + (hi - lo) * 0.35, pct = (v) => (((v - t0) / (t1 - t0)) * 100).toFixed(1) + '%';
  const names = { intercept: 'Baseline', tvl: 'TVL (log10)', age: 'Age (log10)', chains: 'Chain footprint (log10)', family: 'Family effect' };
  const notes = { intercept: 'the fit intercept', tvl: fmtUsd(r.tvl_usd) + ' of value locked', age: (r.age_days ?? 'median-imputed') + ' days since listing', chains: r.chains.length + ' chain(s)', family: r.category + ' peers, shrunk n/(n+4)' };
  view.innerHTML = `
  <p class="backlink"><a href="#board">← Back to the board</a></p>
  <div class="card">
    <h2>${esc(r.name)} <span class="badge pre">PRE-TOKEN</span>${r.priority ? '<span class="badge prio">PRIORITY #' + r.priority_rank + '</span>' : ''}${r.on_watchlist ? '<span class="badge watch">WATCHLIST</span>' : ''}</h2>
    <p class="reason">${esc(r.category)} · ${esc(r.chains.join(', '))} · TVL ${fmtUsd(r.tvl_usd)} · 7d ${fmtPct(r.change_7d)} · ${r.listed_at ? 'listed ' + esc(r.listed_at) + ' (' + r.age_days + ' days, no token)' : 'no listing date recorded'} · rank #${r.rank} of ${D.rows.length}</p>
    <div class="kpis">
      <div class="kpi"><div class="k">Implied value</div><div class="v">${fmtUsd(r.implied_value_usd)}</div><div class="s">if it launched at this record</div></div>
      <div class="kpi"><div class="k">Calibrated band</div><div class="v">${fmtUsd(r.implied_low_usd)} – ${fmtUsd(r.implied_high_usd)}</div><div class="s">central ~60% of held-out outcomes (3 : 2 odds)</div></div>
      <div class="kpi"><div class="k">Launch odds</div><div class="v">${(r.launch_odds * 100).toFixed(1)}%</div><div class="s">shrunk empirical frequency — method on the Model view</div></div>
      <div class="kpi"><div class="k">Expected value</div><div class="v">${fmtUsd(r.expected_value_usd)}</div><div class="s">launch odds × implied value</div></div>
      <div class="kpi"><div class="k">Chance within x2</div><div class="v">${Math.round(r.within2_prob * 100)}%</div><div class="s">odds ${r.band_odds} in favour, from its TVL segment</div></div>
      <div class="kpi"><div class="k">Risk score</div><div class="v">${r.risk_score} · ${esc(r.risk_label)}</div><div class="s">of 100 — record risk, not value risk</div></div>
    </div>
    <p class="reason">Risk drivers for ${esc(r.name)}: ${r.risk_drivers.length ? esc(r.risk_drivers.join('; ')) : 'none beyond the band baseline'}.</p>
    <div class="bandbar"><div class="fill" style="left:${pct(lo)};width:${(((hi - lo) / (t1 - t0)) * 100).toFixed(1)}%"></div><div class="dot" style="left:${pct(mid)}"></div></div>
    <div class="bandlabels"><span>band low ${fmtUsd(r.implied_low_usd)}</span><span>implied ${fmtUsd(r.implied_value_usd)}</span><span>band high ${fmtUsd(r.implied_high_usd)}</span></div>
    <h3>How the value is built (log10 contributions)</h3>
    <table><thead><tr><th>Component</th><th class="num">log10</th><th class="num">Multiplier</th><th>What it is</th></tr></thead><tbody>
    ${Object.keys(r.decomposition).filter((k) => k !== 'total').map((k) => `<tr><td>${names[k] || k}</td><td class="num mono">${r.decomposition[k] >= 0 ? '+' : ''}${r.decomposition[k].toFixed(3)}</td><td class="num mono">x${Math.pow(10, r.decomposition[k]).toFixed(3)}</td><td class="reason">${esc(notes[k] || '')}</td></tr>`).join('')}
    <tr><td><b>Total → implied value</b></td><td class="num mono"><b>${r.decomposition.total.toFixed(3)}</b></td><td class="num mono"><b>${fmtUsd(r.implied_value_usd)}</b></td><td class="reason">10^total</td></tr>
    </tbody></table>
  </div>
  <div class="card">
    <h2>Farm plan — sized, costed, and given a $/hour verdict</h2>
    <div class="kpis">
      <div class="kpi"><div class="k">Position</div><div class="v">${fmtUsd(r.position_usd)}</div><div class="s">0.025% of TVL collared to $250–$20,000, then factored</div></div>
      <div class="kpi"><div class="k">Conviction factor</div><div class="v">x${r.conv_factor.toFixed(2)}</div><div class="s">clamp(1.75 − 0.375 × band width in dex, 0.6, 1.4)</div></div>
      <div class="kpi"><div class="k">Risk factor</div><div class="v">x${r.risk_factor.toFixed(2)}</div><div class="s">1.15 − 0.0065 × risk score ${r.risk_score}</div></div>
      <div class="kpi"><div class="k">Depth factor</div><div class="v">x${r.depth_factor.toFixed(2)}</div><div class="s">clamp(0.85 + 0.075 × log10(TVL per chain / $1M), 0.8, 1.25)</div></div>
      <div class="kpi"><div class="k">Gas total</div><div class="v">$${r.gas_total_usd.toFixed(2)}</div><div class="s">10 actions on ${esc(r.chains[0] || '')}</div></div>
      <div class="kpi"><div class="k">Net per $1,000</div><div class="v">$${r.net_per_1000.toFixed(2)}</div><div class="s">gas per $1,000 committed</div></div>
      <div class="kpi"><div class="k">Launch odds</div><div class="v">${(r.launch_odds * 100).toFixed(1)}%</div><div class="s">expected value ${fmtUsd(r.expected_value_usd)}</div></div>
      <div class="kpi"><div class="k">Est. hours</div><div class="v">${r.est_hours.toFixed(2)}h</div><div class="s">across the 42-day schedule</div></div>
      <div class="kpi"><div class="k">Net $/hour</div><div class="v">$${r.net_per_hour.toFixed(2)}</div><div class="s">assumes gross reward = odds × 3% of position</div></div>
      <div class="kpi"><div class="k">Verdict</div><div class="v ${vClass(r.farm_verdict)}">${r.farm_verdict}</div><div class="s">STRONG = odds × net $/h ≥ 4.0 and net ≥ $20/h · SELECTIVE ≥ $2/h · else SKIP</div></div>
    </div>
    <ol class="farm">${r.farm_steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
  </div>`;
}
function renderModel() {
  const f = D.proof.funnel, cv = D.proof.cv, tp = D.proof.temporal, m = D.meta;
  const pts = D.peers.map((p) => ({ x: Math.log10(p.actual_usd), y: Math.log10(p.fitted_usd), name: p.name }));
  const lo = Math.floor(Math.min(...pts.map((p) => Math.min(p.x, p.y)))) - 0.2, hi = Math.ceil(Math.max(...pts.map((p) => Math.max(p.x, p.y)))) + 0.2;
  const W = 860, H = 288, L = 58, B = 36, T = 12, R = 12;
  const sx = (v) => L + ((v - lo) / (hi - lo)) * (W - L - R), sy = (v) => H - B - ((v - lo) / (hi - lo)) * (H - B - T);
  let grid = '';
  for (let v = Math.ceil(lo); v <= Math.floor(hi); v++) grid += `<line x1="${sx(v)}" y1="${T}" x2="${sx(v)}" y2="${H - B}" stroke="#1e2a3f"/><line x1="${L}" y1="${sy(v)}" x2="${W - R}" y2="${sy(v)}" stroke="#1e2a3f"/><text x="${sx(v) - 8}" y="${H - B + 16}">${fmtUsd(Math.pow(10, v))}</text>`;
  const segLabel = (i) => i === 0 ? '≤ ' + fmtUsd(D.proof.terciles[0]) : i === 1 ? fmtUsd(D.proof.terciles[0]) + ' – ' + fmtUsd(D.proof.terciles[1]) : '> ' + fmtUsd(D.proof.terciles[1]);
  const termName = { age: 'log10 age', chains: 'log10 chain count (the one extra candidate)', growth: '7-day TVL growth (fraction, winsorised to [-50%, +100%], linear)', fam: 'category family shifts (shrinkage k=4)' };
  $('#view-model').innerHTML = `
  <div class="card">
    <h2>How each number is made — and how well it held up</h2>
    <p class="reason">Integrity first: the snapshot holds <b>${m.snapshot_total}</b> protocols and every one is accounted for — <b>${m.traded_peers}</b> already trade (symbol and market cap recorded) and are the model's peers, <b>${m.board_rows}</b> sit on the board (all ${m.watchlist_total} watchlist slugs among them), and <b>${m.screened_out}</b> are screened out below, each with its reason. ${m.snapshot_total} = ${m.traded_peers} + ${m.board_rows} + ${m.screened_out}.</p>
    <p class="reason">Peer funnel: ${f.snapshot} → ${f.traded} traded → ${f.sane} after category sanity (CEX and Chain removed — exchange tokens and gas assets are not DeFi protocol launches) → <b>${f.fit} fitted peers</b> after cap/TVL hygiene (cap positive, cap/TVL inside (0.001, 1000)). Estimator: Huber/IRLS on log10 cap, started from least squares, exactly 10 fixed iterations, weights min(1, c/|residual|) with c = 1.345 × 1.4826 × MAD. No randomness anywhere.</p>
    <p class="reason"><b>Dual held-out feature selection.</b> Candidates were the intercept, the log10(TVL) slope, a log-age term, category family shifts with shrinkage k=4, log10 chain count, and the 7-day growth term — the protocol's 7-day TVL change as a fraction, winsorised to [-50%, +100%] and entered linearly (the previous edition carried it at a coefficient of -0.0126). Every candidate had to survive BOTH held-out tests: 5-fold cross-validation (folds assigned by FNV-1a hash of slug, mod 5; every fitted quantity recomputed inside each training fold) and a temporal split (fit on the older half of dated peers, test on the newer half; the ${tp.nullExcluded} fitted peers with no listing date are excluded from the temporal test only). A term that worsened out-of-sample median error on either split was dropped, worst offender first, until none failed:</p>
    <table class="compact"><thead><tr><th>Term</th><th>Decision</th><th class="num">CV error with</th><th class="num">CV without</th><th class="num">Temporal with</th><th class="num">Temporal without</th></tr></thead>
    <tbody>${D.proof.selection.map((s) => `<tr><td>${esc(termName[s.term] || s.term)}</td><td>${s.decision === 'keep' ? 'KEEP' : 'DROP'}</td><td class="num mono">${fmtX(s.cvWith)}</td><td class="num mono">${fmtX(s.cvWithout)}</td><td class="num mono">${fmtX(s.tempWith)}</td><td class="num mono">${fmtX(s.tempWithout)}</td></tr>`).join('')}</tbody></table>
    <p class="reason">Surviving model: <b>${esc(m.terms.join(' + '))}</b>. Age, the family shifts and 7-day growth each made at least one held-out split worse, so all three are gone — growth is the near miss: it improved cross-validation (x3.3462 with it, x3.5295 without) but worsened the temporal split (x2.9479 with, x2.4743 without), and the either-split rule drops it. The board no longer pretends a category premium, an age effect or a momentum effect it cannot validate on both splits. Final held-out scores: CV median error <b>${fmtX(cv.medianErr)}</b> (${(cv.within2 * 100).toFixed(1)}% within x2, Spearman ${cv.spearman.toFixed(3)}); temporal median error <b>${fmtX(tp.medianErr)}</b> (${(tp.within2 * 100).toFixed(1)}% within x2, Spearman ${tp.spearman.toFixed(3)}; trained on ${tp.trainN} peers listed before ${esc(tp.splitDate)}, tested on ${tp.testN} newer ones).</p>
    <p class="reason"><b>Launch odds, honestly.</b> A protocol counts as launched when the snapshot records both a symbol and a market cap: ${f.traded} of ${f.snapshot}, a base rate of ${(m.launch_base_rate * 100).toFixed(1)}%. For each board row we take three group rates — its category, its age bucket (&lt;90d, 90–365d, 1–3y, &gt;3y, unknown), and its TVL bucket (&lt;$10M, $10–25M, $25–50M, $50–100M, ≥$100M) — each shrunk toward the base rate with prior strength m=20: rate = (launched in group + 20 × base) / (group size + 20). The row's launch odds are the plain mean of its three shrunk rates, and expected value = launch odds × implied value. These are historical frequencies with shrinkage, not a forecast that any given protocol will launch.</p>
    <p class="reason"><b>The band.</b> Each row's low/high is its fitted value shifted by the q20/q80 of out-of-fold residuals in its own TVL tercile — the central ~60% of held-out outcomes, stated as 3:2 odds. The wider q10/q90 tail shifts are published in the segment table; nothing about the tail is hidden.</p>
    <p class="reason"><b>Farming economics.</b> Position = 0.025% of TVL collared to [$250, $20,000], × conviction clamp(1.75 − 0.375 × band width in dex, 0.6, 1.4), × risk (1.15 − 0.0065 × risk score), × depth clamp(0.85 + 0.075 × log10(TVL per chain / $1M), 0.8, 1.25), clamped to [$250, $30,000] and rounded to $10. Schedule: 6 stages, 10 actions over 42 days (Day 0 ×2, Day 1, Day 3, Day 7, Days 8–35 ×4 weekly, Day 42). High/Elevated risk rows enter in two tranches (half Day 0, half Day 3) and never exceed the plan size. Gas is a fixed per-action price for the row's first chain (Ethereum $6.40, Arbitrum $0.35, Base $0.12, Binance $0.18, Solana $0.03, Avalanche $0.22, Polygon $0.04, Optimism $0.16, Linea $0.14, Tron $0.90, Hyperliquid L1 $0.05, Monad $0.05, Bitcoin $1.20, default $0.60). Work is estimated at 3.55 hours per plan (Day 0 0.75h, Day 1 0.4h, Day 3 0.4h, Day 7 0.3h, weekly repeats 0.3h ×4, Day 42 0.5h; +0.2h when tranched). The $/hour verdict assumes — as an assumption, not a promise — an expected gross reward of launch odds × 3% of the position; net = gross − gas; STRONG FARM needs launch odds × net $/hour ≥ 4.0 AND net ≥ $20/hour, SELECTIVE needs ≥ $2/hour, otherwise SKIP. That STRONG FARM bar was recalibrated for this edition, and the change is disclosed rather than buried: the previous rule (≥ $20/hour AND odds ≥ 25%) returned zero STRONG FARM rows out of 198 — empty by construction, not by economics, because the 25% odds bar sits above what the shrinkage estimator can produce (observed odds top out at 25.96%, reached by exactly 1 of 198 rows, and that row's position is too small to clear $20/hour), while the rows that do clear $20/hour all carry odds under 25%. The calibrated rule asks for the same $20/hour plus an odds-weighted return of at least 4.0, and under it the board reads 20 STRONG FARM, 102 SELECTIVE, 76 SKIP. Implied values, launch odds and expected values are unchanged — only the verdict bar moved.</p>
    <p class="reason"><b>Who counts as pre-token — triple-null:</b> no market cap AND no Gecko id AND no symbol. ${m.not_launched} protocols record no cap; 272 of those already carry a symbol (Aave V3, Morpho Blue and kin) and are screened out as already tokenised, leaving ${m.pre_token_total} triple-null protocols for the board screens: wrapped/staked/bridged categories, version-marked names, staking/wrapped names and exchange-product prefixes are screened out; watchlist slugs are always kept.</p>
  </div>
  <div class="grid2">
    <div class="card" style="margin:0">
      <h2>Fitted vs actual — the ${pts.length} traded peers</h2>
      <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Scatter of fitted versus actual market caps">${grid}
      <line x1="${sx(lo)}" y1="${sy(lo)}" x2="${sx(hi)}" y2="${sy(hi)}" stroke="#5f7089" stroke-dasharray="5 4"/>
      ${pts.map((p) => `<circle cx="${sx(p.x).toFixed(1)}" cy="${sy(p.y).toFixed(1)}" r="3.2" fill="#2fd48c" opacity="0.75"><title>${esc(p.name)}</title></circle>`).join('')}</svg>
      <p class="footnote">Vertical: fitted value. Horizontal: actual cap. Dashed = a perfect fit.</p>
    </div>
    <div class="card" style="margin:0">
      <h2>Band by TVL segment</h2>
      <table class="compact"><thead><tr><th>Segment</th><th class="num">Peers</th><th class="num">Band low</th><th class="num">Band high</th><th class="num">Tail low</th><th class="num">Tail high</th><th class="num">Coverage</th><th class="num">Within x2</th><th class="num">Odds</th></tr></thead>
      <tbody>${D.proof.segments.map((s, i) => `<tr><td>${segLabel(i)}</td><td class="num">${s.n}</td><td class="num mono">x${Math.pow(10, s.q20).toFixed(3)}</td><td class="num mono">x${Math.pow(10, s.q80).toFixed(2)}</td><td class="num mono">x${Math.pow(10, s.q10).toFixed(3)}</td><td class="num mono">x${Math.pow(10, s.q90).toFixed(2)}</td><td class="num">${(s.cover * 100).toFixed(0)}%</td><td class="num">${(s.within2 * 100).toFixed(1)}%</td><td class="num mono">${s.odds.toFixed(2)} : 1</td></tr>`).join('')}</tbody></table>
      <p class="footnote">Out-of-fold residuals per TVL tercile of the fitted peers. Band shifts are the q20/q80 of those residuals; tail columns are the q10/q90 shifts.</p>
      <h3>The two validations</h3>
      <p class="reason">5-fold CV: median error ${fmtX(cv.medianErr)}, within x2 ${(cv.within2 * 100).toFixed(1)}%, Spearman ${cv.spearman.toFixed(3)}, n=${cv.n}. Temporal: median error ${fmtX(tp.medianErr)}, within x2 ${(tp.within2 * 100).toFixed(1)}%, Spearman ${tp.spearman.toFixed(3)}, train ${tp.trainN} / test ${tp.testN}, split at ${esc(tp.splitDate)}; ${tp.nullExcluded} undated peers excluded from the temporal test only.</p>
    </div>
  </div>
  <div class="card">
    <h2>Screened out — ${D.screened.length} protocols, each with its reason</h2>
    <table class="compact"><thead><tr><th>Protocol</th><th>Category</th><th class="num">TVL</th><th>Reason screened out</th></tr></thead>
    <tbody>${D.screened.map((s) => `<tr><td><span class="pname">${esc(s.name)}</span> <span class="slug">${esc(s.slug)}</span></td><td>${esc(s.category)}</td><td class="num mono">${fmtUsd(s.tvl_usd)}</td><td class="reason">${esc(s.reason)}</td></tr>`).join('')}</tbody></table>
  </div>`;
}
function route() {
  const h = location.hash || '#board';
  const det = h.startsWith('#detail/'), mod = h === '#model';
  $('#view-board').hidden = det || mod; $('#view-detail').hidden = !det; $('#view-model').hidden = !mod;
  $('#nav-board').classList.toggle('on', !mod); $('#nav-model').classList.toggle('on', mod);
  if (det) renderDetail(decodeURIComponent(h.slice(8))); else if (mod) renderModel(); else renderBoard();
  window.scrollTo(0, 0);
}
$('#meta-line').textContent = `Snapshot ${D.meta.as_of} · ${D.meta.source} · floor ${fmtUsd(D.meta.floor_usd)} · ${D.meta.snapshot_total} protocols: ${D.meta.traded_peers} traded + ${D.meta.board_rows} board + ${D.meta.screened_out} screened · watchlist ${D.meta.watchlist_covered}/${D.meta.watchlist_total}`;
window.addEventListener('hashchange', route);
route();
