/* Exam Study app — plain JS, works offline from file://. Progress is saved in localStorage. */
(() => {
const $ = (s, el = document) => el.querySelector(s);
const view = $('#view');
const KEY = 'examStudy.v1';
let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
const S = Object.assign({ read: {}, cards: {}, quiz: {}, mistakes: {}, exam: {}, speed: {}, theme: '', last: null, hideHelp: 0, filter: 'upcoming' }, saved);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('on'), 1700); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
let keyHandler = null;
document.addEventListener('keydown', e => { if (keyHandler && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) keyHandler(e); });

// ---- dates ----
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const daysTo = s => Math.round((parse(s) - today()) / 864e5);
const fmt = s => parse(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const when = d => d < 0 ? 'Finished' : d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : `In ${d} days`;

// ---- modules joined with exam dates ----
const ICON = { post: '🎞️', audio: '🎧', english: '🗣️', editing: '✂️', broadcast: '📡', ict: '💻', ethics: '⚖️', ohs: '🦺', graphics: '🎨', prodesign: '🏛️', makeup: '💄', direction: '🎬', empm: '📋', avtech: '🎥' };
const MODS = EXAMS.map((e, i) => { const m = MODULES.find(x => x.id === e.id); return m && Object.assign({}, m, { exam: e, hue: (250 + i * 37) % 360 }); }).filter(Boolean);
const byId = id => MODS.find(m => m.id === id);
const SRC = { c: ['ok', '📚 Lecturer\'s materials'], n: ['ok', '📒 Class notes (from your lectures)'], m: ['warn', '📚+🌐 Class topic + general detail'], g: ['grey', '🌐 General knowledge'], p: ['grey', '📝 Past-paper topic · general answer'] };
const srcOf = (m, i) => { const s = (window.SOURCES || {})[m.id] || ''; return s.length === 1 ? s : (s[i] || 'g'); };
const srcPill = (m, i) => { const [c, t] = SRC[srcOf(m, i)]; return `<span class="pill ${c}">${t}</span>`; };
function srcSummary(m) { const n = (m.notes || []).length, c = { c: 0, n: 0, m: 0, g: 0, p: 0 }; for (let i = 0; i < n; i++) c[srcOf(m, i)]++; return c; }
function srcBadge(m) { const c = srcSummary(m), n = (m.notes || []).length || 1;
  if (c.c === n) return '<span class="pill ok">📚 Lecturer\'s materials</span>';
  if (c.n === n) return '<span class="pill ok">📒 Class notes</span>';
  if (c.c + c.n === n) return '<span class="pill ok">📚 Lecturer\'s materials + class notes</span>';
  if (c.c + c.n + c.m === 0) return '<span class="pill grey">🌐 General knowledge</span>';
  return (c.c + c.n) / n >= 0.7 ? `<span class="pill ok">📚 Mostly lecturer's materials</span>` : `<span class="pill warn">📚+🌐 Part lecturer, part general</span>`; }
const ico = (m, cls = 'mico') => `<span class="${cls}" style="background:hsl(${m.hue} 85% 94%);color:hsl(${m.hue} 60% 35%)">${ICON[m.id] || '📘'}</span>`;

// ---- progress ----
function progress(m) {
  const n = (m.notes || []).length, r = Object.keys(S.read[m.id] || {}).length;
  const cards = (m.terms || []).length, known = Object.values(S.cards[m.id] || {}).filter(b => b >= 3).length;
  const best = (S.quiz[m.id] || {}).best || 0;
  const ex = (m.exam_q || []).length, exDone = Object.keys(S.exam[m.id] || {}).filter(k => (S.exam[m.id][k] || {}).r).length;
  const parts = [n ? r / n : 0, cards ? known / cards : 0, best / 100, ex ? exDone / ex : 0];
  return { pct: Math.round(parts.reduce((a, b) => a + b, 0) / parts.length * 100), r, n, known, cards, best, exDone, ex };
}

// ---- router ----
const go = h => { location.hash = h; };
window.addEventListener('hashchange', render);
$('#themeBtn').onclick = () => { S.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(); save(); };
const hostTheme = document.documentElement.dataset.theme;
function applyTheme() { const t = S.theme || hostTheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); document.documentElement.dataset.theme = t; $('#themeBtn').textContent = t === 'dark' ? '☀️' : '🌙'; }
applyTheme();

// search box
let sTimer, searchQ = '';
const sIn = $('#search'), sClr = $('#clearS');
sIn.addEventListener('input', () => { sClr.style.display = sIn.value ? 'block' : 'none'; clearTimeout(sTimer); sTimer = setTimeout(() => { searchQ = sIn.value.trim(); if (location.hash === '#search') render(); else if (searchQ.length > 1) go('search'); }, 220); });
sIn.addEventListener('keydown', e => { if (e.key === 'Enter') { searchQ = sIn.value.trim(); location.hash === '#search' ? render() : go('search'); } });
sClr.onclick = () => { sIn.value = ''; searchQ = ''; sClr.style.display = 'none'; if (location.hash === '#search') render(); sIn.focus(); };
$('#bSearch').onclick = e => { e.preventDefault(); location.hash === '#search' ? render() : go('search'); setTimeout(() => sIn.focus(), 50); };

function render() {
  const [page, a, b] = location.hash.replace(/^#/, '').split('-');
  keyHandler = null; clearInterval(window.__mt);
  if (page !== 'search' && sIn.value) { sIn.value = ''; searchQ = ''; sClr.style.display = 'none'; }
  document.querySelectorAll('[data-nav]').forEach(x => x.classList.toggle('on', x.dataset.nav === (page === 'm' ? 'home' : page || 'home')));
  if (page === 'm' && byId(a)) { const tab = b || 'notes'; S.last = { id: a, tab }; save(); return renderModule(byId(a), tab); }
  renderModule.cur = null; window.scrollTo(0, 0);
  if (page === 'search') return renderSearch(searchQ);
  if (page === 'mistakes') return renderMistakes();
  if (page === 'plan') return renderPlan();
  if (page === 'speed') return renderSpeed();
  renderHome();
}

// ---- HOME ----
const TABS = [['notes', '📖', 'Notes'], ['cards', '🃏', 'Flashcards'], ['quiz', '✅', 'Quiz'], ['speed', '⚡', 'Speed run'], ['pool', '🗂️', 'Question pool'], ['examq', '✍️', 'Exam questions'], ['paper', '📝', 'Past paper'], ['files', '📁', 'Files']];
const tabName = k => (TABS.find(t => t[0] === k) || TABS[0])[2];
function renderHome() {
  const upcoming = MODS.filter(m => daysTo(m.exam.date) >= 0);
  const next = upcoming[0];
  const totalMist = Object.values(S.mistakes).reduce((a, o) => a + Object.keys(o).length, 0);
  const overall = Math.round(MODS.reduce((a, m) => a + progress(m).pct, 0) / MODS.length);
  const h = new Date().getHours(), greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  const last = S.last && byId(S.last.id);
  const nd = next && daysTo(next.exam.date);
  const f = S.filter;
  const list = MODS.filter(m => f === 'all' ? 1 : f === 'done' ? daysTo(m.exam.date) < 0 : daysTo(m.exam.date) >= 0);
  view.innerHTML = `
  <section class="hero">
    <div class="hi">${greet} 👋</div>
    ${next ? `<h1>Next up: ${esc(next.title)}</h1>
    <div class="sub">${fmt(next.exam.date)} · ${esc(next.exam.time)}</div>
    <div class="count"><b>${nd === 0 ? 'Today' : nd}</b>${nd === 0 ? '' : nd === 1 ? 'day to go' : 'days to go'}</div>
    <div class="row">
      <a class="btn white" href="#m-${next.id}-notes">📖 Read notes</a>
      <a class="btn glass" href="#m-${next.id}-speed">⚡ Speed run</a>
      <a class="btn glass" href="#m-${next.id}-pool">🗂️ Question pool</a>
      <a class="btn glass" href="#m-${next.id}-cards">🃏 Flashcards</a>
    </div>` : '<h1>All exams finished 🎉</h1><div class="sub">Well done!</div>'}
    ${last && (!next || last.id !== next.id) ? `<div class="row" style="margin-top:14px"><a class="btn glass" href="#m-${last.id}-${S.last.tab}">↩ Continue: ${esc(last.title)} · ${tabName(S.last.tab)}</a></div>` : ''}
  </section>
  <div class="stats">
    <a class="stat" href="#plan"><div class="n">${overall}%</div><div class="l">Overall ready</div><div class="bar"><i style="width:${overall}%"></i></div></a>
    <a class="stat" href="#plan"><div class="n">${upcoming.length}</div><div class="l">Exams left · see plan</div></a>
    <a class="stat" href="#mistakes"><div class="n">${totalMist}</div><div class="l">Mistakes to revise</div></a>
  </div>
  ${S.hideHelp ? '' : `<div class="card"><div class="row"><b>How to study a module</b><span class="sp"></span><button class="btn ghost" id="hideHelp" style="padding:5px 12px;font-size:13px">Got it, hide</button></div>
    <div class="steps">
      <div class="step"><b>📖</b>1. Read the <b>notes</b> and tick “learned”</div>
      <div class="step"><b>🃏</b>2. Test yourself with <b>flashcards</b></div>
      <div class="step"><b>✅</b>3. Take the <b>quiz</b> until 80%+</div>
      <div class="step"><b>⚡</b>4. Do a <b>speed run</b> against the clock</div>
      <div class="step"><b>✍️</b>5. Write answers to <b>exam questions</b> and past papers</div>
    </div><p class="small mute" style="margin:10px 0 0">Your progress saves automatically on this device. Use 🔍 search to find any topic across all modules.</p></div>`}
  <h2>Your modules</h2>
  <div class="filters">${[['upcoming', `Upcoming (${upcoming.length})`], ['all', `All (${MODS.length})`], ['done', `Finished (${MODS.length - upcoming.length})`]].map(([k, t]) => `<button class="chip ${f === k ? 'on' : ''}" data-f="${k}">${t}</button>`).join('')}</div>
  <div class="grid">${list.length ? list.map(m => { const p = progress(m), d = daysTo(m.exam.date);
    return `<a class="card mod ${d < 0 ? 'past' : ''}" href="#m-${m.id}">
      <div class="mhead">${ico(m)}<div><div class="t">${esc(m.title)}</div><div class="date">${fmt(m.exam.date)} · ${esc(m.exam.time)}</div></div></div>
      <div>${d < 0 ? '<span class="pill grey">Finished</span>' : `<span class="pill ${d <= 3 ? 'bad' : ''}">${when(d)}</span>`}${srcBadge(m)}${m.paper ? '<span class="pill grey">📝 past paper</span>' : ''}</div>
      <div class="bar"><i style="width:${p.pct}%"></i></div>
      <div class="foot"><span>${p.pct}% ready</span><span>Open →</span></div></a>`; }).join('') : '<div class="empty"><b>🎉</b>Nothing here.</div>'}</div>`;
  view.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { S.filter = b.dataset.f; save(); renderHome(); });
  const hb = $('#hideHelp'); if (hb) hb.onclick = () => { S.hideHelp = 1; save(); renderHome(); };
}

// ---- PLAN ----
function renderPlan() {
  const rows = []; const start = today();
  const last = parse(MODS[MODS.length - 1].exam.date);
  const link = m => `<a href="#m-${m.id}"><b>${esc(m.title)}</b></a>`;
  for (let d = new Date(start); d <= last; d.setDate(d.getDate() + 1)) {
    const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const examToday = MODS.filter(m => m.exam.date === iso);
    const upcoming = MODS.filter(m => parse(m.exam.date) > d);
    let task = '';
    if (upcoming.length) {
      const n1 = upcoming[0], gap = Math.round((parse(n1.exam.date) - d) / 864e5);
      if (gap === 1) task = `🔥 Final revision: ${link(n1)} — <a href="#m-${n1.id}-speed">⚡ speed run</a>, mistake bank and one timed mock.`;
      else if (gap === 2) task = `✍️ ${link(n1)}: write exam answers, then quiz until 80%+.`;
      else { const later = upcoming[1]; task = `📖 ${link(n1)}: read notes + flashcards.` + (later && gap > 3 ? ` Extra hour: start ${link(later)}.` : ''); }
    }
    const isToday = +d === +start;
    rows.push(`<div class="day ${isToday ? 'today' : ''} ${examToday.length ? 'exam' : ''}"><div class="d">${isToday ? 'Today' : d.toLocaleDateString('en-GB', { weekday: 'short' })}<small>${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</small></div><div>${examToday.map(m => `<span class="pill bad">EXAM</span> ${link(m)} <span class="small mute">(${esc(m.exam.time)})</span><br>`).join('')}${task}</div></div>`);
  }
  view.innerHTML = `<h1>🗓️ Day-by-day study plan</h1><p class="mute">Built automatically from today to your last exam. Tap a module name to open it.</p><div class="card">${rows.join('')}</div>`;
}

// ---- MODULE ----
function renderModule(m, tab) {
  const p = progress(m), d = daysTo(m.exam.date);
  const count = { notes: (m.notes || []).length, cards: (m.terms || []).length, quiz: (m.mcq || []).length, pool: poolOf(m).length + (m.exam_q || []).length + (m.paper ? m.paper.questions.length : 0), examq: (m.exam_q || []).length, paper: m.paper ? m.paper.questions.length : 0, files: (m.files || []).length };
  const tabs = TABS.filter(([k]) => k !== 'paper' || m.paper);
  const prevTab = location.hash.split('-')[0] === '#m' && renderModule.cur === m.id;
  renderModule.cur = m.id;
  view.innerHTML = `
  <a class="back" href="#home">← All modules</a>
  <div class="mhero">${ico(m)}<div style="flex:1;min-width:200px"><h1>${esc(m.title)}</h1>
    <div class="row small" style="margin-top:4px"><span class="pill ${d <= 3 && d >= 0 ? 'bad' : ''}">📅 ${fmt(m.exam.date)} · ${esc(m.exam.time)}</span><span class="pill grey">${when(d)}</span><span class="pill ok mobonly">${p.pct}% ready</span>${m.lecturer ? `<span class="pill grey">👤 ${esc(m.lecturer)}</span>` : ''}</div></div>
    <div class="ring" style="--p:${p.pct}" title="${p.pct}% ready"><span>${p.pct}%</span></div></div>
  <nav class="tabs">${tabs.map(([k, i, t]) => `<a class="tab ${k === tab ? 'on' : ''}" href="#m-${m.id}-${k}">${i} ${t}${count[k] ? ` <em>${count[k]}</em>` : ''}</a>`).join('')}</nav>
  <div id="pane"></div>
  <div class="nextbar" id="nextbar"></div>`;
  const pane = $('#pane');
  ({ notes: paneNotes, cards: paneCards, quiz: paneQuiz, speed: paneSpeed, pool: panePool, examq: paneExam, paper: panePaper, files: paneFiles }[tab] || paneNotes)(m, pane);
  const ix = tabs.findIndex(t => t[0] === tab), pv = tabs[ix - 1], nx = tabs[ix + 1];
  $('#nextbar').innerHTML = `${pv ? `<a class="btn ghost" href="#m-${m.id}-${pv[0]}">← ${pv[2]}</a>` : '<span></span>'}${nx ? `<a class="btn soft" href="#m-${m.id}-${nx[0]}">Next: ${nx[1]} ${nx[2]} →</a>` : ''}`;
  if (prevTab) { const t = $('.tabs'); window.scrollTo({ top: Math.max(0, t.offsetTop - 70), behavior: 'instant' }); } else window.scrollTo(0, 0);
  $('.tab.on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}

function paneNotes(m, el) {
  const read = S.read[m.id] = S.read[m.id] || {};
  const notes = m.notes || [];
  const sc = srcSummary(m);
  const basisTip = `<div class="card src-key"><b>Where these notes come from</b><div class="row" style="margin-top:8px">${['c', 'n', 'm', 'g', 'p'].filter(k => sc[k]).map(k => `${SRC[k][1].replace(/^(\S+) /, `<span class="pill ${SRC[k][0]}">$1 `) + '</span>'}<span class="small mute" style="margin-right:12px">${sc[k]} topic${sc[k] > 1 ? 's' : ''}</span>`).join('')}</div>
    <p class="small mute" style="margin:8px 0 0">${sc.c + sc.n + sc.m === 0 ? 'No class files were posted for this module in Google Classroom, so every topic follows the standard HND syllabus. Check against your own lecture notes.' : '<b>Lecturer\'s materials</b> = taken from your lecturer\'s own files (Google Classroom files are in the Files tab). <b>Class notes</b> = from your own handwritten lecture notes. <b>General knowledge</b> = standard course content added because Classroom had nothing on that topic — check it against your own lecture notes.'}</p></div>`;
  const tocHtml = () => notes.map((n, i) => `<button data-go="${i}" class="${read[i] ? 'done' : ''}" title="${SRC[srcOf(m, i)][1]}">${read[i] ? '✓ ' : ''}${esc(n.h)}${'cn'.includes(srcOf(m, i)) ? '' : ' <span class="mute">🌐</span>'}</button>`).join('');
  el.innerHTML = `<div class="card"><div class="row"><b>📌 Topics in this module</b><span class="sp"></span><span class="small mute" id="rc">${Object.keys(read).length} of ${notes.length} learned</span></div>
    <div class="bar"><i id="rbar" style="width:${notes.length ? Object.keys(read).length / notes.length * 100 : 0}%"></i></div>
    <div class="toc" id="toc" style="margin-top:12px">${tocHtml()}</div>${m.overview ? `<div class="small" style="margin-top:12px">${m.overview}</div>` : ''}</div>${basisTip}` +
    notes.map((n, i) => `<section class="card notes ${read[i] ? 'learned' : ''} s-${srcOf(m, i)}" id="n${i}"><div>${srcPill(m, i)}</div><h3>${esc(n.h)}</h3><div class="tw">${n.html}</div>
    <div class="row" style="margin-top:12px"><button class="btn ${read[i] ? 'ok' : 'ghost'}" data-i="${i}">${read[i] ? '✓ Learned' : '☐ Mark as learned'}</button></div></section>`).join('');
  const bindToc = () => el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => document.getElementById('n' + b.dataset.go).scrollIntoView({ behavior: 'smooth' }));
  bindToc();
  el.querySelectorAll('button[data-i]').forEach(b => b.onclick = () => {
    const i = b.dataset.i; read[i] ? delete read[i] : (read[i] = 1); save();
    b.className = 'btn ' + (read[i] ? 'ok' : 'ghost'); b.textContent = read[i] ? '✓ Learned' : '☐ Mark as learned';
    b.closest('section').classList.toggle('learned', !!read[i]);
    const n = Object.keys(read).length; $('#rc').textContent = `${n} of ${notes.length} learned`; $('#rbar').style.width = n / notes.length * 100 + '%';
    $('#toc').innerHTML = tocHtml(); bindToc();
    if (read[i]) { toast(n === notes.length ? 'All topics learned! Try the flashcards next 🎉' : 'Nice! Marked as learned'); const nxt = document.getElementById('n' + (+i + 1)); if (nxt) setTimeout(() => nxt.scrollIntoView({ behavior: 'smooth' }), 250); }
  });
}

// Leitner boxes 0..4: wrong → 0, right → +1. Cards with low boxes come first.
function paneCards(m, el) {
  const box = S.cards[m.id] = S.cards[m.id] || {};
  const terms = m.terms || [];
  if (!terms.length) { el.innerHTML = '<div class="card empty"><b>🃏</b>No flashcards for this module yet.</div>'; return; }
  let order = shuffle(terms.map((_, i) => i)).sort((a, b) => (box[a] || 0) - (box[b] || 0));
  let k = 0, flipped = false, showAll = false;
  const show = () => {
    const i = order[k], [t, d] = terms[i];
    const known = Object.values(box).filter(b => b >= 3).length;
    el.innerHTML = `<div class="hint"><span>💡</span><span>Look at the term and <b>say the meaning out loud</b>, then tap the card to check. Cards you miss come back sooner. Cards are made from this module's notes.</span></div>
      <div class="qtop"><span>Card ${k + 1} of ${order.length}</span><span>${known} / ${terms.length} known</span></div>
      <div class="bar"><i style="width:${known / terms.length * 100}%"></i></div>
      <div class="fwrap"><div class="fcard ${flipped ? 'flip' : ''}" id="fc"><div class="face front">${esc(t)}<small>Tap to see the meaning</small></div><div class="face backf">${esc(d)}<small>Did you know it?</small></div></div></div>
      <div class="row" style="justify-content:center"><button class="btn bad" id="no" ${flipped ? '' : 'disabled'}>✗ Didn't know</button><button class="btn ok" id="yes" ${flipped ? '' : 'disabled'}>✓ Knew it</button></div>
      <p class="small mute kbd-tip" style="text-align:center">Keyboard: <span class="kbd">Space</span> flip · <span class="kbd">←</span> didn't know · <span class="kbd">→</span> knew it</p>
      <div class="row" style="justify-content:center"><button class="btn ghost" id="list">${showAll ? 'Hide list' : '📋 Show all terms as a list'}</button></div><div id="all"></div>`;
    const flip = () => { flipped = !flipped; $('#fc').classList.toggle('flip', flipped); $('#no').disabled = $('#yes').disabled = !flipped; };
    $('#fc').onclick = flip;
    const next = ok => { box[i] = ok ? Math.min(4, (box[i] || 0) + 1) : 0; save(); flipped = false; k = (k + 1) % order.length; if (k === 0) { order = shuffle(order).sort((a, b) => (box[a] || 0) - (box[b] || 0)); toast('Round finished — starting again with the hardest cards'); } show(); };
    $('#yes').onclick = () => next(true); $('#no').onclick = () => next(false);
    keyHandler = e => { if (e.key === ' ') { e.preventDefault(); flip(); } else if (flipped && e.key === 'ArrowRight') next(true); else if (flipped && e.key === 'ArrowLeft') next(false); };
    const list = () => { $('#all').innerHTML = showAll ? `<div class="card">${terms.map(([t, d], j) => `<div class="term"><b>${esc(t)}</b><span>${esc(d)} ${(box[j] || 0) >= 3 ? '<span class="pill ok">known</span>' : ''}</span></div>`).join('')}</div>` : ''; };
    $('#list').onclick = () => { showAll = !showAll; $('#list').textContent = showAll ? 'Hide list' : '📋 Show all terms as a list'; list(); };
    list();
  };
  show();
}

function paneQuiz(m, el, onlyIdx) {
  const all = m.mcq || [];
  if (!all.length) { el.innerHTML = '<div class="card empty"><b>✅</b>No quiz questions for this module yet.</div>'; return; }
  const pool = onlyIdx || shuffle(all.map((_, i) => i)).slice(0, Math.min(15, all.length));
  let k = 0, score = 0;
  const mist = S.mistakes[m.id] = S.mistakes[m.id] || {};
  const show = () => {
    if (k >= pool.length) {
      keyHandler = null;
      const pct = Math.round(score / pool.length * 100); const q = S.quiz[m.id] = S.quiz[m.id] || {};
      if (!onlyIdx) { q.best = Math.max(q.best || 0, pct); q.last = pct; save(); }
      el.innerHTML = `<div class="card result"><div style="font-size:44px">${pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'}</div><div class="big">${pct}%</div><p>${score} of ${pool.length} correct. ${pct >= 80 ? 'Great — you are exam-ready on these.' : 'Wrong answers were saved to your mistake bank so you can retry them.'}</p>
        <div class="row" style="justify-content:center"><button class="btn" id="again">🔄 New quiz</button>${Object.keys(mist).length ? '<a class="btn ghost" href="#mistakes">Review mistakes</a>' : ''}</div></div>`;
      $('#again').onclick = () => { const left = Object.keys(mist).map(Number); paneQuiz(m, el, onlyIdx && left.length ? left : undefined); }; return;
    }
    const i = pool[k], [q, opts, ans, why] = all[i];
    const order = shuffle(opts.map((_, j) => j));
    el.innerHTML = `${k === 0 && !onlyIdx ? `<div class="hint"><span>💡</span><span>${pool.length} random questions. You can answer with keys <b>1–4</b>. Wrong answers go to your <b>mistake bank</b>.</span></div>` : ''}
      <div class="qtop"><span>Question ${k + 1} of ${pool.length}</span><span>Score ${score}</span></div><div class="bar"><i style="width:${k / pool.length * 100}%"></i></div>
      <div class="card"><div class="qq">${esc(q)}</div><div id="opts">${order.map((j, n) => `<button class="opt" data-j="${j}"><i>${'ABCD'[n] || n + 1}</i><span>${esc(opts[j])}</span></button>`).join('')}</div><div id="fb"></div></div>`;
    const pick = b => {
      if (b.disabled) return;
      const j = +b.dataset.j, ok = j === ans;
      el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.j === ans) x.classList.add('right'); });
      if (!ok) { b.classList.add('wrong'); mist[i] = 1; } else { score++; delete mist[i]; }
      save();
      $('#fb').innerHTML = `<div class="why">${ok ? '✅ <b>Correct!</b>' : '❌ <b>Not quite.</b> The right answer is highlighted in green.'} ${why ? esc(why) : ''}</div><div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn" id="nx">${k + 1 < pool.length ? 'Next question →' : 'See my score'}</button></div>`;
      $('#nx').onclick = () => { k++; show(); }; $('#nx').focus({ preventScroll: true });
      keyHandler = e => { if (e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); k++; show(); } };
    };
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => pick(b));
    keyHandler = e => { const n = parseInt(e.key, 10); const bs = el.querySelectorAll('.opt'); if (n >= 1 && n <= bs.length) pick(bs[n - 1]); };
  };
  show();
}

