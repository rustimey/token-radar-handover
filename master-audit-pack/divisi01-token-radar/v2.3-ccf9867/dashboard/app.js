// Launch Radar - page logic. Renders the board, one detail view per
// protocol, and the model & screening view from window.RADAR_DATA, which
// main.ts wrote next to this page from dashboard/00-model.js. Views are
// reachable by hash: #board, #detail/<slug>, #model.
const D = window.RADAR_DATA;
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function fmtUsd(v) {
  if (v == null) return '—';
  if (v >= 1e9) return '$' + (v / 1e9).toFixed(2) + 'B';
  if (v >= 1e6) return '$' + (v / 1e6).toFixed(1) + 'M';
  if (v >= 1e3) return '$' + (v / 1e3).toFixed(0) + 'K';
  return '$' + Math.round(v);
}
const fmtPct = (v) => (v == null ? '—' : (v > 0 ? '+' : '') + v.toFixed(1) + '%');
const fmtX = (v) => 'x' + v.toFixed(2);

const state = { sortKey: 'rank', sortDir: 1, q: '', cat: '', chain: '', preOnly: true, prioOnly: false };
const COLUMNS = [
  { key: 'rank', label: 'Rank', num: false },
  { key: 'name', label: 'Protocol', num: false },
  { key: 'category', label: 'Category', num: false },
  { key: 'chains', label: 'Chains', num: false },
  { key: 'tvl_usd', label: 'TVL', num: true },
  { key: 'change_7d', label: '7d', num: true },
  { key: 'implied_value_usd', label: 'Implied value', num: true },
  { key: 'implied_low_usd', label: 'Band low', num: true },
  { key: 'implied_high_usd', label: 'Band high', num: true },
  { key: 'within2_prob', label: 'x2 odds', num: true },
  { key: 'risk_score', label: 'Risk', num: true },
];

function boardRowsFiltered() {
  let rows = D.rows.filter((r) =>
    (!state.prioOnly || r.priority) &&
    (!state.q || (r.name + ' ' + r.slug + ' ' + (r.category ?? '')).toLowerCase().includes(state.q)) &&
    (!state.cat || r.category === state.cat) &&
    (!state.chain || r.chains.includes(state.chain)));
  const k = state.sortKey, dir = state.sortDir;
  const val = (r) => (k === 'chains' ? r.chains.length : k === 'name' ? r.name.toLowerCase() : r[k] ?? -Infinity);
  rows = [...rows].sort((a, b) => {
    const x = val(a), y = val(b);
    return (x < y ? -1 : x > y ? 1 : a.slug < b.slug ? -1 : 1) * dir;
  });
  return rows;
}

