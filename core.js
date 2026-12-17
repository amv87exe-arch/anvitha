'use strict';
const A = window.A = {};

A.ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
A.pick = arr => arr[A.ri(0, arr.length - 1)];
A.shuffle = arr => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = A.ri(0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

function h(tag, props, ...kids) {
  const svg = tag.startsWith('svg:');
  const el = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === false || v == null) continue;
    if (k === 'class') svg ? el.setAttribute('class', v) : (el.className = v);
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  }
  for (const c of kids.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(c));
  }
  return el;
}
A.h = h;

// Native append/replaceChildren print "null" and stringify arrays; make them skip empties like h() does.
for (const m of ['append', 'replaceChildren']) {
  const native = Element.prototype[m];
  Element.prototype[m] = function (...kids) { return native.apply(this, kids.flat(Infinity).filter(c => c != null && c !== false)); };
}

/* ---------- saved progress ---------- */
const KEY = 'anvitha-study-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }
A.state = Object.assign({ stars: 0, best: {}, plan: {}, streak: 0, lastDay: '', sound: true, level: 2, log: [], grade: { math: 3, kn: 3, hi: 3 } }, saved);
if (!Array.isArray(A.state.log)) A.state.log = [];
if (!A.state.grade || typeof A.state.grade !== 'object') A.state.grade = { math: 3, kn: 3, hi: 3 };
A.grade = line => (A.state.grade[line] === 4 ? 4 : 3);
A.save = () => { try { localStorage.setItem(KEY, JSON.stringify(A.state)); } catch (e) { /* ignore */ } };

const dayStr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
A.dayStr = dayStr;
A.touchDay = () => {
  const s = A.state, today = dayStr(new Date());
  if (s.lastDay === today) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  s.streak = s.lastDay === dayStr(y) ? s.streak + 1 : 1;
  s.lastDay = today;
};
A.daysTo = () => Math.max(0, Math.ceil((new Date(2027, 3, 1) - new Date()) / 864e5));
A.drawStats = () => {
  const y = new Date(); y.setDate(y.getDate() - 1);
  const alive = A.state.lastDay === dayStr(new Date()) || A.state.lastDay === dayStr(y);
  document.getElementById('stars').textContent = A.state.stars;
  document.getElementById('streak').textContent = alive ? A.state.streak : 0;
  const sb = document.getElementById('soundBtn');
  sb.textContent = A.state.sound ? '🔔' : '🔕';
  sb.setAttribute('aria-pressed', A.state.sound ? 'true' : 'false');
};
A.log = (key, title, score, count) => {
  A.state.log.unshift({ t: Date.now(), key, title, score, count });
  A.state.log.length = Math.min(A.state.log.length, 300);
};

/* ---------- speech + sounds ---------- */
A.voiceFor = lang => {
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices();
  const norm = v => v.lang.replace('_', '-').toLowerCase();
  return vs.find(v => norm(v) === lang.toLowerCase()) || vs.find(v => norm(v).startsWith(lang.slice(0, 2).toLowerCase())) || null;
};
A.speak = (text, lang) => {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = 0.8;
  const v = A.voiceFor(lang);
  if (v) u.voice = v;
  speechSynthesis.speak(u);
};
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};

let actx;
A.tone = (notes, type = 'sine', vol = 0.13) => {
  if (!A.state.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    notes.forEach(([f, at, len = 0.2]) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + at;
      o.frequency.value = f; o.type = type;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g); g.connect(actx.destination);
      o.start(t); o.stop(t + len + 0.02);
    });
  } catch (e) { /* ignore */ }
};
A.beep = ok => ok ? A.tone([[660, 0], [880, 0.1]]) : A.tone([[260, 0, 0.25]], 'triangle', 0.1);
A.chime = () => A.tone([[523, 0, .3], [659, .12, .3], [784, .24, .3], [1047, .38, .5]]);