// ---- QUESTION POOL: quiz questions + questions made from the key terms ----
const words = s => new Set(s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 3));
const overlap = (a, b) => { const B = words(b); return [...words(a)].some(w => B.has(w)); };
function poolOf(m) {
  if (poolOf[m.id]) return poolOf[m.id];
  const T = m.terms || [];
  const out = (m.mcq || []).map(([q, opts, ans, why], i) => ({ key: 'm' + i, i, kind: 'mcq', q, right: opts[ans], opts, why }));
  T.forEach(([t, d], i) => {
    if (overlap(t, d)) return; // the meaning would give the answer away
    const others = T.map(x => x[0]).filter((x, j) => j !== i && T[j][1] !== d && !overlap(x, t) && !overlap(x, d));
    if (others.length < 3) return;
    out.push({ key: 't' + i, i, kind: 'term', q: `Which term means: “${d}”?`, right: t, others, why: `${t} – ${d}` });
  });
  return poolOf[m.id] = out;
}
const optsOf = x => shuffle(x.opts || [x.right, ...shuffle(x.others).slice(0, 3)]);

// ---- SPEED RUN ----
const RUNS = [['quick', '🏃', 'Quick run', 10], ['full', '⚡', 'Full run', 30], ['all', '🏁', 'Whole pool', 9999]];
const SECS = 20;
function paneSpeed(m, el) {
  const pool = poolOf(m), must = (window.MUST || {})[m.id] || [];
  const st = S.speed[m.id] = S.speed[m.id] || { seen: {}, best: {} };
  const seen = pool.filter(x => st.seen[x.key]).length;
  el.innerHTML = `<div class="hint"><span>⚡</span><span><b>Speed run</b> = the whole module, fast. First read the must-know facts, then answer against the clock: <b>${SECS} seconds</b> for each question. New questions come first, so every run covers more of the pool.</span></div>
    <div class="card"><b>Choose your run</b>
      <div class="runs">${RUNS.map(([k, ic, t, n]) => { const c = Math.min(n, pool.length), b = st.best[k];
        return `<button class="run" data-run="${k}"><b>${ic}</b><span class="rt">${t}</span><span class="small mute">${c} questions · up to ${Math.ceil(c * SECS / 60)} min</span><span class="small">${b ? `Best: <b>${b.pct}%</b> in ${mmss(b.sec)}` : 'Not tried yet'}</span></button>`; }).join('')}</div>
      <div class="qtop" style="margin-top:14px"><span>Pool covered</span><span>${seen} of ${pool.length} questions answered</span></div><div class="bar"><i style="width:${pool.length ? seen / pool.length * 100 : 0}%"></i></div></div>
    <div class="card"><b>🔥 Must-know facts</b><p class="small mute" style="margin:4px 0 8px">Read these in about 3 minutes. They are the points most worth writing in an answer.</p>
      ${must.map(([t, d]) => `<div class="term"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}
      <div class="row" style="margin-top:14px"><button class="btn" data-run="quick">🏃 Start quick run</button></div></div>`;
  el.querySelectorAll('[data-run]').forEach(b => b.onclick = () => {
    const [k, , , n] = RUNS.find(r => r[0] === b.dataset.run);
    runSpeed(m, el, k, shuffle(pool).sort((a, c) => (st.seen[a.key] || 0) - (st.seen[c.key] || 0)).slice(0, n));
  });
}
const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
function runSpeed(m, el, mode, qs) {
  const st = S.speed[m.id], mist = S.mistakes[m.id] = S.mistakes[m.id] || {}, box = S.cards[m.id] = S.cards[m.id] || {};
  let k = 0, score = 0, used = 0; const missed = [];
  const top = () => { const t = $('.tabs'); if (t && window.scrollY > t.offsetTop - 70) window.scrollTo({ top: Math.max(0, t.offsetTop - 70), behavior: 'instant' }); };
  const end = () => {
    clearInterval(window.__mt); keyHandler = null;
    const done = k, pct = done ? Math.round(score / done * 100) : 0, b = st.best[mode], finished = done === qs.length;
    const record = mode && finished && (!b || pct > b.pct || (pct === b.pct && used < b.sec));
    if (record) st.best[mode] = { pct, sec: Math.round(used) };
    save();
    el.innerHTML = `<div class="card result"><div style="font-size:44px">${pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'}</div><div class="big">${pct}%</div>
        <p>${score} of ${done} correct in <b>${mmss(used)}</b>${done ? ` · ${(used / done).toFixed(1)} s per question` : ''}${record ? ' · <b>new best!</b>' : ''}</p>
        <div class="row" style="justify-content:center">${missed.length ? `<button class="btn" id="again">🔁 Run the ${missed.length} I missed</button>` : ''}<button class="btn ${missed.length ? 'ghost' : ''}" id="menu">⚡ New speed run</button></div></div>
      ${missed.length ? `<div class="card"><b>Read these again</b>${missed.map(x => `<div class="miss"><div>${esc(x.q)}</div><div class="okline">✓ ${esc(x.right)}</div></div>`).join('')}</div>` : ''}`;
    if (missed.length) $('#again').onclick = () => runSpeed(m, el, '', shuffle(missed));
    $('#menu').onclick = () => paneSpeed(m, el); top();
  };
  const show = () => {
    if (k >= qs.length) return end();
    const x = qs[k], opts = optsOf(x), t0 = performance.now(); let over = false;
    el.innerHTML = `<div class="qtop"><span>Question ${k + 1} of ${qs.length}</span><span>✓ ${score} · <b id="sec">${SECS}</b> s</span></div>
      <div class="bar tbar"><i id="tb" style="width:100%"></i></div>
      <div class="card"><div class="qq">${esc(x.q)}</div>${opts.map((o, n) => `<button class="opt" data-n="${n}"><i>${'ABCD'[n]}</i><span>${esc(o)}</span></button>`).join('')}<div id="fb"></div></div>
      <div class="row"><span class="small mute kbd-tip">Keys <span class="kbd">1</span>–<span class="kbd">4</span> to answer</span><span class="sp"></span><button class="btn ghost" id="stop">Stop and see score</button></div>`;
    $('#stop').onclick = end;
    const answer = n => {
      if (over) return; over = true; clearInterval(window.__mt);
      used += Math.min(SECS, (performance.now() - t0) / 1000);
      const ok = opts[n] === x.right; st.seen[x.key] = (st.seen[x.key] || 0) + 1;
      el.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (opts[j] === x.right) b.classList.add('right'); else if (j === n) b.classList.add('wrong'); });
      if (ok) { score++; if (x.kind === 'mcq') delete mist[x.i]; } else { missed.push(x); if (x.kind === 'mcq') mist[x.i] = 1; else box[x.i] = 0; }
      save(); k++; $('#stop').style.visibility = 'hidden';
      const next = () => { if (el.isConnected && next.on) { next.on = 0; clearTimeout(next.t); show(); } }; next.on = 1;
      if (ok) next.t = setTimeout(next, 650);
      else { $('#fb').innerHTML = `<div class="why">${n < 0 ? '⏰ <b>Time up.</b>' : '❌ <b>Not quite.</b>'} ${x.why && x.why !== x.right ? esc(x.why) : 'The right answer is in green.'}</div><div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn" id="nx">${k < qs.length ? 'Next →' : 'See my score'}</button></div>`; $('#nx').onclick = next; }
      keyHandler = e => { if (e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); next(); } };
    };
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.n));
    keyHandler = e => { const n = +e.key; if (n >= 1 && n <= opts.length) answer(n - 1); };
    clearInterval(window.__mt);
    window.__mt = setInterval(() => {
      const left = SECS - (performance.now() - t0) / 1000, tb = $('#tb'); if (!tb) return clearInterval(window.__mt);
      tb.style.width = Math.max(0, left / SECS * 100) + '%'; tb.parentNode.classList.toggle('low', left < 6); $('#sec').textContent = Math.max(0, Math.ceil(left));
      if (left <= 0) answer(-1);
    }, 100);
  };
  top(); show();
}

