/* =====================================================================
   Data Bento portfolio: renders the page from js/content.js and runs
   all animation. You normally do not need to edit this file.
   ===================================================================== */
(function () {
'use strict';

var P = window.PORTFOLIO || {};
var doc = document, root = doc.documentElement;
var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
var fine = !!(window.matchMedia && matchMedia('(pointer: fine)').matches);
var small = Math.min(window.innerWidth, window.innerHeight) < 700;

function $(s, c) { return (c || doc).querySelector(s); }
function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
function lerp(a, b, t) { return a + (b - a) * t; }
function fmt(v, dec) { return dec ? Number(v).toFixed(dec) : Math.round(v).toLocaleString('en-US'); }
function ease(t) { return 1 - Math.pow(1 - t, 3); }
function seeded(seed) { var s = (seed >>> 0) || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function url(u) { u = String(u || '#').trim(); return /^(https?:|mailto:|tel:|#|[\w./-]+$)/i.test(u) ? u : '#'; }
function once(el, cb, th) {
  if (!('IntersectionObserver' in window)) { cb(el); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); cb(e.target); } }); }, { threshold: th || 0.3 });
  io.observe(el);
}

var ARROW = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11L11 3M5 3h6v6"/></svg>';
var ICONS = [
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 20V11M12 20V4M19 20v-7"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="8" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M8 7l8 1M7.5 8l3.5 8M16.5 10l-3.5 6"/></svg>'
];
var PASTELS = ['var(--lime)', 'var(--lav)', 'var(--sky)', 'var(--peach)'];

/* ---------------------------------------------------------------
   Render the page from content.js
   --------------------------------------------------------------- */
