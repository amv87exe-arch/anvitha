'use strict';
/* Games: Tables Express + Number-line hop (maths), Memory match + Word builder (Kannada / Hindi), Quick-fire sprint (Science, GK, English, EVS) */
(() => {
  const { h, ri, pick, shuffle } = A;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reward = (n, msg) => { A.state.stars += n; A.touchDay(); A.save(); A.drawStats(); A.toast(msg); };
  const crumbs = (href, line, here) => h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' }, h('a', { href }, line), h('span', {}, '›'), h('span', {}, here));
  const gameHead = (icon, title, sub) => h('header', { class: 'gamehead' }, h('span', { class: 'sicon', 'aria-hidden': 'true' }, icon), h('div', {}, h('h1', {}, title), h('p', { class: 'sub' }, sub)));
  const svg = (tag, props, ...kids) => h('svg:' + tag, props, ...kids);

  /* ============ Tables Express ============ */
  const express = root => {
    const stage = h('section', { class: 'panel express' });
    root.append(crumbs('#/math', 'Maths line', 'Tables Express'),
      gameHead('🚂', 'Tables Express', 'Answer as many times-table questions as you can in 60 seconds. Every right answer moves the train one station closer to Bengaluru.'), stage);
    const tables = () => [[2, 3, 4, 5, 10], [2, 3, 4, 5, 6, 7, 8, 9, 10], [6, 7, 8, 9, 10, 11, 12]][A.state.level - 1];

    const intro = () => stage.replaceChildren(
      h('div', { class: 'xintro' },
        h('p', { class: 'xbest' }, h('small', {}, 'Best run'), h('b', {}, A.state.express || 0), h('small', {}, 'stations')),
        h('div', {}, h('p', {}, 'Pick how hard:'), A.levelPicker(), h('p', { class: 'sub' }, 'Easy uses the 2, 3, 4, 5 and 10 tables. Medium uses 2 to 10. Hard uses 6 to 12.'),
          h('button', { class: 'btn big', onclick: play }, 'All aboard ▶'))));

    const play = () => {
      let a, b, typed = '', right = 0, tries = 0, left = 60, alive = true;
      const T = tables();
      const qEl = h('div', { class: 'xq', 'aria-live': 'polite' }), ansEl = h('output', { class: 'xans' }, ' ');
      const timeEl = h('b', {}, '60'), bar = h('i'), scoreEl = h('b', {}, '0');
      const train = h('span', { class: 'xtrain', 'aria-hidden': 'true' }, '🚂');
      const track = h('div', { class: 'xtrack', 'aria-hidden': 'true' }, [...Array(21)].map((_, i) => h('i', { class: i === 20 ? 'end' : '' })), train);
      const next = () => { a = pick(T); b = ri(1, 10); if (Math.random() < .5) [a, b] = [b, a]; typed = ''; qEl.textContent = `${a} × ${b}`; ansEl.textContent = ' '; ansEl.className = 'xans'; };
      const moveTrain = () => { train.style.left = `${Math.min(right, 20) * 5}%`; };
      const key = d => {
        if (!alive) return;
        if (d === '⌫') { typed = typed.slice(0, -1); ansEl.textContent = typed || ' '; return; }
        if (typed.length >= 3) return;
        typed += d; ansEl.textContent = typed;
        const target = String(a * b);
        if (typed === target) {
          right++; tries++; scoreEl.textContent = right; ansEl.className = 'xans ok'; A.beep(true); moveTrain();
          if (right % 5 === 0) A.toast(`${right} stations! 🚉`);
          setTimeout(() => alive && next(), 260);
        } else if (typed.length >= target.length) {
          tries++; ansEl.className = 'xans no'; A.beep(false);
          ansEl.textContent = `${a} × ${b} = ${target}`;
          alive = false; setTimeout(() => { alive = left > 0; if (alive) next(); }, 1100);
        }
      };
      const pad = h('div', { class: 'keypad' }, ['7', '8', '9', '4', '5', '6', '1', '2', '3', '⌫', '0'].map(d => h('button', { class: d === '⌫' ? 'del' : '', 'aria-label': d === '⌫' ? 'Delete' : d, onclick: () => key(d) }, d)));
      const onKey = e => { if (/^[0-9]$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('⌫'); };
      document.addEventListener('keydown', onKey);
      stage.replaceChildren(
        h('div', { class: 'xhud' }, h('span', {}, '⏱️ ', timeEl, ' s'), h('div', { class: 'meter time' }, bar), h('span', {}, '🚉 ', scoreEl)),
        track, h('div', { class: 'xplay' }, h('div', {}, qEl, ansEl), pad));
      next();
      const iv = setInterval(() => {
        if (!stage.isConnected) { clearInterval(iv); document.removeEventListener('keydown', onKey); return; }
        left--; timeEl.textContent = left; bar.style.width = `${left / 60 * 100}%`;
        if (left <= 0) { clearInterval(iv); document.removeEventListener('keydown', onKey); alive = false; finish(right, tries); }
      }, 1000);
    };

    const finish = (right, tries) => {
      const best = A.state.express || 0, rec = right > best;
      if (rec) A.state.express = right;
      A.log('game-express', 'Tables Express', right, tries);
      const stars = Math.floor(right / 5);
      reward(stars, stars ? `+${stars} ⭐` : 'Good try!');
      if (rec && right) { A.chime(); A.confetti(); }
      stage.replaceChildren(h('div', { class: 'ticket' + (rec ? ' gold' : '') },
        h('div', { class: 'stub' }, h('b', {}, right), h('small', {}, 'stations')),
        h('div', { class: 'tmain' }, h('h2', {}, rec ? 'New record! 🏆' : 'End of the line'),
          h('p', {}, `${right} right out of ${tries} tries. ${rec ? `Your old best was ${best}.` : `Best run: ${A.state.express}.`}`),
          h('p', { class: 'earn' }, `+${stars} ⭐  (one star for every 5 stations)`),
          h('div', { class: 'row' }, h('button', { class: 'btn', onclick: play }, 'Ride again ↻'), h('a', { class: 'btn alt', href: '#/math/mult' }, 'Practise tables')))));
    };
    intro();
  };

  /* ============ Number-line hop ============ */
  const hop = root => {
    const W = 860, X = i => 30 + i * 40, BASE = 112;
    let round = 0, score = 0, start, steps, land, busy;
    const say = h('p', { class: 'hopq', 'aria-live': 'polite' });
    const fb = h('p', { class: 'fb', 'aria-live': 'polite' });
    const arcs = svg('g', { class: 'arcs' });
    const frog = svg('text', { class: 'frog', y: BASE - 14, 'text-anchor': 'middle' }, '🐸');
    const ticks = [...Array(21)].map((_, i) => svg('g', { class: 'tick', role: 'button', tabindex: 0, 'aria-label': String(i),
      onclick: () => choose(i), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); } } },
      svg('rect', { x: X(i) - 18, y: BASE - 10, width: 36, height: 58, rx: 10 }),
      svg('line', { x1: X(i), y1: BASE - 8, x2: X(i), y2: BASE + 8 }),
      svg('text', { x: X(i), y: BASE + 34, 'text-anchor': 'middle' }, i)));
    const line = svg('svg', { viewBox: `0 0 ${W} 170`, class: 'hopline', role: 'group', 'aria-label': 'Number line from 0 to 20' },
      svg('line', { class: 'base', x1: 10, y1: BASE, x2: W - 10, y2: BASE }), arcs, ...ticks, frog);
    const roundEl = h('ol', { class: 'route' }, [...Array(8)].map(() => h('li')));
    const stage = h('section', { class: 'panel hop' }, roundEl, say, h('div', { class: 'hopwrap' }, line), fb);
    root.append(crumbs('#/math', 'Maths line', 'Number-line hop'),
      gameHead('🐸', 'Number-line hop', 'Read where the frog starts and how far it jumps, then tap the number where it lands. Hopping forward is adding. Hopping back is taking away.'), stage);

    const place = x => frog.setAttribute('x', x);
    const animate = (from, to, done) => {
      const dir = to > from ? 1 : -1;
      const seq = []; for (let i = from; i !== to; i += dir) seq.push([i, i + dir]);
      arcs.replaceChildren();
      const stepHop = k => {
        if (k >= seq.length) return done();
        const [p, q] = seq[k], x0 = X(p), x1 = X(q);
        arcs.append(svg('path', { d: `M${x0} ${BASE - 4} Q${(x0 + x1) / 2} ${BASE - 60} ${x1} ${BASE - 4}` }));
        if (reduce()) { place(x1); return stepHop(k + 1); }
        const t0 = performance.now(), dur = 230;
        const f = now => {
          const t = Math.min(1, (now - t0) / dur);
          place(x0 + (x1 - x0) * t); frog.setAttribute('y', BASE - 14 - Math.sin(Math.PI * t) * 42);
          t < 1 ? requestAnimationFrame(f) : (A.tone([[500 + q * 18, 0, .08]], 'sine', .06), stepHop(k + 1));
        };
        requestAnimationFrame(f);
      };
      stepHop(0);
    };
    const newRound = () => {
      busy = false; fb.className = 'fb'; fb.textContent = '';
      ticks.forEach(t => t.classList.remove('ok', 'no', 'start'));
      arcs.replaceChildren();
      const lv = A.state.level, back = lv > 1 && Math.random() < (lv === 3 ? .6 : .4);
      steps = ri(2, lv === 1 ? 6 : 9);
      start = back ? ri(steps, 20) : ri(0, 20 - steps);
      land = back ? start - steps : start + steps;
      ticks[start].classList.add('start');
      place(X(start)); frog.setAttribute('y', BASE - 14);
      say.replaceChildren('Frog is on ', h('b', {}, start), back ? ' and hops back ' : ' and hops forward ', h('b', {}, steps), '. Where does it land?', h('span', { class: 'eq' }, `${start} ${back ? '−' : '+'} ${steps} = ?`));
      [...roundEl.children].forEach((li, i) => { li.className = i < round ? li.className : i === round ? 'cur' : ''; });
    };
    const choose = i => {
      if (busy) return; busy = true;
      const ok = i === land;
      ticks[i].classList.add(ok ? 'ok' : 'no');
      roundEl.children[round].className = ok ? 'ok' : 'no';
      if (ok) score++;
      A.beep(ok);
      animate(start, land, () => {
        ticks[land].classList.add('ok');
        fb.className = 'fb ' + (ok ? 'ok' : 'no');
        fb.replaceChildren(h('strong', {}, ok ? pick(['Ribbit! Right! 🐸', 'Perfect landing!', 'Super hop!']) : `It lands on ${land}.`), h('span', {}, ` ${start} ${land > start ? '+' : '−'} ${steps} = ${land}`));
        const nextBtn = h('button', { class: 'btn next', onclick: () => { round++; round < 8 ? newRound() : end(); } }, round < 7 ? 'Next hop →' : 'Finish 🏁');
        fb.append(nextBtn); nextBtn.focus();
      });
    };
    const end = () => {
      A.log('game-hop', 'Number-line hop', score, 8);
      reward(score >= 6 ? 3 : 1, score >= 6 ? '+3 ⭐ Great hopping!' : '+1 ⭐');
      if (score >= 6) { A.chime(); A.confetti(80); }
      stage.replaceChildren(h('div', { class: 'ticket' + (score >= 7 ? ' gold' : '') },
        h('div', { class: 'stub' }, h('b', {}, `${score}/8`), h('small', {}, 'landings')),
        h('div', { class: 'tmain' }, h('h2', {}, score >= 7 ? 'Frog champion! 🐸' : 'Nice hopping!'),
          h('p', {}, 'Counting on a number line is how Indian Class 3 books teach adding and taking away in your head.'),
          h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => { root.replaceChildren(); hop(root); } }, 'Play again ↻'), h('a', { class: 'btn alt', href: '#/math/addsub' }, 'Add & take station')))));
    };
    newRound();
  };

  A.mathGames = { express, hop };

  /* ============ language helpers ============ */
  const VIRAMA = /[\u0CCD\u094D]/;
  const seg = w => typeof Intl !== 'undefined' && Intl.Segmenter
    ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(w)].map(s => s.segment)
    : (w.match(/\P{M}\p{M}*/gu) || [w]);
  const pictureItems = c => A.langItems(c.key).filter(i => i.em && !['numbers', 'days'].includes(i.cat) && !/\s/.test(i.w));

  /* ============ Memory match ============ */
  const match = (root, c) => {
    const board = h('div', { class: 'memory' });
    const info = h('p', { class: 'memstat', 'aria-live': 'polite' });
    const stage = h('section', { class: 'panel' }, info, board);
    root.append(crumbs(`#/${c.key}`, `${c.eng} line`, 'Memory match'),
      gameHead('🃏', 'Memory match', `Turn over two cards. Find each picture and its ${c.eng} word. You'll hear the word every time you make a pair.`), stage);
    const deal = () => {
      const seen = new Set(), items = shuffle(pictureItems(c)).filter(i => !seen.has(i.em) && seen.add(i.em)).slice(0, 6);
      const cards = shuffle(items.flatMap((it, n) => [{ n, kind: 'pic', it }, { n, kind: 'word', it }]));
      let open = [], pairs = 0, flips = 0, lock = false;
      const stat = () => { info.replaceChildren(h('span', {}, '🃏 Pairs ', h('b', {}, `${pairs}/6`)), h('span', {}, '👆 Flips ', h('b', {}, flips))); };
      const els = cards.map(cd => {
        const face = cd.kind === 'pic' ? h('span', { class: 'em' }, cd.it.em) : h('span', { class: 'w' }, cd.it.w, h('small', {}, cd.it.r));
        const el = h('button', { class: 'mcard', 'aria-label': 'Hidden card', onclick: () => flip(cd, el) }, h('span', { class: 'back', 'aria-hidden': 'true' }), h('span', { class: 'front' }, face));
        return el;
      });
      const flip = (cd, el) => {
        if (lock || el.classList.contains('up')) return;
        el.classList.add('up'); el.setAttribute('aria-label', cd.kind === 'pic' ? cd.it.e : cd.it.w);
        if (cd.kind === 'word') A.speak(cd.it.w, c.code);
        open.push([cd, el]); flips++; stat();
        if (open.length < 2) return;
        const [[c1, e1], [c2, e2]] = open; open = [];
        if (c1.n === c2.n) {
          pairs++; stat(); e1.classList.add('got'); e2.classList.add('got'); e1.disabled = e2.disabled = true;
          A.beep(true); setTimeout(() => A.speak(c1.it.w, c.code), 250);
          A.toast(`${c1.it.em} ${c1.it.w} = ${c1.it.e}`);
          if (pairs === 6) setTimeout(() => win(flips), 900);
        } else {
          lock = true;
          setTimeout(() => { [e1, e2].forEach(e => { e.classList.remove('up'); e.setAttribute('aria-label', 'Hidden card'); }); lock = false; }, 1000);
        }
      };
      board.replaceChildren(...els); stat();
    };
    const win = flips => {
      A.log(`${c.key}-match`, 'Memory match', 6, flips);
      reward(3, '+3 ⭐ All pairs found!'); A.chime(); A.confetti(90);
      stage.replaceChildren(h('div', { class: 'ticket gold' },
        h('div', { class: 'stub' }, h('b', {}, flips), h('small', {}, 'flips')),
        h('div', { class: 'tmain' }, h('h2', {}, 'All 6 pairs! 🎉'), h('p', {}, flips <= 16 ? 'Amazing memory!' : 'Try again and use fewer flips. 12 is perfect!'),
          h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => { stage.replaceChildren(info, board); deal(); } }, 'New cards ↻'), h('a', { class: 'btn alt', href: `#/${c.key}/words` }, 'All words')))));
    };
    deal();
  };

  /* ============ Word builder ============ */
  const build = (root, c) => {
    const pool = shuffle(pictureItems(c).filter(i => !VIRAMA.test(i.w)).map(i => ({ ...i, g: seg(i.w) })).filter(i => i.g.length >= 2 && i.g.length <= 4));
    const N = Math.min(8, pool.length);
    let round = 0, clean = 0;
    const roundEl = h('ol', { class: 'route' }, [...Array(N)].map(() => h('li')));
    const stage = h('div', { class: 'builder' });
    root.append(crumbs(`#/${c.key}`, `${c.eng} line`, 'Word builder'),
      gameHead('🧱', 'Word builder', 'Look at the picture and listen. Then tap the letter tiles in the right order to build the word.'),
      h('section', { class: 'panel' }, roundEl, stage));
    const play = () => {
      const it = pool[round]; let pos = 0, miss = false;
      const slots = it.g.map(() => h('span', { class: 'slot' }));
      const extra = shuffle(pool.flatMap(p => p.g).filter(x => !it.g.includes(x))).slice(0, it.g.length > 3 ? 1 : 2);
      const tiles = shuffle([...it.g, ...extra]).map(g => {
        const t = h('button', { class: 'tile', onclick: () => tap(g, t) }, g);
        return t;
      });
      const fb = h('p', { class: 'fb', 'aria-live': 'polite' });
      const tap = (g, t) => {
        if (pos >= it.g.length || t.disabled) return;
        if (g === it.g[pos]) {
          slots[pos].textContent = g; slots[pos].classList.add('in'); t.disabled = true; pos++; A.speak(g, c.code);
          if (pos === it.g.length) {
            if (!miss) clean++;
            roundEl.children[round].className = miss ? 'no' : 'ok';
            A.beep(true); setTimeout(() => A.speak(it.w, c.code), 350);
            fb.className = 'fb ok';
            const nb = h('button', { class: 'btn next', onclick: () => { round++; round < N ? play() : end(); } }, round < N - 1 ? 'Next word →' : 'Finish 🏁');
            fb.replaceChildren(h('strong', {}, `${it.w} · ${it.r}`), h('span', {}, ` = ${it.e}`), nb); nb.focus();
          }
        } else {
          miss = true; A.beep(false);
          t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake');
          slots[pos].classList.add('hint'); setTimeout(() => slots[pos] && slots[pos].classList.remove('hint'), 600);
        }
      };
      [...roundEl.children].forEach((li, i) => { if (i === round) li.className = 'cur'; });
      stage.replaceChildren(
        h('button', { class: 'bpic', 'aria-label': `Hear the word for ${it.e}`, onclick: () => A.speak(it.w, c.code) }, h('span', {}, it.em), h('small', {}, `🔊 ${it.e}`)),
        h('div', { class: 'slots' }, slots), h('div', { class: 'tiles' }, tiles), fb);
      setTimeout(() => A.speak(it.w, c.code), 300);
    };
    const end = () => {
      A.log(`${c.key}-build`, 'Word builder', clean, N);
      const s = clean >= N - 2 ? 3 : 1;
      reward(s, `+${s} ⭐`); if (clean >= N - 2) { A.chime(); A.confetti(80); }
      stage.replaceChildren(h('div', { class: 'ticket' + (clean >= N - 1 ? ' gold' : '') },
        h('div', { class: 'stub' }, h('b', {}, `${clean}/${N}`), h('small', {}, 'first try')),
        h('div', { class: 'tmain' }, h('h2', {}, clean >= N - 1 ? 'Word master! 🏗️' : 'Well built!'), h('p', {}, 'Building words from letter sounds is exactly how she will learn to read in Class 3.'),
          h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => { root.replaceChildren(); build(root, c); } }, 'Play again ↻'), h('a', { class: 'btn alt', href: `#/${c.key}/matra` }, 'Practise letter signs')))));
    };
    if (!N) { stage.append(h('p', {}, 'No words available.')); return; }
    play();
  };

  A.langGames = { match, build };

  /* ============ Quick-fire sprint (Science, GK, English, EVS) ============ */
  const sprint = (root, subject, name) => {
    const pool = A.subjectQuestions(subject), g = A.grade(subject);
    const best = () => (A.state.sprint || {})[subject] || 0;
    const stage = h('section', { class: 'panel sprint' });
    root.append(crumbs(`#/${subject}`, `${name} line`, 'Quick-fire sprint'),
      gameHead('⚡', 'Quick-fire sprint', `Answer as many Class ${g} ${name} questions as you can in 60 seconds. Every right answer moves the train one station closer to Bengaluru.`), stage);

    const intro = () => stage.replaceChildren(
      h('div', { class: 'xintro' },
        h('p', { class: 'xbest' }, h('small', {}, 'Best run'), h('b', {}, best()), h('small', {}, 'stations')),
        h('div', {}, h('p', {}, 'Tap the right answer, or press 1, 2, 3 or 4.'), h('p', { class: 'sub' }, 'A wrong answer shows the right one for a moment, so you learn while you ride.'),
          h('button', { class: 'btn big', onclick: play }, 'All aboard ▶'))));

    const play = () => {
      let right = 0, tries = 0, left = 60, alive = true, deck = [];
      const timeEl = h('b', {}, '60'), bar = h('i'), scoreEl = h('b', {}, '0');
      const train = h('span', { class: 'xtrain', 'aria-hidden': 'true' }, '🚂');
      const track = h('div', { class: 'xtrack', 'aria-hidden': 'true' }, [...Array(21)].map((_, i) => h('i', { class: i === 20 ? 'end' : '' })), train);
      const qEl = h('p', { class: 'qtext', 'aria-live': 'polite' }), opts = h('div', { class: 'opts' }), fb = h('p', { class: 'fb', 'aria-live': 'polite' });
      const next = () => {
        if (!deck.length) deck = shuffle(pool);
        const q = deck.pop();
        qEl.textContent = q.prompt; fb.className = 'fb'; fb.replaceChildren();
        opts.replaceChildren(...shuffle(q.options).map(o => {
          const b = h('button', { class: 'opt', onclick: () => answer(q, o, b) }, h('span', {}, o));
          b.dataset.v = o;
          return b;
        }));
      };
      const answer = (q, o, btn) => {
        if (!alive) return;
        alive = false; tries++;
        const ok = o === q.answer;
        opts.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (b.dataset.v === q.answer) b.classList.add('right'); });
        A.beep(ok);
        if (ok) {
          right++; scoreEl.textContent = right; train.style.left = `${Math.min(right, 20) * 5}%`;
          if (right % 5 === 0) A.toast(`${right} stations! 🚉`);
        } else {
          btn.classList.add('wrong'); fb.className = 'fb no';
          fb.replaceChildren(h('strong', {}, `It’s ${q.answer}.`), q.explain ? h('span', {}, ` ${q.explain}`) : null);
        }
        setTimeout(() => { if (left > 0 && stage.isConnected) { alive = true; next(); } }, ok ? 450 : 1800);
      };
      const onKey = e => { const n = +e.key, b = opts.querySelectorAll('.opt'); if (alive && n >= 1 && n <= b.length) b[n - 1].click(); };
      document.addEventListener('keydown', onKey);
      stage.replaceChildren(
        h('div', { class: 'xhud' }, h('span', {}, '⏱️ ', timeEl, ' s'), h('div', { class: 'meter time' }, bar), h('span', {}, '🚉 ', scoreEl)),
        track, h('div', { class: 'quiz' }, qEl, opts, fb));
      next();
      const iv = setInterval(() => {
        if (!stage.isConnected) { clearInterval(iv); document.removeEventListener('keydown', onKey); return; }
        left--; timeEl.textContent = left; bar.style.width = `${left / 60 * 100}%`;
        if (left <= 0) { clearInterval(iv); document.removeEventListener('keydown', onKey); alive = false; finish(right, tries); }
      }, 1000);
    };

    const finish = (right, tries) => {
      const old = best(), rec = right > old;
      if (rec) A.state.sprint = { ...(A.state.sprint || {}), [subject]: right };
      A.log(`${subject}-sprint`, `${name} sprint`, right, tries);
      const stars = Math.floor(right / 5);
      reward(stars, stars ? `+${stars} ⭐` : 'Good try!');
      if (rec && right) { A.chime(); A.confetti(); }
      stage.replaceChildren(h('div', { class: 'ticket' + (rec ? ' gold' : '') },
        h('div', { class: 'stub' }, h('b', {}, right), h('small', {}, 'stations')),
        h('div', { class: 'tmain' }, h('h2', {}, rec && right ? 'New record! 🏆' : 'End of the line'),
          h('p', {}, `${right} right out of ${tries} tries. ${rec ? `Your old best was ${old}.` : `Best run: ${best()}.`}`),
          h('p', { class: 'earn' }, stars ? `+${stars} ⭐  (one star for every 5 stations)` : 'Reach 5 stations to earn a ⭐'),
          h('div', { class: 'row' }, h('button', { class: 'btn', onclick: play }, 'Ride again ↻'), h('a', { class: 'btn alt', href: `#/${subject}` }, `${name} line`)))));
    };
    intro();
  };
  A.subjectGames = { sprint };
})();