/* ---------- confetti ---------- */
A.confetti = (n = 120) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = h('canvas', { class: 'confetti', 'aria-hidden': 'true' });
  document.body.append(c);
  const W = c.width = innerWidth, H = c.height = innerHeight, ctx = c.getContext('2d');
  const cols = ['#ff4b5c', '#ffb020', '#1fc58e', '#5b8cff', '#ffffff'];
  const ps = [...Array(n)].map(() => ({ x: W / 2 + A.ri(-80, 80), y: H * 0.35, vx: (Math.random() - .5) * 16, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, a: Math.random() * 6, va: (Math.random() - .5) * .4, c: A.pick(cols) }));
  let f = 0;
  const step = () => {
    ctx.clearRect(0, 0, W, H);
    ps.forEach(p => { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
    if (++f < 150) requestAnimationFrame(step); else c.remove();
  };
  step();
};

/* ---------- number helpers ---------- */
A.numOpts = (ans, spread = 10, min = 0) => {
  const s = new Set([ans]); let g = 0;
  while (s.size < 4 && g++ < 300) {
    const v = ans + A.ri(1, spread) * (Math.random() < 0.5 ? -1 : 1);
    if (v >= min) s.add(v);
  }
  return [...s].map(String);
};
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
A.words = n => {
  if (n >= 1000) return ONES[Math.floor(n / 1000)] + ' thousand' + (n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + A.words(n % 1000) : '');
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + A.words(n % 100) : '');
};
// Indian system as written in ICSE Class 4 books: lakh, thousand, hundred, no "and".
A.wordsIN = n => {
  if (n === 0) return 'zero';
  const two = x => x < 20 ? ONES[x] : TENS[Math.floor(x / 10)] + (x % 10 ? '-' + ONES[x % 10] : '');
  const out = [];
  const cr = Math.floor(n / 1e7), lk = Math.floor(n / 1e5) % 100, th = Math.floor(n / 1000) % 100, hu = Math.floor(n / 100) % 10, rest = n % 100;
  if (cr) out.push(two(cr) + ' crore');
  if (lk) out.push(two(lk) + ' lakh');
  if (th) out.push(two(th) + ' thousand');
  if (hu) out.push(ONES[hu] + ' hundred');
  if (rest) out.push(two(rest));
  return out.join(' ');
};
A.wordsINTL = n => {
  if (n === 0) return 'zero';
  const three = x => { const p = []; if (x >= 100) p.push(ONES[Math.floor(x / 100)] + ' hundred'); const r = x % 100; if (r) p.push(r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? '-' + ONES[r % 10] : '')); return p.join(' '); };
  const out = [], m = Math.floor(n / 1e6), t = Math.floor(n / 1000) % 1000, r = n % 1000;
  if (m) out.push(three(m) + ' million');
  if (t) out.push(three(t) + ' thousand');
  if (r) out.push(three(r));
  return out.join(' ');
};
A.commaIN = n => n.toLocaleString('en-IN');
A.commaINTL = n => n.toLocaleString('en-US');