function render() {
  var nameWords = String(P.name || 'Your Name').trim().split(/\s+/);
  var gi = 0;
  var titleHTML = nameWords.map(function (w) {
    return '<span class="ln" aria-hidden="true">' + w.split('').map(function (c) { return '<span class="ch" style="--i:' + (gi++) + '">' + esc(c) + '</span>'; }).join('') + '</span>';
  }).join('');

  var rot = (P.rotating && P.rotating.length ? P.rotating : ['insight']).slice();
  var rollHTML = rot.concat([rot[0]]).map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('');

  var stats = (P.stats || []).map(function (s) {
    return '<div class="stat"><b class="count" data-to="' + esc(s.value) + '" data-dec="' + (s.decimals || 0) + '" data-suf="' + esc(s.suffix || '') + '">' + fmt(s.value, s.decimals || 0) + esc(s.suffix || '') + '</b><span>' + esc(s.label) + '</span></div>';
  }).join('');

  var hero =
    '<section class="sec hero" id="top" data-bg="paper"><div class="wrap bento">' +
      '<div class="tile s7 t-name rv">' +
        '<div><span class="chip">' + esc(P.role) + '</span>' +
        '<h1 id="title" aria-label="' + esc(P.name) + '">' + titleHTML + '</h1></div>' +
        '<div style="display:grid;gap:1.3rem">' +
          '<p class="roll"><span>I turn raw data into</span><span class="roll-win"><span class="roll-list" id="rollList">' + rollHTML + '</span></span></p>' +
          '<div class="cta"><a class="btn" href="#projects">See my work ' + ARROW + '</a>' +
          (P.resumeUrl ? '<a class="btn alt" href="' + esc(url(P.resumeUrl)) + '" target="_blank" rel="noopener">Résumé ' + ARROW + '</a>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tile dark s5 t-sky rv" id="skyTile"><canvas id="sky" aria-hidden="true"></canvas>' +
        '<div class="cap"><span class="label">Live data skyline. Move your mouse over it.</span><span class="legend" aria-hidden="true"><i></i></span></div></div>' +
      '<div class="tile s7 t-stats rv">' + stats + '</div>' +
      '<div class="tile dark s5 t-now rv">' +
        '<div><span class="label">Based in</span><div class="pin" style="margin-top:.4rem"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>' + esc(P.location) + '</div></div>' +
        '<div><span class="label">Local time</span><div class="clock" id="clock" style="margin-top:.4rem">00:00:00</div></div>' +
        '<div class="avail"><i class="pulse"></i><span>' + esc(P.availability) + '</span></div>' +
      '</div>' +
    '</div></section>';

  var tools = (P.tools || []).map(function (t) { return '<span>' + esc(t) + '</span><b>&#9670;</b>'; }).join('');
  var marquee = '<div class="marq" aria-hidden="true"><div class="marq-in">' + tools + tools + '</div></div>';

  var focus = (P.focus || []).map(function (f, i) {
    return '<div class="tile rv"><div class="ico">' + ICONS[i % 3] + '</div><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p></div>';
  }).join('');
  var words = String(P.summary || '').split(/\s+/).filter(Boolean).map(function (w) { return '<span>' + esc(w) + '</span>'; }).join(' ');
  var about =
    '<section class="sec" id="about" data-bg="lime"><div class="wrap">' +
      '<div class="head rv"><div><span class="chip">About</span></div><h2 class="scr">Who I am</h2></div>' +
      '<div class="about-grid"><p class="words" id="words" aria-label="' + esc(P.summary) + '">' + words + '</p><div class="focus">' + focus + '</div></div>' +
    '</div></section>';

  var groups = (P.skills && P.skills.groups || []).map(function (g) {
    var n = 0, hasBars = g.items.some(function (it) { return typeof it === 'object' && it.level != null; });
    var body = hasBars ? g.items.map(function (it) {
      return '<div class="skill"><div class="t"><span>' + esc(it.name) + '</span><em>' + esc(it.level) + '%</em></div><div class="meter"><i style="--lv:' + clamp(+it.level || 0, 0, 100) + ';--i:' + (n++) + '"></i></div></div>';
    }).join('') : '<div class="sk-chips">' + g.items.map(function (it) { return '<span class="sk-chip">' + esc(typeof it === 'object' ? it.name : it) + '</span>'; }).join('') + '</div>';
    return '<div class="group' + (g.wide ? ' wide' : '') + '"><h3>' + esc(g.name) + '</h3>' + body + '</div>';
  }).join('');
  var skills =
    '<section class="sec" id="skills" data-bg="lav"><div class="wrap">' +
      '<div class="head rv"><div><span class="chip">Skills</span></div><h2 class="scr">What I work with</h2></div>' +
      '<div class="bento">' +
        '<div class="tile s5 radar-tile rv"><span class="label">' + esc((P.skills && P.skills.radarTitle) || 'Skill profile') + '</span><svg class="radar" id="radar" viewBox="-200 -135 400 270" role="img" aria-label="Radar chart of skill areas"></svg></div>' +
        '<div class="tile s7 rv"><div class="groups" id="groups">' + groups + '</div></div>' +
      '</div>' +
    '</div></section>';

  var projects = (P.projects || []).map(function (p, i) {
    var m = (p.metrics || []).map(function (x) { return '<div class="metric"><b class="count" data-to="' + esc(x.value) + '" data-dec="' + (x.decimals || 0) + '" data-suf="' + esc(x.suffix || '') + '">' + fmt(x.value, x.decimals || 0) + esc(x.suffix || '') + '</b><span>' + esc(x.label) + '</span></div>'; }).join('');
    var st = (p.stack || []).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('');
    var ln = (p.links || []).map(function (l, k) { return '<a class="btn' + (k ? ' alt' : '') + '" href="' + esc(url(l.url)) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ' + ARROW + '</a>'; }).join('');
    return '<article class="tile proj rv">' +
      '<div class="info"><div class="top"><span class="chip light">' + esc(p.tag) + '</span><span class="no">' + String(i + 1).padStart(2, '0') + ' / ' + String((P.projects || []).length).padStart(2, '0') + '</span></div>' +
        '<h3>' + esc(p.title) + '</h3>' + (p.date ? '<span class="label">' + esc(p.date) + '</span>' : '') + (p.description ? '<p class="desc">' + esc(p.description) + '</p>' : '') +
        ((p.points || []).length ? '<ul class="pts">' + p.points.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
        (m ? '<div class="metrics">' + m + '</div>' : '') + (st ? '<div class="stack">' + st + '</div>' : '') + (ln ? '<div class="links">' + ln + '</div>' : '') +
      '</div>' +
      '<div class="chartbox" style="--c:' + PASTELS[i % 4] + '"><canvas data-type="' + esc(p.chart || 'line') + '" data-seed="' + (i * 7 + 3) + '" aria-hidden="true"></canvas><span class="hint">Hover to replay</span></div>' +
    '</article>';
  }).join('');
  var work =
    '<section class="sec" id="projects" data-bg="paper"><div class="wrap">' +
      '<div class="head rv"><div><span class="chip">Work</span></div><h2 class="scr">Selected projects</h2></div>' +
      '<div class="projects">' + projects + '</div>' +
    '</div></section>';

  var exp = P.experience || [];
  var hasExp = exp.length > 0;
  var xpHTML = exp.map(function (e) {
    return '<div class="tile rv"><span class="label">' + esc(e.start) + ' &rarr; ' + esc(e.end) + '</span><h3>' + esc(e.role) + '</h3><div class="org">' + esc(e.org) + '</div><ul>' + (e.points || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
  }).join('');
  var eduItems = (P.education || []).map(function (e) {
    return '<div class="deg"><h3>' + esc(e.degree) + '</h3><div class="org">' + esc(e.school) + ' &middot; ' + esc(e.years) + '</div>' + (e.detail ? '<p style="margin-top:.5rem;color:var(--muted)">' + esc(e.detail) + '</p>' : '') + '</div>';
  }).join('');
  var edu = '<div class="tile rv"><span class="label">Education</span>' + eduItems + '</div>';
  var certs = '<div class="tile rv"><span class="label">Certifications</span><div class="certs">' + (P.certifications || []).map(function (c) { return '<div class="cert"><b>' + esc(c.title) + '</b><span>' + esc(c.issuer) + '</span></div>'; }).join('') + '</div></div>';
  var experience =
    '<section class="sec" id="experience" data-bg="sky"><div class="wrap">' +
      '<div class="head rv"><div><span class="chip">' + (hasExp ? 'Experience' : 'Timeline') + '</span></div><h2 class="scr">' + (hasExp ? 'Timeline' : 'Learning path') + '</h2></div>' +
      '<div class="tile rv" id="gantt"></div>' +
      (hasExp ? '<div class="xp" style="margin-top:clamp(12px,1.6vw,20px)">' + xpHTML + '</div>' : '') +
      '<div class="edu">' + edu + certs + '</div>' +
    '</div></section>';

  var headline = P.contactHeadline || "Let's talk data.";
  var bigHTML = headline.split(' ').map(function (w) { return '<span class="w">' + w.split('').map(function (c) { return '<span class="c">' + esc(c) + '</span>'; }).join('') + '</span>'; }).join(' ');
  var pills = (P.links || []).map(function (l) { return '<a class="pill" href="' + esc(url(l.url)) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ' + ARROW + '</a>'; }).join('');
  var contact =
    '<section class="sec contact" id="contact" data-bg="paper"><div class="wrap">' +
      '<span class="chip" style="background:var(--lime);color:var(--ink)">Contact</span>' +
      '<h2 class="big" aria-label="' + esc(headline) + '"><span aria-hidden="true">' + bigHTML + '</span></h2>' +
      '<div class="mail"><a class="addr" id="addr" href="mailto:' + esc(P.email) + '">' + esc(P.email) + '</a><button class="copy" id="copyMail" type="button">Copy email</button></div>' +
      '<div class="pills">' + pills + '</div>' +
      (P.phone ? '<p class="phone">' + esc(P.phone) + '</p>' : '') +
      '<div class="foot"><span>&copy; ' + new Date().getFullYear() + ' ' + esc(P.name) + '</span><a href="#top">Back to top &uarr;</a></div>' +
    '</div></section>';

  $('#app').innerHTML = hero + marquee + about + skills + work + experience + contact;

  doc.title = (P.name || 'Portfolio') + (P.role ? ' | ' + P.role : '');
  var md = $('meta[name="description"]'); if (md) { md.setAttribute('content', (P.name || '') + ', ' + (P.role || '') + '. ' + String(P.summary || '').slice(0, 120)); }
  $('#logo').textContent = P.initials || 'YN';
  if (!hasExp) { var nl = $('#nav a[href="#experience"]'); if (nl) { nl.textContent = 'Timeline'; } }
  $('#hire').setAttribute('href', 'mailto:' + (P.email || ''));
  $('#hire').textContent = 'Say hello';

  if (P.templateNotice) {
    var t = doc.createElement('div'); t.className = 'tpl';
    t.innerHTML = '<span>Template: edit js/content.js</span><button type="button" aria-label="Dismiss">&times;</button>';
    t.querySelector('button').addEventListener('click', function () { t.remove(); });
    doc.body.appendChild(t);
  }
}

/* ---------------------------------------------------------------
   Gantt timeline from experience dates
   --------------------------------------------------------------- */
function buildGantt() {
  var el = $('#gantt'), exp = P.experience || [], fromProjects = false;
  if (!exp.length) {
    exp = (P.projects || []).filter(function (p) { return p.start && p.end; }).map(function (p) { return { role: p.title, org: p.tag, start: p.start, end: p.end }; });
    fromProjects = true;
  }
  if (!el || !exp.length) { if (el) { el.remove(); } return; }
  function dec(s) {
    if (/present|now/i.test(s)) { var d = new Date(); return d.getFullYear() + d.getMonth() / 12; }
    var m = /^(\d{4})-(\d{1,2})/.exec(String(s)); return m ? (+m[1]) + (+m[2] - 1) / 12 : new Date().getFullYear();
  }
  var starts = exp.map(function (e) { return dec(e.start); }), ends = exp.map(function (e) { return dec(e.end); });
  var a = Math.floor(Math.min.apply(null, starts)), b = Math.ceil(Math.max.apply(null, ends)); if (b - a < 2) { b = a + 2; }
  var span = b - a, ticks = '', vls = '';
  for (var y = a; y <= b; y++) { var pct = ((y - a) / span) * 100; ticks += '<span style="left:' + pct + '%">' + y + '</span>'; vls += '<i class="vl" style="left:' + pct + '%"></i>'; }
  var rows = exp.map(function (e, i) {
    var l = ((starts[i] - a) / span) * 100, w = Math.max(((ends[i] - starts[i]) / span) * 100, 6);
    if (l + w > 100) { l = 100 - w; }
    var narrow = w < 34, inner = narrow ? '' : '<strong>' + esc(e.role) + '</strong><em>' + esc(e.org) + '</em>';
    var out = '';
    if (narrow) { var right = (l + w) > 60; out = '<span class="g-out" style="' + (right ? 'right:calc(' + (100 - l) + '% + 12px)' : 'left:calc(' + (l + w) + '% + 12px)') + '"><strong>' + esc(e.role) + '</strong><em>' + esc(e.org) + '</em></span>'; }
    return '<div class="g-row"><div class="g-bar" style="left:' + l + '%;width:' + w + '%;--c:' + PASTELS[i % 4] + ';--i:' + i + '">' + inner + '</div>' + out + '</div>';
  }).join('');
  el.innerHTML = '<span class="label">' + (fromProjects ? 'Projects over time' : 'Roles over time') + '</span><div class="gantt" style="margin-top:1rem"><div class="g-axis" aria-hidden="true">' + ticks + '</div><div class="g-grid" id="gGrid">' + vls + rows + '</div></div>';
  el.classList.add('arm');
}

/* ---------------------------------------------------------------
   Radar chart
   --------------------------------------------------------------- */
function buildRadar() {
  var svg = $('#radar'), data = (P.skills && P.skills.radar) || [];
  if (!svg || data.length < 3) { if (svg) { svg.parentNode.style.display = 'none'; } return null; }
  var n = data.length, R = 100, rmax = +((P.skills && P.skills.radarMax) || 100) || 100, ns = 'http://www.w3.org/2000/svg', h = '';
  function pt(i, r) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [Math.cos(a) * r, Math.sin(a) * r]; }
  [0.25, 0.5, 0.75, 1].forEach(function (k) { h += '<polygon class="web" points="' + data.map(function (_, i) { return pt(i, R * k).join(','); }).join(' ') + '"/>'; });
  data.forEach(function (d, i) {
    var p = pt(i, R), q = pt(i, R + 16), anchor = Math.abs(q[0]) < 6 ? 'middle' : (q[0] > 0 ? 'start' : 'end');
    var parts = String(d.label).split(' '), dy = q[1] > 6 ? 8 : (q[1] < -6 ? -4 : 3);
    h += '<line class="axis" x1="0" y1="0" x2="' + p[0] + '" y2="' + p[1] + '"/>';
    h += '<text x="' + q[0] + '" y="' + (q[1] + dy - (parts.length > 1 ? 5 : 0)) + '" text-anchor="' + anchor + '">' + parts.map(function (t, k) { return '<tspan x="' + q[0] + '" dy="' + (k ? 12 : 0) + '">' + esc(t) + '</tspan>'; }).join('') + '</text>';
  });
  h += '<polygon class="poly" id="rPoly" points=""/>' + data.map(function (_, i) { return '<circle class="dot" r="4.5" id="rDot' + i + '"/>'; }).join('');
  svg.innerHTML = h;
  function set(k) {
    var pts = data.map(function (d, i) { var p = pt(i, R * clamp(d.value / rmax, 0, 1) * k); var c = $('#rDot' + i); c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); return p.join(','); });
    $('#rPoly').setAttribute('points', pts.join(' '));
  }
  set(reduce ? 1 : 0);
  return set;
}

/* ---------------------------------------------------------------
   Decorative project charts (canvas)
   --------------------------------------------------------------- */
function drawChart(cv, k) {
  var type = cv.getAttribute('data-type'), seed = +cv.getAttribute('data-seed') || 1;
  var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) { return; }
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
  var padL = 28, padR = 28, padT = 56, padB = 34, cw = w - padL - padR, ch = h - padT - padB, r = seeded(seed * 97 + 13);
  var ink = '#111216', coral = '#ff6b4f';
  c.strokeStyle = 'rgba(17,18,22,.14)'; c.lineWidth = 1;
  for (var g = 0; g <= 4; g++) { var gy = padT + ch * g / 4; c.beginPath(); c.moveTo(padL, gy); c.lineTo(w - padR, gy); c.stroke(); }
  c.strokeStyle = ink; c.lineWidth = 2; c.beginPath(); c.moveTo(padL, padT + ch); c.lineTo(w - padR, padT + ch); c.stroke();

  function rr(x, y, bw, bh, rad) { rad = Math.min(rad, bw / 2, Math.max(bh, 0)); c.beginPath(); c.moveTo(x, y + bh); c.lineTo(x, y + rad); c.arcTo(x, y, x + rad, y, rad); c.lineTo(x + bw - rad, y); c.arcTo(x + bw, y, x + bw, y + rad, rad); c.lineTo(x + bw, y + bh); c.closePath(); }

  if (type === 'bars') {
    var n = 9, bw = cw / n * 0.62, vals = [], i;
    for (i = 0; i < n; i++) { vals.push(0.25 + r() * 0.7); }
    var mx = vals.indexOf(Math.max.apply(null, vals));
    for (i = 0; i < n; i++) {
      var kk = ease(clamp(k * 1.5 - i * 0.07, 0, 1)), bh = ch * vals[i] * kk, x = padL + cw / n * i + (cw / n - bw) / 2;
      c.fillStyle = i === mx ? coral : ink; rr(x, padT + ch - bh, bw, bh, 8); c.fill();
    }
  } else if (type === 'scatter') {
    var pts = [], j, m = 38;
    for (j = 0; j < m; j++) { var px = r(); pts.push([px, clamp(0.12 + px * 0.7 + (r() - 0.5) * 0.34, 0.04, 0.96)]); }
    for (j = 0; j < m; j++) {
      var kd = ease(clamp(k * 1.6 - j / m * 0.9, 0, 1)); if (kd <= 0) { continue; }
      c.fillStyle = j % 7 === 0 ? coral : ink; c.beginPath(); c.arc(padL + pts[j][0] * cw, padT + ch - pts[j][1] * ch, 5 * kd, 0, 6.2832); c.fill();
    }
    var kl = ease(clamp(k * 2 - 1, 0, 1));
    c.strokeStyle = coral; c.lineWidth = 3; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(padL, padT + ch - 0.12 * ch);
    c.lineTo(padL + cw * kl, padT + ch - (0.12 + 0.7 * kl) * ch); c.stroke(); c.setLineDash([]);
  } else {
    var np = 20, ys = [], v = 0.22, q;
    for (q = 0; q < np; q++) { v = clamp(v + (r() - 0.36) * 0.2, 0.08, 0.95); ys.push(v); }
    var total = k * (np - 1), whole = Math.floor(total), frac = total - whole, path = [];
    for (q = 0; q <= whole && q < np; q++) { path.push([padL + cw * q / (np - 1), padT + ch - ys[q] * ch]); }
    if (whole < np - 1) { path.push([padL + cw * (whole + frac) / (np - 1), padT + ch - lerp(ys[whole], ys[whole + 1], frac) * ch]); }
    if (type === 'area' && path.length > 1) {
      var gr = c.createLinearGradient(0, padT, 0, padT + ch); gr.addColorStop(0, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = gr; c.beginPath(); c.moveTo(path[0][0], padT + ch); path.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.lineTo(path[path.length - 1][0], padT + ch); c.closePath(); c.fill();
    }
    c.strokeStyle = ink; c.lineWidth = 3.5; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath();
    path.forEach(function (p, idx) { if (idx) { c.lineTo(p[0], p[1]); } else { c.moveTo(p[0], p[1]); } }); c.stroke();
    var e = path[path.length - 1]; c.fillStyle = coral; c.beginPath(); c.arc(e[0], e[1], 8, 0, 6.2832); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
  }
}
function setupCharts() {
  $$('.chartbox canvas').forEach(function (cv) {
    var box = cv.parentNode, anim = 0;
    function run() {
      cancelAnimationFrame(anim);
      if (reduce) { drawChart(cv, 1); return; }
      var t0 = performance.now(), dur = 1500;
      (function s(now) { var k = clamp(((now || performance.now()) - t0) / dur, 0, 1); drawChart(cv, ease(k)); if (k < 1) { anim = requestAnimationFrame(s); } })();
    }
    drawChart(cv, reduce ? 1 : 0);
    once(box, run, 0.3);
    box.addEventListener('pointerenter', run);
    if ('ResizeObserver' in window) { new ResizeObserver(function () { if (!anim) { drawChart(cv, 1); } }).observe(box); }
  });
}

/* ---------------------------------------------------------------
   3D bar-chart skyline (Three.js)
   --------------------------------------------------------------- */
var skyFrame = function () {};
function initSky() {
  var tile = $('#skyTile'), cv = $('#sky');
  if (!tile || !cv) { return; }
  if (!window.THREE) { tile.classList.add('nogl'); return; }
  var renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { tile.classList.add('nogl'); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  var G = small ? 11 : 15, S = 0.72, N = G * G;
  var mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.56, 1, 0.56), new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0 }), N);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.setColorAt(0, new THREE.Color(0xffffff));
  scene.add(mesh);
  var grid = new THREE.GridHelper(G * S + 1, G + 1, 0x3a3f52, 0x2a2e3d); grid.position.y = -0.01; scene.add(grid);
  scene.add(new THREE.AmbientLight(0xffffff, 0.42));
  var sun = new THREE.DirectionalLight(0xffffff, 0.5); sun.position.set(6, 12, 5); scene.add(sun);
  var glow = new THREE.PointLight(0xd8f77d, 0.45, 26); glow.position.set(0, 5, 0); scene.add(glow);
  var ramp = [new THREE.Color(0x7cc4ff), new THREE.Color(0xd8f77d), new THREE.Color(0xff6b4f)], tmp = new THREE.Color();
  var dummy = new THREE.Object3D();
  var ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), ndc = new THREE.Vector2();
  var m = { has: false, on: 0, x: 0, z: 0, px: 0, py: 0, tpx: 0, tpy: 0 };
  var visible = true, w = 1, h = 1;
  function size() { w = Math.max(1, tile.clientWidth); h = Math.max(1, tile.clientHeight); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (reduce) { draw(4); } }
  tile.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    m.has = true; m.tpx = ndc.x; m.tpy = ndc.y;
  });
  tile.addEventListener('pointerleave', function () { m.has = false; m.tpx = 0; m.tpy = 0; });
  if ('IntersectionObserver' in window) { new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(tile); }
  if ('ResizeObserver' in window) { new ResizeObserver(size).observe(tile); } else { window.addEventListener('resize', size); }

  function draw(t) {
    m.on += ((m.has ? 1 : 0) - m.on) * 0.12;
    m.px += (m.tpx - m.px) * 0.06; m.py += (m.tpy - m.py) * 0.06;
    var a = 0.75 + t * 0.07 + m.px * 0.55 + (window.scrollY || 0) * 0.0006;
    cam.position.set(Math.cos(a) * 24, 13 - m.py * 2, Math.sin(a) * 24); cam.lookAt(0, 1.2, 0);
    if (m.on > 0.01) { ray.setFromCamera(ndc, cam); if (ray.ray.intersectPlane(plane, hit)) { m.x = hit.x; m.z = hit.z; } }
    var i, j, k = 0, half = (G - 1) / 2;
    for (i = 0; i < G; i++) {
      for (j = 0; j < G; j++) {
        var x = (i - half) * S, z = (j - half) * S, d0 = Math.sqrt(x * x + z * z);
        var base = 0.35 + 1.5 * (0.5 + 0.5 * Math.sin(x * 0.55 + t * 0.9) * Math.cos(z * 0.5 - t * 0.7)) + 0.6 * (0.5 + 0.5 * Math.sin((x + z) * 0.35 + t * 0.5)) + 1.4 * Math.exp(-(d0 * d0) / 14);
        var dx = x - m.x, dz = z - m.z, bump = 2.8 * Math.exp(-(dx * dx + dz * dz) / 2.4) * m.on;
        var gk = clamp((t - d0 * 0.08) / 1.1, 0, 1), grow = 1 - Math.pow(1 - gk, 3);
        var hh = Math.max(0.06, (base + bump) * grow);
        dummy.position.set(x, hh / 2, z); dummy.scale.set(1, hh, 1); dummy.updateMatrix(); mesh.setMatrixAt(k, dummy.matrix);
        var v = clamp((hh - 0.4) / 4.4, 0, 1);
        if (v < 0.5) { tmp.copy(ramp[0]).lerp(ramp[1], v * 2); } else { tmp.copy(ramp[1]).lerp(ramp[2], (v - 0.5) * 2); }
        mesh.setColorAt(k, tmp); k++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
    glow.position.set(Math.sin(t * 0.6) * 5, 5, Math.cos(t * 0.6) * 5);
    renderer.render(scene, cam);
  }
  size();
  skyFrame = function (t) { if (!reduce && visible) { draw(t); } };
  if (reduce) { draw(4); }
}

/* ---------------------------------------------------------------
   Page effects
   --------------------------------------------------------------- */
function fitTitle() {
  var h1 = $('#title'); if (!h1) { return; }
  var host = h1.parentNode, cs = getComputedStyle($('.t-name')), avail = $('.t-name').clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  h1.style.fontSize = '100px';
  var widest = 1; $$('.ln', h1).forEach(function (l) { widest = Math.max(widest, l.scrollWidth); });
  h1.style.fontSize = clamp(100 * avail / widest * 0.98, 30, 118) + 'px';
  host = null;
}

function setupColorField() {
  var map = { paper: 'var(--paper)', lime: 'var(--lime)', lav: 'var(--lav)', sky: 'var(--sky)', peach: 'var(--peach)' };
  var links = $$('#nav a'), ind = $('#ind');
  function place(a) {
    if (!a) { ind.style.opacity = 0; return; }
    ind.style.opacity = 1; ind.style.width = a.offsetWidth + 'px'; ind.style.transform = 'translateX(' + a.offsetLeft + 'px)';
  }
  var current = null;
  if (!('IntersectionObserver' in window)) { return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) { return; }
      var id = e.target.id, bg = e.target.getAttribute('data-bg') || 'paper';
      root.style.setProperty('--bg', map[bg] || map.paper);
      current = links.filter(function (a) { return a.getAttribute('href') === '#' + id; })[0] || null;
      links.forEach(function (a) { a.classList.toggle('on', a === current); });
      place(current);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section').forEach(function (s) { io.observe(s); });
  window.addEventListener('resize', function () { place(current); });
  var menu = $('#menu'), nav = $('#nav');
  menu.addEventListener('click', function () { var o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  links.forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }); });
}

