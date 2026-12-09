/* Exam Study app — plain JS, works offline from file://. Progress is saved in localStorage. */
(() => {
const $ = (s, el = document) => el.querySelector(s);
const view = $('#view');
const KEY = 'examStudy.v1';
let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
const S = Object.assign({ read: {}, cards: {}, quiz: {}, mistakes: {}, exam: {}, theme: '' }, saved);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('on'), 1600); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---- dates ----
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const daysTo = s => Math.round((parse(s) - today()) / 864e5);
const fmt = s => parse(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

// ---- modules joined with exam dates ----
const MODS = EXAMS.map(e => { const m = MODULES.find(x => x.id === e.id); return m && Object.assign({}, m, { exam: e }); }).filter(Boolean);
const byId = id => MODS.find(m => m.id === id);

// ---- progress ----
function progress(m) {
  const n = (m.notes || []).length, r = Object.keys(S.read[m.id] || {}).length;
  const cards = (m.terms || []).length, known = Object.values(S.cards[m.id] || {}).filter(b => b >= 3).length;
  const best = (S.quiz[m.id] || {}).best || 0;
  const ex = (m.exam_q || []).length, exDone = Object.keys(S.exam[m.id] || {}).length;
  const parts = [n ? r / n : 0, cards ? known / cards : 0, best / 100, ex ? exDone / ex : 0];
  return { pct: Math.round(parts.reduce((a, b) => a + b, 0) / parts.length * 100), r, n, known, cards, best, exDone, ex };
}

// ---- router ----
function go(hash) { location.hash = hash; }
window.addEventListener('hashchange', render);
$('#homeBtn').onclick = () => go('');
$('#themeBtn').onclick = () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; applyTheme(); save(); };
const hostTheme = document.documentElement.dataset.theme;
function applyTheme() { document.documentElement.dataset.theme = S.theme || hostTheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
applyTheme();
let sTimer, searchQ = ''; $('#search').addEventListener('input', e => { clearTimeout(sTimer); sTimer = setTimeout(() => { const q = e.target.value.trim(); searchQ = q; if (q.length > 1) { location.hash === '#search' ? render() : go('search'); } else if (location.hash === '#search') go(''); }, 250); });

function render() {
  const [page, a, b] = location.hash.replace(/^#/, '').split('-');
  window.scrollTo(0, 0);
  if (page === 'm' && byId(a)) return renderModule(byId(a), b || 'notes');
  if (page === 'search' && searchQ.length > 1) return renderSearch(searchQ);
  if (page === 'mistakes') return renderMistakes();
  if (page === 'plan') return renderPlan();
  renderHome();
}

// ---- HOME ----
function renderHome() {
  const upcoming = MODS.filter(m => daysTo(m.exam.date) >= 0);
  const next = upcoming[0];
  const totalMist = Object.values(S.mistakes).reduce((a, o) => a + Object.keys(o).length, 0);
  const overall = Math.round(MODS.reduce((a, m) => a + progress(m).pct, 0) / MODS.length);
  view.innerHTML = `
  <h1>Your exams</h1>
  <p class="mute">14 papers from ${fmt(MODS[0].exam.date)} to ${fmt(MODS[MODS.length - 1].exam.date)}. Notes and questions are built from your Google Classroom materials and past/model papers.</p>
  <div class="hero">
    <div class="card">${next ? `<div class="mute small">Next exam</div><div class="big">${daysTo(next.exam.date) === 0 ? 'Today' : daysTo(next.exam.date) + ' days'}</div><div><b>${esc(next.title)}</b><br><span class="mute small">${fmt(next.exam.date)} · ${next.exam.time}</span></div><div class="row" style="margin-top:10px"><button class="btn" onclick="location.hash='m-${next.id}'">Study it now</button></div>` : '<div class="big">All done 🎉</div>'}</div>
    <div class="card"><div class="mute small">Overall readiness</div><div class="big">${overall}%</div><div class="bar"><i style="width:${overall}%"></i></div><div class="row" style="margin-top:10px"><button class="btn ghost" onclick="location.hash='plan'">Day-by-day plan</button></div></div>
    <div class="card"><div class="mute small">Mistake bank</div><div class="big">${totalMist}</div><div class="mute small">questions you got wrong — revise them before each exam</div><div class="row" style="margin-top:10px"><button class="btn ghost" ${totalMist ? '' : 'disabled'} onclick="location.hash='mistakes'">Review mistakes</button></div></div>
  </div>
  <h2>Modules in exam order</h2>
  <div class="grid">${MODS.map(m => { const p = progress(m), d = daysTo(m.exam.date);
    return `<div class="card mod" onclick="location.hash='m-${m.id}'">
      <div class="date">${fmt(m.exam.date)} · ${m.exam.time} ${d < 0 ? '<span class="pill">done</span>' : d <= 3 ? `<span class="pill bad">${d === 0 ? 'today' : d + 'd'}</span>` : `<span class="pill">${d}d</span>`}</div>
      <div class="t">${esc(m.title)}</div>
      <div class="small mute">${esc(m.lecturer || '')}</div>
      <div class="small">${m.basis === 'class' ? '<span class="pill ok">from class materials</span>' : m.basis === 'mixed' ? '<span class="pill warn">class + general</span>' : '<span class="pill warn">general (no class files)</span>'}${m.paper ? '<span class="pill">past/model paper</span>' : ''}</div>
      <div class="bar"><i style="width:${p.pct}%"></i></div><div class="small mute">${p.pct}% ready</div></div>`; }).join('')}</div>`;
}

// ---- PLAN ----
function renderPlan() {
  // Spread study days: each day before an exam is given to the nearest upcoming exam(s); revision on exam eve.
  const rows = []; const start = today();
  const last = parse(MODS[MODS.length - 1].exam.date);
  for (let d = new Date(start); d <= last; d.setDate(d.getDate() + 1)) {
    const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const examToday = MODS.filter(m => m.exam.date === iso);
    const upcoming = MODS.filter(m => parse(m.exam.date) > d);
    let task = '';
    if (upcoming.length) {
      const n1 = upcoming[0], gap = Math.round((parse(n1.exam.date) - d) / 864e5);
      if (gap === 1) task = `Final revision: <b>${esc(n1.title)}</b> — key terms + mistake bank + one timed mock.`;
      else if (gap === 2) task = `<b>${esc(n1.title)}</b>: exam questions (write answers), then quiz until 80%+.`;
      else { const later = upcoming[1]; task = `<b>${esc(n1.title)}</b>: read notes + flashcards.` + (later && gap > 3 ? ` Extra hour: start <b>${esc(later.title)}</b> notes.` : ''); }
    }
    rows.push(`<tr class="${+d === +start ? 'today' : ''}"><td>${d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</td><td>${examToday.length ? examToday.map(m => `<span class="pill bad">EXAM</span> ${esc(m.title)} (${m.exam.time})`).join('<br>') + (task ? '<br>' : '') : ''}${task}</td></tr>`);
  }
  view.innerHTML = `<h1>Day-by-day study plan</h1><p class="mute">Auto-built from today to your last exam. Highlighted row = today.</p><div class="card"><table class="plan">${rows.join('')}</table></div>`;
}

// ---- MODULE ----
const TABS = [['notes', 'Short notes'], ['cards', 'Flashcards'], ['quiz', 'Quiz'], ['examq', 'Exam questions'], ['paper', 'Past / model paper'], ['files', 'Files']];
function renderModule(m, tab) {
  const p = progress(m), d = daysTo(m.exam.date);
  view.innerHTML = `
  <div class="small mute"><a href="#home" style="color:inherit">Home</a> › ${esc(m.code || '')}</div>
  <h1>${esc(m.title)}</h1>
  <div class="row small"><span class="pill ${d <= 3 && d >= 0 ? 'bad' : ''}">${fmt(m.exam.date)} · ${m.exam.time}${d >= 0 ? ` · ${d === 0 ? 'today' : d + ' days left'}` : ''}</span>${m.lecturer ? `<span class="pill">${esc(m.lecturer)}</span>` : ''}<span class="pill ok">${p.pct}% ready</span></div>
  ${m.basis !== 'class' ? `<div class="tip">${m.basis === 'mixed' ? 'Some topics below are filled in from standard course knowledge because Classroom had little material on them.' : 'No class files were posted for this module in Google Classroom, so these notes follow the standard HND syllabus topics. Check them against your own lecture notes.'}</div>` : ''}
  <div class="tabs">${TABS.filter(([k]) => k !== 'paper' || m.paper).map(([k, t]) => `<button class="tab ${k === tab ? 'on' : ''}" onclick="location.hash='m-${m.id}-${k}'">${t}</button>`).join('')}</div>
  <div id="pane"></div>`;
  ({ notes: paneNotes, cards: paneCards, quiz: paneQuiz, examq: paneExam, paper: panePaper, files: paneFiles }[tab] || paneNotes)(m, $('#pane'));
}

function paneNotes(m, el) {
  const read = S.read[m.id] = S.read[m.id] || {};
  el.innerHTML = (m.overview ? `<div class="card">${m.overview}</div>` : '') + (m.notes || []).map((n, i) => `
    <div class="card notes" id="n${i}"><h3>${esc(n.h)}</h3>${n.html}
    <div class="row" style="margin-top:8px"><button class="btn ${read[i] ? 'ok' : 'ghost'}" data-i="${i}">${read[i] ? '✓ Learned' : 'Mark as learned'}</button></div></div>`).join('');
  el.querySelectorAll('button[data-i]').forEach(b => b.onclick = () => { const i = b.dataset.i; read[i] ? delete read[i] : (read[i] = 1); save(); b.className = 'btn ' + (read[i] ? 'ok' : 'ghost'); b.textContent = read[i] ? '✓ Learned' : 'Mark as learned'; });
}

// Leitner boxes 0..4: wrong → 0, right → +1. Cards with low boxes come first.
function paneCards(m, el) {
  const box = S.cards[m.id] = S.cards[m.id] || {};
  const terms = m.terms || [];
  if (!terms.length) { el.innerHTML = '<div class="card">No flashcards yet.</div>'; return; }
  let order = shuffle(terms.map((_, i) => i)).sort((a, b) => (box[a] || 0) - (box[b] || 0));
  let k = 0, flipped = false;
  const show = () => {
    const i = order[k], [t, d] = terms[i];
    const known = Object.values(box).filter(b => b >= 3).length;
    el.innerHTML = `<p class="mute small">Card ${k + 1} of ${order.length} · ${known}/${terms.length} known. Tap the card to flip. Say the answer out loud first!</p>
      <div class="card flash ${flipped ? 'back' : ''}" id="fc">${flipped ? esc(d) : '<b>' + esc(t) + '</b>'}</div>
      <div class="row"><button class="btn bad" id="no" ${flipped ? '' : 'disabled'}>✗ Didn't know</button><button class="btn ok" id="yes" ${flipped ? '' : 'disabled'}>✓ Knew it</button><button class="btn ghost" id="list">Show all terms</button></div><div id="all"></div>`;
    $('#fc').onclick = () => { flipped = !flipped; show(); };
    const next = ok => { box[i] = ok ? Math.min(4, (box[i] || 0) + 1) : 0; save(); flipped = false; k = (k + 1) % order.length; if (k === 0) order = shuffle(order).sort((a, b) => (box[a] || 0) - (box[b] || 0)); show(); };
    $('#yes').onclick = () => next(true); $('#no').onclick = () => next(false);
    $('#list').onclick = () => { $('#all').innerHTML = `<div class="card">${terms.map(([t, d], j) => `<div class="term"><b>${esc(t)}</b><span>${esc(d)} ${(box[j] || 0) >= 3 ? '<span class="pill ok">known</span>' : ''}</span></div>`).join('')}</div>`; };
  };
  show();
}

function paneQuiz(m, el, onlyIdx) {
  const all = m.mcq || [];
  if (!all.length) { el.innerHTML = '<div class="card">No quiz questions yet.</div>'; return; }
  const pool = onlyIdx || shuffle(all.map((_, i) => i)).slice(0, Math.min(15, all.length));
  let k = 0, score = 0;
  const mist = S.mistakes[m.id] = S.mistakes[m.id] || {};
  const show = () => {
    if (k >= pool.length) {
      const pct = Math.round(score / pool.length * 100); const q = S.quiz[m.id] = S.quiz[m.id] || {};
      if (!onlyIdx) { q.best = Math.max(q.best || 0, pct); q.last = pct; save(); }
      el.innerHTML = `<div class="card"><div class="big">${pct}%</div><p>${score} / ${pool.length} correct. ${pct >= 80 ? 'Great — you are exam-ready on these.' : 'Wrong answers were saved to your mistake bank.'}</p><div class="row"><button class="btn" id="again">New quiz</button></div></div>`;
      $('#again').onclick = () => paneQuiz(m, el); return;
    }
    const i = pool[k], [q, opts, ans, why] = all[i];
    const order = shuffle(opts.map((_, j) => j));
    el.innerHTML = `<p class="mute small">Question ${k + 1} of ${pool.length} · score ${score}</p><div class="card"><b>${esc(q)}</b><div id="opts">${order.map(j => `<button class="opt" data-j="${j}">${esc(opts[j])}</button>`).join('')}</div><div id="fb"></div></div>`;
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const j = +b.dataset.j, ok = j === ans;
      el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.j === ans) x.classList.add('right'); });
      if (!ok) { b.classList.add('wrong'); mist[i] = 1; } else { score++; delete mist[i]; }
      save();
      $('#fb').innerHTML = `${why ? `<div class="why">${esc(why)}</div>` : ''}<div class="row" style="margin-top:10px"><button class="btn" id="nx">Next →</button></div>`;
      $('#nx').onclick = () => { k++; show(); };
    });
  };
  show();
}

