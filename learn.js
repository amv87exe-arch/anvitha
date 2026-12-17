/* Learning journeys — step-by-step interactive lessons for Science, English, GK and EVS.
   Content lives in learn-<subject>.js as A.learn[subject][lessonId] = [steps]. */
(function (A) {
  'use strict';
  const h = A.h;
  const strip = s => String(s || '').replace(/<[^>]+>/g, '');
  const norm = s => String(s).toLowerCase().replace(/[^\p{L}\p{N}']/gu, '');
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const shuffled = a => { if (a.length < 2) return a.slice(); let b; do { b = shuffle(a); } while (b.every((x, i) => x === a[i])); return b; };
  const say = t => { try { A.speak && A.speak(strip(t), 'en-IN'); } catch (e) { /* speech is optional */ } };
  const ok = () => { try { A.beep && A.beep(true); } catch (e) { /* sound is optional */ } };
  const no = el => { try { A.beep && A.beep(false); } catch (e) { /* sound is optional */ } el.classList.remove('jshake'); void el.offsetWidth; el.classList.add('jshake'); el.addEventListener('animationend', () => el.classList.remove('jshake'), { once: true }); };
  const speakBtn = text => h('button', { class: 'jsay', type: 'button', 'aria-label': 'Read aloud', title: 'Read aloud', onclick: () => say(text) }, '🔊');

  const KIND = { explain: 'Learn', cards: 'Flip', sort: 'Sort', order: 'Order', match: 'Match', truefalse: 'True or false', fill: 'Fill in', tapwords: 'Spot it', activity: 'Together' };
  const HINT = {
    cards: 'Tap each card to turn it over.',
    sort: 'Read the card, then tap the box it belongs in. Check when all are placed.',
    order: 'Tap the pieces in order. Tap a placed one to take it back.',
    match: 'Tap one on the left, then its partner on the right. Tap again to undo.',
    truefalse: 'Decide each one. You can change your mind before you check.',
    fill: 'Choose the word that fits the gap.',
    tapwords: 'Tap the words. Tap again to unselect.'
  };

  const glyphs = s => { try { return [...new Intl.Segmenter().segment(s)].filter(g => g.segment.trim()).length; } catch (e) { return Math.ceil([...s].length / 2); } };
  const art = (s, fb) => { const a = s || fb; return h('div', { class: 'jart', 'data-n': Math.min(4, glyphs(a)), 'aria-hidden': 'true' }, a); };

  /* ---------- step renderers: (step, done) => element; call done() when finished ---------- */
  const R = {};

  R.explain = (s) => h('div', { class: 'jexplain' },
    art(s.art, '💡'),
    h('div', { class: 'jcopy' },
      h('div', { class: 'jtitle' }, h('h3', { tabindex: '-1' }, s.title), speakBtn([s.title, s.text, s.example].filter(Boolean).join('. '))),
      h('p', { class: 'jtext', html: s.text }),
      s.example && h('p', { class: 'jexample' }, h('b', {}, 'Example '), h('span', { html: s.example })),
      s.fact && h('p', { class: 'jfact' }, h('b', {}, '✨ Did you know? '), h('span', { html: s.fact }))));

  R.cards = (s, done) => {
    let seen = 0;
    return h('div', { class: 'jcards' }, s.cards.map(c => {
      const b = h('button', { class: 'jcard', type: 'button', 'aria-pressed': 'false' },
        h('span', { class: 'jface jfront' }, h('span', { class: 'jcart', 'aria-hidden': 'true' }, c.art || '❔'), h('b', {}, c.front)),
        h('span', { class: 'jface jback' }, h('span', {}, c.back)));
      b.onclick = () => {
        const on = b.classList.toggle('flip');
        b.setAttribute('aria-pressed', String(on));
        if (on) say(c.back);
        if (on && !b.dataset.seen) { b.dataset.seen = 1; if (++seen === s.cards.length) done(); }
      };
      return b;
    }));
  };

  /* Test style: answers stay changeable and show no right/wrong until "Check". Then right answers lock
     (green) and wrong ones turn red so she can fix just those and check again. */
  const checkBar = (ready, check, done) => {
    let first = true;
    const msg = h('p', { class: 'jresult', 'aria-live': 'polite' });
    const btn = h('button', { class: 'btn jcheck', type: 'button' }, '✓ Check my answers');
    const update = () => { btn.disabled = !ready(); };
    btn.onclick = () => {
      const r = check();
      if (r.right === r.total) {
        ok(); btn.hidden = true; msg.className = 'jresult win';
        msg.textContent = first && !r.extra ? `🌟 All ${r.total} right first time!` : `🎉 All ${r.total} right now. Well fixed!`;
        done();
      } else {
        no(btn); msg.className = 'jresult';
        msg.textContent = r.msg || `${r.right} of ${r.total} right. Fix the red ones, then check again.`;
      }
      first = false; update();
    };
    return { el: h('div', { class: 'jcheckbar' }, btn, msg), update };
  };
  const pickOn = (els, on) => els.forEach(e => e.classList.toggle('on', e === on));

  R.sort = (s, done) => {
    const total = s.items.length, place = new Map(), locked = new Set(), wrong = new Set();
    let queue = shuffle(s.items);
    const lists = {};
    const card = h('div', { class: 'jsortcard', 'aria-live': 'polite' });
    const count = h('span', { class: 'jcount' });
    const draw = () => {
      s.groups.forEach(g => lists[g].replaceChildren([...place].filter(([, pg]) => pg === g).map(([it]) => {
        const b = h('button', { type: 'button', class: locked.has(it) ? 'jright' : '', disabled: locked.has(it) }, it.art ? `${it.art} ${it.text}` : it.text);
        b.onclick = e => { e.stopPropagation(); place.delete(it); queue.unshift(it); draw(); };
        return h('li', {}, b);
      })));
      const it = queue[0];
      card.classList.toggle('jwrong', !!it && wrong.has(it));
      card.replaceChildren(it ? [it.art && h('span', { class: 'jcart', 'aria-hidden': 'true' }, it.art), h('b', {}, it.text)]
        : h('span', { class: 'jdone' }, locked.size === total ? '🎉 All sorted!' : 'All placed. Tap a card in a box to move it, or check!'));
      count.textContent = `${place.size} of ${total} placed`;
      cb.update();
    };
    const boxes = s.groups.map(g => {
      lists[g] = h('ul', { class: 'jbin' });
      const put = () => { const it = queue.shift(); if (!it) return; place.set(it, g); draw(); };
      return h('div', { class: 'jbox', onclick: e => { if (!e.target.closest('.jbin')) put(); } },
        h('button', { type: 'button', class: 'jboxlbl' }, g), lists[g]);
    });
    const cb = checkBar(() => queue.length === 0 && locked.size < total, () => {
      const back = [];
      place.forEach((g, it) => { if (g === it.group) locked.add(it); else back.push(it); });
      back.forEach(it => { place.delete(it); wrong.add(it); });
      queue = back; draw();
      return { right: locked.size, total, msg: `${locked.size} of ${total} right. The red ones are back on top. Try a different box!` };
    }, done);
    draw();
    return h('div', { class: 'jsort' }, h('div', { class: 'jsorttop' }, card, count), h('div', { class: 'jboxes', style: `--n:${s.groups.length}` }, boxes), cb.el);
  };

  R.order = (s, done) => {
    const n = s.items.length, slot = Array(n).fill(null), locked = Array(n).fill(false);
    const chips = shuffled(s.items.map((t, k) => ({ t, k }))).map(c => {
      c.b = h('button', { class: 'jchip', type: 'button' }, c.t);
      c.b.onclick = () => { const i = slot.indexOf(null); if (i < 0) return; slot[i] = c; draw(); };
      return c;
    });
    const lis = s.items.map((_, i) => {
      const b = h('button', { type: 'button' });
      b.onclick = () => { if (locked[i] || !slot[i]) return; slot[i] = null; draw(); };
      return h('li', {}, b);
    });
    const line = h('ol', { class: 'jline' }, lis);
    const draw = () => {
      lis.forEach((li, i) => {
        const c = slot[i];
        li.classList.toggle('jempty', !c); li.classList.toggle('set', !!c); li.classList.toggle('jright', locked[i]);
        if (c) li.classList.remove('jwrong');
        li.firstChild.textContent = c ? c.t : '…'; li.firstChild.disabled = locked[i] || !c;
      });
      chips.forEach(c => { const used = slot.includes(c); c.b.disabled = used; c.b.classList.toggle('used', used); });
      cb.update();
    };
    const cb = checkBar(() => !slot.includes(null) && locked.includes(false), () => {
      let right = 0;
      slot.forEach((c, i) => { if (s.items[c.k] === s.items[i]) { locked[i] = true; right++; } else { slot[i] = null; lis[i].classList.add('jwrong'); } });
      draw();
      return { right, total: n, msg: `${right} of ${n} in the right place. Fill the red gaps again!` };
    }, done);
    draw();
    return h('div', { class: 'jorder' }, line, h('div', { class: 'jpool' }, chips.map(c => c.b)), cb.el);
  };

  R.match = (s, done) => {
    const hues = ['#ffb627', '#5eead4', '#f472b6', '#a78bfa', '#7dd3fc'];
    const pair = new Map(), locked = new Set(); let sel = null;
    const L = s.pairs.map(([l], k) => h('button', { class: 'jm', type: 'button' }, l));
    const order = shuffled(s.pairs.map((_, k) => k));
    const Rb = s.pairs.map(([, r]) => h('button', { class: 'jm', type: 'button' }, r));
    const leftOf = rk => [...pair].find(([, r]) => r === rk)?.[0];
    const draw = () => {
      L.forEach((b, k) => {
        const p = pair.has(k), c = hues[k % hues.length];
        b.classList.toggle('sel', sel === k); b.classList.toggle('paired', p); b.classList.toggle('jright', locked.has(k));
        b.disabled = locked.has(k); b.style.setProperty('--pc', p ? c : '');
        if (p) b.classList.remove('jwrong');
      });
      Rb.forEach((b, rk) => {
        const lk = leftOf(rk);
        b.classList.toggle('paired', lk != null); b.classList.toggle('jright', lk != null && locked.has(lk));
        b.disabled = lk != null && locked.has(lk); b.style.setProperty('--pc', lk != null ? hues[lk % hues.length] : '');
        if (lk != null) b.classList.remove('jwrong');
      });
      cb.update();
    };
    L.forEach((b, k) => b.onclick = () => { if (locked.has(k)) return; pair.delete(k); sel = sel === k ? null : k; draw(); });
    Rb.forEach((b, rk) => b.onclick = () => {
      const lk = leftOf(rk);
      if (lk != null && locked.has(lk)) return;
      if (sel == null) { if (lk != null) { pair.delete(lk); draw(); } else no(b); return; }
      if (lk != null) pair.delete(lk);
      pair.set(sel, rk); sel = null; draw();
    });
    const cb = checkBar(() => pair.size === s.pairs.length && locked.size < s.pairs.length, () => {
      [...pair].forEach(([lk, rk]) => {
        if (lk === rk) locked.add(lk);
        else { pair.delete(lk); L[lk].classList.add('jwrong'); Rb[rk].classList.add('jwrong'); }
      });
      draw();
      return { right: locked.size, total: s.pairs.length, msg: `${locked.size} of ${s.pairs.length} pairs right. Match the red ones again!` };
    }, done);
    draw();
    return h('div', { class: 'jmatchwrap' },
      h('div', { class: 'jmatch' }, h('div', { class: 'jcol' }, L), h('div', { class: 'jlinks', 'aria-hidden': 'true' }), h('div', { class: 'jcol' }, order.map(k => Rb[k]))),
      cb.el);
  };

  R.truefalse = (s, done) => {
    const rows = s.items.map(it => {
      const r = { it, val: null, li: h('li', {}), why: h('p', { class: 'jwhy', hidden: true }) };
      r.t = h('button', { class: 'jtfb t', type: 'button' }, '✓ True'); r.f = h('button', { class: 'jtfb f', type: 'button' }, '✗ False');
      const pick = v => { if (r.li.classList.contains('jdone')) return; r.val = v; pickOn([r.t, r.f], v ? r.t : r.f); r.li.classList.remove('jwrong'); cb.update(); };
      r.t.onclick = () => pick(true); r.f.onclick = () => pick(false);
      r.li.append(h('p', { class: 'jstate' }, it.text), h('div', { class: 'jtfbtns' }, r.t, r.f), r.why);
      return r;
    });
    const cb = checkBar(() => rows.every(r => r.val !== null && !r.li.classList.contains('jwrong')) && rows.some(r => !r.li.classList.contains('jdone')), () => {
      let right = 0;
      rows.forEach(r => {
        if (r.val === r.it.answer) {
          right++; if (!r.li.classList.contains('jdone')) { r.li.classList.add('jdone'); r.t.disabled = r.f.disabled = true; r.why.hidden = false; r.why.textContent = (r.it.answer ? '✓ True. ' : '✓ False. ') + (r.it.why || ''); }
        } else r.li.classList.add('jwrong');
      });
      return { right, total: rows.length };
    }, done);
    return h('div', { class: 'jqwrap' }, h('ul', { class: 'jtf' }, rows.map(r => r.li)), cb.el);
  };

  R.fill = (s, done) => {
    const rows = s.items.map(it => {
      const [a, b] = it.text.split('___');
      const r = { it, val: null, gap: h('span', { class: 'jgap' }, '?'), why: h('p', { class: 'jwhy', hidden: true }) };
      r.li = h('li', {}, h('p', { class: 'jstate' }, a, r.gap, b || ''));
      r.opts = shuffle(it.options).map(o => {
        const btn = h('button', { class: 'jchip', type: 'button' }, o);
        btn.onclick = () => {
          if (r.li.classList.contains('jdone')) return;
          r.val = o; r.gap.textContent = o; r.gap.classList.add('set'); pickOn(r.opts, btn); r.li.classList.remove('jwrong'); cb.update();
        };
        return btn;
      });
      r.li.append(h('div', { class: 'jopts' }, r.opts), r.why);
      return r;
    });
    const cb = checkBar(() => rows.every(r => r.val !== null && !r.li.classList.contains('jwrong')) && rows.some(r => !r.li.classList.contains('jdone')), () => {
      let right = 0;
      rows.forEach(r => {
        if (r.val === r.it.answer) {
          right++; if (!r.li.classList.contains('jdone')) { r.li.classList.add('jdone'); r.opts.forEach(o => o.disabled = true); if (r.it.why) { r.why.hidden = false; r.why.textContent = r.it.why; } }
        } else r.li.classList.add('jwrong');
      });
      return { right, total: rows.length };
    }, done);
    return h('div', { class: 'jqwrap' }, h('ul', { class: 'jfill' }, rows.map(r => r.li)), cb.el);
  };

  R.tapwords = (s, done) => {
    const rows = s.items.map(it => {
      const want = new Set(it.answers.map(norm));
      const r = { want, cnt: h('span', { class: 'jcount' }) };
      r.words = it.sentence.split(/\s+/).map(w => {
        const b = h('button', { class: 'jword', type: 'button', 'aria-pressed': 'false' }, w);
        b.dataset.k = norm(w);
        b.onclick = () => { if (b.classList.contains('jright')) return; const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', String(on)); b.classList.remove('jwrong'); paint(r); };
        return b;
      });
      r.li = h('li', {}, h('p', { class: 'jsentence' }, r.words), r.cnt);
      return r;
    });
    const found = r => new Set(r.words.filter(b => b.classList.contains('on') && r.want.has(b.dataset.k)).map(b => b.dataset.k)).size;
    const picked = r => new Set(r.words.filter(b => b.classList.contains('on')).map(b => b.dataset.k)).size;
    const paint = r => { r.cnt.textContent = `${picked(r)} / ${r.want.size}`; cb.update(); };
    const total = rows.reduce((t, r) => t + r.want.size, 0);
    const cb = checkBar(() => rows.some(r => picked(r)) && rows.some(r => r.words.some(b => b.classList.contains('on') && !b.classList.contains('jright'))), () => {
      let extra = 0;
      rows.forEach(r => r.words.forEach(b => {
        if (!b.classList.contains('on')) return;
        if (r.want.has(b.dataset.k)) { b.classList.add('jright'); b.disabled = true; }
        else { extra++; b.classList.remove('on'); b.classList.add('jwrong'); b.setAttribute('aria-pressed', 'false'); }
      }));
      const right = rows.reduce((t, r) => t + found(r), 0);
      rows.forEach(r => { paint(r); r.cnt.classList.toggle('win', found(r) === r.want.size); });
      const missing = total - right;
      return { right, total, extra, msg: `Found ${right} of ${total}.` + (extra ? ` ${extra} red word${extra > 1 ? 's were' : ' was'} not right.` : '') + (missing ? ` Find ${missing} more, then check again!` : ' Check again!') };
    }, done);
    rows.forEach(paint);
    return h('div', { class: 'jqwrap' }, h('ul', { class: 'jtap' }, rows.map(r => r.li)), cb.el);
  };

  R.activity = (s, done) => {
    const fin = h('button', { class: 'btn', type: 'button' }, '🤝 We did it!');
    fin.onclick = () => { fin.disabled = true; fin.textContent = '✓ Done together'; try { A.chime && A.chime(); A.confetti && A.confetti(60); } catch (e) { /* celebration is optional */ } done(); };
    return h('div', { class: 'jexplain jtogether' },
      art('🤝'),
      h('div', { class: 'jcopy' },
        h('div', { class: 'jtitle' }, h('h3', { tabindex: '-1' }, 'Try it together'), speakBtn(s.text)),
        h('p', { class: 'jtext' }, s.text),
        s.tip && h('p', { class: 'jfact' }, h('b', {}, '👪 Parent tip '), h('span', {}, s.tip)),
        h('div', { class: 'jfinish' }, fin, h('a', { class: 'btn alt', href: s.quiz }, '🎯 Ride the quiz ▶'))));
  };

  /* ---------- the journey panel ---------- */
  A.learnJourney = (subject, lesson) => {
    const src = (A.learn && A.learn[subject] && A.learn[subject][lesson.id]) || null;
    if (!src) return null;
    const quiz = `#/${subject}/quiz/${lesson.id}`;
    const steps = src.concat(lesson.activity ? [{ type: 'activity', text: lesson.activity, tip: lesson.tip, quiz }] : []);
    const solved = steps.map(s => s.type === 'explain');
    let at = 0;

    const dots = steps.map((s, k) => h('li', {}, h('button', { type: 'button', 'aria-label': `Stop ${k + 1}: ${s.title || KIND[s.type]}`, onclick: () => go(k) }, h('span', { class: 'jdot' }), h('small', {}, KIND[s.type] || ''))));
    const track = h('ol', { class: 'jtrack', style: `--n:${steps.length}` }, dots);
    const label = h('span', { class: 'jstop' });
    const stage = h('div', { class: 'jstage', 'aria-live': 'polite' });
    const back = h('button', { class: 'btn alt sm', type: 'button', onclick: () => go(at - 1) }, '← Back');
    const fwd = h('button', { class: 'btn sm', type: 'button', onclick: () => at < steps.length - 1 ? go(at + 1) : (location.hash = quiz) });
    const nudge = h('span', { class: 'jnudge' });

    function paint() {
      dots.forEach((d, k) => { d.className = (k === at ? 'now ' : '') + (solved[k] ? 'ok' : k < at ? 'seen' : ''); d.firstChild.setAttribute('aria-current', k === at ? 'step' : 'false'); });
      track.style.setProperty('--p', at / Math.max(1, steps.length - 1));
      label.textContent = `Stop ${at + 1} of ${steps.length}`;
      back.disabled = at === 0;
      const last = at === steps.length - 1;
      fwd.textContent = last ? 'Ride the quiz ▶' : solved[at] ? 'Next stop →' : 'Skip →';
      fwd.classList.toggle('alt', !solved[at] && !last);
      nudge.textContent = solved[at] ? (steps[at].type === 'explain' ? '' : '⭐ Brilliant!') : '';
    }
    function go(k) {
      if (k < 0 || k >= steps.length) return;
      at = k; const s = steps[k];
      const body = R[s.type] ? R[s.type](s, () => { if (!solved[k]) { solved[k] = true; if (at === k) paint(); } }) : h('p', {}, '');
      const head = s.type === 'explain' || s.type === 'activity' ? null :
        h('div', { class: 'jask' }, h('span', { class: 'jkind' }, KIND[s.type]), h('h3', { tabindex: '-1' }, s.title), (s.prompt || HINT[s.type]) && h('p', { class: 'sub' }, s.prompt || HINT[s.type]));
      stage.replaceChildren(h('div', { class: `jstep j-${s.type}` }, head, body));
      paint();
      const t = stage.querySelector('h3'); t && t.focus({ preventScroll: true });
    }

    const panel = h('section', { class: 'panel journey' },
      h('header', { class: 'jhead' }, h('h2', {}, 'Let’s learn'), label),
      track, stage,
      h('footer', { class: 'jnav' }, back, nudge, fwd));
    go(0);
    return panel;
  };
})(window.A);