/* ---------- quiz engine ---------- */
// Accept 1,25,000 / 125 000 for 125000, and the Italian decimal comma 3,5 for 3.5.
A.sameAnswer = (v, a) => {
  if (v === a) return true;
  if (!/^-?\d+(\.\d+)?$/.test(a)) return false;
  const s = v.replace(/\s/g, ''), tries = [s.replace(/,/g, '')];
  if (/^-?\d+,\d{1,2}$/.test(s)) tries.push(s.replace(',', '.'));
  return tries.some(c => /^-?(\d+\.?\d*|\.\d+)$/.test(c) && Number(c) === Number(a));
};
/* q = { prompt, promptHtml?, big?, speak?:{text,lang}, options?:[..] | input:true, answer, explain?, optClass? } */
const PRAISE = ['Super!', 'Shabash!', 'Brilliant!', 'Correct!', 'Well done!', 'Bravissima!', 'Yes!'];
A.runQuiz = (root, cfg) => {
  const { title, key, gen, count = 10, onExit } = cfg;
  let i = 0, score = 0, run = 0, cur, answered = false;
  const marks = [];
  const seen = new Set();
  const box = h('div', { class: 'quiz' });
  root.replaceChildren(box);

  const onKey = e => {
    if (!box.isConnected) return document.removeEventListener('keydown', onKey);
    if (e.target.tagName === 'INPUT') return;
    const opts = [...box.querySelectorAll('.opt')];
    const n = +e.key;
    if (!answered && n >= 1 && n <= opts.length) opts[n - 1].click();
    else if (answered && (e.key === 'Enter' || e.key === ' ')) { const nb = box.querySelector('.next'); if (nb) { e.preventDefault(); nb.click(); } }
  };
  document.addEventListener('keydown', onKey);

  const nextQ = () => {
    if (i >= count) return done();
    let q, g = 0;
    do { q = gen(); g++; } while (seen.has(q.prompt + (q.promptHtml || '')) && g < 30);
    seen.add(q.prompt + (q.promptHtml || ''));
    cur = q; answered = false; draw();
  };

  const route = () => h('ol', { class: 'route', 'aria-label': `Question ${i + 1} of ${count}` },
    [...Array(count)].map((_, k) => h('li', { class: k < marks.length ? (marks[k] ? 'ok' : 'no') : k === i ? 'cur' : '' })));

  const draw = () => {
    const fb = h('div', { class: 'fb', role: 'status' });
    const card = h('div', { class: 'qcard' });
    const routeEl = route();
    const nextBtn = h('button', { class: 'btn next', hidden: true, onclick: () => { i++; nextQ(); } }, i + 1 >= count ? 'Arrive 🏁' : 'Next stop →');
    const check = (val, btn) => {
      if (answered) return;
      const v = String(val).trim();
      if (v === '') return;
      answered = true;
      const ok = A.sameAnswer(v, String(cur.answer));
      marks.push(ok);
      if (ok) { score++; run++; } else run = 0;
      A.beep(ok);
      if (btn) {
        box.querySelectorAll('.opt').forEach(b => {
          b.disabled = true;
          if (b.dataset.v === String(cur.answer)) b.classList.add('right');
        });
        if (!ok) btn.classList.add('wrong');
      }
      card.classList.add(ok ? 'yay' : 'oops');
      fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.replaceChildren(
        h('strong', {}, ok ? `${A.pick(PRAISE)}${run >= 3 ? `  ${run} in a row 🔥` : ''}` : `Not quite. The answer is ${cur.answer}.`),
        cur.explain ? h('span', {}, cur.explain) : null);
      routeEl.replaceWith(route());
      const inp = box.querySelector('.ans'); if (inp) { inp.disabled = true; inp.classList.add(ok ? 'right' : 'wrong'); }
      const cb = box.querySelector('.chk'); if (cb) cb.hidden = true;
      nextBtn.hidden = false; nextBtn.focus();
    };

    let answerArea;
    if (cur.input) {
      const inp = h('input', { class: 'ans', type: 'text', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Your answer' });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(inp.value); });
      answerArea = h('div', { class: 'inrow' }, inp, h('button', { class: 'btn chk', onclick: () => check(inp.value) }, 'Check'));
      setTimeout(() => inp.focus(), 30);
    } else {
      answerArea = h('div', { class: 'opts ' + (cur.optClass || '') },
        A.shuffle(cur.options).map((o, k) => h('button', { class: 'opt', 'data-v': o, onclick: e => check(o, e.currentTarget) }, h('kbd', {}, k + 1), h('span', {}, o))));
    }

    card.replaceChildren(
      cur.promptHtml ? h('div', { class: 'qvis', html: cur.promptHtml }) : null,
      h('div', { class: 'qtext' + (cur.big ? ' big' : '') }, cur.prompt),
      cur.speak ? h('button', { class: 'speak', onclick: () => A.speak(cur.speak.text, cur.speak.lang) }, '🔊 Listen') : null,
      answerArea, fb, h('div', { class: 'nextrow' }, nextBtn));
    box.replaceChildren(
      h('div', { class: 'qhead' },
        h('button', { class: 'link', onclick: onExit }, '← Leave'), h('strong', {}, title), h('span', { class: 'qcount' }, `Stop ${i + 1} of ${count}`)),
      routeEl, card);
    if (cur.speak && cur.autoSpeak) A.speak(cur.speak.text, cur.speak.lang);
  };

  const done = () => {
    const before = A.state.best[key] || 0;
    const now = Math.round((score / count) * 10);
    A.state.stars += score;
    A.state.best[key] = Math.max(before, now);
    A.state.bestT = Object.assign({}, A.state.bestT, { [key]: Date.now() });
    A.log(key, title, score, count);
    A.touchDay(); A.save(); A.drawStats();
    const pct = score / count, unlocked = now >= 8 && before < 8;
    const msg = pct === 1 ? 'A perfect journey. Superstar Anvitha!' : pct >= 0.8 ? 'Excellent! This station is yours.' : pct >= 0.5 ? 'Good ride. One more trip and you will master it.' : 'Every trip makes you stronger. Try again!';
    box.replaceChildren(
      h('div', { class: 'qhead' }, h('button', { class: 'link', onclick: onExit }, '← Leave'), h('strong', {}, title), h('span', {})),
      route(),
      h('div', { class: 'ticket' + (pct >= 0.8 ? ' gold' : '') },
        h('div', { class: 'stub' }, h('small', {}, 'Score'), h('b', {}, score), h('small', {}, `of ${count}`)),
        h('div', { class: 'tmain' },
          h('h2', {}, pct === 1 ? 'Perfect run! 🏆' : pct >= 0.8 ? 'Station reached! 🌟' : pct >= 0.5 ? 'Nearly there 👍' : 'Keep going 💪'),
          h('p', {}, msg), h('p', { class: 'earn' }, `+${score} ⭐ stars`),
          unlocked ? h('div', { class: 'stamp' }, 'Mastered') : null,
          h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => A.runQuiz(root, cfg) }, '🔁 Ride again'),
            h('button', { class: 'btn alt', onclick: onExit }, 'Back to the line')))));
    if (pct >= 0.8) { A.confetti(); A.chime(); }
  };

  nextQ();
};