function setupReveal() {
  if (reduce || !('IntersectionObserver' in window)) { return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { var el = e.target; setTimeout(function () { el.classList.remove('pre'); }, +(el.getAttribute('data-d') || 0)); io.unobserve(el); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
  $$('.rv').forEach(function (el, i) {
    if (el.getBoundingClientRect().top > window.innerHeight * 0.9) { el.classList.add('pre'); el.setAttribute('data-d', (i % 3) * 90); io.observe(el); }
  });
}

function setupCounters() {
  $$('.count').forEach(function (el) {
    var to = parseFloat(el.getAttribute('data-to')), suf = el.getAttribute('data-suf') || '', dec = +(el.getAttribute('data-dec') || 0);
    if (isNaN(to) || reduce) { return; }
    el.textContent = '0' + suf;
    once(el, function () {
      var t0 = performance.now(), dur = 1500;
      (function s(now) { var k = clamp(((now || performance.now()) - t0) / dur, 0, 1); el.textContent = fmt(to * ease(k), dec) + suf; if (k < 1) { requestAnimationFrame(s); } })();
    }, 0.6);
  });
}

function setupArms(setRadar) {
  $$('#groups, #gantt').forEach(function (el) {
    if (reduce) { return; }
    el.classList.add('arm'); once(el, function () { el.classList.add('in'); }, 0.25);
  });
  if (setRadar && !reduce) {
    once($('#radar'), function () {
      var t0 = performance.now(), dur = 1400;
      (function s(now) { var k = clamp(((now || performance.now()) - t0) / dur, 0, 1); var e = 1 - Math.pow(1 - k, 4) * Math.cos(k * 9) * (1 - k); setRadar(clamp(e, 0, 1.12)); if (k < 1) { requestAnimationFrame(s); } else { setRadar(1); } })();
    }, 0.4);
  }
}

function setupRoll() {
  var list = $('#rollList'); if (!list) { return; }
  var n = list.children.length - 1; if (n < 1 || reduce) { return; }
  var i = 0;
  setInterval(function () {
    i++; list.style.transform = 'translateY(' + (-i * 1.25) + 'em)';
    if (i === n) { setTimeout(function () { list.style.transition = 'none'; list.style.transform = 'translateY(0)'; list.getBoundingClientRect(); list.style.transition = ''; i = 0; }, 650); }
  }, 2200);
}

function setupScramble() {
  if (reduce) { return; }
  var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  $$('h2.scr').forEach(function (el) {
    var text = el.textContent;
    once(el, function () {
      var t0 = performance.now(), dur = 700;
      (function s(now) {
        var k = clamp(((now || performance.now()) - t0) / dur, 0, 1), out = '';
        for (var i = 0; i < text.length; i++) { out += (text[i] === ' ' || i < k * text.length) ? text[i] : chars[(Math.random() * 26) | 0]; }
        el.textContent = out; if (k < 1) { requestAnimationFrame(s); } else { el.textContent = text; }
      })();
    }, 0.6);
  });
}

function setupTilt() {
  if (!fine || reduce) { return; }
  $$('.tile').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--gx', (x * 100) + '%'); el.style.setProperty('--gy', (y * 100) + '%');
      el.style.transform = 'perspective(1200px) rotateX(' + ((0.5 - y) * 2.4) + 'deg) rotateY(' + ((x - 0.5) * 2.8) + 'deg)';
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  });
  $$('.btn, .hire, .pill').forEach(function (el) {
    el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.18) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.28) + 'px)'; });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  });
}