// ---- QUESTION POOL TAB ----
function panePool(m, el) {
  const pool = poolOf(m), paper = m.paper ? m.paper.questions : [];
  const items = [
    ...pool.map(x => ({ k: x.kind, q: esc(x.q), opts: x.opts ? shuffle(x.opts) : null, a: `<b>${esc(x.right)}</b>${x.kind === 'mcq' && x.why ? `<br>${esc(x.why)}` : ''}` })),
    ...(m.exam_q || []).map(x => ({ k: 'written', q: esc(x.q) + (x.m ? ` <span class="pill grey">${x.m} marks</span>` : ''), a: x.a })),
    ...paper.map(x => ({ k: 'paper', q: x.q, a: x.a || 'No answer guide for this one – use your notes.' }))];
  const KIND = [['', 'All'], ['mcq', 'Multiple choice'], ['term', 'Key terms'], ['written', 'Written answers'], ['paper', 'Past paper']].filter(([k]) => !k || items.some(x => x.k === k));
  const n = k => items.filter(x => !k || x.k === k).length;
  const strip = h => h.replace(/<[^>]+>/g, ' ').toLowerCase();
  let kind = '', q = '', open = false;
  el.innerHTML = `<div class="hint"><span>🗂️</span><span>Every practice question for this module in one list. Tap a question to see its answer. ${paper.length ? 'The past-paper questions are real; the others' : 'They'} are written for you from the notes, so they are <b>not</b> the actual exam questions.</span></div>
    <div class="card"><div class="filters" style="margin:0 0 10px">${KIND.map(([k, t]) => `<button class="chip" data-k="${k}">${t} (${n(k)})</button>`).join('')}</div>
      <div class="row"><input class="pin" id="pq" type="search" placeholder="Find a question…" aria-label="Find a question"><button class="btn ghost" id="tog"></button><button class="btn ghost" id="prt">🖨 Print</button><a class="btn" href="#m-${m.id}-speed">⚡ Speed run</a></div></div>
    <div id="plist"></div>`;
  const draw = () => {
    el.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === kind));
    $('#tog').textContent = open ? '🙈 Hide all answers' : '👁 Show all answers';
    const list = items.filter(x => (!kind || x.k === kind) && (!q || strip(x.q + ' ' + x.a + ' ' + (x.opts || []).join(' ')).includes(q)));
    $('#plist').innerHTML = list.length ? list.map((x, i) => `<details class="card pq" ${open ? 'open' : ''}><summary><b>${i + 1}.</b> <span>${x.q}${x.opts ? `<span class="po">${x.opts.map((o, j) => `<span>${'ABCD'[j]}. ${esc(o)}</span>`).join('')}</span>` : ''}</span></summary><div class="ans">${x.a}</div></details>`).join('') : '<div class="card empty"><b>🤔</b>No question matches. Try another word.</div>';
  };
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { kind = b.dataset.k; draw(); });
  $('#pq').oninput = e => { q = e.target.value.trim().toLowerCase(); draw(); };
  $('#tog').onclick = () => { open = !open; draw(); };
  $('#prt').onclick = () => window.print();
  draw();
}

