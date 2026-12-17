'use strict';
(() => {
  const { h } = A;
  const svg = (tag, props, ...kids) => h('svg:' + tag, props, ...kids);
  A.go = p => { location.hash = '#/' + p; };

  /* ---------- nav ---------- */
  const NAV = [['home', '⌂', 'Map'], ['math', 'M', 'Maths'], ['kn', 'ಕ', 'ಕನ್ನಡ'], ['hi', 'क', 'हिन्दी'], ['parent', '◉', 'Parents']];
  document.getElementById('nav').append(...NAV.map(([r, b, t]) => h('a', { href: `#/${r}`, 'data-r': r, class: 'pill-' + r }, h('i', { 'aria-hidden': 'true' }, b), h('span', {}, t))));
  document.getElementById('soundBtn').addEventListener('click', () => { A.state.sound = !A.state.sound; A.save(); A.drawStats(); });

  /* ---------- full screen (remembered per device; browsers only allow entering it from a tap) ---------- */
  (() => {
    const root = document.documentElement, btn = document.getElementById('fsBtn'), FKEY = 'anvitha-fullscreen';
    const enter = () => root.requestFullscreen || root.webkitRequestFullscreen;
    const leave = () => (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    if (!enter()) return;
    const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
    const go = () => { try { const p = enter().call(root, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => {}); } catch (e) {} };
    const paint = () => {
      const on = isFull();
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.title = on ? 'Leave full screen' : 'Full screen';
      btn.setAttribute('aria-label', btn.title);
    };
    btn.hidden = false;
    btn.addEventListener('click', () => {
      if (isFull()) { localStorage.setItem(FKEY, '0'); leave(); }
      else { localStorage.setItem(FKEY, '1'); go(); }
    });
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, paint));
    if (localStorage.getItem(FKEY) === '1') {
      const resume = e => {
        document.removeEventListener('pointerup', resume, true);
        if (e.target.closest && e.target.closest('#fsBtn')) return;
        if (!isFull()) go();
      };
      document.addEventListener('pointerup', resume, true);
    }
    paint();
  })();

  /* ---------- line data ---------- */
  const LINE = {
    math: { name: 'Maths', bullet: 'M', color: '#ff4b5c' },
    kn: { name: 'Kannada', bullet: 'ಕ', color: '#ffb020' },
    hi: { name: 'Hindi', bullet: 'क', color: '#1fc58e' }
  };
  /* g = 3 or 4 picks a grade; leave it out for the grade chosen on that line */
  const stationsOf = (k, g) => k === 'math'
    ? (g ? (g === 4 ? A.math4Topics || [] : A.mathTopics) : A.mathList()).map(t => ({ key: 'math-' + t.id, title: t.title, short: t.short, href: `#/math/${t.id}`, quiz: `#/math/${t.id}/quiz`, icon: t.icon }))
    : A.langStations(k, g || A.grade(k)).map(s => ({ key: s.key, title: s.title, short: s.short || s.title, local: s.local, href: s.href, quiz: `#/${k}/quiz/${s.quiz}` }));
  const allStations = () => Object.fromEntries(['math', 'kn', 'hi'].flatMap(k => [3, 4].flatMap(g => stationsOf(k, g).map(s => [s.key, { ...s, line: k }]))));
  const nextOf = st => st.find(s => A.status(s.key) !== 'done') || st[st.length - 1];
  const doneToday = s => A.state.log.some(e => e.key === 'daily-' + s && A.dayStr(new Date(e.t)) === A.dayStr(new Date()));

  /* ---------- the transit map ---------- */
  const starPath = (cx, cy, R, r) => Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r : R;
    return `${i ? 'L' : 'M'}${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}`;
  }).join('') + 'Z';
  const engine = (x, y, color, i) => svg('g', { class: 'engine', transform: `translate(${x} ${y}) scale(.95)`, 'aria-hidden': 'true' },
    svg('g', { class: 'bob', style: `animation-delay:${i * -.35}s` },
      [0, 1, 2].map(n => svg('circle', { cx: 6, cy: -24, r: 4 + n, class: 'puff', style: `animation-delay:${n * .5 + i * .2}s` })),
      svg('rect', { x: 2, y: -24, width: 8, height: 10, rx: 2, class: 'chimney' }),
      svg('rect', { x: -22, y: -26, width: 17, height: 19, rx: 4, fill: color, class: 'shell' }),
      svg('rect', { x: -18, y: -22, width: 9, height: 8, rx: 2, class: 'win' }),
      svg('path', { d: 'M-22 -10 H12 Q22 -10 22 -1 V4 H-22 Z', fill: color, class: 'shell' }),
      svg('circle', { cx: 17, cy: -5, r: 2.8, class: 'lamp' }),
      svg('circle', { cx: 13, cy: -2.5, r: 1.4, class: 'cheek' }),
      [-14, -2, 11].map(cx => svg('circle', { cx, cy: 6, r: cx === 11 ? 4.5 : 5.5, class: 'wheel' }))));
  const cloud = (x, y, s, dur, delay) => svg('g', { class: 'cloud', style: `animation-duration:${dur}s;animation-delay:${delay}s` },
    svg('g', { transform: `translate(${x} ${y}) scale(${s})` },
      svg('path', { d: 'M0 20 Q0 4 16 6 Q22 -8 40 -2 Q56 -10 64 6 Q80 6 78 20 Z' })));
  const transitMap = () => {
    const Y = { math: 110, kn: 260, hi: 410 }, X0 = 90, X1 = 1110, A0 = 250, A1 = 950;
    const g = svg('g');
    const path = k => k === 'kn' ? `M${X0} 260 H${X1}` : `M${X0} 260 L${X0 + 150} ${Y[k]} H${X1 - 150} L${X1} 260`;
    /* night sky: stars, a moon and drifting clouds */
    const sky = svg('g', { class: 'sky', 'aria-hidden': 'true' });
    let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 70; i++) {
      const x = rnd() * 1200, y = -125 + rnd() * 590, r = .7 + rnd() * 1.6;
      sky.append(svg('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(1), class: 'twinkle', style: `animation-delay:${(rnd() * 5).toFixed(2)}s;animation-duration:${(2.5 + rnd() * 3).toFixed(2)}s` }));
    }
    [[150, -95, 7], [1040, 40, 6], [470, 470 - 10, 5], [760, -110, 5]].forEach(([x, y, r], i) =>
      sky.append(svg('path', { d: starPath(x, y, r, r * .4), class: 'sparkle', style: `animation-delay:${i * .9}s` })));
    sky.append(svg('g', { class: 'moon' }, svg('circle', { cx: 1150, cy: -88, r: 26, class: 'glow' }), svg('circle', { cx: 1150, cy: -88, r: 19 }), svg('circle', { cx: 1160, cy: -95, r: 16, class: 'bite' })));
    sky.append(cloud(-120, -110, 1, 70, -10), cloud(-120, -40, .75, 95, -60), cloud(-120, 175, .6, 120, -30));
    g.append(sky);

    /* how far Anvitha has flown: share of this grade's stations that are mastered */
    const all = ['math', 'kn', 'hi'].flatMap(k => stationsOf(k)), lit = all.filter(s => A.status(s.key) === 'done').length, frac = all.length ? lit / all.length : 0;
    const P = [[X0, 226], [X0, -150], [X1, -150], [X1, 226]];
    const bez = (t, p = P) => { const u = 1 - t; return [0, 1].map(j => u * u * u * p[0][j] + 3 * u * u * t * p[1][j] + 3 * u * t * t * p[2][j] + t * t * t * p[3][j]); };
    const tPlane = .05 + frac * .9;
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const p01 = lerp(P[0], P[1], tPlane), p12 = lerp(P[1], P[2], tPlane), p012 = lerp(p01, p12, tPlane), done3 = bez(tPlane);
    const flown = `M${P[0]} C${p01} ${p012} ${done3}`;
    const ahead = bez(Math.min(1, tPlane + .01)), ang = Math.atan2(ahead[1] - done3[1], ahead[0] - done3[0]) * 180 / Math.PI;
    g.append(svg('path', { d: `M${P[0]} C${P[1]} ${P[2]} ${P[3]}`, class: 'flight' }), svg('path', { d: flown, class: 'flown' }));

    const here = [];
    for (const k of ['hi', 'kn', 'math']) {
      const L = LINE[k], st = stationsOf(k), y = Y[k], nx = nextOf(st);
      g.append(svg('path', { d: path(k), class: 'track', stroke: L.color }), svg('path', { d: path(k), class: 'rail' }));
      g.append(svg('g', { class: 'lbullet', transform: `translate(${A0 - 40} ${y})` }, svg('circle', { r: 19, fill: L.color }), svg('text', { y: 7, 'text-anchor': 'middle' }, L.bullet)));
      const first = A0 + 20, step = (A1 - first) / Math.max(1, st.length - 1);
      st.forEach((s, i) => {
        const x = first + i * step, status = A.status(s.key), up = i % 2 === 0;
        g.append(svg('a', { href: s.href, class: 'stn ' + status, 'aria-label': `${L.name}: ${s.title}, ${status === 'done' ? 'mastered' : status === 'tried' ? 'practising' : 'not visited'}` },
          svg('title', {}, s.title),
          svg('circle', { cx: x, cy: y, r: 22, class: 'hit' }),
          status === 'done'
            ? svg('path', { d: starPath(x, y, 15, 7), class: 'gold', style: `animation-delay:${(i * .37) % 3}s` })
            : svg('circle', { cx: x, cy: y, r: 10, class: 'ring', stroke: L.color }),
          status === 'tried' ? svg('path', { d: `M${x} ${y - 6} A6 6 0 0 0 ${x} ${y + 6} Z`, fill: L.color }) : null,
          svg('text', { x, y: up ? y - 24 : y + 35, 'text-anchor': 'middle', class: 'lbl' }, s.short)));
        if (s === nx) here.push([x, y, L.color, k]);
      });
    }
    here.forEach(([x, y, c], i) => g.append(
      svg('g', { class: 'here', 'aria-hidden': 'true' }, svg('circle', { cx: x, cy: y, r: 24, stroke: c, class: 'pulse' })),
      engine(x, y + 3, c, i)));

    const term = (x, name, sub, emoji, ex) => svg('g', { class: 'term' },
      svg('circle', { cx: x, cy: 260, r: 30 }), svg('circle', { cx: x, cy: 260, r: 14, class: 'core' }),
      svg('text', { x: ex, y: 222, 'text-anchor': 'middle', class: 'temoji' }, emoji),
      svg('text', { x, y: 318, 'text-anchor': 'middle', class: 'tname' }, name), svg('text', { x, y: 340, 'text-anchor': 'middle', class: 'tsub' }, sub));
    g.append(term(X0, 'Forlì', 'since 2023', '🍕', X0 - 52), term(X1, 'Bengaluru', 'home · April 2027', '🐘', X1 + 52));

    /* the plane, with Anvitha as the pilot */
    const pid = 'pilot' + Math.random().toString(36).slice(2, 7);
    g.append(svg('defs', {}, svg('clipPath', { id: pid }, svg('circle', { cx: 0, cy: 0, r: 19 }))),
      svg('g', { class: 'plane', transform: `translate(${done3[0].toFixed(1)} ${done3[1].toFixed(1)})`, 'aria-hidden': 'true' },
        svg('g', { class: 'hover' },
          svg('g', { transform: `rotate(${ang.toFixed(1)})` },
            svg('path', { d: 'M-24 -2 Q-6 -7 18 -4 Q28 0 18 4 Q-6 7 -24 2 Z', class: 'body' }),
            svg('path', { d: 'M-2 -3 L-14 -22 L-6 -22 L10 -3 Z M-2 3 L-14 22 L-6 22 L10 3 Z', class: 'wing' }),
            svg('path', { d: 'M-22 -2 L-30 -12 L-25 -12 L-16 -2 Z', class: 'wing' }),
            svg('circle', { cx: 12, cy: 0, r: 2.2, class: 'cock' })),
          svg('g', { transform: 'translate(0 -40)' },
            svg('circle', { r: 23, class: 'halo' }),
            svg('image', { href: 'assets/anvitha.jpg', x: -19, y: -19, width: 38, height: 38, 'clip-path': `url(#${pid})`, preserveAspectRatio: 'xMidYMid slice' })))));

    const map = svg('svg', { viewBox: '0 -135 1200 605', class: 'tmap', role: 'group', 'aria-label': `Line map of every station from Forlì to Bengaluru. Anvitha has flown ${Math.round(frac * 100)}% of the way.` }, g);
    const wrap = h('div', { class: 'mapscroll' }, map);
    requestAnimationFrame(() => { const f = here.find(x => x[3] === 'math'); if (f && wrap.scrollWidth > wrap.clientWidth) wrap.scrollLeft = Math.max(0, f[0] / 1200 * wrap.scrollWidth - wrap.clientWidth / 2); });
    wrap.flight = Math.round(frac * 100);
    return wrap;
  };

  /* ---------- home ---------- */
  A.routes.home = root => {
    const hr = new Date().getHours(), days = A.daysTo();
    const lines = ['math', 'kn', 'hi'].map(k => {
      const st = stationsOf(k), nx = nextOf(st), lit = st.filter(s => A.status(s.key) === 'done').length;
      return h('article', { class: 'board ' + k },
        h('header', {}, h('span', { class: 'linebullet sm', 'aria-hidden': 'true' }, LINE[k].bullet), h('b', {}, `${LINE[k].name} line`), h('small', {}, `${lit} of ${st.length} lit`)),
        h('div', { class: 'meter' }, h('i', { style: `width:${lit / st.length * 100}%` })),
        h('p', { class: 'nextname' }, h('small', {}, 'Next stop'), h('strong', {}, nx.title), nx.local ? h('span', { class: 'local' }, nx.local) : null),
        h('div', { class: 'row' }, h('a', { class: 'btn sm', href: nx.href }, 'Learn'), h('a', { class: 'btn alt sm', href: nx.quiz }, 'Quiz ▶'), h('a', { class: 'link', href: `#/${k}` }, 'Whole line →')));
    });
    const game = (href, em, t, s) => h('a', { class: 'gamelink', href }, h('span', {}, em), h('b', {}, t), h('small', {}, s));
    const map = transitMap();
    root.append(
      h('section', { class: 'hello' },
        h('div', { class: 'hello-copy' }, h('h1', {}, `${hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening'}, Anvitha`),
          h('p', { class: 'lead' }, 'Three lines go home to Bengaluru. Every quiz you pass lights a station. Which one shall we ride today?')),
        h('img', { class: 'hello-photo', src: 'assets/anvitha.jpg', alt: 'Anvitha', width: '128', height: '128', decoding: 'async' }),
        h('div', { class: 'countdown', role: 'img', 'aria-label': `${days} days until April 2027` }, h('b', {}, days), h('span', {}, 'days to', h('br'), 'Bengaluru'))),
      h('section', { class: 'mapboard' }, map,
        h('ul', { class: 'legend' },
          h('li', {}, h('i', { class: 'k new' }), 'Not visited'), h('li', {}, h('i', { class: 'k tried' }), 'Practising'),
          h('li', {}, h('i', { class: 'k done' }, '★'), 'Mastered (8+ out of 10)'), h('li', {}, h('i', { class: 'k train' }, '🚂'), 'Next stop'),
          h('li', { class: 'flightnote' }, h('i', { class: 'k train' }, '✈️'), `Anvitha has flown ${map.flight}% of the way home`),
          h('li', { class: 'hint' }, 'Tap any station to go there'))),
      h('section', { class: 'boards' }, lines),
      h('section', { class: 'twocol' },
        h('div', { class: 'panel' }, h('h2', {}, '⚡ Today’s 5-minute tickets'), h('p', { class: 'sub' }, 'Five quick questions per line. Do one a day to keep the 🔥 streak.'),
          h('div', { class: 'tickets' }, ['math', 'kn', 'hi'].map(k => h('a', { class: 'tstub ' + k + (doneToday(k) ? ' used' : ''), href: `#/daily/${k}` },
            h('span', { class: 'linebullet sm', 'aria-hidden': 'true' }, LINE[k].bullet), h('b', {}, LINE[k].name), h('small', {}, doneToday(k) ? 'Done today ✓' : '5 questions'))))),
        h('div', { class: 'panel' }, h('h2', {}, '🎮 Play'),
          h('div', { class: 'games' },
            game('#/math/express', '🚂', 'Tables Express', 'Maths · 60-second race'),
            game('#/math/hop', '🐸', 'Number-line hop', 'Maths · add and take away'),
            game('#/kn/match', '🃏', 'Memory match', 'ಕನ್ನಡ · picture and word'),
            game('#/hi/build', '🧱', 'Word builder', 'हिन्दी · letter tiles')))));
  };

  A.routes.daily = (root, p) => {
    const s = ['math', 'kn', 'hi'].includes(p[0]) ? p[0] : 'math';
    const gen = s === 'math' ? A.mathGen : A.langMixed(s);
    document.body.dataset.line = s;
    A.runQuiz(root, { title: `⚡ Daily ticket · ${LINE[s].name}`, key: 'daily-' + s, count: 5, gen, onExit: () => A.go('home') });
  };

  /* ================= PARENT CONTROL ROOM ================= */
  const START = new Date(2026, 11, 14);
  const PLAN = [
    ['Numbers to 999 revision · tables ×2, ×5, ×10', 'Vowels ಅ–ಔ (13 ಸ್ವರಗಳು): hear, say, trace', 'स्वर अ–औ: hear, say, trace'],
    ['Numbers to 9999 · place value, expanded form', 'ಕ-ವರ್ಗ, ಚ-ವರ್ಗ · first-sound pictures', 'क-वर्ग, च-वर्ग · क से कबूतर'],
    ['Compare & order, rounding · Roman numerals', 'ಟ, ತ, ಪ-ವರ್ಗ · ಯ ರ ಲ ವ ಶ ಷ ಸ ಹ ಳ', 'ट, त, प-वर्ग · य–ह · क्ष त्र ज्ञ श्र'],
    ['Add & subtract up to 4 digits (carry, borrow)', 'ಕಾಗುಣಿತ: ಾ ಿ ೀ ು ೂ', 'मात्रा: ा ि ी ु ू ृ'],
    ['Missing numbers · story sums (+ −)', 'ಕಾಗುಣಿತ: ೆ ೇ ೈ ೊ ೋ ೌ ಂ ಃ', 'मात्रा: े ै ो ौ · ं and ँ'],
    ['Tables ×3, ×4, ×6 · properties of ×', 'ಒತ್ತಕ್ಷರ: ಅಮ್ಮ, ಹಕ್ಕಿ, ಅಜ್ಜ', 'संयुक्त अक्षर: बच्चा, बस्ता · र forms'],
    ['Tables ×7–×9 · 2/3-digit × 1-digit, 2×2-digit', 'Picture words: family, home, vegetables', 'Picture words: kitchen, clothes, weather'],
    ['Division: facts, remainders, 2-digit ÷ 1-digit', 'Action words: ಓದು, ಬರೆ, ಆಡು', 'पर्यायवाची: पानी = जल'],
    ['Fractions: ½ ⅓ ¼, fraction of a group, compare', 'Numbers ೧–೫೦ and their names', 'गिनती १–५० · एक to पचास'],
    ['Geometry: lines, shapes, circle, symmetry, perimeter', 'Opposites · one → many (ಗಳು, ಉಗಳು)', 'विलोम शब्द · वचन'],
    ['Time: clock to the minute, a.m./p.m., time taken', 'ಅವನು, ಅವಳು, ಅದು · gender', 'लिंग: शेर → शेरनी'],
    ['Calendar · money: ₹ and paise, bills', 'Days, months, ನಿನ್ನೆ-ಇಂದು-ನಾಳೆ, festivals', 'शब्द-भेद: संज्ञा, सर्वनाम, क्रिया, विशेषण'],
    ['Measurement: units, conversions, m and cm', 'Sentences: fill the gap, read aloud', 'वाक्य: रहा, रही, रहे'],
    ['Data: tally marks & pictographs · patterns', 'Read a story (2 passages) and answer', 'अपठित गद्यांश (2 passages)'],
    ['Word problems (all four operations) + worksheets', 'Read the other 2 passages · write about a picture', 'The other 2 passages · चित्र वर्णन'],
    ['Mock test & weak stations', 'Revision of weak stations', 'Revision of weak stations']
  ];

  /* [chapter, what it covers, site station keys, how to teach] */
  const SYL = {
    math: [
      ['Numbers up to 9999', 'Place value (Th H T O), expanded form, number names, compare & order, 1/10/100/1000 more or less, even & odd, rounding to 10 and 100, ordinals', ['math-numbers'], 'Use the block builder: let her add a 10th block and watch it swap places. Read numbers aloud the Indian way: "four thousand three hundred twenty-one".'],
      ['Roman numerals', 'I, V, X, L; add and subtract rules; up to 39 or 50', ['math-roman'], 'Point them out on clocks and old buildings. The rule: a smaller letter before a bigger one means subtract.'],
      ['Addition', 'Up to 4-digit addition with carrying (sum within 9999), missing addends, story sums', ['math-addsub', 'math-word'], 'Insist on writing digits in the right columns. Indian books show the carry digit above the column.'],
      ['Subtraction', 'Up to 4-digit subtraction with borrowing, checking by adding back, "how many more"', ['math-addsub', 'math-word'], 'Borrowing across zeros (e.g. 4002 − 1357) is the usual sticking point. Do 3 of these on paper.'],
      ['Multiplication', 'Tables 2 to 10, properties (×0, ×1, order), ×10 and ×100, 2/3-digit × 1-digit, 2-digit × 2-digit', ['math-mult'], 'Tables must be automatic by April. Five minutes of Tables Express a day is enough.'],
      ['Division', 'Division facts from tables, ÷1, ÷ itself, 0 ÷ n, remainders, 2-digit ÷ 1-digit, checking by multiplying', ['math-div'], 'The Italian division layout is different (divisor on the right). Teach the layout in her new school’s book.'],
      ['Fractions', 'Half, one-third, one-quarter, numerator & denominator, fraction of a collection, comparing like and unit fractions', ['math-frac'], 'Cut a roti or a pizza! Then ask "what is ¼ of 12 sweets?" with real objects.'],
      ['Money', 'Rupees and paise (₹1 = 100 paise), converting, adding/subtracting money, bills, change', ['math-money'], 'Play shop with Indian prices. Paise are rare in real life now but still appear in textbooks.'],
      ['Measurement', 'Length (cm, m, km), weight (g, kg), capacity (mL, L), converting, mixed units like 2 m 35 cm', ['math-measure'], 'Same metric units as Italy, so this is quick. Focus on conversions and word problems.'],
      ['Time & calendar', 'Clock to the minute, a.m./p.m., time taken, hours/minutes/days/weeks, days and months, reading a calendar', ['math-time'], 'Italy uses the 24-hour clock a lot (15:30). Practise saying it as 3:30 p.m.'],
      ['Geometry', 'Point, line, ray, line segment; 2D shapes, sides & corners; circle (centre, radius, diameter); symmetry; perimeter; solids (faces, edges, corners)', ['math-shape'], 'Go on a shape hunt at home: cube (dice), cylinder (glass), cone, sphere. Measure a book with a ruler to find its perimeter.'],
      ['Patterns', 'Shape and number patterns, skip counting', ['math-shape'], 'Ask her to invent a pattern and explain its rule.'],
      ['Data handling', 'Tally marks, reading pictographs and tally tables, comparing and totals', ['math-data'], 'Make a tally of the family’s favourite fruit, then draw a pictograph together.'],
      ['Mental maths & word problems', 'Choosing the operation from clue words; remainder and "how many more" problems', ['math-word', 'math-mixed'], 'Have her underline the clue words (altogether, left, each, share) before solving.']
    ],
    kn: [
      ['ಸ್ವರಗಳು · Vowels', 'ಅ to ಔ, with ಅಂ ಅಃ (yogavahas)', ['kn-listen'], 'She already speaks Kannada. Say a word she knows and ask which vowel it starts with.'],
      ['ವ್ಯಂಜನಗಳು · Consonants', 'ಕ-ವರ್ಗ to ಪ-ವರ್ಗ, then ಯ ರ ಲ ವ ಶ ಷ ಸ ಹ ಳ', ['kn-listen', 'kn-start'], 'Learn one varga (row of 5) at a time. Trace on screen, then copy 5 times in a notebook.'],
      ['ಕಾಗುಣಿತ · Kagunita', 'Consonant + vowel sign: ಕ ಕಾ ಕಿ ಕೀ ಕು ಕೂ…', ['kn-matra'], 'Recite the kagunita chart like a song. Indian children learn it by chanting.'],
      ['ಒತ್ತಕ್ಷರಗಳು · Joined letters', 'Ottakshara: ಕ್ಕ, ಜ್ಜ, ಮ್ಮ, ದ್ರ…', ['kn-ottu'], 'Teach after kagunita feels easy. Start with doubled letters in words she knows: ಅಮ್ಮ, ಅಪ್ಪ, ಅಕ್ಕ.'],
      ['ಪದಗಳು · Vocabulary', 'Family, home, vegetables, animals, school, vehicles', ['kn-picword'], 'Label things at home with sticky notes in Kannada.'],
      ['ಕ್ರಿಯಾಪದಗಳು · Action words', 'ಓದು, ಬರೆ, ಆಡು, ಹಾಡು, ತಿನ್ನು…', ['kn-verbs'], 'Play "Simon says" in Kannada: ಕುಳಿತುಕೊ, ಎದ್ದೇಳು, ಓಡು.'],
      ['ಅಂಕಿಗಳು · Numbers', 'Kannada digits ೦–೯ and number names to 50', ['kn-digits'], 'Kannada digits appear on some buses and signboards in Bengaluru. Make it a spotting game.'],
      ['ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳು · Opposites', 'ದೊಡ್ಡ–ಚಿಕ್ಕ and other pairs', ['kn-opposite'], 'Act them out: big and small, up and down.'],
      ['ಏಕವಚನ–ಬಹುವಚನ · Plurals', 'Adding ಗಳು / ಉಗಳು / ರು', ['kn-plural'], 'Count things aloud: ಒಂದು ಮರ, ಎರಡು ಮರಗಳು.'],
      ['ಲಿಂಗ · Gender', 'ಅವನು, ಅವಳು, ಅದು', ['kn-gender'], 'Point at family members and pets: ಅವನು ಅಪ್ಪ, ಅವಳು ಅಮ್ಮ, ಅದು ಬೆಕ್ಕು.'],
      ['ದಿನಗಳು, ತಿಂಗಳುಗಳು · Days & months', 'Days of the week, months, ನಿನ್ನೆ-ಇಂದು-ನಾಳೆ, festivals', ['kn-days'], 'Say the day in Kannada every morning at breakfast.'],
      ['ವಾಕ್ಯಗಳು · Sentences', 'Reading and completing short sentences', ['kn-sentence'], 'Read each sentence 3 times: you read, she reads with you, she reads alone.'],
      ['ಓದಿ ಉತ್ತರಿಸಿ · Reading', 'Short passages with questions', ['kn-read'], 'Let her read aloud first, then answer the questions out loud before tapping.'],
      ['ಪದ್ಯಗಳು · Rhymes', 'Short Kannada rhymes and songs', [], 'Find Kannada children’s rhymes online and sing along.'],
      ['ಚಿತ್ರ ನೋಡಿ ಬರೆಯಿರಿ · Picture writing', 'Write 3–4 sentences about a picture', [], 'Start out loud: she describes the picture in Kannada, you write it, she copies it.']
    ],
    hi: [
      ['वर्णमाला: स्वर · Vowels', 'अ to औ, with अं अः', ['hi-listen'], 'She knows spoken Hindi. Say words she knows and find their first letter.'],
      ['वर्णमाला: व्यंजन · Consonants', 'क-वर्ग to प-वर्ग, य र ल व, श ष स ह, क्ष त्र ज्ञ श्र', ['hi-listen', 'hi-start'], 'Use a 4-line notebook and draw the शिरोरेखा (top line) last.'],
      ['मात्राएँ · Vowel signs', 'ा ि ी ु ू ृ े ै ो ौ', ['hi-matra'], 'The ि matra is written BEFORE the letter but said after it. Expect this mix-up.'],
      ['अनुस्वार, अनुनासिक · Bindu', 'ं (अंगूर) and ँ (चाँद)', ['hi-bindu'], 'Say the words with a hand on the nose: ँ makes the sound go through the nose.'],
      ['संयुक्त अक्षर · Joined letters', 'Half letters (बच्चा, बस्ता) and the forms of र (प्र, र्म, ट्र)', ['hi-joined'], 'Teach once all matras are easy. Show how the half letter loses its standing line.'],
      ['शब्द भंडार · Vocabulary', 'Kitchen, clothes, weather, birds, helpers', ['hi-picword'], 'Play "I spy" in Hindi: मैं एक लाल चीज़ देख रही हूँ…'],
      ['पर्यायवाची · Synonyms', 'पानी–जल, सूरज–सूर्य…', ['hi-synonym'], 'Do 3 pairs a week once reading is fluent.'],
      ['गिनती · Numbers', 'Hindi digits ०–९ and number words to 50', ['hi-digits'], 'Hindi number words 11–100 are irregular. Learn 10 a week by chanting.'],
      ['विलोम शब्द · Opposites', 'दिन–रात, आना–जाना…', ['hi-opposite'], 'Say one word, she shouts the opposite.'],
      ['वचन · Singular/plural', 'लड़का–लड़के, किताब–किताबें', ['hi-plural'], 'Point at one thing, then many, and say both forms.'],
      ['लिंग · Gender', 'पुल्लिंग / स्त्रीलिंग: शेर–शेरनी, is किताब masculine or feminine?', ['hi-gender'], 'She hears the right gender from family. Ask: is it अच्छा or अच्छी?'],
      ['संज्ञा, सर्वनाम, क्रिया, विशेषण', 'Naming, pronoun, action and describing words', ['hi-parts'], 'Use sentences she already says. Colour nouns and verbs differently in a written sentence.'],
      ['वाक्य · Sentences', 'रहा / रही / रहे and other gaps', ['hi-sentence'], 'Read aloud together daily. Ask one question about each sentence.'],
      ['अपठित गद्यांश · Unseen passage', 'Read a short passage and answer questions', ['hi-read'], 'Let her read aloud first and find the answer line with her finger.'],
      ['चित्र वर्णन · Picture description', 'Write 3–5 sentences about a picture', [], 'She speaks first, then writes. Spelling can be fixed later.']
    ]
  };

  /* ICSE Class 4: what her Bengaluru class studies from June 2027 */
  const SYL4 = {
    math: [
      ['Large numbers', '5- and 6-digit numbers, lakhs, Indian and international place value and commas, number names, compare and order, rounding to 10/100/1000', ['math-c4-numbers'], 'Write her phone-style numbers both ways: 4,25,086 (India) and 425,086 (international). Italy’s 425.086 is the same number again.'],
      ['Roman numerals', 'I to C (1–100), rules of repeating, adding and subtracting', ['math-c4-numbers'], 'Spot them on clock faces, book chapters and movie credits.'],
      ['Addition & subtraction', 'Up to 6 digits, borrowing across zeros, estimating to the nearest 10/100/1000, missing numbers, word problems', ['math-c4-addsub'], 'Ask her to estimate first, then calculate, then check the answer is close.'],
      ['Multiplication', '× 10/100/1000, 4-digit × 1-digit, 2- and 3-digit × 2-digit, properties, unitary method', ['math-c4-mult'], 'Lattice or column method both work. Indian books show the 0 placeholder in the second row.'],
      ['Division', 'Long division: 4-digit ÷ 1-digit, ÷ 2-digit, quotient and remainder, checking (Q × D + R), ÷ 10/100/1000', ['math-c4-div'], 'The Indian layout puts the divisor on the left with a bracket. Use the step-by-step widget, then do 2 on paper daily.'],
      ['Factors & multiples', 'Factors, multiples, prime and composite, divisibility rules for 2, 3, 5, 9, 10, simple HCF and LCM', ['math-c4-factors'], 'Make factor rainbows: pair factors joined by arcs.'],
      ['Fractions', 'Equivalent fractions, simplest form, like fractions + and −, compare, mixed and improper fractions, fraction of a number', ['math-c4-frac'], 'Fold paper strips into halves, quarters and eighths to see equivalents.'],
      ['Decimals', 'Tenths and hundredths, place value, compare, add and subtract, money and length as decimals', ['math-c4-dec'], 'Italy writes 3,5 and India writes 3.5. Expect her to use a comma at first.'],
      ['Measurement & money', 'km–m, m–cm, kg–g, L–mL conversions, mixed units, bills and money sums', ['math-c4-measure'], 'Read food labels and shop bills together. Same metric units as Italy.'],
      ['Time & calendar', '24-hour clock, a.m./p.m. conversion, time taken, hours/minutes/seconds, leap years, calendar sums', ['math-c4-time'], 'Railway timetables use the 24-hour clock, which she already knows from Italy.'],
      ['Geometry', 'Angles (acute, right, obtuse, straight), circle parts (centre, radius, diameter, chord), polygons, symmetry, nets', ['math-c4-geo'], 'Use a set square or a folded paper corner as a right-angle tester.'],
      ['Perimeter & area', 'Perimeter of rectangles, squares and polygons; area by counting squares and by length × breadth; fencing and tiling problems', ['math-c4-area'], 'Measure a room or a table and find its perimeter and area.'],
      ['Data handling', 'Reading and drawing bar graphs with a scale, most/least, totals, differences', ['math-c4-data'], 'Collect data (family heights, rainy days) and draw a bar graph on squared paper.'],
      ['Revision test', 'Mixed questions from every chapter', ['math-c4-mixed'], 'One mixed test a week shows which chapters need another look.']
    ],
    hi: [
      ['संज्ञा के भेद · Kinds of nouns', 'व्यक्तिवाचक, जातिवाचक, भाववाचक; making भाववाचक संज्ञा (मीठा → मिठास)', ['hi-c4sangya'], 'Ask her to name one person, one kind of thing and one feeling in each sentence she reads.'],
      ['सर्वनाम · Pronouns', 'मैं, तुम, आप, वह, हम, वे; मेरा, तुम्हारा, उसका; matching the verb (हूँ, हो, है, हैं)', ['hi-c4sarv'], 'Practise आप with elders: it is what she will use with teachers.'],
      ['विशेषण · Adjectives', 'Finding विशेषण and विशेष्य; making adjectives (भूख → भूखा, दया → दयालु)', ['hi-c4vish'], 'Describe a fruit together with three विशेषण: लाल, मीठा, रसीला.'],
      ['काल · Tenses', 'भूतकाल, वर्तमान काल, भविष्यत् काल; changing a sentence from one tense to another', ['hi-c4kaal'], 'At dinner: what did you do (भूत), what are you doing (वर्तमान), what will you do tomorrow (भविष्यत्)?'],
      ['अनेक शब्दों के लिए एक शब्द', 'One word for a phrase: किसान, दर्ज़ी, पुस्तकालय, निडर…', ['hi-c4ek'], 'Make it a guessing game: you say the phrase, she says the word.'],
      ['मुहावरे · Idioms', '15 common idioms with meaning and use in a sentence', ['hi-c4muh'], 'One idiom a day, used in a sentence about her own day.'],
      ['पर्यायवाची · Synonyms', 'Two synonyms each for आग, नदी, पहाड़, राजा, कमल…', ['hi-c4syn'], 'Learn in pairs and write them in a word notebook.'],
      ['विलोम शब्द · Opposites', 'आशा–निराशा, लाभ–हानि; prefixes अ-, अन-, नि-, वि-', ['hi-c4opp'], 'Notice how many opposites just add a prefix.'],
      ['शुद्ध वर्तनी · Spelling', 'Common mistakes: इ / ई, उ / ऊ, joined letters, र्', ['hi-c4spell'], 'Weekly 10-word dictation, as in Indian schools.'],
      ['विराम चिह्न · Punctuation', '। ? ! , “ ” - and where they go', ['hi-c4viram'], 'Read a passage aloud, pausing at every mark.'],
      ['गिनती 51–100 · Numbers', 'Number names इक्यावन to सौ, Hindi numerals', ['hi-c4num'], 'Ten new numbers a week. The 9s (उनसठ, उनहत्तर…) mean one less than the next ten.'],
      ['अपठित गद्यांश · Unseen passage', 'Longer passages with factual and grammar questions', ['hi-c4read'], 'She underlines the line where each answer is found.'],
      ['पत्र और अनुच्छेद लेखन · Letter & paragraph', 'Informal letter to a friend; paragraph of 6–8 lines on a familiar topic', [], 'Write a short letter to an Italian friend in Hindi about the move.'],
      ['चित्र वर्णन · Picture description', '5–6 sentences about a picture', [], 'She speaks first, then writes; check matras afterwards.']
    ],
    kn: [
      ['ಪದಗಳ ವಿಧಗಳು · Kinds of words', 'Identify ನಾಮಪದ, ಸರ್ವನಾಮ, ಕ್ರಿಯಾಪದ and ವಿಶೇಷಣ in simple sentences', ['kn-c4knparts'], 'Ask her to find one example of each kind in a short story.'],
      ['ಕಾಲಗಳು · Tenses', 'Recognise familiar present, past and future forms', ['kn-c4knkaal'], 'Say what she did yesterday, does today and will do tomorrow.'],
      ['ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ · Word endings', 'Use common endings such as ಗೆ, ಅಲ್ಲಿ, ಇಂದ and ಜೊತೆ in context', ['kn-c4knvibhakti'], 'Build examples from places and objects around the house; confirm terms with her textbook.'],
      ['ಸಮಾನಾರ್ಥಕ ಪದಗಳು · Synonyms', 'Expand vocabulary with familiar same-meaning words', ['kn-c4knsyn'], 'Keep a small word notebook and add a pair each day.'],
      ['ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳು · Opposites', 'Choose accurate opposites, including abstract words', ['kn-c4knopp'], 'Use oral examples first, then write each pair in a sentence.'],
      ['ಪದ ಸಂಪತ್ತು · Vocabulary', 'School, community, environment, seasons and useful reading words', ['kn-c4knwords'], 'Label new words with their meanings and use them in a spoken sentence.'],
      ['ಶುದ್ಧ ಬರವಣಿಗೆ · Spelling', 'Commonly confused spellings and joined consonants', ['kn-c4knspell'], 'Read, cover, spell aloud and write each word in a notebook.'],
      ['ಸಂಖ್ಯೆಗಳು · Numbers 50–100', 'Kannada number names up to 100', ['kn-c4knnumbers'], 'Practise number names in small groups; the school book may use a different sequence.'],
      ['ವಾಕ್ಯ ರಚನೆ · Sentences', 'Complete sentences using context and grammar', ['kn-c4knsentences'], 'Ask her to explain why the chosen word fits.'],
      ['ಓದಿ ಉತ್ತರಿಸಿ · Reading', 'Original passages with factual comprehension questions', ['kn-c4knread'], 'Ask her to point to the sentence that supports each answer.'],
      ['ಅನುಚ್ಛೇದ ಬರವಣಿಗೆ · Paragraph writing', 'Plan and write 5–6 sentences on a familiar topic', ['kn-c4knwriting'], 'Let her tell the ideas first, then write and review spelling together.'],
      ['ಕವಿತೆ · Poetry & expression', 'Read a short original verse and discuss images and meaning', ['kn-c4knpoem'], 'Read aloud together, then invite her to add a line of her own.']
    ]
  };

  const statusOf = keys => {
    if (!keys.length) return ['offline', 'Teach offline'];
    const s = keys.map(A.status);
    if (s.every(x => x === 'done')) return ['done', 'Mastered'];
    if (s.some(x => x !== 'new')) return ['tried', 'In progress'];
    return ['new', 'Not started'];
  };
  const fmtWhen = t => {
    const d = new Date(t), y = new Date(); y.setDate(y.getDate() - 1);
    const tm = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), ds = A.dayStr(d);
    return ds === A.dayStr(new Date()) ? `Today ${tm}` : ds === A.dayStr(y) ? `Yesterday ${tm}` : `${d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })} ${tm}`;
  };
  const lineOfKey = k => /^(math|game-|daily-math)/.test(k) ? 'math' : /^(kn|daily-kn)/.test(k) ? 'kn' : 'hi';

  A.routes.parent = root => {
    const ST = allStations();
    const week = Math.floor((new Date() - START) / (7 * 864e5));
    const recent = A.state.log.filter(e => e.t >= Date.now() - 7 * 864e5);
    const days7 = new Set(recent.map(e => A.dayStr(new Date(e.t)))).size;
    const planDone = Object.values(A.state.plan).filter(Boolean).length;

    const board = h('section', { class: 'depboard', 'aria-label': 'Summary' },
      [['Days to Bengaluru', A.daysTo()],
        ['Plan week', week < 0 ? `starts ${START.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : week > 15 ? 'finished' : `${week + 1} of 16`],
        ['Days studied, last 7', `${days7} / 7`], ['Activities, last 7 days', recent.length],
        ['Plan boxes ticked', `${planDone} / 48`], ['Stars · streak', `${A.state.stars} ⭐ · ${A.state.streak} 🔥`]]
        .map(([k, v]) => h('div', {}, h('small', {}, k), h('b', {}, v))));

    const lineRows = ['math', 'kn', 'hi'].map(k => {
      const st = stationsOf(k), lit = st.filter(s => A.status(s.key) === 'done').length, tried = st.filter(s => A.status(s.key) === 'tried').length;
      const scored = st.filter(s => A.state.best[s.key] != null), avg = scored.length ? (scored.reduce((a, s) => a + A.state.best[s.key], 0) / scored.length).toFixed(1) : '–';
      const nx = nextOf(st);
      return h('tr', { class: k },
        h('th', { scope: 'row' }, h('span', { class: 'linebullet sm', 'aria-hidden': 'true' }, LINE[k].bullet), ` ${LINE[k].name}`, ' ', h('small', { class: 'gtag' }, k === 'kn' && A.grade(k) === 3 ? 'Beginner' : `Class ${A.grade(k)}`)),
        h('td', {}, h('div', { class: 'meter' }, h('i', { style: `width:${lit / st.length * 100}%` })), h('small', {}, `${lit} mastered · ${tried} practising · ${st.length - lit - tried} not started`)),
        h('td', { class: 'num' }, avg),
        h('td', {}, h('a', { href: nx.href }, nx.title)));
    });

    let tab = 'math', sg = A.grade('math');
    const sylBox = h('div');
    const paintSyl = () => {
      const g = sg;
      const rows = g === 4 ? SYL4[tab] : SYL[tab];
      const counts = rows.reduce((a, r) => (a[statusOf(r[2])[0]]++, a), { done: 0, tried: 0, new: 0, offline: 0 });
      sylBox.replaceChildren(
        h('div', { class: 'tabs noprint', role: 'tablist' }, ['math', 'kn', 'hi'].map(k => h('button', { role: 'tab', 'aria-selected': String(k === tab), class: (k === tab ? 'on ' : '') + k, onclick: () => { tab = k; sg = A.grade(k); paintSyl(); } }, h('span', { class: 'linebullet sm', 'aria-hidden': 'true' }, LINE[k].bullet), ` ${LINE[k].name}`))),
        h('div', { class: 'gradesw onpanel noprint', role: 'group', 'aria-label': 'Class' }, [3, 4].map(n => h('button', { class: n === g ? 'on' : '', 'aria-pressed': String(n === g), onclick: () => { sg = n; paintSyl(); } }, tab === 'kn' && n === 3 ? 'Beginner' : `Class ${n}`))),
        h('p', { class: 'sylsum' }, h('span', { class: 'st done' }, `${counts.done} mastered`), h('span', { class: 'st tried' }, `${counts.tried} in progress`), h('span', { class: 'st new' }, `${counts.new} not started`), h('span', { class: 'st offline' }, `${counts.offline} teach offline`)),
        h('div', { class: 'tablewrap' }, h('table', { class: 'syl' },
          h('thead', {}, h('tr', {}, h('th', {}, 'Chapter'), h('th', {}, 'What’s in it'), h('th', {}, 'Practise here'), h('th', {}, 'Status'), h('th', {}, 'How to teach it'))),
          h('tbody', {}, rows.map(([ch, what, keys, tip]) => {
            const [sc, sl] = statusOf(keys);
            return h('tr', {}, h('th', { scope: 'row' }, ch), h('td', {}, what),
              h('td', {}, keys.length ? keys.map(k => ST[k] ? h('a', { class: 'stnlink', href: ST[k].href }, ST[k].title, h('small', {}, A.state.best[k] != null ? `${A.state.best[k]}/10` : 'not tried')) : null) : h('small', {}, 'Book & notebook')),
              h('td', {}, h('span', { class: 'st ' + sc }, sl)), h('td', { class: 'tip' }, tip));
          })))));
    };
    paintSyl();

    const weak = Object.values(ST).filter(s => A.status(s.key) === 'tried').sort((a, b) => A.state.best[a.key] - A.state.best[b.key]);
    const neverTried = Object.values(ST).filter(s => A.status(s.key) === 'new').length;

    const planEl = h('div', { class: 'plan' },
      h('div', { class: 'prow phead', 'aria-hidden': 'true' }, h('div', {}, 'Week'), ...      ['math', 'kn', 'hi'].map(k => h('div', { class: k }, h('span', { class: 'linebullet sm' }, LINE[k].bullet), ` ${LINE[k].name}`))),
      PLAN.map((w, i) => {
        const d = new Date(START.getTime() + i * 7 * 864e5);
        const tag = h('span', { class: 'wdone' });
        const row = h('div', { class: 'prow' + (i === week ? ' now' : '') + (i < week ? ' past' : '') });
        const upd = () => { const n = ['m', 'k', 'h'].filter(s => A.state.plan[`w${i}-${s}`]).length; tag.textContent = n === 3 ? '✓ done' : `${n}/3`; row.classList.toggle('complete', n === 3); };
        const cb = (s, line, txt) => h('label', { class: 'pcell ' + line }, h('input', { type: 'checkbox', checked: A.state.plan[`w${i}-${s}`] ? 'checked' : false, onchange: e => { const pk = `w${i}-${s}`; A.state.plan[pk] = e.target.checked; (A.state.planT = A.state.planT || {})[pk] = Date.now(); A.save(); upd(); } }), h('span', {}, txt));
        row.append(h('div', { class: 'wk' }, h('b', {}, `Week ${i + 1}`), h('small', {}, d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })), i === week ? h('em', {}, 'this week') : null, tag),
          cb('m', 'math', w[0]), cb('k', 'kn', w[1]), cb('h', 'hi', w[2]));
        upd();
        return row;
      }));

    const log = A.state.log.slice(0, 25);
    const exportData = () => {
      const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(A.state, null, 1)], { type: 'application/json' })), download: `anvitha-progress-${A.dayStr(new Date())}.json` });
      document.body.append(a); a.click(); a.remove();
      A.toast('Backup file saved');
    };
    const importInput = h('input', { type: 'file', accept: 'application/json,.json', class: 'sr', onchange: e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { const d = JSON.parse(t); if (!d || typeof d.best !== 'object') throw new Error('bad'); Object.assign(A.state, d); A.newEpoch(); A.save(); A.drawStats(); A.toast('Progress restored'); A.render(); })
        .catch(() => A.toast('That file is not a progress backup'));
    } });

    root.append(
      h('header', { class: 'crhead' },
        h('div', {}, h('h1', {}, 'Control room'), h('p', { class: 'lead' }, 'Everything you need to teach Anvitha before April: where she is, what ICSE Class 3 expects (the bridge) and what Class 4 will bring from June 2027, what to do this week, and how she has been doing.')),
        h('div', { class: 'row noprint' }, h('button', { class: 'btn', onclick: () => print() }, '🖨️ Print report'), h('a', { class: 'btn alt', href: '#/worksheet' }, 'Worksheet maker'))),
      board,
      h('section', { class: 'panel' }, h('h2', {}, 'Lines at a glance'),
        h('div', { class: 'tablewrap' }, h('table', { class: 'lines' }, h('thead', {}, h('tr', {}, h('th', {}, 'Line'), h('th', {}, 'Stations'), h('th', {}, 'Average best'), h('th', {}, 'Next stop'))), h('tbody', {}, lineRows)))),
      h('section', { class: 'panel' }, h('h2', {}, 'ICSE syllabus map'),
        h('p', { class: 'sub' }, 'Each chapter, what that class covers, where to practise it here, and how she is doing. "Teach offline" chapters need a notebook or the school book.'),
        sylBox,
        h('p', { class: 'note' }, 'CISCE gives only a suggested framework for primary classes. Each ICSE school picks its own textbooks and chapter order. Ask the Bengaluru school for the Class 4 book list as early as you can and compare it with this map.')),
      levelPanel(),
      h('div', { class: 'twocol' },
        h('section', { class: 'panel' }, h('h2', {}, 'Needs more practice'),
          weak.length ? h('ul', { class: 'weak' }, weak.map(s => h('li', { class: s.line },
            h('span', { class: 'linebullet sm', 'aria-hidden': 'true' }, LINE[s.line].bullet),
            h('span', {}, h('b', {}, s.title), h('small', {}, `best ${A.state.best[s.key]}/10 · needs 8`)),
            h('a', { class: 'btn sm', href: s.href }, 'Review'), h('a', { class: 'btn alt sm', href: s.quiz }, 'Quiz'))))
            : h('p', { class: 'empty' }, A.state.log.length ? 'Nothing below 8. Every station she has tried is mastered. 🎉' : 'No quizzes yet. Any station she scores below 8 on will appear here, so you know what to revise.'),
          h('p', { class: 'sub' }, `${neverTried} stations not visited yet.`)),
        h('section', { class: 'panel' }, h('h2', {}, 'Recent activity'),
          log.length ? h('div', { class: 'tablewrap' }, h('table', { class: 'log' }, h('tbody', {}, log.map(e => h('tr', { class: lineOfKey(e.key) },
            h('td', {}, h('i', { class: 'ldot', 'aria-hidden': 'true' })), h('td', { class: 'when' }, fmtWhen(e.t)), h('td', {}, e.title),
            h('td', { class: 'num' }, e.key === 'game-express' ? `${e.score} stops` : e.key.endsWith('-match') ? `${e.count} flips` : `${e.score}/${e.count}`))))))
            : h('p', { class: 'empty' }, 'Quizzes and games will appear here with the date, time and score.'))),
      h('section', { class: 'panel' }, h('h2', {}, '16-week plan'),
        h('p', { class: 'sub' }, '14 Dec 2026 to early April 2027. About 15–20 minutes per subject, 5 days a week. Tick a box when that part of the week is done.'),
        planEl),
      h('section', { class: 'panel guide' }, h('h2', {}, 'Teaching guide'),
        h('div', { class: 'cols3' },
          h('div', {}, h('h3', {}, 'A 15-minute session'),
            h('ol', {},
              h('li', {}, h('b', {}, '2 min warm-up: '), 'the daily 5-question ticket for that line.'),
              h('li', {}, h('b', {}, '5 min together: '), 'open the next station’s Learn screen. You explain, she taps and answers.'),
              h('li', {}, h('b', {}, '5 min alone: '), 'she rides the quiz. Read the explanation together after any wrong answer.'),
              h('li', {}, h('b', {}, '3 min on paper: '), 'copy 5 letters or solve 3 sums in a notebook. Indian exams are handwritten.')),
            h('p', { class: 'sub' }, 'Safe to do alone: daily tickets and the four games. Weekends: one printed worksheet.')),
          h('div', {}, h('h3', {}, 'Reading Kannada & Hindi'),
            h('ul', {},
              h('li', {}, 'She already speaks both, which is a big head start. Teach sound first: say a word she knows (ಮನೆ, घर), then show its letters.'),
              h('li', {}, 'Order: vowels → one consonant row at a time → vowel signs → short words → sentences. Vowel signs unlock reading, so don’t rush them.'),
              h('li', {}, 'Once she knows the vowel signs, use the Word builder game. It is the bridge from letters to reading.'),
              h('li', {}, 'Hindi: 4-line notebook, top line (शिरोरेखा) drawn last. Kannada: 4-line notebook, round letters in one smooth stroke.'),
              h('li', {}, 'Speak only Kannada or Hindi at one meal each day.'))),
          h('div', {}, h('h3', {}, 'Italy → India differences'),
            h('ul', {},
              h('li', {}, 'Numbers: Italy writes 4.321 and 3,5. India writes 4,321 and 3.5. Class 4 uses lakhs with Indian commas: 1,00,000. Typed answers here accept any of these.'),
              h('li', {}, 'Time: Italy uses the 24-hour clock (15:30). Class 3 in India uses 3:30 p.m.; Class 4 teaches converting between the two, so her Italian habit helps.'),
              h('li', {}, 'Division is laid out differently on paper. Use the method in her new school’s book.'),
              h('li', {}, 'Money changes from € and cents to ₹ and paise (₹1 = 100 paise).'),
              h('li', {}, 'Metric units and day/month/year dates are the same in both countries.'),
              h('li', {}, 'Karnataka requires Kannada to be taught in its schools, ICSE included. Ask the school which level she will join and whether there is a beginner track for children arriving from abroad.'),
              h('li', {}, 'Most Bengaluru schools start the year in late May or June, so arriving in April gives a few weeks to settle in.'))))),
      syncPanel(),
      h('section', { class: 'panel noprint' }, h('h2', {}, 'Backup file'),
        h('p', { class: 'sub' }, 'A backup file is a copy of all progress you can keep safe. Restoring one replaces the current progress on every synced device.'),
        h('div', { class: 'row' },
          h('button', { class: 'btn alt', onclick: exportData }, '💾 Save backup'),
          h('label', { class: 'btn alt' }, '📂 Restore backup', importInput),
          h('button', { class: 'btn danger', onclick: () => { if (confirm('Delete all stars, scores, activity and plan ticks on every synced device? This cannot be undone. Save a backup first if unsure.')) A.resetProgress(); } }, '🗑️ Reset all progress'))));
  };

  function levelPanel() {
    const row = (k, title, what, levels) => h('div', { class: 'lvlcard ' + k },
      h('h3', {}, h('span', { class: 'linebullet sm', 'aria-hidden': 'true' }, LINE[k].bullet), ` ${title}`), h('p', {}, what),
      levels ? h('dl', {}, levels.map(([a, b]) => [h('dt', {}, a), h('dd', {}, b)])) : null);
    return h('section', { class: 'panel levels' }, h('h2', {}, 'What level is this material?'),
      h('p', { class: 'sub' }, 'Anvitha joins Class 4 in Bengaluru in June 2027. Maths and Hindi each have a Class 3 / Class 4 switch; Kannada has Beginner / Class 4. The choice is set per device, while quiz scores still sync. Kannada chapter order and terms are a general practice guide—use the school’s textbook as the final reference.'),
      h('div', { class: 'cols3' },
        row('math', 'Maths', 'Class 3 (14 stations) is the bridge: it fills gaps between the Italian terza and Indian Class 3. Class 4 (13 stations) is next year: lakhs, long division, factors, decimals, angles, area, bar graphs.',
          [['Easy', 'one class below (revision)'], ['Medium', 'core of the chosen class'], ['Hard', 'top of the chosen class, exam-style']]),
        row('hi', 'Hindi', 'Class 3 (14 stations): letters, matras, joined letters, वचन, लिंग, शब्द-भेद, short passages. Class 4 (12 stations): संज्ञा and सर्वनाम in depth, विशेषण, काल, मुहावरे, one word for many, spelling, punctuation, 51–100, longer passages.'),
        row('kn', 'Kannada', 'Beginner track: letters, kagunita, ottu, words and short stories. Class 4 (12 stations): grammar, tenses, word endings, synonyms, spelling, numbers to 100, comprehension and paragraph writing. Ask the school about her Kannada placement and textbook.')),
      h('p', { class: 'note' }, 'Suggested order: finish the Class 3 lines by February, then switch to Class 4 for March and April when each subject is ready.'));
  }

  function syncPanel() {
    const S = A.sync, on = S.status !== 'off';
    const stat = h('p', { class: 'syncstat ' + S.status, role: 'status' }, S.label());
    const tick = () => { if (!stat.isConnected) { S.listeners.delete(tick); return; } stat.className = 'syncstat ' + S.status; stat.textContent = S.label(); };
    S.listeners.add(tick);
    if (on) return h('section', { class: 'panel noprint' }, h('h2', {}, '🔄 Sync between devices'), stat,
      h('p', { class: 'sub' }, 'This device syncs automatically: when the app opens, after every quiz or game, and every few minutes. Use the same sync key on the laptop and the tablet.'),
      h('div', { class: 'row' },
        h('button', { class: 'btn', onclick: () => S.now() }, '🔄 Sync now'),
        h('button', { class: 'btn alt', onclick: () => { if (confirm('Stop syncing on this device? Progress already here stays.')) { S.disconnect(); A.render(); } } }, 'Disconnect this device')));
    const field = h('input', { type: 'password', class: 'keyin', placeholder: 'ghp_…', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Sync key' });
    const go = h('button', { class: 'btn' }, 'Connect');
    go.onclick = () => {
      go.disabled = true; go.textContent = 'Connecting…';
      S.connect(field.value).then(() => { A.toast('Sync is on ✅'); A.render(); })
        .catch(() => { go.disabled = false; go.textContent = 'Connect'; A.toast('That key did not work. Check you copied all of it and ticked "gist".'); });
    };
    return h('section', { class: 'panel noprint' }, h('h2', {}, '🔄 Sync between devices'), stat,
      h('p', { class: 'sub' }, 'Keep the laptop and the tablet on the same stars, scores, streak and plan. Progress is stored in a private gist in your GitHub account. Do this once on each device:'),
      h('ol', { class: 'steps' },
        h('li', {}, h('a', { href: S.tokenUrl, target: '_blank', rel: 'noopener' }, 'Open GitHub to make a sync key'), '. Sign in, set Expiration to "No expiration", leave only ', h('b', {}, 'gist'), ' ticked, then press Generate token and copy it.'),
        h('li', {}, 'Paste it here and press Connect.'),
        h('li', {}, 'On the tablet, open Parents and do the same: either make a new key there, or send this key to yourself (email or WhatsApp) and paste it. Anyone with the key can read and change the progress, so don\'t share it.')),
      h('div', { class: 'row' }, field, go));
  }

  window.addEventListener('hashchange', A.render);
  A.drawStats();
  A.render();
})();