function setupCopy() {
  var b = $('#copyMail'); if (!b) { return; }
  b.addEventListener('click', function () {
    var a = $('#addr'), old = b.textContent;
    function done(t) { b.textContent = t; setTimeout(function () { b.textContent = old; }, 1600); }
    function fallback() { try { var r = doc.createRange(); r.selectNodeContents(a); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); done('Selected'); } catch (e) { done('Select it'); } }
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(P.email).then(function () { done('Copied'); }, fallback); } else { fallback(); } } catch (e) { fallback(); }
  });
}

function setupClock() {
  var el = $('#clock'); if (!el) { return; }
  var fmt;
  try { fmt = new Intl.DateTimeFormat('en-GB', { timeZone: P.timezone || undefined, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); } catch (e) { fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); }
  function t() { el.textContent = fmt.format(new Date()); }
  t(); setInterval(t, 1000);
}

/* crosshair + click burst + main loop */
var fx = $('#fx'), fctx = fx.getContext('2d'), fdpr = Math.min(window.devicePixelRatio || 1, 2), bursts = [];
function sizeFx() { fx.width = Math.round(window.innerWidth * fdpr); fx.height = Math.round(window.innerHeight * fdpr); }
var xh = $('#xh'), xhv = $('.xh-v'), xhh = $('.xh-h'), xhl = $('#xhLabel');
var cur = { x: -100, y: -100, tx: -100, ty: -100 };
if (fine) {
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') { return; }
    cur.tx = e.clientX; cur.ty = e.clientY; xh.classList.add('on');
    var t = e.target; xh.classList.toggle('hot', !!(t && t.closest && t.closest('a,button')));
  });
  doc.addEventListener('mouseleave', function () { xh.classList.remove('on'); });
}
if (!reduce) {
  window.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('input,textarea,select')) { return; }
    var cols = ['#d8f77d', '#ff6b4f', '#6f4dff', '#7cc4ff', '#111216'];
    for (var i = 0; i < 16; i++) {
      var a = Math.random() * 6.2832, sp = 140 + Math.random() * 280;
      bursts.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 120, r: Math.random() * 6, vr: (Math.random() - 0.5) * 12, s: 5 + Math.random() * 7, c: cols[i % cols.length], life: 1 });
    }
  });
}