// ---- SPEED PAGE: every module in one place ----
function renderSpeed() {
  const total = MODS.reduce((a, m) => a + poolOf(m).length, 0);
  view.innerHTML = `<h1>⚡ Speed runs</h1><p class="mute">${total} quick questions across ${MODS.length} modules, in exam order. Start with the exam that comes next.</p>
    <div class="grid">${MODS.map(m => { const d = daysTo(m.exam.date), p = poolOf(m), st = S.speed[m.id] || { seen: {}, best: {} }, c = p.filter(x => st.seen[x.key]).length, b = Math.max(0, ...Object.values(st.best).map(x => x.pct));
      return `<div class="card mod still ${d < 0 ? 'past' : ''}"><div class="mhead">${ico(m)}<div><div class="t">${esc(m.title)}</div><div class="date">${when(d)} · ${c} of ${p.length} covered${b ? ` · best ${b}%` : ''}</div></div></div>
        <div class="bar"><i style="width:${c / p.length * 100}%"></i></div>
        <div class="row"><a class="btn" href="#m-${m.id}-speed">⚡ Speed run</a><a class="btn ghost" href="#m-${m.id}-pool">🗂️ Question pool</a></div></div>`; }).join('')}</div>`;
}

function paneExam(m, el) {
  const done = S.exam[m.id] = S.exam[m.id] || {};
  const qs = m.exam_q || [];
  if (!qs.length) { el.innerHTML = '<div class="card empty"><b>✍️</b>No exam questions for this module yet.</div>'; return; }
  const rated = qs.filter((_, i) => (done[i] || {}).r).length;
  const lab = { good: ['ok', '✓ Nailed it'], ok: ['warn', '~ Partly'], bad: ['bad', '✗ Need work'] };
  el.innerHTML = `<div class="hint"><span>💡</span><span>Write your answer (or say it out loud), then tap <b>Show model answer</b> and rate yourself. Answers follow the marker's pattern: <b>define → explain → example</b>. Model answers are written from the notes, so they use the same sources (see the labels on the Notes tab).</span></div>
    <div class="qtop"><span>${rated} of ${qs.length} practised</span></div><div class="bar"><i style="width:${rated / qs.length * 100}%"></i></div>` +
    qs.map((q, i) => `<div class="card" id="q${i}">${q.m ? `<span class="pill grey marks">${q.m} marks</span>` : ''}<b>${i + 1}. ${esc(q.q)}</b>
      <textarea placeholder="Type your answer here… (saved on this device)" data-i="${i}">${esc((done[i] || {}).txt || '')}</textarea>
      <div class="row" style="margin-top:8px"><button class="btn ghost" data-show="${i}">👁 Show model answer</button>${done[i] && done[i].r ? `<span class="pill ${lab[done[i].r][0]}">${lab[done[i].r][1]}</span>` : ''}</div>
      <div id="a${i}"></div></div>`).join('');
  el.querySelectorAll('textarea').forEach(t => t.oninput = () => { const i = t.dataset.i; done[i] = Object.assign(done[i] || {}, { txt: t.value }); save(); });
  el.querySelectorAll('[data-show]').forEach(b => b.onclick = () => {
    const i = b.dataset.show, box = $('#a' + i);
    if (box.innerHTML) { box.innerHTML = ''; b.textContent = '👁 Show model answer'; return; }
    b.textContent = '🙈 Hide model answer';
    box.innerHTML = `<div class="ans">${qs[i].a}</div><div class="row" style="margin-top:10px"><span class="small mute">How did you do?</span><button class="btn ok" data-r="good">✓ Nailed it</button><button class="btn ghost" data-r="ok">~ Partly</button><button class="btn bad" data-r="bad">✗ Need work</button></div>`;
    box.querySelectorAll('[data-r]').forEach(r => r.onclick = () => { done[i] = Object.assign(done[i] || {}, { r: r.dataset.r }); save(); toast('Saved'); paneExam(m, el); setTimeout(() => document.getElementById('q' + i)?.scrollIntoView({ block: 'start' }), 0); });
  });
}

