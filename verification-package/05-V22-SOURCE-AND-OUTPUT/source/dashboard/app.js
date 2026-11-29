/* Launch Radar dashboard. Renders window.RADAR_DATA, which main.ts builds
 * with the same 00-model.js this page loads: page and board.json come from
 * one run of one file. Three views: the board, the priority screen (a
 * stated filter), and one detail page per protocol. No network. */
(function () {
  'use strict';
  var D = window.RADAR_DATA, M = D.meta, P = D.proof, ROWS = D.rows;
  var top = document.getElementById('top'), view = document.getElementById('view'), foot = document.getElementById('foot');
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var RM = window.RadarModel;
  function usd(n) { return '$' + RM.fmtInt(n); }
  function usdS(n) { return '$' + RM.fmtUsd(n); }
  function pct(n) { return n === null ? 'n/a' : (n > 0 ? '+' : '') + (Math.round(n * 10) / 10) + '%'; }
  function x2(v) { return 'x' + (Math.round(v * 100) / 100); }

  function header(slim) {
    var c = M.coef;
    top.className = slim ? 'slim' : '';
    top.innerHTML =
      '<h1>Launch Radar <span class="thin">- fitted comps curve, blind-tested, deep risk intelligence</span></h1>' +
      '<p class="sub">Every protocol that <b>records no token</b> in the sealed DefiLlama snapshot of ' + esc(M.as_of) + ', priced by a curve <b>fitted on the snapshot\'s own ' + M.traded_used + ' traded protocols</b> - never a list of names - and risk-screened from the same ten fields. ' +
      '<a href="#/">Board</a> &middot; <a href="#/screen">Priority screen</a></p>' +
      (slim ? '' :
      '<p class="kpis-line"><b>' + M.protocols + '</b> protocols scanned &middot; <b>' + M.pre_token + '</b> record no token &middot; <b>' + M.priced + '</b> priced &middot; watchlist <b>' + M.watchlist + '/' + M.watchlist + '</b> &middot; <b>' + M.screened_out + '</b> screened out, reasons stated &middot; <b>' + M.families + '</b> comps families fitted</p>' +
      '<section class="proof"><h2>Model proof - the curve, tested blind on tokens it never fitted</h2>' +
      '<div class="grid">' +
      '<div class="stat"><b>' + x2(P.medianErr) + '</b><span>median error, 5-fold blind test on ' + P.n + ' traded (naive baseline ' + x2(P.baselineMedianErr) + ', same folds)</span></div>' +
      '<div class="stat"><b>' + Math.round(P.within2 * 100) + '%</b><span>of blind predictions within 2x of the recorded market cap</span></div>' +
      '<div class="stat"><b>' + Math.round(P.coverage * 100) + '%</b><span>of blind actuals fall inside the printed 80% interval band (target 80%)</span></div>' +
      '<div class="stat"><b>' + (Math.round(P.medWidth * 100) / 100) + ' dex</b><span>median interval width in the blind test</span></div>' +
      '</div><div class="eq">log10(mcap) = ' + c[0].toFixed(3) + ' + ' + c[1].toFixed(3) + ' * log10(TVL) ' + (c[2] < 0 ? '- ' : '+ ') + Math.abs(c[2]).toFixed(3) + ' * (7d change) ' + (c[3] < 0 ? '- ' : '+ ') + Math.abs(c[3]).toFixed(3) + ' * log10(age) + family shift</div>' +
      '<p class="note">Method: least squares on the traded protocols (recorded mcap/TVL outside 0.002-500 left out as recording artefacts), family intercepts shrunk toward the curve by n/(n+8), predictions held inside the traded set\'s own 1st-99th percentile multiple band (' + (Math.round(M.capLo * 1000) / 1000) + 'x to ' + (Math.round(M.capHi * 10) / 10) + 'x). The raw fitted growth coefficient (' + M.raw_coef[2].toFixed(3) + ') is damped to x' + M.damp_lambda + ' - a factor an inner blind test inside every fold chose from 1 / 0.5 / 0.25 - its contribution to any price capped at +-' + M.damp_cap_dex + ' dex, so one noisy week cannot run a price. The blind test hides a deterministic fifth of the traded set (slug-hash folds) and prices it unseen, damping re-chosen inside the fold. Intervals blend each family\'s centred residual 10th-90th percentiles with its TVL tercile\'s, each shrunk toward the global band, then scaled x1.07 in log space (BAND_CAL) so measured coverage meets the stated 80%. Recomputed by 00-model.js on every run - open it and check.</p></section>');
    foot.innerHTML =
      '<p>Screen (full statement in 00-model.js): wrapped, staked or bridged products of traded tokens stay off the board; watchlist protocols are always priced. The ' + M.screened_out + ' screened-out protocols, with reasons, ship in the build data.</p>' +
      '<p>Language discipline: "records no token" is the snapshot\'s record, not proof about the world; an implied value is this entry\'s claim, never a prediction of issuance. Gas: table in 00-model.js. Positions: 0.025% of TVL collared $250-$20,000, scaled by conviction, risk and per-chain depth, cap $30,000 - factors on each detail page. Snapshot: ' + esc(M.source) + ', as of ' + esc(M.as_of) + ', watchlist floor ' + usd(M.floor_usd) + '.</p>';
  }

  var state = { q: '', cat: 'all', chain: 'all', risk: 'all', wl: false, sort: 'rank', dir: 1, lens: 'value', mom: 'all', bandW: 'all', chn: 'all', ageF: 'all', minImp: '0' };
  function cats() { var s = {}; ROWS.forEach(function (r) { s[r.category] = 1; }); return Object.keys(s).sort(); }
  function chains() { var s = {}; ROWS.forEach(function (r) { r.chains.forEach(function (c) { s[c] = 1; }); }); return Object.keys(s).sort(); }
  function pass(r) {
    return (!state.wl || r.watchlist) && (state.cat === 'all' || r.category === state.cat) && (state.chain === 'all' || r.chains.indexOf(state.chain) >= 0) && (state.risk === 'all' || r.risk_band === state.risk) && (!state.q || (r.name + ' ' + r.slug + ' ' + r.category).toLowerCase().indexOf(state.q) >= 0);
  }
  var PRIORITY = function (r) { return r.risk_score < 50 && r.tvl_usd >= 25000000 && (r.change_7d === null || r.change_7d >= -5); };
  /* Risk-adjusted value: implied x (1 - risk/200) / sqrt(band ratio). */
  function ravOf(r) { return r.implied_value_usd * (1 - r.risk_score / 200) / Math.sqrt(r.implied_high / r.implied_low); }
  function passScreen(r) {
    var c = r.change_7d, w = r.band_width_dex;
    return (state.mom === 'all' || (state.mom === 'pos' ? c !== null && c >= 0 : state.mom === 'mild' ? c === null || c >= -5 : c !== null && c <= -10))
      && (state.bandW === 'all' || (state.bandW === 'tight' ? w <= 1.9 : w >= 2.1))
      && (state.chn === 'all' || (state.chn === 'multi' ? r.chains.length >= 3 : r.chains.length === 1))
      && (state.ageF === 'all' || (state.ageF === 'seasoned' ? r.age_days !== null && r.age_days >= 365 : r.age_days !== null && r.age_days < 365))
      && (state.minImp === '0' || r.implied_value_usd >= Number(state.minImp));
  }
  function lensSort(rows) {
    var kf = { rav: function (r) { return -ravOf(r); }, tight: function (r) { return r.band_width_dex; }, calm: function (r) { return r.risk_score; }, mom: function (r) { return r.change_7d === null ? 1e9 : -r.change_7d; } }[state.lens];
    if (!kf) return sortRows(rows);
    return rows.slice().sort(function (a, b) { return kf(a) - kf(b) || a.rank - b.rank; });
  }
  function rcol(band) { return band === 'High' ? '#ef6461' : band === 'Elevated' ? '#f0b04a' : band === 'Moderate' ? '#38b6c9' : '#4cc38a'; }
  function sortRows(rows) {
    var k = state.sort, d = state.dir;
    var asc = (k === 'rank' || k === 'name') ? d : -d;
    return rows.slice().sort(function (a, b) {
      var va = k === 'name' ? a.name : a[k], vb = k === 'name' ? b.name : b[k];
      if (va === null || va === undefined) va = -Infinity;
      if (vb === null || vb === undefined) vb = -Infinity;
      if (va === vb) return a.rank - b.rank;
      return (va < vb ? -1 : 1) * asc;
    });
  }
  var LOGMIN = Math.log10(500000), LOGMAX = Math.log10(120000000000);
  function bandPos(r) {
    function f(v) { return (Math.log10(v) - LOGMIN) / (LOGMAX - LOGMIN) * 100; }
    return [f(r.implied_low), f(r.implied_high), f(r.implied_value_usd)];
  }
  function bandBar(r) {
    var b = bandPos(r);
    return '<span class="bandbar"><i style="left:' + b[0].toFixed(1) + '%;width:' + Math.max(2, b[1] - b[0]).toFixed(1) + '%"></i><em style="left:' + b[2].toFixed(1) + '%"></em></span>';
  }
  function bigBand(r) {
    var b = bandPos(r);
    return '<div class="bigband"><i style="left:' + b[0].toFixed(1) + '%;width:' + Math.max(2, b[1] - b[0]).toFixed(1) + '%"></i><em style="left:' + b[2].toFixed(1) + '%"></em></div>' +
      '<div class="bigband-lab"><span style="left:' + b[0].toFixed(1) + '%">' + usd(r.implied_low) + '</span><span class="pt" style="left:' + b[2].toFixed(1) + '%">' + usd(r.implied_value_usd) + ' point</span><span class="hi" style="left:' + b[1].toFixed(1) + '%">' + usd(r.implied_high) + '</span></div>' +
      '<p class="note" style="margin:2px 0 0">80% interval, log scale $500K-$120B: gold = point, teal = where blind peers landed.</p>';
  }
  function rowHtml(r, screenMode) {
    var chg = r.change_7d === null ? '<span class="flat">n/a</span>' : '<span class="' + (r.change_7d > 0.5 ? 'up' : r.change_7d < -0.5 ? 'down' : 'flat') + '">' + pct(r.change_7d) + '</span>';
    return '<tr class="row" data-slug="' + esc(r.slug) + '"><td class="rank num">' + r.rank + '</td>' +
      '<td><span class="nm">' + esc(r.name) + '</span>' + (r.watchlist ? ' <span class="star">&#9733;</span>' : '') + '<br><span class="cat">' + esc(r.category) + (r.family_n < 4 ? ' *' : '') + '</span></td>' +
      '<td class="chn">' + esc(r.chains.slice(0, 3).join(', ')) + (r.chains.length > 3 ? ' +' + (r.chains.length - 3) : '') + '<br>' + r.chains.length + ' chain' + (r.chains.length > 1 ? 's' : '') + '</td>' +
      '<td class="n">' + usdS(r.tvl_usd) + '<br><span class="cat">depth ' + usdS(r.depth_per_chain) + '/chain</span></td>' +
      '<td class="n">' + chg + '</td>' +
      '<td><span class="imp num">' + usdS(r.implied_value_usd) + '</span><span class="band num">' + usdS(r.implied_low) + ' - ' + usdS(r.implied_high) + ' &middot; ' + r.multiple + 'x TVL &middot; band ' + r.band_width_dex.toFixed(2) + ' dex</span>' + bandBar(r) + (screenMode ? '<span class="band num adj">risk-adj ' + usdS(ravOf(r)) + '</span>' : '') + '</td>' +
      '<td><span class="badge b-' + r.risk_band + '">' + r.risk_band + ' ' + r.risk_score + '</span><span class="riskbar"><i style="width:' + r.risk_score + '%;background:' + rcol(r.risk_band) + '"></i></span></td>' +
      '<td class="n pos">' + usd(r.position_usd) + '<br><span class="cat">gas $' + (r.gas_total_usd < 10 ? r.gas_total_usd.toFixed(2) : Math.round(r.gas_total_usd)) + ' / 42d</span></td></tr>';
  }
  function tableHtml(rows, screenMode) {
    var h = '<table><thead><tr><th data-k="rank">#</th><th data-k="name">Protocol</th><th>Chains</th><th data-k="tvl_usd">TVL</th><th data-k="change_7d">7d</th><th data-k="implied_value_usd">Implied value (80% band)</th><th data-k="risk_score">Risk</th><th data-k="position_usd">Farm size</th></tr></thead><tbody>';
    for (var i = 0; i < rows.length; i++) h += rowHtml(rows[i], screenMode);
    return h + '</tbody></table>';
  }
  function controlsHtml(screenMode) {
    function opts(list, cur, allLabel) { var h = '<option value="all">' + allLabel + '</option>'; list.forEach(function (v) { h += '<option' + (v === cur ? ' selected' : '') + '>' + esc(v) + '</option>'; }); return h; }
    function vopts(pairs, cur) { var h = ''; pairs.forEach(function (pr) { h += '<option value="' + pr[0] + '"' + (pr[0] === cur ? ' selected' : '') + '>' + pr[1] + '</option>'; }); return h; }
    var h = '<div class="controls"><input type="search" id="q" placeholder="Search protocol or category" value="' + esc(state.q) + '">' +
      '<select id="fcat">' + opts(cats(), state.cat, 'All categories') + '</select>' +
      '<select id="fchain">' + opts(chains(), state.chain, 'All chains') + '</select>' +
      '<select id="frisk">' + opts(['Low', 'Moderate', 'Elevated', 'High'], state.risk, 'All risk bands') + '</select>' +
      '<label><input type="checkbox" id="fwl"' + (state.wl ? ' checked' : '') + '> Watchlist only</label>' +
      '<span class="count" id="count"></span></div>';
    if (screenMode) {
      h += '<div class="controls"><span class="flab">Lens</span><select id="flens">' + vopts([['value', 'By implied value'], ['rav', 'Risk-adjusted value'], ['tight', 'Tightest band'], ['calm', 'Lowest risk'], ['mom', 'Momentum']], state.lens) + '</select>' +
        '<span class="flab">Momentum</span><select id="fmom">' + vopts([['all', 'Any 7d'], ['pos', 'Growing >= 0%'], ['mild', 'Calm >= -5% / n/a'], ['fall', 'Falling <= -10%']], state.mom) + '</select>' +
        '<span class="flab">Band</span><select id="fband">' + vopts([['all', 'Any width'], ['tight', 'Tight <= 1.9 dex'], ['broad', 'Broad >= 2.1 dex']], state.bandW) + '</select>' +
        '<span class="flab">Chains</span><select id="fchn">' + vopts([['all', 'Any count'], ['multi', 'Multi (3+)'], ['single', 'Single']], state.chn) + '</select>' +
        '<span class="flab">Age</span><select id="fage">' + vopts([['all', 'Any age'], ['seasoned', 'Seasoned 1y+'], ['young', 'Young < 1y']], state.ageF) + '</select>' +
        '<span class="flab">Min value</span><select id="fmin">' + vopts([['0', 'No minimum'], ['10000000', '>= $10M'], ['50000000', '>= $50M']], state.minImp) + '</select></div>';
    }
    return h;
  }
  function bindControls(redraw, screenMode) {
    function on(id, ev, fn) { document.getElementById(id).addEventListener(ev, fn); }
    function sel(id, key) { on(id, 'change', function (e) { state[key] = e.target.value; redraw(); }); }
    on('q', 'input', function (e) { state.q = e.target.value.toLowerCase(); redraw(); });
    sel('fcat', 'cat'); sel('fchain', 'chain'); sel('frisk', 'risk');
    on('fwl', 'change', function (e) { state.wl = e.target.checked; redraw(); });
    if (screenMode) { sel('flens', 'lens'); sel('fmom', 'mom'); sel('fband', 'bandW'); sel('fchn', 'chn'); sel('fage', 'ageF'); sel('fmin', 'minImp'); }
  }
  function bindTable(redraw) {
    view.querySelectorAll('th[data-k]').forEach(function (th) {
      th.addEventListener('click', function () { var k = th.getAttribute('data-k'); if (state.sort === k) state.dir = -state.dir; else { state.sort = k; state.dir = 1; } redraw(); });
    });
    view.querySelectorAll('tr.row').forEach(function (tr) {
      tr.addEventListener('click', function () { location.hash = '#/p/' + tr.getAttribute('data-slug'); });
    });
  }
  function boardView(screenMode) {
    header();
    var base = screenMode ? ROWS.filter(PRIORITY) : ROWS;
    var rule = screenMode
      ? '<div class="rule"><b>Priority screen - the rule, in full:</b> a protocol appears here only if priced on the board AND its risk score is under 50 (Low or Moderate) AND its TVL is at least $25,000,000 AND its 7-day TVL change is no worse than -5% (unreported passes). The high-conviction farm set: deep, calm, holdable for 42 days. ' + base.length + ' of ' + ROWS.length + ' priced protocols pass. <b>Then cut it your way:</b> five stated filters (second row) - momentum, band width, chain count, age, minimum value - and a Lens that re-ranks the survivors. Risk-adjusted value, under each band, = implied x (1 - risk/200) / sqrt(band high/low).</div>'
      : '<div class="rule"><b>How to read this board:</b> rank is the fitted curve\'s claim, highest implied value first. The band is the residual 10th-90th range, blended family + TVL tercile - a point inside an honest range, not a promise. Open any row for its risk drivers and day-by-day farm plan. Families with under 4 traded comps get no family shift (x1.00): * rows are priced on the global curve alone.</div>';
    view.innerHTML = rule + controlsHtml(screenMode) + '<div id="tbl"></div>';
    function redraw() {
      var rows = base.filter(pass);
      if (screenMode) { rows = rows.filter(passScreen); rows = state.lens === 'value' ? sortRows(rows) : lensSort(rows); }
      else rows = sortRows(rows);
      document.getElementById('tbl').innerHTML = tableHtml(rows, screenMode);
      document.getElementById('count').textContent = rows.length + ' protocols shown';
      bindTable(redraw);
    }
    bindControls(redraw, screenMode);
    redraw();
  }

  function scatter(r) {
    var pts = D.tradedPts, W = 1130, H = 165, L = 56, B = 30, T = 12, R = 12;
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.floor(Math.min.apply(null, xs)), x1 = Math.ceil(Math.max.apply(null, xs));
    var y0 = Math.floor(Math.min.apply(null, ys)), y1 = Math.ceil(Math.max.apply(null, ys));
    function X(v) { return L + (v - x0) / (x1 - x0) * (W - L - R); }
    function Y(v) { return T + (y1 - v) / (y1 - y0) * (H - T - B); }
    function ln(a, b, c2, d, col, w) { return '<line x1="' + a + '" y1="' + b + '" x2="' + c2 + '" y2="' + d + '" stroke="' + col + '"' + (w ? ' stroke-width="' + w + '"' : '') + '/>'; }
    var s = '<svg width="' + W + '" height="' + H + '" role="img" aria-label="Traded protocols: TVL vs market cap, fitted curve">';
    var gx, gy;
    for (gx = x0; gx <= x1; gx++) s += ln(X(gx), T, X(gx), H - B, '#14222c') + '<text x="' + X(gx) + '" y="' + (H - 8) + '" text-anchor="middle">1e' + gx + '</text>';
    for (gy = y0; gy <= y1; gy += 2) s += ln(L, Y(gy), W - R, Y(gy), '#14222c') + '<text x="' + (L - 6) + '" y="' + (Y(gy) + 3) + '" text-anchor="end">1e' + gy + '</text>';
    s += ln(X(x0), Y(M.curve_const + M.coef[1] * x0), X(x1), Y(M.curve_const + M.coef[1] * x1), '#2fd3bd', 2);
    for (var i = 0; i < pts.length; i++) s += '<circle cx="' + X(pts[i][0]).toFixed(1) + '" cy="' + Y(pts[i][1]).toFixed(1) + '" r="2.4" fill="#5b84a0" opacity="0.75"/>';
    var px = X(Math.log10(r.tvl_usd)), py = Y(Math.log10(r.implied_value_usd));
    s += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="6" fill="none" stroke="#f2c14e" stroke-width="2.5"/><circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="2" fill="#f2c14e"/>';
    s += '<text x="' + (px + 10) + '" y="' + (py - 8) + '" fill="#f2c14e">' + esc(r.name) + ' (implied)</text></svg>';
    return s + '<p class="note" style="color:#7f99a8;font-size:12px;margin:4px 0 0">Dots: the ' + M.traded_used + ' traded protocols, log TVL (x) vs log market cap (y). Teal: the fitted curve at average growth and age. Gold ring: this one.</p>';
  }
  function detailView(slug) {
    var r = null;
    ROWS.forEach(function (x) { if (x.slug === slug) r = x; });
    if (!r) { boardView(false); return; }
    header(true);
    var p = r.parts;
    var sched = '';
    r.schedule.forEach(function (s) { sched += '<tr><td class="day">' + esc(s.day) + '</td><td>' + esc(s.text) + '</td><td class="n">$' + s.gas.toFixed(2) + '</td></tr>'; });
    var steps = '';
    r.farm_steps.forEach(function (s) { steps += '<li>' + esc(s) + '</li>'; });
    var drivers = '';
    r.risk_drivers.forEach(function (d) { drivers += '<li>' + esc(d) + '</li>'; });
    var riskColor = rcol(r.risk_band);
    var stats = [[usd(r.implied_value_usd), 'implied value (point)'], [usd(r.implied_low) + ' - ' + usd(r.implied_high), '80% interval &middot; ' + r.band_width_dex.toFixed(2) + ' dex wide'], [usd(r.tvl_usd), 'TVL &middot; ' + r.multiple + 'x implied multiple'], [pct(r.change_7d), 'TVL change, 7 days'], [esc(r.category), 'category &middot; comps family of ' + r.family_n + ' traded'], [r.chains.length + ' chains', esc(r.chains.join(', '))], [usd(r.depth_per_chain), 'TVL depth per chain'], [r.age_days === null ? 'unreported' : r.age_days + ' days', 'since first tracked, no token recorded']];
    var dg = stats.map(function (s) { return '<div class="dstat"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('');
    view.innerHTML =
      '<a class="back" href="#/">&larr; Back to the board</a>' +
      '<section class="panel"><h2>' + esc(r.name) + (r.watchlist ? ' <span class="star">&#9733;</span>' : '') + ' - rank #' + r.rank + ' of ' + ROWS.length + '</h2>' +
      '<div class="dgrid">' + dg + '</div>' +
      '<div class="cols"><div>' +
      '<h3>How the curve prices ' + esc(r.name) + '</h3>' +
      '<p class="decomp">curve at its TVL alone: <b>' + usd(p.curve) + '</b><br>&times; growth adjustment (fitted, damped to x' + M.damp_lambda + ' by the blind test; 7d ' + pct(r.change_7d) + '): <b>' + p.growth_mult + 'x</b><br>&times; age adjustment (fitted): <b>' + p.age_mult + 'x</b><br>&times; ' + esc(r.family) + ' family shift (' + (r.family_n < 4 ? 'none (' + r.family_n + ' traded comp' + (r.family_n === 1 ? '' : 's') + ', under the 4-comp floor)' : 'fitted, shrunk') + '): <b>' + p.family_mult + 'x</b><br>= implied value <b>' + usd(r.implied_value_usd) + '</b>, inside the traded set\'s own multiple band</p>' +
      bigBand(r) +
      '</div><div>' +
      '<h3>Risk intelligence</h3>' +
      '<div class="riskbig"><b style="color:' + riskColor + '">' + r.risk_score + '</b><span>/100 &middot; ' + r.risk_band + '</span></div>' +
      '<span class="riskbar" style="width:100%;height:12px;display:block"><i style="width:' + r.risk_score + '%;height:12px;background:' + riskColor + '"></i></span>' +
      '<p>Every point comes from the snapshot\'s own fields; nothing fetched, nothing guessed.</p>' +
      '<ul class="drivers">' + drivers + '</ul>' +
      '</div></div>' +
      scatter(r) +
      '<h3>Farm plan - deposit-sized, day by day, netted</h3>' +
      '<p class="decomp">position <b>' + usd(r.position_usd) + '</b> = 0.025% of TVL collared at $20,000 &times; <b>' + r.size_conviction + '</b> conviction (band ' + r.band_width_dex.toFixed(2) + ' dex) &times; <b>' + r.size_risk_factor + '</b> risk (' + r.risk_score + '/100) &times; <b>' + r.size_depth_factor + '</b> depth &middot; gas <b>$' + r.gas_total_usd.toFixed(2) + '</b> / 42 days on ' + esc(r.chains[0] || 'its main chain') + ' &middot; net <b>$' + r.net_per_1000.toFixed(2) + ' per $1,000</b></p>' +
      '<table class="sched"><tbody>' + sched + '</tbody></table>' +
      '<h3>The plan, as shipped on the board</h3><ul class="drivers">' + steps + '</ul>' +
      '</section>';
  }
  function route() {
    var h = location.hash || '#/';
    if (h.indexOf('#/p/') === 0) detailView(decodeURIComponent(h.slice(4)));
    else if (h.indexOf('#/screen') === 0) boardView(true);
    else boardView(false);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