var words = [], wordsOn = -1, wordsEl = null, prog = $('#prog');
var lastT = performance.now(), clockT = 0;
function tick(now) {
  requestAnimationFrame(tick);
  var dt = Math.min((now - lastT) / 1000, 0.05); lastT = now; clockT += dt;
  var sy = window.scrollY || 0, vh = window.innerHeight, max = Math.max(1, doc.documentElement.scrollHeight - vh);
  prog.style.transform = 'scaleX(' + clamp(sy / max, 0, 1) + ')';

  if (fine) {
    cur.x += (cur.tx - cur.x) * 0.22; cur.y += (cur.ty - cur.y) * 0.22;
    xhv.style.transform = 'translateX(' + cur.x.toFixed(1) + 'px)'; xhh.style.transform = 'translateY(' + cur.y.toFixed(1) + 'px)';
    xhl.style.transform = 'translate(' + (cur.x + 12).toFixed(1) + 'px,' + (cur.y + 12).toFixed(1) + 'px)';
    xhl.textContent = xh.classList.contains('hot') ? 'click' : 'x ' + String(Math.round(cur.x)).padStart(4, '0') + ' / y ' + String(Math.round(cur.y)).padStart(4, '0');
  }

  if (wordsEl) {
    var r = wordsEl.getBoundingClientRect(), p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.28), 0, 1), n = Math.round(p * words.length);
    if (reduce) { n = words.length; }
    if (n !== wordsOn) { for (var i = 0; i < words.length; i++) { words[i].classList.toggle('on', i < n); } wordsOn = n; }
  }

  skyFrame(clockT);

  if (bursts.length) {
    fctx.setTransform(fdpr, 0, 0, fdpr, 0, 0); fctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (var b = bursts.length - 1; b >= 0; b--) {
      var q = bursts[b]; q.life -= dt * 1.5; if (q.life <= 0) { bursts.splice(b, 1); continue; }
      q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 620 * dt; q.vx *= 0.985; q.r += q.vr * dt;
      fctx.save(); fctx.translate(q.x, q.y); fctx.rotate(q.r); fctx.globalAlpha = clamp(q.life * 1.4, 0, 1); fctx.fillStyle = q.c; fctx.fillRect(-q.s / 2, -q.s / 2, q.s, q.s); fctx.restore();
    }
    if (!bursts.length) { fctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
  }
}

/* ---------------------------------------------------------------
   Start
   --------------------------------------------------------------- */
render();
buildGantt();
var setRadar = buildRadar();
sizeFx();
initSky();
setupCharts();
setupColorField();
setupReveal();
setupCounters();
setupArms(setRadar);
setupRoll();
setupScramble();
setupTilt();
setupCopy();
setupClock();
wordsEl = $('#words'); words = $$('#words span');
fitTitle();
window.addEventListener('resize', function () { fitTitle(); sizeFx(); });
if (doc.fonts && doc.fonts.ready) { doc.fonts.ready.then(function () { fitTitle(); }); }
setTimeout(function () { root.classList.add('loaded'); }, 120);
requestAnimationFrame(tick);

})();