function panePaper(m, el) {
  const p = m.paper;
  el.innerHTML = `<div class="hint"><span>📚</span><span>The <b>questions</b> are the real ones from your past / model papers posted in Classroom. The <b>answer guides</b> are written for you from the notes (not from the lecturer).</span></div><div class="card"><b>📝 ${esc(p.title)}</b><p class="mute small">${esc(p.rules)}</p>
    <div class="row"><button class="btn" id="mock">⏱ Start timed mock (${p.minutes || 180} min)</button><span class="timer" id="tm"></span></div></div>` +
    p.questions.map((q, i) => `<div class="card"><b>Q${i + 1}.</b> ${q.q}${q.a ? `<div class="row" style="margin-top:10px"><button class="btn ghost" data-pa="${i}">💡 Answer guide</button></div><div id="pa${i}"></div>` : ''}</div>`).join('') +
    (p.note ? `<div class="tip">${p.note}</div>` : '');
  el.querySelectorAll('[data-pa]').forEach(b => b.onclick = () => { const x = $('#pa' + b.dataset.pa); const open = !x.innerHTML; x.innerHTML = open ? `<div class="ans">${p.questions[b.dataset.pa].a}</div>` : ''; b.textContent = open ? '🙈 Hide guide' : '💡 Answer guide'; });
  $('#mock').onclick = () => {
    let s = (p.minutes || 180) * 60; clearInterval(window.__mt);
    window.__mt = setInterval(() => { s--; const t = $('#tm'); if (!t) return clearInterval(window.__mt); t.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')} left`; if (s <= 0) { clearInterval(window.__mt); toast('Time up — pens down!'); } }, 1000);
    toast('Timer started. Answer on paper, then check the guides.');
  };
}

function paneFiles(m, el) {
  const local = location.protocol === 'file:';
  const D = window.DRIVE || {};
  const kind = f => { const e = (f.split('.').pop() || '').toLowerCase(); return e === 'pdf' ? ['📕', 'PDF'] : /docx?$/.test(e) ? ['📘', 'Word'] : /pptx?$/.test(e) ? ['📙', 'PowerPoint'] : /xlsx?$/.test(e) ? ['📗', 'Excel'] : /mp4|mov/.test(e) ? ['🎬', 'Video'] : /png|jpe?g/.test(e) ? ['🖼️', 'Image'] : ['📄', 'File']; };
  const files = m.files || [];
  el.innerHTML = files.length ? `<div class="hint"><span>💡</span><span><b>View</b> opens the file in Google Drive; <b>Download</b> saves it to your device. Sign in with the Google account you use for Classroom.${local ? ' <b>Laptop copy</b> opens the file already saved in Downloads › Exam Materials.' : ''}</span></div>
    <div class="files">${files.map(f => { const id = D[f], [ic, k] = kind(f), name = f.split('/').pop();
      return `<div class="card file"><span class="fic">${ic}</span><div class="fn"><b>${esc(name.replace(/\.[^.]+$/, ''))}</b><span class="small mute">${k}</span></div><div class="row fa">
        ${id ? `<a class="btn soft" href="https://drive.google.com/file/d/${id}/view" target="_blank" rel="noopener">👁 View</a><a class="btn ghost" href="https://drive.google.com/uc?export=download&id=${id}" target="_blank" rel="noopener">⬇ Download</a>` : ''}
        ${local ? `<a class="btn ghost" href="${MATERIALS_ROOT}${f.split('/').map(encodeURIComponent).join('/')}" target="_blank">💻 Laptop copy</a>` : ''}</div></div>`; }).join('')}</div>`
    : '<div class="card empty"><b>📁</b>No files were posted for this module in Google Classroom.</div>';
}

// ---- MISTAKES ----
function renderMistakes() {
  const list = MODS.filter(m => Object.keys(S.mistakes[m.id] || {}).length);
  view.innerHTML = `<h1>🔁 Mistake bank</h1><p class="mute">Every quiz question you got wrong is kept here. Answer it correctly to clear it.</p>` +
    (list.length ? `<div class="grid">${list.map(m => `<div class="card mod" data-m="${m.id}"><div class="mhead">${ico(m)}<div><div class="t">${esc(m.title)}</div><div class="date">${Object.keys(S.mistakes[m.id]).length} question(s) to fix</div></div></div><div class="foot"><span></span><span class="btn soft" style="padding:6px 12px">Retry →</span></div></div>`).join('')}</div><div id="pane"></div>`
      : '<div class="card empty"><b>🎉</b>No mistakes saved. Take a quiz in any module — anything you get wrong will appear here.</div>');
  view.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const m = byId(b.dataset.m); $('#pane').innerHTML = `<h2>${esc(m.title)}</h2><div id="mq"></div>`; paneQuiz(m, $('#mq'), Object.keys(S.mistakes[m.id]).map(Number)); $('#pane').scrollIntoView({ behavior: 'smooth' }); });
}

