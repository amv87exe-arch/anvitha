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
    sort: 'Read the card, then tap the right box.',
    order: 'Tap the pieces in the right order.',
    match: 'Tap one on the left, then its partner on the right.',
    truefalse: 'Is it true or false? Tap to decide.',
    fill: 'Choose the word that fits the gap.',
    tapwords: 'Tap the words in each sentence.'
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

  R.sort = (s, done) => {
    const items = shuffle(s.items); let i = 0;
    const lists = {};
    const card = h('div', { class: 'jsortcard', 'aria-live': 'polite' });
    const count = h('span', { class: 'jcount' });
    const show = () => {
      if (i >= items.length) { card.replaceChildren(h('span', { class: 'jdone' }, '🎉 All sorted!')); count.textContent = `${items.length} of ${items.length}`; done(); return; }
      const it = items[i];
      card.replaceChildren(it.art && h('span', { class: 'jcart', 'aria-hidden': 'true' }, it.art), h('b', {}, it.text));
      count.textContent = `${i + 1} of ${items.length}`;
    };
    const boxes = s.groups.map(g => {
      lists[g] = h('ul', { class: 'jbin' });
      const b = h('button', { class: 'jbox', type: 'button' }, h('b', {}, g), lists[g]);
      b.onclick = () => {
        if (i >= items.length) return;
        const it = items[i];
        if (it.group === g) { ok(); lists[g].append(h('li', {}, it.art ? `${it.art} ${it.text}` : it.text)); i++; show(); }
        else { no(b); no(card); }
      };
      return b;
    });
    show();
    return h('div', { class: 'jsort' }, h('div', { class: 'jsorttop' }, card, count), h('div', { class: 'jboxes', style: `--n:${s.groups.length}` }, boxes));
  };

  R.order = (s, done) => {
    let next = 0;
    const line = h('ol', { class: 'jline' }, s.items.map(() => h('li', { class: 'jempty' }, '…')));
    const pool = h('div', { class: 'jpool' }, shuffled(s.items.map((t, k) => ({ t, k }))).map(({ t, k }) => {
      const b = h('button', { class: 'jchip', type: 'button' }, t);
      b.onclick = () => {
        if (k === next || s.items[next] === t) {
          ok(); const li = line.children[next]; li.textContent = t; li.className = 'set'; b.disabled = true; b.classList.add('used');
          if (++next === s.items.length) { line.classList.add('win'); done(); }
        } else no(b);
      };
      return b;
    }));
    return h('div', { class: 'jorder' }, line, pool);
  };

  R.match = (s, done) => {
    let pick = null, left = 0; const hues = ['#ffb627', '#5eead4', '#f472b6', '#a78bfa', '#7dd3fc'];
    const L = s.pairs.map(([l], k) => h('button', { class: 'jm', type: 'button', 'data-k': k }, l));
    const Rb = shuffled(s.pairs.map(([, r], k) => ({ r, k }))).map(({ r, k }) => h('button', { class: 'jm', type: 'button', 'data-k': k }, r));
    L.forEach(b => b.onclick = () => { if (b.disabled) return; L.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); pick = b; });
    Rb.forEach(b => b.onclick = () => {
      if (b.disabled) return;
      if (!pick) { no(b); return; }
      if (pick.dataset.k === b.dataset.k) {
        ok(); const c = hues[left % hues.length];
        [pick, b].forEach(x => { x.disabled = true; x.classList.remove('sel'); x.classList.add('paired'); x.style.setProperty('--pc', c); });
        pick = null; if (++left === s.pairs.length) done();
      } else { no(b); no(pick); }
    });
    return h('div', { class: 'jmatch' }, h('div', { class: 'jcol' }, L), h('div', { class: 'jlinks', 'aria-hidden': 'true' }), h('div', { class: 'jcol' }, Rb));
  };

  R.truefalse = (s, done) => {
    let n = 0;
    return h('ul', { class: 'jtf' }, s.items.map(it => {
      const why = h('p', { class: 'jwhy', hidden: true });
      const li = h('li', {});
      const tap = (val, b) => {
        if (li.classList.contains('jdone')) return;
        if (val === it.answer) {
          ok(); li.classList.add('jdone'); b.classList.add('on');
          why.hidden = false; why.textContent = (it.answer ? '✓ True. ' : '✓ False. ') + (it.why || '');
          if (++n === s.items.length) done();
        } else { no(b); why.hidden = false; why.textContent = 'Not quite — read it again and try once more.'; }
      };
      const t = h('button', { class: 'jtfb t', type: 'button' }, '✓ True'), f = h('button', { class: 'jtfb f', type: 'button' }, '✗ False');
      t.onclick = () => tap(true, t); f.onclick = () => tap(false, f);
      li.append(h('p', { class: 'jstate' }, it.text), h('div', { class: 'jtfbtns' }, t, f), why);
      return li;
    }));
  };

  R.fill = (s, done) => {
    let n = 0;
    return h('ul', { class: 'jfill' }, s.items.map(it => {
      const [a, b] = it.text.split('___');
      const gap = h('span', { class: 'jgap' }, '?');
      const why = h('p', { class: 'jwhy', hidden: true });
      const li = h('li', {}, h('p', { class: 'jstate' }, a, gap, b || ''));
      const opts = h('div', { class: 'jopts' }, shuffle(it.options).map(o => {
        const btn = h('button', { class: 'jchip', type: 'button' }, o);
        btn.onclick = () => {
          if (li.classList.contains('jdone')) return;
          if (o === it.answer) {
            ok(); li.classList.add('jdone'); gap.textContent = o; gap.classList.add('set'); btn.classList.add('on');
            if (it.why) { why.hidden = false; why.textContent = it.why; }
            if (++n === s.items.length) done();
          } else no(btn);
        };
        return btn;
      }));
      li.append(opts, why);
      return li;
    }));
  };

  R.tapwords = (s, done) => {
    let left = s.items.reduce((t, it) => t + new Set(it.answers.map(norm)).size, 0);
    return h('ul', { class: 'jtap' }, s.items.map(it => {
      const want = new Set(it.answers.map(norm)), got = new Set();
      const cnt = h('span', { class: 'jcount' }, `0 / ${want.size}`);
      const words = it.sentence.split(/\s+/).map(w => {
        const b = h('button', { class: 'jword', type: 'button' }, w);
        b.onclick = () => {
          const k = norm(w);
          if (b.classList.contains('on')) return;
          if (want.has(k)) {
            ok(); b.classList.add('on');
            if (!got.has(k)) { got.add(k); left--; cnt.textContent = `${got.size} / ${want.size}`; if (got.size === want.size) cnt.classList.add('win'); }
            if (left === 0) done();
          } else no(b);
        };
        return b;
      });
      return h('li', {}, h('p', { class: 'jsentence' }, words), cnt);
    }));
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
