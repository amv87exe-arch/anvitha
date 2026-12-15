'use strict';
(() => {
  const { h, ri, pick, shuffle, numOpts } = A;
  const NAMES = ['Anvitha', 'Meera', 'Arjun', 'Riya', 'Kabir', 'Diya', 'Rohan', 'Ishaan', 'Sneha', 'Aarav'];
  const THINGS = ['stickers', 'marbles', 'laddoos', 'mangoes', 'pencils', 'books', 'bangles', 'balloons'];
  const PLACES = ['Ones', 'Tens', 'Hundreds', 'Thousands'];
  const Q = (prompt, answer, extra) => Object.assign({ prompt, answer: String(answer), input: true }, extra);
  const C = (prompt, answer, options, extra) => Object.assign({ prompt, answer: String(answer), options: options.map(String) }, extra);
  const L = () => A.state.level;

  /* ---------- svg helpers ---------- */
  const clockSVG = (hr, min) => {
    let s = '<svg viewBox="0 0 100 100" class="clock"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#0b1a3a" stroke-width="3"/>';
    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30, r1 = i % 5 === 0 ? 41 : 44;
      s += `<line x1="${50 + r1 * Math.sin(a)}" y1="${50 - r1 * Math.cos(a)}" x2="${50 + 46 * Math.sin(a)}" y2="${50 - 46 * Math.cos(a)}" stroke="#999" stroke-width="${i % 5 === 0 ? 1.2 : .5}"/>`;
    }
    for (let i = 1; i <= 12; i++) {
      const a = i * Math.PI / 6;
      s += `<text x="${50 + 33 * Math.sin(a)}" y="${50 - 33 * Math.cos(a) + 3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="#27243a">${i}</text>`;
    }
    const ha = ((hr % 12) + min / 60) * Math.PI / 6, ma = min * Math.PI / 30;
    s += `<line x1="50" y1="50" x2="${50 + 21 * Math.sin(ha)}" y2="${50 - 21 * Math.cos(ha)}"     stroke="#2f5fd6" stroke-width="3.5" stroke-linecap="round"/>`;
        s += `<line x1="50" y1="50" x2="${50 + 32 * Math.sin(ma)}" y2="${50 - 32 * Math.cos(ma)}" stroke="#e8364a" stroke-width="2" stroke-linecap="round"/>`;
    return s + '<circle cx="50" cy="50" r="2.5" fill="#27243a"/></svg>';
  };
  const fmtTime = (hr, m) => `${hr}:${String(m).padStart(2, '0')}`;
  const timeWords = (hr, m) => {
    const nx = hr % 12 + 1;
    if (m === 0) return `${hr} o'clock`;
    if (m === 15) return `quarter past ${hr}`;
    if (m === 30) return `half past ${hr}`;
    if (m === 45) return `quarter to ${nx}`;
    return m < 30 ? `${m} minutes past ${hr}` : `${60 - m} minutes to ${nx}`;
  };

  const pieSVG = (n, shaded, clickable) => {
    let s = '<svg viewBox="0 0 100 100" class="pie">';
    const set = shaded instanceof Set ? shaded : new Set([...Array(shaded).keys()]);
    for (let i = 0; i < n; i++) {
      const a1 = -Math.PI / 2 + i * 2 * Math.PI / n, a2 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / n;
      const p = (a) => `${50 + 45 * Math.cos(a)} ${50 + 45 * Math.sin(a)}`;
      s += `<path ${clickable ? `data-i="${i}"` : ''} d="M50 50 L${p(a1)} A45 45 0 ${2 * Math.PI / n > Math.PI ? 1 : 0} 1 ${p(a2)} Z" fill="${set.has(i) ? '#ffb020' : '#fff'}" stroke="#0b1a3a" stroke-width="1.8"/>`;
    }
    return s + '</svg>';
  };

  const shapeDefs = {
    triangle: { sides: 3, svg: '<polygon points="50,10 90,88 10,88"' },
    square: { sides: 4, svg: '<rect x="15" y="15" width="70" height="70"' },
    rectangle: { sides: 4, svg: '<rect x="8" y="27" width="84" height="46"' },
    circle: { sides: 0, svg: '<circle cx="50" cy="50" r="40"' },
    pentagon: { sides: 5, poly: 5 },
    hexagon: { sides: 6, poly: 6 },
    octagon: { sides: 8, poly: 8 }
  };
  const shapeSVG = (name, fill = '#ffd1d6') => {
    const d = shapeDefs[name];
    let el = d.svg;
    if (d.poly) {
      const pts = [...Array(d.poly).keys()].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / d.poly; return `${(50 + 42 * Math.cos(a)).toFixed(1)},${(52 + 42 * Math.sin(a)).toFixed(1)}`; });
      el = `<polygon points="${pts.join(' ')}"`;
    }
    return `<svg viewBox="0 0 100 100">${el} fill="${fill}" stroke="#0b1a3a" stroke-width="3"/></svg>`;
  };

  /* ---------- step explainers ---------- */
  const digits = n => String(n).split('').reverse().map(Number);
  const addSteps = (a, b) => {
    const x = digits(a), y = digits(b), n = Math.max(x.length, y.length);
    let c = 0; const out = [];
    for (let i = 0; i < n; i++) {
      const p = x[i] || 0, q = y[i] || 0, s = p + q + c;
      out.push(`${PLACES[i]}: ${p} + ${q}${c ? ' + 1 (carry)' : ''} = ${s}${s > 9 ? ` → write ${s % 10}, carry 1` : ''}`);
      c = s > 9 ? 1 : 0;
    }
    if (c) out.push(`The last carry 1 becomes ${PLACES[n] || 'the next place'}.`);
    return out.join('\n');
  };
  const subSteps = (a, b) => {
    const x = digits(a), y = digits(b); let br = 0; const out = [];
    for (let i = 0; i < x.length; i++) {
      let p = x[i] - br; const q = y[i] || 0; br = 0;
      if (p < q) { p += 10; br = 1; out.push(`${PLACES[i]}: borrow 1 → ${p} − ${q} = ${p - q}`); }
      else out.push(`${PLACES[i]}: ${p} − ${q} = ${p - q}`);
    }
    return out.join('\n');
  };

  /* ---------- generators ---------- */
  const wordProblem = () => {
    const l = L(), n = pick(NAMES), m = pick(NAMES.filter(x => x !== n)), t = pick(THINGS);
    const kind = pick(['add', 'sub', 'mul', 'div']);
    if (kind === 'add') {
      const a = l === 1 ? ri(10, 40) : ri(30, l === 2 ? 70 : 480), b = l === 1 ? ri(5, 30) : ri(15, l === 2 ? 60 : 450);
      return Q(`${n} has ${a} ${t}. ${m} gives ${n} ${b} more.\nHow many ${t} does ${n} have now?`, a + b, { explain: `${a} + ${b} = ${a + b}` });
    }
    if (kind === 'sub') {
      const a = l === 1 ? ri(30, 60) : ri(60, l === 2 ? 99 : 900), b = ri(10, a - 5);
      return Q(`${n} had ${a} ${t}. ${n} gave ${b} to ${m}.\nHow many ${t} are left?`, a - b, { explain: `${a} − ${b} = ${a - b}` });
    }
    if (kind === 'mul') {
      const a = l === 1 ? pick([2, 5, 10]) : ri(2, 10), b = ri(2, 10);
      return Q(`One box has ${a} ${t}.\nHow many ${t} are in ${b} boxes?`, a * b, { explain: `${b} groups of ${a} = ${b} × ${a} = ${a * b}` });
    }
    const b = l === 1 ? pick([2, 5, 10]) : ri(2, 10), q = ri(2, 10);
    return Q(`${b * q} ${t} are shared equally among ${b} children.\nHow many does each child get?`, q, { explain: `${b * q} ÷ ${b} = ${q} because ${b} × ${q} = ${b * q}` });
  };

  const genNumbers = () => {
    const l = L(), max = l === 1 ? 99 : l === 2 ? 999 : 9999;
    const t = ri(1, 6);
    if (t === 1) {
      const N = l === 1 ? ri(10, 99) : l === 2 ? ri(100, 999) : ri(1000, 9999), s = String(N), pos = ri(0, s.length - 1), d = +s[pos], pv = d * Math.pow(10, s.length - 1 - pos);
      if (d === 0) return genNumbers();
      const opts = new Set([pv, d, d * 10, d * 100, d * 1000]); const arr = [...opts].filter(v => v !== pv).slice(0, 3);
      return C(`What is the value of the digit ${d} in ${N}?`, pv, [pv, ...arr], { explain: `${d} is in the ${PLACES[s.length - 1 - pos]} place, so its value is ${pv}.` });
    }
    if (t === 2) {
      const hh = l === 1 ? 0 : ri(1, 9), tt = ri(1, 9), oo = ri(0, 9), N = hh * 100 + tt * 10 + oo;
      const txt = (hh ? `${hh} hundreds + ` : '') + `${tt} tens + ${oo} ones`;
      return C(`${txt} = ?`, N, numOpts(N, 20, 1), { explain: `${hh * 100} + ${tt * 10} + ${oo} = ${N}` });
    }
    if (t === 3) {
      const a = ri(10, max); let b = ri(10, max); while (b === a) b = ri(10, max);
      const big = Math.random() < .5;
      return C(`Which number is ${big ? 'bigger' : 'smaller'}?`, big ? Math.max(a, b) : Math.min(a, b), [a, b], { explain: `${Math.max(a, b)} > ${Math.min(a, b)}`, optClass: 'bigopt' });
    }
    if (t === 4) {
      const N = ri(11, max - 1), k = pick(l === 3 ? [10, 100, 1] : [10, 1]);
      const up = Math.random() < .5 || N - k < 0;
      return Q(`What is ${k === 1 ? '1' : k} ${up ? 'more' : 'less'} than ${N}?`, up ? N + k : N - k, { explain: `${N} ${up ? '+' : '−'} ${k} = ${up ? N + k : N - k}` });
    }
    if (t === 5) {
      const N = ri(10, max);
      return C(`Which number is written as “${A.words(N)}”?`, N, numOpts(N, l === 1 ? 10 : 40, 1), { explain: `${A.words(N)} = ${N}` });
    }
    const N = ri(10, max - 1), after = Math.random() < .5;
    return Q(`Which number comes just ${after ? 'after' : 'before'} ${N}?`, after ? N + 1 : N - 1);
  };

  const genAddSub = () => {
    const l = L();
    if (Math.random() < 0.25) return wordProblem();
    const add = Math.random() < .5; let a, b;
    if (l === 1) {
      do {
        if (add) { const t1 = ri(1, 6), o1 = ri(0, 9); a = t1 * 10 + o1; b = ri(0, 9 - t1) * 10 + ri(0, 9 - o1); }
        else { const t1 = ri(2, 9), o1 = ri(0, 9); a = t1 * 10 + o1; b = ri(0, t1) * 10 + ri(0, o1); }
      } while (b === 0 || (!add && b >= a));
    } else if (l === 2) {
      do { a = ri(11, 90); b = ri(11, 90); } while (add ? a + b > 100 || (a % 10) + (b % 10) < 10 : a <= b || (a % 10) >= (b % 10));
    } else {
      do { a = ri(100, 900); b = ri(100, 900); } while (add ? a + b > 999 : a <= b);
    }
    return Q(add ? `${a} + ${b} = ?` : `${a} − ${b} = ?`, add ? a + b : a - b, { explain: add ? addSteps(a, b) : subSteps(a, b) });
  };

  const genMult = () => {
    const l = L(), tables = l === 1 ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10];
    if (l === 3 && Math.random() < .3) { const a = ri(11, 25), b = ri(2, 5); return Q(`${a} × ${b} = ?`, a * b, { explain: `${a} × ${b} = ${a * b}` }); }
    const a = pick(tables), b = ri(1, 10);
    if (l === 3 && Math.random() < .4) return Q(`${a} × ? = ${a * b}`, b, { explain: `${a} × ${b} = ${a * b}` });
    if (Math.random() < .2) return wordProblem();
    return Q(`${a} × ${b} = ?`, a * b, { explain: `${[...Array(b)].map(() => a).join(' + ')} = ${a * b}` });
  };

  const genDiv = () => {
    const l = L(), ds = l === 1 ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10];
    const b = pick(ds), q = ri(1, 10), a = b * q;
    if (l === 3 && Math.random() < .35) return Q(`? ÷ ${b} = ${q}`, a, { explain: `${b} × ${q} = ${a}` });
    if (Math.random() < .25) return wordProblem();
    return Q(`${a} ÷ ${b} = ?`, q, { explain: `${b} × ${q} = ${a}, so ${a} ÷ ${b} = ${q}` });
  };

  const genFractions = () => {
    const l = L(); const ns = l === 1 ? [2, 4] : l === 2 ? [2, 3, 4] : [2, 3, 4, 6, 8];
    if (Math.random() < .3) {
      const t = ri(1, 3);
      if (t === 1) { const x = ri(1, 20) * 2; return Q(`Half of ${x} = ?`, x / 2, { explain: `Half means 2 equal parts: ${x} ÷ 2 = ${x / 2}` }); }
      if (t === 2) { const x = ri(1, 12) * 4; return Q(`A quarter of ${x} = ?`, x / 4, { explain: `Quarter means 4 equal parts: ${x} ÷ 4 = ${x / 4}` }); }
      const x = ri(5, l === 3 ? 100 : 40); return Q(`Double ${x} = ?`, x * 2, { explain: `${x} + ${x} = ${x * 2}` });
    }
    const n = pick(ns), k = ri(1, n - 1), ans = `${k}/${n}`;
    const opts = new Set([ans]); let g = 0;
    while (opts.size < 4 && g++ < 100) { const nn = pick(ns), kk = ri(1, nn - 1); opts.add(`${kk}/${nn}`); }
    return C('What fraction is shaded?', ans, [...opts], { promptHtml: pieSVG(n, k), explain: `${k} of the ${n} equal parts are shaded.`, optClass: 'bigopt' });
  };

  const genTime = () => {
    const l = L();
    if (l >= 2 && Math.random() < .2) {
      const q = pick([
        ['How many days are in a week?', 7], ['How many months are in a year?', 12], ['How many minutes are in one hour?', 60],
        ['How many hours are in one day?', 24], ['How many days are in a leap-year February?', 29], ['How many days are in January?', 31], ['How many days are in April?', 30]]);
      return Q(q[0], q[1]);
    }
    const mins = l === 1 ? [0, 30] : l === 2 ? [0, 15, 30, 45] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
    const hr = ri(1, 12), m = pick(mins), ans = fmtTime(hr, m);
    const opts = new Set([ans]); let g = 0;
    while (opts.size < 4 && g++ < 100) opts.add(fmtTime(Math.random() < .5 ? hr : ri(1, 12), pick(mins)));
    return C('What time is it?', ans, [...opts], { promptHtml: clockSVG(hr, m), explain: `The short blue hand is the hour hand, the long red hand is the minute hand: ${timeWords(hr, m)}.`, optClass: 'bigopt' });
  };

  const ITEMS = [['🍎', 'apple'], ['🍌', 'banana'], ['🍪', 'biscuit pack'], ['✏️', 'pencil'], ['🍦', 'ice cream'], ['📒', 'notebook'], ['🎈', 'balloon'], ['🍫', 'chocolate']];
  const genMoney = () => {
    const l = L(), t = ri(1, 3);
    if (t === 3 && l >= 2) {
      const note = pick([5, 10, 20, 50]), k = ri(2, 10);
      if (Math.random() < .5) return Q(`How many ₹${note} notes make ₹${note * k}?`, k, { explain: `${note * k} ÷ ${note} = ${k}` });
      return Q(`${k} notes of ₹${note} = ₹ ?`, note * k, { explain: `${k} × ${note} = ${note * k}` });
    }
    const [e1, n1] = pick(ITEMS); let [e2, n2] = pick(ITEMS); while (n2 === n1) [e2, n2] = pick(ITEMS);
    const hi = l === 1 ? 10 : l === 2 ? 50 : 60;
    const p1 = ri(1, hi), p2 = ri(1, hi);
    if (l === 3 && t === 2) {
      const pay = 100, cost = p1 + p2 > 99 ? p1 : p1 + p2;
      return Q(`${e1}${cost === p1 ? '' : e2} costs ₹${cost}.\nYou pay ₹100. How much change do you get? (₹)`, pay - cost, { explain: `100 − ${cost} = ${pay - cost}` });
    }
    return Q(`${e1} costs ₹${p1}. ${e2} costs ₹${p2}.\nHow much for both? (₹)`, p1 + p2, { explain: `${p1} + ${p2} = ${p1 + p2}` });
  };

  const UNIT_Q = [['the length of a pencil', 'cm'], ['the length of a classroom', 'm'], ['the weight of an apple', 'g'], ['the weight of a bag of rice', 'kg'],
    ['the water in a bucket', 'L'], ['the medicine in a spoon', 'mL'], ['the height of a door', 'm'], ['the weight of a feather', 'g']];
  const genMeasure = () => {
    const l = L();
    if (l === 1) {
      if (Math.random() < .6) { const [what, u] = pick(UNIT_Q); return C(`Which unit is best for ${what}?`, u, [u, ...shuffle(['cm', 'm', 'g', 'kg', 'L', 'mL'].filter(x => x !== u)).slice(0, 3)], { explain: `We use ${u} for ${what}.` }); }
      const k = ri(1, 9); return Q(`${k} m = ? cm`, k * 100, { explain: '1 m = 100 cm' });
    }
    const t = ri(1, 4);
    if (t === 1) { const k = ri(1, 9); return Q(`${k} m = ? cm`, k * 100, { explain: '1 m = 100 cm' }); }
    if (t === 2) { const k = ri(1, 9); return Q(`${k} kg = ? g`, k * 1000, { explain: '1 kg = 1000 g' }); }
    if (t === 3) { const k = ri(1, 9); return Q(`${k} L = ? mL`, k * 1000, { explain: '1 L = 1000 mL' }); }
    if (l === 3) {
      const a = ri(1, 5), b = ri(10, 90); return Q(`${a} m ${b} cm = ? cm`, a * 100 + b, { explain: `${a} m = ${a * 100} cm, and ${a * 100} + ${b} = ${a * 100 + b}` });
    }
    return Q(`500 g + 500 g = ? g`, 1000, { explain: '1000 g = 1 kg' });
  };

  const EMO = ['🔴', '🔵', '🟡', '🟢', '⭐', '🌙', '🍎', '🍌'];
  const genShapes = () => {
    const l = L(), names = l === 1 ? ['triangle', 'square', 'rectangle', 'circle'] : l === 2 ? ['triangle', 'square', 'rectangle', 'circle', 'pentagon', 'hexagon'] : Object.keys(shapeDefs);
    const t = ri(1, 3);
    if (t === 1) { const s = pick(names); return C('What is this shape?', s, names.length > 4 ? [s, ...shuffle(names.filter(x => x !== s)).slice(0, 3)] : names, { promptHtml: shapeSVG(s) }); }
    if (t === 2) { const s = pick(names.filter(x => x !== 'circle' && x !== 'rectangle')); return C('How many sides does this shape have?', shapeDefs[s].sides, numOpts(shapeDefs[s].sides, 3, 0), { promptHtml: shapeSVG(s), explain: `A ${s} has ${shapeDefs[s].sides} sides and ${shapeDefs[s].sides} corners.` }); }
    if (Math.random() < .5) {
      const step = pick(l === 1 ? [1, 2, 5, 10] : [3, 4, 6, 7, 8, 9, 20, 25]), s = l === 3 ? ri(20, 60) : ri(1, 20), dec = l === 3 && Math.random() < .4;
      const seq = [...Array(4).keys()].map(i => dec ? s + step * 5 - step * i : s + step * i);
      const nxt = dec ? seq[3] - step : seq[3] + step;
      return Q(`What comes next?\n${seq.join(', ')}, __`, nxt, { explain: `The pattern ${dec ? 'goes down' : 'goes up'} by ${step} each time.` });
    }
    const set = shuffle(EMO).slice(0, 3), unit = pick([[0, 1], [0, 1, 2], [0, 0, 1]]);
    const seq = [...Array(7).keys()].map(i => set[unit[i % unit.length]]);
    const ans = seq[6];
    return C(`What comes next?\n${seq.slice(0, 6).join(' ')} __`, ans, [...new Set([ans, ...set, EMO.find(e => !set.includes(e))])].slice(0, 4), { explain: 'Look for the group that repeats.' });
  };

  const genMixed = () => pick([genNumbers, genAddSub, genMult, genDiv, genFractions, genTime, genMoney, genMeasure, genShapes, wordProblem, genRoman, genData])();

  /* ---------- learn widgets ---------- */
  const learnNumbers = () => {
    const v = { th: 1, hu: 3, te: 4, on: 7 };
    const out = h('div');
    const PLACE = [['th', 'Thousands', 1000, 'cube'], ['hu', 'Hundreds', 100, 'flat'], ['te', 'Tens', 10, 'rod'], ['on', 'Ones', 1, 'unit']];
    const col = ([k, label, , blk]) => h('div', { class: 'pvcol pv-' + k },
      h('strong', {}, label),
      h('div', { class: 'blocks', 'aria-hidden': 'true' }, [...Array(v[k])].map(() => h('i', { class: blk }))),
      h('div', { class: 'digit' }, v[k]),
      h('div', { class: 'step' },
        h('button', { 'aria-label': `Remove one from ${label}`, onclick: () => { if (v[k] > 0) { v[k]--; paint(); } } }, '−'),
        h('button', { 'aria-label': `Add one to ${label}`, onclick: () => { if (v[k] < 9) { v[k]++; paint(); } else if (k !== 'th') { const up = PLACE[PLACE.findIndex(p => p[0] === k) - 1][0]; if (v[up] < 9) { v[k] = 0; v[up]++; A.toast(`10 ${label.toLowerCase()} make 1 ${PLACE.find(p => p[0] === up)[1].toLowerCase().slice(0, -1)}!`); paint(); } } } }, '+')));
    const paint = () => {
      const N = v.th * 1000 + v.hu * 100 + v.te * 10 + v.on;
      out.replaceChildren(
        h('div', { class: 'pv' }, PLACE.map(col)),
        h('div', { class: 'pvread' },
          h('div', { class: 'bignum' }, N.toLocaleString('en-IN')),
          h('p', { class: 'words' }, N === 0 ? 'zero' : A.words(N)),
          h('p', { class: 'expand' }, `${v.th * 1000} + ${v.hu * 100} + ${v.te * 10} + ${v.on} = ${N}`),
          h('button', { class: 'btn alt sm', onclick: () => A.speak(String(N), 'en-IN') }, '🔊 Say it')));
    };
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '🧱 Build a number'),
      h('p', { class: 'sub' }, 'Press + and − on each place. Add a tenth one and watch it swap up to the next place, just like carrying!'), out,
      h('p', { class: 'note' }, 'Indian schools write big numbers with commas after the thousands: 4,321. Italy writes 4.321. Same number, different separator.'));
  };

  const learnAddSub = () => {
    let a = 47, b = 38, add = true;
    const out = h('pre'), ia = h('input', { type: 'number', value: a, min: 0, max: 999 }), ib = h('input', { type: 'number', value: b, min: 0, max: 999 });
    const paint = () => {
      a = Math.max(0, Math.min(999, +ia.value || 0)); b = Math.max(0, Math.min(999, +ib.value || 0));
      if (!add && b > a) { out.textContent = 'For take-away, the first number must be bigger.'; return; }
      const res = add ? a + b : a - b;
      out.textContent = `${a} ${add ? '+' : '−'} ${b} = ${res}\n\n` + (add ? addSteps(a, b) : subSteps(a, b));
    };
    ia.oninput = paint; ib.oninput = paint; paint();
    const sw = h('div', { class: 'tabs' }, ['+', '−'].map((s, i) => h('button', { class: (i === 0) === add ? 'on' : '', onclick: e => { add = i === 0; sw.querySelectorAll('button').forEach((b2, j) => b2.classList.toggle('on', j === i)); paint(); } }, s)));
    return h('div', { class: 'panel col-calc' }, h('h3', {}, '🧮 Column method helper'), h('p', { class: 'sub' }, 'Start from the Ones (right side). Carry when ≥ 10, borrow when too small.'),
      h('div', { class: 'row' }, ia, sw, ib), out);
  };

  const learnMult = () => {
    let n = 3, k = 4;
    const out = h('div');
    const paint = () => {
      out.replaceChildren(
        h('div', { class: 'tabs' }, [2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => h('button', { class: x === n ? 'on' : '', onclick: () => { n = x; paint(); } }, `×${x}`))),
        h('div', { class: 'tbl' }, [...Array(10).keys()].map(i => h('button', { class: i + 1 === k ? 'on' : '', onclick: () => { k = i + 1; A.speak(`${n} times ${k} is ${n * k}`, 'en-IN'); paint(); } }, `${n} × ${i + 1} = ${n * (i + 1)}`))),
        h('p', {}, `${k} groups of ${n} = ${k} × ${n} = ${n * k}`),
        h('div', { class: 'emojis' }, [...Array(k)].map(() => '🟠'.repeat(n)).join('\n').split('\n').map(r => h('div', {}, r))));
    };
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '✖️ Times tables'), h('p', { class: 'sub' }, 'Tap a row to see the groups and hear it. Multiplication = repeated addition.'), out);
  };

  const learnDiv = () => {
    let total = 12, groups = 3;
    const out = h('div');
    const paint = () => {
      const each = Math.floor(total / groups), rem = total % groups;
      out.replaceChildren(
        h('div', { class: 'row' }, h('label', {}, `Total: ${total} `, h('input', { type: 'range', min: 2, max: 30, value: total, oninput: e => { total = +e.target.value; paint(); } })),
          h('label', {}, `Groups: ${groups} `, h('input', { type: 'range', min: 2, max: 6, value: groups, oninput: e => { groups = +e.target.value; paint(); } }))),
        h('div', { class: 'groups', style: 'margin:12px 0' }, [...Array(groups)].map(() => h('div', { class: 'emojis' }, '🍬'.repeat(each)))),
        h('p', {}, `${total} ÷ ${groups} = ${each}` + (rem ? `  (${rem} left over)` : '')),
        h('p', { class: 'sub' }, rem ? 'Some sweets are left over – we say remainder.' : `Check: ${groups} × ${each} = ${total} ✔`));
    };
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '🍬 Share equally'), h('p', { class: 'sub' }, 'Division means sharing into equal groups.'), out);
  };

  const learnFractions = () => {
    let n = 4; let sel = new Set([0]);
    const out = h('div');
    const names = { '1/2': 'one half', '1/4': 'one quarter', '2/4': 'two quarters = one half', '3/4': 'three quarters', '1/3': 'one third', '2/3': 'two thirds' };
    const paint = () => {
      const f = `${sel.size}/${n}`;
      const holder = h('div', { html: pieSVG(n, sel, true), style: 'text-align:center' });
      holder.addEventListener('click', e => { const i = e.target.dataset && e.target.dataset.i; if (i === undefined) return; sel.has(+i) ? sel.delete(+i) : sel.add(+i); paint(); });
      out.replaceChildren(
        h('div', { class: 'tabs' }, [2, 3, 4, 6, 8].map(x => h('button', { class: x === n ? 'on' : '', onclick: () => { n = x; sel = new Set([0]); paint(); } }, `${x} parts`))),
        holder, h('div', { class: 'bignum' }, f), h('p', { style: 'text-align:center' }, names[f] || `${sel.size} out of ${n} equal parts`));
    };
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '🍕 Pizza fractions'), h('p', { class: 'sub' }, 'Tap the slices to colour them. The bottom number = equal parts. The top number = coloured parts.'), out);
  };

  const learnTime = () => {
    let hr = 3, m = 15;
    const out = h('div', { style: 'text-align:center' });
    const paint = () => {
      out.replaceChildren(h('div', { html: clockSVG(hr, m) }), h('div', { class: 'bignum' }, fmtTime(hr, m)), h('p', {}, timeWords(hr, m)),
        h('div', { class: 'row', style: 'justify-content:center' },
          h('label', {}, `Hour ${hr} `, h('input', { type: 'range', min: 1, max: 12, value: hr, oninput: e => { hr = +e.target.value; paint(); } })),
          h('label', {}, `Minutes ${m} `, h('input', { type: 'range', min: 0, max: 55, step: 5, value: m, oninput: e => { m = +e.target.value; paint(); } }))));
    };
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '🕒 Learn the clock'),
      h('p', { class: 'sub' }, 'Short blue hand = hours. Long red hand = minutes. Each number on the clock = 5 minutes. 1 hour = 60 minutes, 1 day = 24 hours.'), out,
      h('p', { class: 'note' }, 'Months: Jan 31 · Feb 28/29 · Mar 31 · Apr 30 · May 31 · Jun 30 · Jul 31 · Aug 31 · Sep 30 · Oct 31 · Nov 30 · Dec 31'));
  };

  const learnMoney = () => {
    let total = 0, list = [];
    const out = h('div');
    const paint = () => {
      out.replaceChildren(h('div', { class: 'row' }, [1, 2, 5, 10, 20, 50, 100, 500].map(v => h('button', { class: 'btn sm', onclick: () => { total += v; list.push(v); paint(); } }, (v >= 10 ? '💵 ' : '🪙 ') + '₹' + v))),
        h('div', { class: 'bignum' }, '₹' + total), h('p', {}, list.length ? list.join(' + ') + ' = ' + total : 'Tap coins and notes to add money.'),
        h('button', { class: 'btn alt sm', onclick: () => { total = 0; list = []; paint(); } }, 'Clear'));
    };
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '₹ Indian money'), h('p', { class: 'sub' }, '₹1 coin, ₹2, ₹5, ₹10 coin; notes ₹10, ₹20, ₹50, ₹100, ₹200, ₹500. Change = money you give − price.'), out);
  };

  const learnMeasure = () => {
    const conv = (label, f, unit) => {
      const o = h('b', {}, `= ${f(1)} ${unit}`); const i = h('input', { class: 'mini', type: 'number', value: 1, min: 0, oninput: e => { o.textContent = `= ${f(+e.target.value || 0)} ${unit}`; } });
      return h('div', { class: 'row' }, i, label, o);
    };
    return h('div', { class: 'panel' }, h('h3', {}, '📏 Length · Weight · Capacity'),
      h('div', { class: 'units' },
        h('div', { class: 'unit' }, h('span', { class: 'uem' }, '📏'), h('b', {}, 'Length'), h('span', {}, 'cm, m, km'), h('strong', {}, '1 m = 100 cm'), h('small', {}, 'pencil → cm, room → m, Forlì to Bologna → km')),
        h('div', { class: 'unit' }, h('span', { class: 'uem' }, '⚖️'), h('b', {}, 'Weight'), h('span', {}, 'g, kg'), h('strong', {}, '1 kg = 1000 g'), h('small', {}, 'apple → g, rice bag → kg')),
        h('div', { class: 'unit' }, h('span', { class: 'uem' }, '🥛'), h('b', {}, 'Capacity'), h('span', {}, 'mL, L'), h('strong', {}, '1 L = 1000 mL'), h('small', {}, 'spoon → mL, bucket → L'))),
      h('h3', {}, 'Try converting'), conv('m', x => x * 100, 'cm'), conv('km', x => x * 1000, 'm'), conv('kg', x => x * 1000, 'g'), conv('L', x => x * 1000, 'mL'));
  };

  const learnShapes = () => h('div', { class: 'panel' }, h('h3', {}, '🔷 2D shapes'), h('div', { class: 'shapes' },
    Object.entries(shapeDefs).map(([n, d]) => h('button', { class: 'shapecard', onclick: () => A.speak(`${n}. ${n === 'circle' ? 'no corners' : d.sides + ' sides'}`, 'en-IN') }, h('div', { html: shapeSVG(n) }), h('strong', {}, n), h('small', {}, n === 'circle' ? '0 corners · 1 curved side' : n === 'rectangle' ? '4 sides (opposite equal)' : n === 'square' ? '4 equal sides' : `${d.sides} sides · ${d.sides} corners`)))),
    h('h3', {}, '📐 Lines (ICSE Class 3)'),
    h('div', { class: 'lines' },
      h('div', {}, h('div', { html: '<svg viewBox="0 0 120 30"><circle cx="60" cy="15" r="4" fill="#0b1a3a"/><text x="68" y="10" font-size="9">P</text></svg>' }), h('b', {}, 'Point'), h('small', {}, 'a dot that shows a place')),
      h('div', {}, h('div', { html: '<svg viewBox="0 0 120 30"><line x1="15" y1="15" x2="105" y2="15" stroke="#0b1a3a" stroke-width="2.5"/><circle cx="15" cy="15" r="4" fill="#0b1a3a"/><circle cx="105" cy="15" r="4" fill="#0b1a3a"/></svg>' }), h('b', {}, 'Line segment'), h('small', {}, 'two end points; we can measure it')),
      h('div', {}, h('div', { html: '<svg viewBox="0 0 120 30"><line x1="15" y1="15" x2="108" y2="15" stroke="#0b1a3a" stroke-width="2.5"/><circle cx="15" cy="15" r="4" fill="#0b1a3a"/><path d="M104 9 L114 15 L104 21" fill="none" stroke="#0b1a3a" stroke-width="2.5"/></svg>' }), h('b', {}, 'Ray'), h('small', {}, 'one end point, goes on forever one way')),
      h('div', {}, h('div', { html: '<svg viewBox="0 0 120 30"><line x1="12" y1="15" x2="108" y2="15" stroke="#0b1a3a" stroke-width="2.5"/><path d="M16 9 L6 15 L16 21 M104 9 L114 15 L104 21" fill="none" stroke="#0b1a3a" stroke-width="2.5"/></svg>' }), h('b', {}, 'Line'), h('small', {}, 'no end points, goes on forever both ways'))),
    h('p', { class: 'note' }, 'Solids to find at home: cube (dice), cuboid (brick, box), sphere (ball), cylinder (glass), cone (ice-cream). Patterns: look at what repeats, or how much the numbers jump each time.'));

  const learnWord = () => h('div', { class: 'panel' }, h('h3', {}, '📖 Solve word problems in 4 steps'),
    h('ol', {}, h('li', {}, 'READ the story twice.'), h('li', {}, 'FIND the numbers and what is asked.'), h('li', {}, 'CHOOSE + − × ÷ using the clue words.'), h('li', {}, 'SOLVE and CHECK if the answer makes sense.')),
    h('table', { class: 'kw' }, h('tr', {}, h('th', {}, 'Clue words'), h('th', {}, 'Operation')),
      h('tr', {}, h('td', {}, 'altogether, total, in all, gives more'), h('td', {}, '➕ add')),
      h('tr', {}, h('td', {}, 'left, remain, gave away, how many more'), h('td', {}, '➖ subtract')),
      h('tr', {}, h('td', {}, 'each, every, groups of, times'), h('td', {}, '✖️ multiply')),
      h('tr', {}, h('td', {}, 'share equally, put into groups'), h('td', {}, '➗ divide'))));

  /* ---------- Roman numerals (ICSE Class 3) ---------- */
  const ROM = [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  const toRoman = n => { let s = ''; for (const [v, r] of ROM) while (n >= v) { s += r; n -= v; } return s; };
  const romanParts = n => { const p = []; for (const [v, r] of ROM) while (n >= v) { p.push([r, v]); n -= v; } return p; };
  const genRoman = () => {
    const l = L(), n = ri(1, l === 1 ? 12 : l === 2 ? 20 : 50);
    const near = [...new Set([n, ...numOpts(n, 4, 1).map(Number)])].slice(0, 4);
    if (Math.random() < .5) return C(`What number is ${toRoman(n)}?`, n, near, { big: true, explain: romanParts(n).map(([r, v]) => `${r}=${v}`).join(' + ') + ` → ${n}` });
    return C(`Write ${n} in Roman numerals.`, toRoman(n), near.map(toRoman), { optClass: 'bigopt', explain: `${n} = ${toRoman(n)}` });
  };
  const learnRoman = () => {
    let n = 14;
    const out = h('div');
    const paint = () => out.replaceChildren(
      h('div', { class: 'bignum roman' }, toRoman(n)),
      h('div', { class: 'parts' }, romanParts(n).map(([r, v]) => h('span', {}, h('b', {}, r), h('small', {}, v)))),
      h('label', { class: 'slider' }, `Number: ${n}`, h('input', { type: 'range', min: 1, max: 50, value: n, oninput: e => { n = +e.target.value; paint(); } })));
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '🏛️ Roman numerals'),
      h('p', { class: 'sub' }, 'I = 1 · V = 5 · X = 10 · L = 50. Add when a letter is the same or smaller on the right (VI = 6). Subtract when a smaller letter comes first (IV = 4, IX = 9, XL = 40). Never write the same letter more than 3 times.'),
      out, h('p', { class: 'note' }, 'Anvitha may already know these from Italy: you see them on clocks and in Forlì on old buildings. ICSE Class 3 usually asks up to 20 or 39, some books up to 50.'));
  };

  /* ---------- Data handling: pictographs & tally ---------- */
  const PICS = [['🍎', 'apples'], ['🍌', 'bananas'], ['🥭', 'mangoes'], ['🍊', 'oranges'], ['🍇', 'grapes']];
  const pictoHTML = (rows, k, em) => `<table class="picto"><caption>Each ${em} = ${k}</caption>${rows.map(([e, name, c]) => `<tr><th>${name}</th><td>${e.repeat(c / k)}</td></tr>`).join('')}</table>`;
  const genData = () => {
    const l = L(), k = l === 1 ? 1 : pick([2, 5]);
    const rows = shuffle(PICS).slice(0, 4).map(([e, n]) => [e, n, k * ri(1, l === 1 ? 6 : 5)]);
    while (new Set(rows.map(r => r[2])).size < rows.length) rows.forEach(r => { r[2] = k * ri(1, 6); });
    const html = pictoHTML(rows.map(r => ['🧺', r[1], r[2]]), k, '🧺');
    const t = ri(1, 4), [a, b] = shuffle(rows);
    if (t === 1) return Q(`Read the pictograph.\nHow many ${a[1]} did the shop sell?`, a[2], { promptHtml: html, explain: `${a[2] / k} 🧺 × ${k} = ${a[2]}` });
    if (t === 2) { const m = rows.reduce((x, y) => y[2] > x[2] ? y : x); return C('Which fruit was sold the MOST?', m[1], rows.map(r => r[1]), { promptHtml: html, explain: `${m[1]}: ${m[2]}` }); }
    if (t === 3) { const [hi, lo] = a[2] > b[2] ? [a, b] : [b, a]; return Q(`How many more ${hi[1]} than ${lo[1]}?`, hi[2] - lo[2], { promptHtml: html, explain: `${hi[2]} − ${lo[2]} = ${hi[2] - lo[2]}` }); }
    return Q(`How many ${a[1]} and ${b[1]} altogether?`, a[2] + b[2], { promptHtml: html, explain: `${a[2]} + ${b[2]} = ${a[2] + b[2]}` });
  };
  const tallySVG = n => {
    const groups = [];
    for (let g = 0; g < Math.ceil(n / 5); g++) {
      const c = Math.min(5, n - g * 5);
      let s = '<svg viewBox="0 0 46 40" class="tally">';
      for (let i = 0; i < Math.min(4, c); i++) s += `<line x1="${6 + i * 9}" y1="4" x2="${6 + i * 9}" y2="36"/>`;
      if (c === 5) s += '<line x1="1" y1="30" x2="38" y2="10"/>';
      groups.push(s + '</svg>');
    }
    return groups.join('');
  };
  const learnData = () => {
    const counts = { '🐦 Birds': 7, '🐈 Cats': 4, '🐕 Dogs': 9 };
    const out = h('div');
    const paint = () => out.replaceChildren(h('div', { class: 'tallies' }, Object.entries(counts).map(([k, c]) => h('div', { class: 'trow' },
      h('b', {}, k), h('span', { class: 'marks', html: tallySVG(c) || '&nbsp;' }), h('strong', {}, c),
      h('div', { class: 'step' }, h('button', { 'aria-label': `Remove one ${k}`, onclick: () => { if (counts[k]) { counts[k]--; paint(); } } }, '−'), h('button', { 'aria-label': `Add one ${k}`, onclick: () => { if (counts[k] < 20) { counts[k]++; paint(); } } }, '+'))))));
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '📊 Tally marks'),
      h('p', { class: 'sub' }, 'Count animals in the park. Every 5th mark crosses the other four, so you can count in fives. Tap + and − to add marks.'), out,
      h('h3', {}, '🧺 Pictograph'), h('div', { html: pictoHTML([['🧺', 'apples', 6], ['🧺', 'mangoes', 10], ['🧺', 'bananas', 4]], 2, '🧺') }),
      h('p', { class: 'note' }, 'Always read the key first! Here one basket means 2 fruits, so 3 baskets = 6.'));
  };

  /* ---------- topics ---------- */
  A.mathTopics = [
    { id: 'numbers', icon: '🔢', title: 'Numbers & Place Value', short: 'Place value', kn: 'ಸ್ಥಾನಬೆಲೆ', hi: 'स्थानीय मान', unit: '4-digit numbers up to 9999: place value, expanded form, compare, before & after, number names', learn: learnNumbers, gen: genNumbers },
    { id: 'roman', icon: '🏛️', title: 'Roman Numerals', short: 'Roman', kn: 'ರೋಮನ್ ಅಂಕಿಗಳು', hi: 'रोमन अंक', unit: 'I, V, X, L: read and write Roman numbers up to 50', learn: learnRoman, gen: genRoman },
    { id: 'addsub', icon: '➕', title: 'Add & Subtract', short: 'Add & take', kn: 'ಕೂಡುವಿಕೆ / ಕಳೆಯುವಿಕೆ', hi: 'जोड़ / घटाव', unit: 'Column method with carrying and borrowing, up to 3–4 digits', learn: learnAddSub, gen: genAddSub },
    { id: 'mult', icon: '✖️', title: 'Multiplication', short: 'Times', kn: 'ಗುಣಾಕಾರ', hi: 'गुणा', unit: 'Tables 2–10, repeated addition, groups of', learn: learnMult, gen: genMult },
    { id: 'div', icon: '➗', title: 'Division', short: 'Sharing', kn: 'ಭಾಗಾಕಾರ', hi: 'भाग', unit: 'Equal sharing and grouping, remainders, linked to tables', learn: learnDiv, gen: genDiv },
    { id: 'frac', icon: '🍕', title: 'Fractions', short: 'Fractions', kn: 'ಭಿನ್ನರಾಶಿ', hi: 'भिन्न', unit: 'Half, quarter, third; numerator and denominator', learn: learnFractions, gen: genFractions },
    { id: 'shape', icon: '🔷', title: 'Geometry & Patterns', short: 'Shapes', kn: 'ಆಕಾರ / ಮಾದರಿ', hi: 'आकृतियाँ / पैटर्न', unit: 'Point, line, ray, segment; 2D shapes, sides & corners; solids; patterns', learn: learnShapes, gen: genShapes },
    { id: 'time', icon: '🕒', title: 'Time & Calendar', short: 'Time', kn: 'ಸಮಯ', hi: 'समय', unit: 'Read the clock to 5 minutes, a.m./p.m., days and months', learn: learnTime, gen: genTime },
    { id: 'money', icon: '₹', title: 'Money', short: 'Money', kn: 'ಹಣ', hi: 'पैसे', unit: 'Rupees and paise, adding money, bills and change', learn: learnMoney, gen: genMoney },
    { id: 'measure', icon: '📏', title: 'Measurement', short: 'Measure', kn: 'ಅಳತೆ', hi: 'माप', unit: 'Length (cm, m, km), weight (g, kg), capacity (mL, L)', learn: learnMeasure, gen: genMeasure },
    { id: 'data', icon: '📊', title: 'Data Handling', short: 'Data', kn: 'ದತ್ತಾಂಶ', hi: 'आँकड़े', unit: 'Tally marks and pictographs: read the key, compare, total', learn: learnData, gen: genData },
    { id: 'word', icon: '📖', title: 'Word Problems', short: 'Stories', kn: 'ಕಥಾ ಲೆಕ್ಕಗಳು', hi: 'कहानी वाले सवाल', unit: 'Story sums: pick + − × ÷ from clue words', learn: learnWord, gen: wordProblem },
    { id: 'mixed', icon: '🎲', title: 'Mixed Challenge', short: 'Mixed', kn: 'ಮಿಶ್ರ ಸವಾಲು', hi: 'मिश्रित चुनौती', unit: 'Everything together, like a school test', learn: null, gen: genMixed }
  ];
  A.mathGen = genMixed;
  const topicOf = id => A.mathTopics.find(t => t.id === id);

  const STAT = { new: 'Not visited', tried: 'Keep practising', done: 'Mastered' };
  A.stopBadge = id => { const s = A.status(id), b = A.state.best[id]; return h('span', { class: 'badge ' + s }, s === 'new' ? STAT.new : `${STAT[s]} · ${b}/10`); };
  A.nextStop = ids => ids.find(id => A.status(id) !== 'done');

  A.lineHead = (line, code, name, local, sub, ids) => {
    const pct = A.progress(ids), done = ids.filter(id => A.status(id) === 'done').length;
    return h('header', { class: 'linehead' },
      h('span', { class: 'linebullet', 'aria-hidden': 'true' }, code),
      h('div', {}, h('h1', {}, name, local ? h('span', { class: 'local' }, local) : null), h('p', { class: 'sub' }, sub)),
      h('div', { class: 'lineprog', role: 'img', 'aria-label': `${done} of ${ids.length} stations mastered` },
        h('b', {}, `${done}/${ids.length}`), h('small', {}, 'stations mastered'), h('div', { class: 'meter' }, h('i', { style: `width:${pct}%` }))));
  };

  A.routes.math = (root, p) => {
    if (!p[0]) {
      const ids = A.mathTopics.map(t => 'math-' + t.id);
      const next = topicOf((A.nextStop(ids) || 'math-mixed').slice(5));
      root.append(
        A.lineHead('math', 'M', 'Maths line', 'ಗಣಿತ · गणित', 'ICSE Class 3. Learn at each station, then ride the 10-question quiz. 8 or more lights the station.', ids),
        h('div', { class: 'split' },
          h('ol', { class: 'strip' }, A.mathTopics.map(t => h('li', { class: 'stop ' + A.status('math-' + t.id) + (t === next ? ' here' : '') },
            h('a', { href: `#/math/${t.id}` },
              h('span', { class: 'dot', 'aria-hidden': 'true' }),
              h('span', { class: 'sname' }, h('b', {}, `${t.icon} ${t.title}`), h('small', {}, t.unit)),
              t === next ? h('span', { class: 'herechip' }, 'You are here') : null,
              A.stopBadge('math-' + t.id))))),
          h('aside', { class: 'side' },
            h('div', { class: 'panel nextcard' }, h('small', {}, 'Next stop'), h('h2', {}, `${next.icon} ${next.title}`), h('p', {}, next.unit),
              h('a', { class: 'btn', href: `#/math/${next.id}` }, 'Go to station →')),
            h('div', { class: 'panel' }, h('h3', {}, '🎮 Games'),
              h('a', { class: 'gamelink', href: '#/math/express' }, h('span', {}, '🚂'), h('b', {}, 'Tables Express'), h('small', {}, `60-second times-table race · best ${A.state.express || 0} stops`)),
              h('a', { class: 'gamelink', href: '#/math/hop' }, h('span', {}, '🐸'), h('b', {}, 'Number-line hop'), h('small', {}, 'Jump to add and take away'))),
            h('div', { class: 'panel' }, h('h3', {}, '🖨️ Paper practice'), h('p', { class: 'sub' }, 'Make a fresh worksheet for any station, with an answer key for you.'),
              h('a', { class: 'btn alt', href: '#/worksheet' }, 'Worksheet maker')))));
      return;
    }
    if (A.mathGames && A.mathGames[p[0]]) return A.mathGames[p[0]](root);
    const t = topicOf(p[0]); if (!t) return A.go('math');
    const back = () => { location.hash = `#/math/${t.id}`; };
    if (p[1] === 'quiz') { A.runQuiz(root, { title: `${t.icon} ${t.title}`, key: 'math-' + t.id, gen: t.gen, onExit: back }); return; }
    const idx = A.mathTopics.indexOf(t), prev = A.mathTopics[idx - 1], nxt = A.mathTopics[idx + 1];
    root.append(
      h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' }, h('a', { href: '#/math' }, 'Maths line'), h('span', {}, '›'), h('span', {}, t.title)),
      h('header', { class: 'stationhead' },
        h('span', { class: 'sicon', 'aria-hidden': 'true' }, t.icon),
        h('div', {}, h('h1', {}, t.title), h('p', { class: 'sub' }, t.unit),
          h('div', { class: 'termline' }, h('span', { class: 'term' }, h('small', {}, 'Kannada'), t.kn), h('span', { class: 'term' }, h('small', {}, 'Hindi'), t.hi))),
        A.stopBadge('math-' + t.id)),
      h('div', { class: 'split station' },
        h('div', { class: 'learn' }, t.learn ? t.learn() : h('div', { class: 'panel' }, h('h3', {}, '🎲 Everything together'), h('p', {}, 'This station mixes questions from every other station, like a real school test. Try it after a few stations are lit.'))),
        h('aside', { class: 'side' },
          h('div', { class: 'panel practice' }, h('h3', {}, '🎯 Ride the quiz'), h('p', { class: 'sub' }, '10 questions. Score 8 or more to light this station.'),
            A.levelPicker(), h('a', { class: 'btn big', href: `#/math/${t.id}/quiz` }, 'Start ▶')),
          h('div', { class: 'panel hops' },
            prev ? h('a', { href: `#/math/${prev.id}` }, h('small', {}, '← Previous'), h('b', {}, prev.title)) : h('span'),
            nxt ? h('a', { href: `#/math/${nxt.id}` }, h('small', {}, 'Next →'), h('b', {}, nxt.title)) : h('span')))));
  };

  /* ---------- printable worksheet ---------- */
  A.routes.worksheet = (root) => {
    const sheet = h('div', { class: 'ws' });
    let tid = 'addsub', n = 20;
    const draw = () => {
      const t = topicOf(tid), qs = [], seen = new Set();
      let g = 0; while (qs.length < n && g++ < 400) { const q = t.gen(); const k = q.prompt + (q.promptHtml || ''); if (!seen.has(k)) { seen.add(k); qs.push(q); } }
      sheet.className = 'ws';
      sheet.replaceChildren(h('h2', {}, `Name: Anvitha ______  Date: ________   —  ${t.title} (${['Easy', 'Medium', 'Hard'][L() - 1]})`),
        h('ol', {}, qs.map(q => h('li', {}, q.promptHtml ? h('div', { html: q.promptHtml, style: 'max-width:110px' }) : null, h('span', { style: 'white-space:pre-line' }, q.prompt),
          q.options ? h('div', {}, q.options.join('   ·   ')) : h('span', {}, ' ', h('span', { class: 'ansline' })),
          ' ', h('span', { class: 'key' }, `[${q.answer}]`)))));
    };
    root.append(h('div', { class: 'noprint' }, h('h1', {}, '🖨️ Worksheet maker'),
      h('div', { class: 'row' },
        h('select', { class: 'mini', style: 'width:auto', onchange: e => { tid = e.target.value; draw(); } }, A.mathTopics.map(t => h('option', { value: t.id, selected: t.id === tid }, t.title))),
        A.levelPicker(draw),
        h('button', { class: 'btn alt sm', onclick: draw }, '🔄 New questions'),
        h('button', { class: 'btn alt sm', onclick: () => document.getElementById('app').classList.toggle('showkey') }, '🔑 Show/hide answers'),
        h('button', { class: 'btn sm', onclick: () => print() }, '🖨️ Print')),
      h('p', { class: 'sub' }, 'Tip: hide the answers before printing for Anvitha; keep a second copy with answers for you.')), sheet);
    draw();
  };
})();