// ---- SEARCH ----
function renderSearch(q) {
  if (q.length < 2) {
    view.innerHTML = `<h1>🔍 Search</h1><p class="mute">Type in the search box at the top to search notes, key terms, quiz and exam questions across all 14 modules.</p>
      <div class="card"><b>Try:</b><div class="toc" style="margin-top:8px">${['aperture', 'three-point lighting', 'copyright', 'risk assessment', 'storyboard', 'microphone', 'colour grading', 'leadership'].map(t => `<button data-t="${t}">${t}</button>`).join('')}</div></div>`;
    view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { sIn.value = b.dataset.t; sClr.style.display = 'block'; searchQ = b.dataset.t; renderSearch(searchQ); });
    return;
  }
  const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
  const hits = [];
  const snip = (t, j) => (j > 70 ? '…' : '') + t.slice(Math.max(0, j - 70), j + 140) + (j + 140 < t.length ? '…' : '');
  MODS.forEach(m => {
    (m.notes || []).forEach(n => { const t = strip(n.h + ' — ' + n.html); const j = t.search(rx); if (j >= 0) hits.push({ m, kind: '📖 Notes', where: n.h, link: `m-${m.id}-notes`, snip: snip(t, j) }); });
    (m.terms || []).forEach(([t, d]) => { if (rx.test(t + ' ' + d)) hits.push({ m, kind: '🃏 Key term', where: t, link: `m-${m.id}-cards`, snip: d }); });
    (m.exam_q || []).forEach(e => { if (rx.test(e.q)) hits.push({ m, kind: '✍️ Exam question', where: '', link: `m-${m.id}-examq`, snip: e.q }); });
    (m.mcq || []).forEach(([qq]) => { if (rx.test(qq)) hits.push({ m, kind: '✅ Quiz', where: '', link: `m-${m.id}-quiz`, snip: qq }); });
  });
  const hl = s => esc(s).replace(new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig'), x => `<mark>${x}</mark>`);
  view.innerHTML = `<h1>🔍 “${esc(q)}”</h1><p class="mute">${hits.length} result${hits.length === 1 ? '' : 's'}${hits.length > 80 ? ' (showing the first 80)' : ''}</p>` +
    (hits.length ? hits.slice(0, 80).map(h => `<a class="card mod" href="#${h.link}" style="margin:10px 0"><div class="row small"><span class="pill">${h.kind}</span><span class="mute">${esc(h.m.title)}${h.where ? ' › ' + esc(h.where) : ''}</span></div><div>${hl(h.snip)}</div></a>`).join('')
      : '<div class="card empty"><b>🤔</b>No matches. Try a shorter or different word.</div>');
}

render();
})();