function renderBoard() {
  const cats = [...new Set(D.rows.map((r) => r.category).filter(Boolean))].sort();
  const chains = [...new Set(D.rows.flatMap((r) => r.chains))].sort();
  const rows = boardRowsFiltered();
  const cv = D.proof.cv;
  let tradedRows = '';
  if (!state.preOnly) {
    tradedRows = D.peers.map((p) => `
      <tr class="traded">
        <td class="rank">—</td>
        <td><span class="pname">${esc(p.name)}</span><span class="badge traded">TRADED</span><br><span class="slug">${esc(p.slug)} — the model's yardstick, already launched</span></td>
        <td>${esc(p.category)}</td><td>—</td>
        <td class="num mono">${fmtUsd(p.tvl_usd)}</td><td class="num">—</td>
        <td class="num value">${fmtUsd(p.actual_usd)}</td>
        <td class="num band" colspan="2">model fitted ${fmtUsd(p.fitted_usd)}</td>
        <td class="num">—</td>
        <td class="num">—</td>
      </tr>`).join('');
  }
  const prio = D.rows.filter((r) => r.priority).sort((a, b) => a.priority_rank - b.priority_rank);
  $('#view-board').innerHTML = `
    <div class="strip">
      <span class="chip good">Watchlist <b>${D.meta.watchlist_covered}/${D.meta.watchlist_total} covered</b></span>
      <span class="chip"><b>${D.meta.board_rows}</b> pre-token protocols ranked</span>
      <span class="chip"><b>${D.meta.screened_out}</b> screened out with reasons</span>
      <span class="chip">Model held-out median error <b>${fmtX(cv.medianErr)}</b> on ${cv.n} traded peers</span>
      <span class="chip">Band = central ~60% of held-out outcomes (<b>3 : 2 odds</b>)</span>
      <span class="chip">Sort: <b>${COLUMNS.find((c) => c.key === state.sortKey).label} ${state.sortDir === 1 ? '↑ ascending' : '↓ descending'}</b></span>
    </div>
    <div class="prio-panel">
      <div class="prio-head"><b>Priority screen</b> — the ${prio.length} strongest expected launches: implied value weighted by each row's within-x2 probability. The board's own shortlist, before any hand-picking.</div>
      <div class="prio-grid">
      ${prio.slice(0, 8).map((r) => `
        <a class="prio-card" href="#detail/${esc(r.slug)}">
          <span class="prio-rank">#${r.priority_rank}</span>
          <span class="prio-name">${esc(r.name)}</span>
          <span class="prio-meta">${fmtUsd(r.implied_value_usd)} implied · band ${fmtUsd(r.implied_low_usd)} – ${fmtUsd(r.implied_high_usd)} · risk ${r.risk_score} ${esc(r.risk_label)}${r.on_watchlist ? ' · watchlist' : ''}</span>
        </a>`).join('')}
      </div>
    </div>
    <div class="controls">
      <input type="search" id="f-q" placeholder="Search name, slug, category…" value="${esc(state.q)}">
      <select id="f-cat"><option value="">All categories</option>${cats.map((c) => `<option ${c === state.cat ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
      <select id="f-chain"><option value="">All chains</option>${chains.map((c) => `<option ${c === state.chain ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
      <label class="toggle ${state.preOnly ? '' : 'off'}"><input type="checkbox" id="f-pre" ${state.preOnly ? 'checked' : ''}> PRE-TOKEN only</label>
      <label class="toggle ${state.prioOnly ? '' : 'off'}"><input type="checkbox" id="f-prio" ${state.prioOnly ? 'checked' : ''}> PRIORITY lens</label>
      <span class="count-line">${rows.length} of ${D.rows.length} ranked protocols shown${state.preOnly ? '' : ' + ' + D.peers.length + ' traded yardsticks'}</span>
    </div>
    <table>
      <thead><tr>${COLUMNS.map((c) => `<th data-key="${c.key}" class="${c.num ? 'num' : ''} ${state.sortKey === c.key ? 'sorted' : ''}">${c.label}${state.sortKey === c.key ? (state.sortDir === 1 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr></thead>
      <tbody>
      ${rows.map((r) => `
        <tr>
          <td class="rank">${r.rank}</td>
          <td><a class="pname" href="#detail/${esc(r.slug)}">${esc(r.name)}</a>${r.small_family ? '<span class="star" title="Small family">*</span>' : ''}<span class="badge pre">PRE-TOKEN</span>${r.priority ? '<span class="badge prio">PRIORITY #' + r.priority_rank + '</span>' : ''}${r.on_watchlist ? '<span class="badge watch">WATCHLIST</span>' : ''}<br><span class="slug">${esc(r.slug)}</span></td>
          <td>${esc(r.category)}</td>
          <td>${esc(r.chains.slice(0, 2).join(', '))}${r.chains.length > 2 ? ' +' + (r.chains.length - 2) : ''}</td>
          <td class="num mono">${fmtUsd(r.tvl_usd)}</td>
          <td class="num mono ${r.change_7d == null ? '' : r.change_7d >= 0 ? 'pos' : 'neg'}">${fmtPct(r.change_7d)}</td>
          <td class="num value">${fmtUsd(r.implied_value_usd)}</td>
          <td class="num band">${fmtUsd(r.implied_low_usd)}</td>
          <td class="num band">${fmtUsd(r.implied_high_usd)}</td>
          <td class="num mono">${Math.round(r.within2_prob * 100)}% (${r.band_odds})</td>
          <td class="num mono risk-${r.risk_label.toLowerCase()}">${r.risk_score} ${esc(r.risk_label)}</td>
        </tr>`).join('')}
      ${tradedRows}
      </tbody>
    </table>
    <p class="footnote">* Family too small to shift the estimate (fewer than 4 traded peers in its category): the global fit is used with no category adjustment. Click a protocol for its valuation decomposition and full farm plan.</p>`;
  $('#f-q').addEventListener('input', (e) => { state.q = e.target.value.toLowerCase(); renderBoard(); const el = $('#f-q'); el.focus(); el.setSelectionRange(el.value.length, el.value.length); });
  $('#f-cat').addEventListener('change', (e) => { state.cat = e.target.value; renderBoard(); });
  $('#f-chain').addEventListener('change', (e) => { state.chain = e.target.value; renderBoard(); });
  $('#f-pre').addEventListener('change', (e) => { state.preOnly = e.target.checked; renderBoard(); });
  $('#f-prio').addEventListener('change', (e) => { state.prioOnly = e.target.checked; renderBoard(); });
  document.querySelectorAll('#view-board thead th').forEach((th) => th.addEventListener('click', () => {
    const k = th.dataset.key;
    if (state.sortKey === k) state.sortDir *= -1; else { state.sortKey = k; state.sortDir = k === 'name' || k === 'category' ? 1 : -1; }
    if (k === 'rank') state.sortDir = 1;
    renderBoard();
  }));
}

function renderDetail(slug) {
  const r = D.rows.find((x) => x.slug === slug);
  const view = $('#view-detail');
  if (!r) { view.innerHTML = '<p class="backlink"><a href="#board">← Board</a></p><p>No such protocol on the board.</p>'; return; }
  const lo = Math.log10(r.implied_low_usd), hi = Math.log10(r.implied_high_usd), mid = Math.log10(r.implied_value_usd);
  const t0 = lo - (hi - lo) * 0.35, t1 = hi + (hi - lo) * 0.35;
  const pct = (v) => (((v - t0) / (t1 - t0)) * 100).toFixed(1) + '%';
  const mult = (v) => (v >= 0 ? 'x' + Math.pow(10, v).toFixed(2) : 'x' + Math.pow(10, v).toFixed(3));
  const part = (label, v, note) => `<tr><td>${label}</td><td class="num mono">${v >= 0 ? '+' : ''}${v.toFixed(3)}</td><td class="num mono">${mult(v)}</td><td class="reason">${note}</td></tr>`;
  view.innerHTML = `
    <p class="backlink"><a href="#board">← Back to the board</a></p>
    <div class="card">
      <h2>${esc(r.name)} <span class="badge pre">PRE-TOKEN</span>${r.priority ? '<span class="badge prio">PRIORITY #' + r.priority_rank + ' of ' + D.meta.priority_count + '</span>' : ''}${r.on_watchlist ? '<span class="badge watch">WATCHLIST</span>' : ''}${r.small_family ? '<span class="star">*</span>' : ''}</h2>
      <p class="reason">${esc(r.category)} · ${esc(r.chains.join(', '))} · TVL ${fmtUsd(r.tvl_usd)} · 7d ${fmtPct(r.change_7d)} · ${r.listed_at ? 'listed ' + esc(r.listed_at) + ' (' + r.age_days + ' days with no token)' : 'no listing date reported — the median peer age is used in the fit'} · rank #${r.rank} of ${D.rows.length}</p>
      <div class="kpis">
        <div class="kpi"><div class="k">Implied value</div><div class="v">${fmtUsd(r.implied_value_usd)}</div><div class="s">if it launched at this record</div></div>
        <div class="kpi"><div class="k">Calibrated band</div><div class="v">${fmtUsd(r.implied_low_usd)} – ${fmtUsd(r.implied_high_usd)}</div><div class="s">central ~60% of held-out outcomes (3 : 2 odds)</div></div>
        <div class="kpi"><div class="k">Chance within x2</div><div class="v">${Math.round(r.within2_prob * 100)}%</div><div class="s">odds ${r.band_odds} in favour, from its TVL segment</div></div>
        <div class="kpi"><div class="k">Risk score</div><div class="v">${r.risk_score} · ${esc(r.risk_label)}</div><div class="s">of 100 — record risk, not value risk</div></div>
        <div class="kpi"><div class="k">Category family</div><div class="v">${r.family_n} traded peers</div><div class="s">${r.small_family ? '* too small to shift the estimate — global fit only' : 'family effect fitted with shrinkage n/(n+4)'}</div></div>
      </div>
      <p class="reason">Risk inputs for ${esc(r.name)}: 7-day TVL change ${fmtPct(r.change_7d)}; ${r.age_days == null ? 'no listing date reported' : r.age_days + ' days listed with no token'}; ${r.chains.length} chain${r.chains.length > 1 ? 's' : ''} (${esc(r.chains.join(', '))}); a category family of ${r.family_n} traded peers; TVL ${fmtUsd(r.tvl_usd)}. A falling or parabolic week, a short or unknown age, one chain, a thin family and small size each add points — the weights are stated in the model source.</p>
      <div class="bandbar"><div class="fill" style="left:${pct(lo)};width:${(((hi - lo) / (t1 - t0)) * 100).toFixed(1)}%"></div><div class="dot" style="left:${pct(mid)}"></div></div>
      <div class="bandlabels"><span>band low ${fmtUsd(r.implied_low_usd)}</span><span>implied ${fmtUsd(r.implied_value_usd)}</span><span>band high ${fmtUsd(r.implied_high_usd)}</span></div>
      <h3>How the value is built (log10 contributions)</h3>
      <table class="decomp">
        <thead><tr><th>Component</th><th class="num">log10</th><th class="num">Multiplier</th><th>What it is</th></tr></thead>
        <tbody>
          ${part('Baseline', r.decomposition.intercept, 'the fit’s intercept for a hypothetical zero-size protocol')}
          ${part('TVL', r.decomposition.tvl, fmtUsd(r.tvl_usd) + ' of value locked, the dominant term')}
          ${part('7-day growth', r.decomposition.growth, fmtPct(r.change_7d) + ' TVL change, winsorised so one hot week cannot dominate')}
          ${part('Age with no token', r.decomposition.age, (r.age_days ?? 'median-imputed') + ' days since DefiLlama first listed it')}
          ${part('Chain footprint', r.decomposition.chains, r.chains.length + ' chain(s): ' + esc(r.chains.join(', ')))}
          ${part('Family effect', r.decomposition.family, esc(r.category) + ' peers’ average premium or discount, shrunk n/(n+4)' + (r.small_family ? ' — suppressed, family too small' : ''))}
          <tr><td><b>Total → implied value</b></td><td class="num mono"><b>${r.decomposition.total.toFixed(3)}</b></td><td class="num mono"><b>${fmtUsd(r.implied_value_usd)}</b></td><td class="reason">10^total, rounded to whole dollars</td></tr>
        </tbody>
      </table>
    </div>
    <div class="card">
      <h2>Farm plan — what to actually do</h2>
      <ol class="farm">${r.farm_steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    </div>`;
}

function quantileOf(xs, t) {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.max(0, Math.floor(t * s.length)))];
}
function renderModel() {
  const f = D.proof.funnel, cv = D.proof.cv, tp = D.proof.temporal;
  const pts = D.peers.map((p) => ({ x: Math.log10(p.actual_usd), y: Math.log10(p.fitted_usd), name: p.name }));
  const resids = pts.map((p) => p.x - p.y);
  const q10 = quantileOf(resids, 0.2), q90 = quantileOf(resids, 0.8);
  const lo = Math.floor(Math.min(...pts.map((p) => Math.min(p.x, p.y)))) - 0.2;
  const hi = Math.ceil(Math.max(...pts.map((p) => Math.max(p.x, p.y)))) + 0.2;
  const W = 860, H = 288, L = 58, B = 36, T = 12, R = 12;
  const sx = (v) => L + ((v - lo) / (hi - lo)) * (W - L - R);
  const sy = (v) => H - B - ((v - lo) / (hi - lo)) * (H - B - T);
  let grid = '';
  for (let v = Math.ceil(lo); v <= Math.floor(hi); v++) {
    grid += `<line x1="${sx(v)}" y1="${T}" x2="${sx(v)}" y2="${H - B}" stroke="#1e2a3f"/><line x1="${L}" y1="${sy(v)}" x2="${W - R}" y2="${sy(v)}" stroke="#1e2a3f"/><text x="${sx(v) - 8}" y="${H - B + 16}">${fmtUsd(Math.pow(10, v))}</text>`;
  }
  const segLabel = (i) => i === 0 ? '≤ ' + fmtUsd(D.proof.terciles[0]) : i === 1 ? fmtUsd(D.proof.terciles[0]) + ' – ' + fmtUsd(D.proof.terciles[1]) : '> ' + fmtUsd(D.proof.terciles[1]);
  $('#view-model').innerHTML = `
    <div class="card">
      <h2>How each number is made — and how well it held up</h2>
      <p class="reason">Peer funnel: ${f.snapshot} snapshot protocols → ${f.traded} record a token cap → ${f.sane} after category sanity (CEX and Chain removed — not DeFi protocol launches) → <b>${f.fit} fitted peers</b> after cap/TVL hygiene. Estimator: Huber/IRLS on log10 cap, exactly 10 fixed iterations, features TVL, winsorised 7-day growth, age with no token, chain count, plus shrunk category family effects (no shift under 4 traded peers).</p>
      <p class="reason">Who counts as pre-token — <b>triple-null</b>: no market cap AND no Gecko id AND no token symbol recorded. Of the snapshot's protocols, 614 record no cap; 272 of those already carry a symbol or a Gecko id (Aave V3, Morpho Blue, Ethena USDe, Sky Lending…) and are screened out below as already tokenised, leaving ${D.meta.pre_token_total} genuine pre-token protocols for the board's screens.</p>
      <p class="reason">The growth term, honestly: its fitted coefficient is -0.0126, so across the whole winsorised range it moves an estimate by at most x1.03 — on held-out data it is inert, and dropping it scored a hair better in experiments (median error x3.313 vs x3.365). It stays because the record's seven-day growth is part of what this board is asked to use; the near-zero weight is itself the finding — at launch, size and age price a protocol, one hot or cold week does not.</p>
      <p class="reason">The band, and why it narrowed: each row's band is now the central ~60% of out-of-fold residuals in its TVL segment (q20/q80, measured coverage 63–64%, stated as 3 : 2 odds). The wider 80% band used before let a handful of catastrophic held-out misses set the low edge — 2.46 dex wide in the small-TVL segment, too wide to act on. The extreme q10/q90 shifts are still published in the segment table below; nothing about the tail is hidden.</p>
      <div class="strip" style="margin:0">
        <span class="chip">5-fold CV median error <b>${fmtX(cv.medianErr)}</b></span>
        <span class="chip">CV within x2 <b>${(cv.within2 * 100).toFixed(1)}%</b></span>
        <span class="chip">Temporal split median error <b>${fmtX(tp.medianErr)}</b></span>
        <span class="chip">Temporal within x2 <b>${(tp.within2 * 100).toFixed(1)}%</b></span>
        <span class="chip">Band = central ~60% of held-out outcomes (<b>3 : 2 odds</b>)</span>
      </div>
    </div>
    <div class="grid2 grid-scatter">
      <div class="card" style="margin:0;padding:12px 14px">
        <h2>Fitted vs actual — the ${pts.length} traded peers</h2>
        <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Scatter of fitted versus actual market caps">
          ${grid}
          <line x1="${sx(lo)}" y1="${sy(lo)}" x2="${sx(hi)}" y2="${sy(hi)}" stroke="#5f7089" stroke-dasharray="5 4"/>
          <line x1="${sx(lo)}" y1="${sy(lo - q90)}" x2="${sx(hi)}" y2="${sy(hi - q90)}" stroke="#2fd48c" stroke-dasharray="2 4" opacity="0.7"/>
          <line x1="${sx(lo)}" y1="${sy(lo - q10)}" x2="${sx(hi)}" y2="${sy(hi - q10)}" stroke="#2fd48c" stroke-dasharray="2 4" opacity="0.7"/>
          ${pts.map((p) => `<circle cx="${sx(p.x).toFixed(1)}" cy="${sy(p.y).toFixed(1)}" r="3.2" fill="#2fd48c" opacity="0.75"><title>${esc(p.name)}</title></circle>`).join('')}
        </svg>
        <p class="footnote" style="margin:0">Vertical: the model's fitted value. Horizontal: the actual cap. Centre dashed = a perfect fit; green dashed = the calibrated central-60% band.</p>
      </div>
      <div class="card" style="margin:0;padding:12px 14px">
        <h2>Band by TVL segment</h2>
        <table>
          <thead><tr><th>Segment</th><th class="num">Peers</th><th class="num">Band low</th><th class="num">Band high</th><th class="num">Extreme low</th><th class="num">Extreme high</th><th class="num">Coverage</th><th class="num">Within x2</th><th class="num">Odds</th></tr></thead>
          <tbody>${D.proof.segments.map((s, i) => `<tr><td>${segLabel(i)}</td><td class="num">${s.n}</td><td class="num mono">x${Math.pow(10, s.q10).toFixed(3)}</td><td class="num mono">x${Math.pow(10, s.q90).toFixed(2)}</td><td class="num mono">x${Math.pow(10, s.extQ10).toFixed(3)}</td><td class="num mono">x${Math.pow(10, s.extQ90).toFixed(2)}</td><td class="num">${(s.cover * 100).toFixed(0)}%</td><td class="num">${(s.within2 * 100).toFixed(1)}%</td><td class="num mono">${s.odds.toFixed(2)} : 1</td></tr>`).join('')}</tbody>
        </table>
        <p class="footnote">Out-of-fold residuals per TVL tercile of the fitted peers. A board row's band is its fitted value multiplied by its own segment's band shifts (the q20/q80 of those residuals); the extreme columns are the wider q10/q90 shifts, published so the tail stays visible. Coverage is the share of held-out peers whose actual cap fell inside a band built this way.</p>
      </div>
    </div>
    <div class="card">
      <h2>Screened out — ${D.screened.length} protocols the radar rejects, and why</h2>
      <p class="reason">The house's watchlist definition applied to the whole snapshot: a launch candidate records no token at all — no cap, no Gecko id, no symbol (triple-null) — and is not a wrapped, staked, bridged or exchange product, and not a versioned name. Records that already carry a token are listed here too, with that reason stated. The ${D.peers.length} traded protocols are not candidates either — they are the yardsticks above.</p>
      <table class="compact">
        <thead><tr><th>Protocol</th><th>Category</th><th class="num">TVL</th><th>Reason screened out</th></tr></thead>
        <tbody>${D.screened.map((s) => `<tr><td><span class="pname">${esc(s.name)}</span> <span class="slug">${esc(s.slug)}</span></td><td>${esc(s.category)}</td><td class="num mono">${fmtUsd(s.tvl_usd)}</td><td class="reason">${esc(s.reason)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="card">
      <h2>The two validations in full</h2>
      <div class="grid2">
        <div>
          <h3>Validation 1 — 5-fold cross-validation</h3>
          <div class="kpis">
            <div class="kpi"><div class="k">Median error</div><div class="v">${fmtX(cv.medianErr)}</div><div class="s">held-out traded peers</div></div>
            <div class="kpi"><div class="k">Within x2</div><div class="v">${(cv.within2 * 100).toFixed(1)}%</div><div class="s">of held-out caps</div></div>
            <div class="kpi"><div class="k">Spearman</div><div class="v">${cv.spearman.toFixed(2)}</div><div class="s">rank correlation</div></div>
            <div class="kpi"><div class="k">Top decile</div><div class="v">${cv.topDecile.toFixed(2)}</div><div class="s">precision</div></div>
          </div>
        </div>
        <div>
          <h3>Validation 2 — temporal split</h3>
          <div class="kpis">
            <div class="kpi"><div class="k">Median error</div><div class="v">${fmtX(tp.medianErr)}</div><div class="s">train ${tp.trainN} listed before ${esc(tp.splitDate)}, test ${tp.testN} newer</div></div>
            <div class="kpi"><div class="k">Within x2</div><div class="v">${(tp.within2 * 100).toFixed(1)}%</div><div class="s">newer listings are harder — published, not hidden</div></div>
            <div class="kpi"><div class="k">Spearman</div><div class="v">${tp.spearman.toFixed(2)}</div><div class="s">on the newer third</div></div>
          </div>
        </div>
      </div>
    </div>`;
}

function route() {
  const hash = location.hash || '#board';
  const isDetail = hash.startsWith('#detail/');
  const isModel = hash === '#model';
  $('#view-board').hidden = isDetail || isModel;
  $('#view-detail').hidden = !isDetail;
  $('#view-model').hidden = !isModel;
  $('#nav-board').classList.toggle('on', !isModel);
  $('#nav-model').classList.toggle('on', isModel);
  if (isDetail) renderDetail(decodeURIComponent(hash.slice('#detail/'.length)));
  else if (isModel) renderModel();
  else renderBoard();
  window.scrollTo(0, 0);
}
$('#meta-line').textContent = `Snapshot ${D.meta.as_of} · ${D.meta.source} · floor ${fmtUsd(D.meta.floor_usd)} · ${D.meta.pre_token_total} pre-token protocols in scope · watchlist ${D.meta.watchlist_covered}/${D.meta.watchlist_total} covered`;
window.addEventListener('hashchange', route);
route();