/* ---------- tracing pad ---------- */
A.lineColor = () => getComputedStyle(document.body).getPropertyValue('--line').trim() || '#5b8cff';
A.tracePad = (text, size = 200) => {
  const c = h('canvas', { class: 'trace', width: 340, height: 340, 'aria-label': `Tracing area for ${text}` });
  const ctx = c.getContext('2d');
  let strokes = 0;
  const reset = () => {
    strokes = 0;
    ctx.clearRect(0, 0, 340, 340);
    ctx.strokeStyle = '#d6deee'; ctx.lineWidth = 1; ctx.setLineDash([6, 6]);
    [[0, 110], [0, 230]].forEach(([, y]) => { ctx.beginPath(); ctx.moveTo(10, y); ctx.lineTo(330, y); ctx.stroke(); });
    ctx.setLineDash([]);
    ctx.fillStyle = '#e3e9f5'; ctx.font = `600 ${size}px 'Baloo Tamma 2','Baloo 2','Nirmala UI','Noto Sans Kannada','Noto Sans Devanagari',sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 170, 180, 320);
  };
  reset();
  let drawing = false;
  const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 340 / r.width, (e.clientY - r.top) * 340 / r.height]; };
  c.addEventListener('pointerdown', e => { drawing = true; strokes++; c.setPointerCapture(e.pointerId); const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = A.lineColor(); });
  c.addEventListener('pointermove', e => { if (!drawing) return; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); });
  const stop = () => { drawing = false; };
  c.addEventListener('pointerup', stop); c.addEventListener('pointercancel', stop);
  return h('div', { class: 'tracewrap' }, c, h('div', { class: 'row' },
    h('button', { class: 'btn alt sm', onclick: reset }, '🧽 Clear'),
    h('button', { class: 'btn sm', onclick: () => { if (strokes) { A.beep(true); A.state.stars += 1; A.save(); A.drawStats(); A.toast('Lovely writing! +1 ⭐'); reset(); } } }, '✅ Done, +1 ⭐')));
};

/* ---------- toast + dialog ---------- */
A.toast = msg => {
  const t = h('div', { class: 'toast', role: 'status' }, msg);
  document.body.append(t);
  setTimeout(() => t.classList.add('out'), 1600);
  setTimeout(() => t.remove(), 2100);
};
A.dialog = (...kids) => {
  const d = document.getElementById('dlg');
  d.replaceChildren(h('button', { class: 'x', 'aria-label': 'Close', onclick: () => d.close() }, '✕'), ...kids);
  d.showModal();
};

/* ---------- router ---------- */
A.routes = {};
const LINES = { math: 'math', worksheet: 'math', daily: 'home', kn: 'kn', hi: 'hi', science: 'science', gk: 'gk', english: 'english', evs: 'evs', more: 'home', parent: 'parent' };
A.render = () => {
  const root = document.getElementById('app');
  const parts = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
  const r = A.routes[parts[0]] || A.routes.home;
  const wsLine = parts[0] === 'worksheet' ? ((A.worksheetLines || []).includes(parts[1]) ? parts[1] : 'math') : null;
  document.body.dataset.line = wsLine || LINES[parts[0]] || 'home';
  root.replaceChildren();
  root.className = '';
  r(root, parts.slice(1));
  window.scrollTo(0, 0);
  document.querySelectorAll('#nav a').forEach(a => {
    const route = wsLine || parts[0] || 'home';
    const on = a.dataset.r === route;
    a.classList.toggle('on', on);
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  });
};
A.progress = ids => {
  const ok = ids.filter(id => (A.state.best[id] || 0) >= 8).length;
  return Math.round((ok / ids.length) * 100);
};
A.status = id => { const b = A.state.best[id]; return b == null ? 'new' : b >= 8 ? 'done' : 'tried'; };
/* Reset one or more lessons back to "Not visited". The reset time is shared so sync cannot bring the old score back. */
A.resetStations = keys => {
  const t = Date.now();
  A.state.reset = Object.assign({}, A.state.reset);
  keys.forEach(k => { delete A.state.best[k]; A.state.reset[k] = t; });
  A.save();
};
A.applyLessonRevisions = revisions => {
  const saved = A.state.lessonRev && typeof A.state.lessonRev === 'object' && !Array.isArray(A.state.lessonRev)
    ? A.state.lessonRev : {};
  const changed = [];
  let updated = false;
  for (const [key, revision] of Object.entries(revisions)) {
    if (!Number.isSafeInteger(revision) || revision < 1) throw new TypeError(`Invalid lesson revision for ${key}`);
    const previous = saved[key];
    if (!Number.isSafeInteger(previous)) {
      saved[key] = revision;
      updated = true;
    } else if (revision > previous) {
      saved[key] = revision;
      changed.push(key);
      updated = true;
    }
  }
  A.state.lessonRev = saved;
  if (changed.length) A.resetStations(changed);
  else if (updated) A.save();
  return changed;
};
A.resetBtn = (keys, name) => {
  keys = [].concat(keys);
  if (!keys.some(k => A.state.best[k] != null)) return null;
  return h('button', {
    class: 'btn sm resetbtn', type: 'button',
    onclick: () => {
      if (!confirm(`Reset “${name}”?\n\nThis lesson goes back to “Not visited” on every synced device. Overall stars and the day streak stay the same.\n\nTo clear both counters, go to Parents → Backup file → Reset all progress.`)) return;
      A.resetStations(keys); A.toast(`↺ ${name} is fresh again`); A.render();
    }
  }, '↺ Reset this lesson');
};
A.levelPicker = onChange => {
  const names = ['Easy', 'Medium', 'Hard'];
  const wrap = h('div', { class: 'lvl', role: 'group', 'aria-label': 'Difficulty' });
  const paint = () => wrap.replaceChildren(...names.map((n, i) => h('button', {
    class: A.state.level === i + 1 ? 'on' : '', 'aria-pressed': A.state.level === i + 1 ? 'true' : 'false',
    onclick: () => { A.state.level = i + 1; A.save(); paint(); onChange && onChange(); }
  }, h('span', { class: 'pips' }, '●'.repeat(i + 1) + '○'.repeat(2 - i)), n)));
  paint();
  return wrap;
};
A.gradeSwitch = (line, note) => {
  const wrap = h('div', { class: 'gradesw', role: 'group', 'aria-label': 'Class' });
  const opts = line === 'kn' ? [[3, 'Beginner', 'Foundation & revision'], [4, 'Class 4', 'Bengaluru class']] : [[3, 'Class 3', 'Bridge now'], [4, 'Class 4', 'From June 2027']];
  wrap.append(...opts.map(([g, n, s]) => h('button', {
    class: A.grade(line) === g ? 'on' : '', 'aria-pressed': A.grade(line) === g ? 'true' : 'false',
    onclick: () => { if (A.grade(line) === g) return; A.state.grade[line] = g; A.save(); A.render(); }
  }, h('b', {}, n), h('small', {}, s))));
  if (note) wrap.append(h('p', { class: 'gnote' }, note));
  return wrap;
};