function paneExam(m, el) {
  const done = S.exam[m.id] = S.exam[m.id] || {};
  const qs = m.exam_q || [];
  el.innerHTML = `<p class="mute small">Write your answer first (or say it out loud), then reveal the model answer and rate yourself. Answers are structured the way markers expect: define → explain → example.</p>` +
    qs.map((q, i) => `<div class="card"><span class="marks">${q.m ? q.m + ' marks' : ''}</span><b>${i + 1}. ${esc(q.q)}</b>
      <textarea placeholder="Your answer… (saved on this device)" data-i="${i}">${esc((done[i] || {}).txt || '')}</textarea>
      <div class="row" style="margin-top:6px"><button class="btn ghost" data-show="${i}">Show model answer</button>${done[i] && done[i].r ? `<span class="pill ${done[i].r === 'good' ? 'ok' : done[i].r === 'ok' ? 'warn' : 'bad'}">${done[i].r === 'good' ? 'nailed it' : done[i].r === 'ok' ? 'partly' : 'need work'}</span>` : ''}</div>
      <div id="a${i}"></div></div>`).join('');
  el.querySelectorAll('textarea').forEach(t => t.oninput = () => { const i = t.dataset.i; done[i] = Object.assign(done[i] || {}, { txt: t.value }); save(); });
  el.querySelectorAll('[data-show]').forEach(b => b.onclick = () => {
    const i = b.dataset.show;
    $('#a' + i).innerHTML = `<div class="ans">${qs[i].a}</div><div class="row" style="margin-top:8px"><span class="small mute">How did you do?</span><button class="btn ok" data-r="good">Nailed it</button><button class="btn ghost" data-r="ok">Partly</button><button class="btn bad" data-r="bad">Need work</button></div>`;
    $('#a' + i).querySelectorAll('[data-r]').forEach(r => r.onclick = () => { done[i] = Object.assign(done[i] || {}, { r: r.dataset.r }); save(); toast('Saved'); paneExam(m, el); setTimeout(() => document.getElementById('a' + i)?.scrollIntoView({ block: 'center' }), 0); });
  });
}

function panePaper(m, el) {
  const p = m.paper;
  el.innerHTML = `<div class="card"><b>${esc(p.title)}</b><p class="mute small">${esc(p.rules)}</p>
    <div class="row"><button class="btn" id="mock">Start timed mock (${p.minutes || 180} min)</button><span class="timer" id="tm"></span></div></div>` +
    p.questions.map((q, i) => `<div class="card"><b>Q${i + 1}.</b> ${q.q}${q.a ? `<div class="row" style="margin-top:6px"><button class="btn ghost" data-pa="${i}">Answer guide</button></div><div id="pa${i}"></div>` : ''}</div>`).join('') +
    (p.note ? `<div class="tip">${p.note}</div>` : '');
  el.querySelectorAll('[data-pa]').forEach(b => b.onclick = () => { $('#pa' + b.dataset.pa).innerHTML = `<div class="ans">${p.questions[b.dataset.pa].a}</div>`; });
  $('#mock').onclick = () => {
    let s = (p.minutes || 180) * 60; clearInterval(window.__mt);
    window.__mt = setInterval(() => { s--; const t = $('#tm'); if (!t) return clearInterval(window.__mt); t.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')} left`; if (s <= 0) { clearInterval(window.__mt); toast('Time up — pens down!'); } }, 1000);
    toast('Timer started. Answer on paper, then check the guides.');
  };
}

function paneFiles(m, el) {
  el.innerHTML = `<div class="card src"><p class="mute small">Original files downloaded from Google Classroom (saved in Downloads › Exam Materials). Click to open.</p>
    ${(m.files || []).length ? (location.protocol === 'file:' ? '' : '<p class="tip">Online version: these files are on your laptop (Downloads › Exam Materials) – open the app from index.html on the laptop to click them.</p>') + `<ul>${m.files.map(f => location.protocol === 'file:' ? `<li><a href="${MATERIALS_ROOT}${f.split('/').map(encodeURIComponent).join('/')}" target="_blank">${esc(f.split('/').pop())}</a></li>` : `<li>${esc(f.split('/').pop())}</li>`).join('')}</ul>` : '<p>No files were posted for this module in Classroom.</p>'}</div>`;
}

// ---- MISTAKES ----
function renderMistakes() {
  const list = MODS.filter(m => Object.keys(S.mistakes[m.id] || {}).length);
  view.innerHTML = `<h1>Mistake bank</h1><p class="mute">Questions you answered wrong. Get them right to clear them.</p>` +
    (list.length ? list.map(m => `<div class="card"><b>${esc(m.title)}</b> — ${Object.keys(S.mistakes[m.id]).length} question(s) <button class="btn" style="float:right" data-m="${m.id}">Retry</button></div>`).join('') + '<div id="pane"></div>' : '<div class="card">Nothing here. 🎉</div>');
  view.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const m = byId(b.dataset.m); paneQuiz(m, $('#pane'), Object.keys(S.mistakes[m.id]).map(Number)); $('#pane').scrollIntoView(); });
}

// ---- SEARCH ----
function renderSearch(q) {
  const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const hits = [];
  MODS.forEach(m => {
    (m.notes || []).forEach((n, i) => { const t = strip(n.h + ' ' + n.html); const j = t.search(rx); if (j >= 0) hits.push({ m, where: n.h, link: `m-${m.id}-notes`, snip: t.slice(Math.max(0, j - 70), j + 130) }); });
    (m.terms || []).forEach(([t, d]) => { if (rx.test(t + ' ' + d)) hits.push({ m, where: 'Key term: ' + t, link: `m-${m.id}-cards`, snip: d }); });
  });
  const hl = s => esc(s).replace(new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig'), x => `<mark>${x}</mark>`);
  view.innerHTML = `<h1>Search: “${esc(q)}”</h1><p class="mute">${hits.length} result(s)</p>` + hits.slice(0, 80).map(h => `<div class="card mod" onclick="location.hash='${h.link}'"><div class="small mute">${esc(h.m.title)} › ${esc(h.where)}</div><div>…${hl(h.snip)}…</div></div>`).join('');
}

render();
})();
