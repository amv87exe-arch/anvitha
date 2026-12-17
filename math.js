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

  /* ---------- generators (ICSE Class 3, CISCE syllabus as taught in Bengaluru schools) ---------- */
  const lvl = (a, b, c) => [a, b, c][L() - 1];
  const fromTypes = list => { const ok = list.filter(t => t[0] <= L()); return pick(ok)[1](); };
  const uniq = (ans, cands, n = 4) => { const s = [String(ans)]; for (const c of cands) { const v = String(c); if (!s.includes(v) && s.length < n) s.push(v); } return s; };
  const ordShort = n => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th');
  const rs = p => `₹${Math.floor(p / 100)}.${String(p % 100).padStart(2, '0')}`;
  const mcm = c => `${Math.floor(c / 100)} m ${c % 100} cm`;
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const wordProblem = only => {
    const l = L(), n = pick(NAMES), m = pick(NAMES.filter(x => x !== n)), t = pick(THINGS);
    const kinds = l === 1 ? ['add', 'sub', 'mul', 'div'] : ['add', 'sub', 'mul', 'div', 'rem', 'more'];
    const kind = pick(Array.isArray(only) ? kinds.filter(k => only.includes(k)) : kinds);
    if (kind === 'add') {
      const a = lvl(ri(15, 60), ri(120, 500), ri(1200, 4800)), b = lvl(ri(12, 39), ri(110, 450), ri(1100, 4500));
      return Q(`${n} has ${a} ${t}. ${m} gives ${n} ${b} more.\nHow many ${t} does ${n} have now?`, a + b, { explain: `“more” and “now” mean add: ${a} + ${b} = ${a + b}` });
    }
    if (kind === 'sub') {
      const a = lvl(ri(40, 99), ri(300, 999), ri(2000, 9999)), b = ri(lvl(11, 100, 1000), a - 10);
      return Q(`${n} had ${a} ${t}. ${n} gave ${b} to ${m}.\nHow many ${t} are left?`, a - b, { explain: `“left” means take away: ${a} − ${b} = ${a - b}` });
    }
    if (kind === 'more') {
      const a = lvl(0, ri(150, 600), ri(1500, 6000)), b = ri(Math.floor(a / 3), a - 20);
      return Q(`${n} has ${a} ${t}. ${m} has ${b} ${t}.\nHow many more ${t} does ${n} have?`, a - b, { explain: `“How many more” means find the difference: ${a} − ${b} = ${a - b}` });
    }
    if (kind === 'mul') {
      const a = lvl(pick([2, 3, 4, 5, 10]), ri(12, 30), ri(15, 99)), b = lvl(ri(2, 10), ri(2, 5), ri(3, 9));
      return Q(`One box has ${a} ${t}.\nHow many ${t} are in ${b} boxes?`, a * b, { explain: `${b} boxes of ${a} = ${a} × ${b} = ${a * b}` });
    }
    if (kind === 'rem') {
      const b = ri(3, 9), q = ri(3, 10), r = ri(1, b - 1), a = b * q + r;
      return Q(`${a} ${t} are shared equally among ${b} children.\nHow many ${t} are left over?`, r, { explain: `${a} ÷ ${b} = ${q} each, remainder ${r}. Check: ${b} × ${q} + ${r} = ${a}` });
    }
    const b = l === 1 ? pick([2, 3, 4, 5, 10]) : ri(2, 10), q = ri(2, 10);
    return Q(`${b * q} ${t} are shared equally among ${b} children.\nHow many does each child get?`, q, { explain: `${b * q} ÷ ${b} = ${q} because ${b} × ${q} = ${b * q}` });
  };

  const sizeN = () => lvl(ri(10, 99), ri(100, 999), ri(1000, 9999));
  const genNumbers = () => fromTypes([
    [1, () => {
      const N = sizeN(), s = String(N), pos = ri(0, s.length - 1), d = +s[pos], pv = d * Math.pow(10, s.length - 1 - pos);
      if (d === 0) return genNumbers();
      return C(`What is the place value of ${d} in ${N}?`, pv, uniq(pv, shuffle([d, d * 10, d * 100, d * 1000, d * 10000])), { explain: `${d} is in the ${PLACES[s.length - 1 - pos]} place, so its place value is ${pv}. Its face value is just ${d}.` });
    }],
    [1, () => {
      const N = sizeN(), parts = String(N).split('').map((d, i, a) => +d * Math.pow(10, a.length - 1 - i)).filter(Boolean);
      if (parts.length < 2) return genNumbers();
      if (Math.random() < .5) return Q(`${parts.join(' + ')} = ?`, N, { explain: `Put the parts together: ${N}` });
      const right = parts.join(' + ');
      const wrong = [String(N).split('').filter(d => d !== '0').join(' + '), parts.map((v, i) => i === 0 ? v / 10 : v).join(' + '), parts.map(v => v * 10).join(' + '), parts.map((v, i) => i === parts.length - 1 ? v * 10 : v).join(' + ')];
      return C(`Which is the expanded form of ${N}?`, right, uniq(right, wrong), { explain: `Each digit × its place value: ${right}` });
    }],
    [1, () => {
      const N = sizeN(); let M = sizeN(); while (M === N) M = sizeN();
      const big = Math.random() < .5;
      return C(`Which number is ${big ? 'greater' : 'smaller'}?`, big ? Math.max(N, M) : Math.min(N, M), [N, M], { explain: `${Math.max(N, M)} > ${Math.min(N, M)}. Compare the digits from the left.`, optClass: 'bigopt' });
    }],
    [1, () => {
      const k = pick(lvl([1, 10], [1, 10, 100], [10, 100, 1000])), N = ri(Math.max(k + 1, lvl(11, 120, 1200)), lvl(89, 880, 8800)), up = Math.random() < .5;
      return Q(`What is ${k} ${up ? 'more' : 'less'} than ${N}?`, up ? N + k : N - k, { explain: `${N} ${up ? '+' : '−'} ${k} = ${up ? N + k : N - k}` });
    }],
    [1, () => { const N = sizeN(); return C(`Which number is “${A.words(N)}”?`, N, numOpts(N, lvl(10, 40, 400), 1), { explain: `${A.words(N)} = ${N}` }); }],
    [1, () => { const N = sizeN(), after = Math.random() < .5; return Q(`Which number comes just ${after ? 'after' : 'before'} ${N}?`, after ? N + 1 : N - 1, { explain: after ? `Just after = 1 more: ${N + 1}` : `Just before = 1 less: ${N - 1}` }); }],
    [1, () => { const N = sizeN(), e = N % 2 === 0; return C(`Is ${N} even or odd?`, e ? 'even' : 'odd', ['even', 'odd'], { explain: `Look only at the ones digit: ${N % 10} is ${e ? 'even (0, 2, 4, 6, 8)' : 'odd (1, 3, 5, 7, 9)'}.`, optClass: 'bigopt' }); }],
    [1, () => {
      const set = new Set(); while (set.size < 4) set.add(sizeN());
      const a = [...set], asc = Math.random() < .5, right = [...a].sort((x, y) => asc ? x - y : y - x).join(', ');
      const c = [[...a].sort((x, y) => asc ? y - x : x - y).join(', ')]; let g = 0; while (c.length < 8 && g++ < 30) c.push(shuffle(a).join(', '));
      return C(`Which list is in ${asc ? 'ascending order (smallest → biggest)' : 'descending order (biggest → smallest)'}?`, right, uniq(right, c), { explain: right });
    }],
    [1, () => {
      const k = lvl(2, 3, 4), ds = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k), big = Math.random() < .5;
      const hiN = [...ds].sort((x, y) => y - x).join('');
      const lo = [...ds].sort((x, y) => x - y); if (lo[0] === 0) { const i = lo.findIndex(x => x); [lo[0], lo[i]] = [lo[i], lo[0]]; }
      return Q(`Use each digit once: ${ds.join(', ')}\nMake the ${big ? 'BIGGEST' : 'SMALLEST'} number.`, +(big ? hiN : lo.join('')), { explain: big ? 'Put the biggest digit in the biggest place first.' : `Put the smallest digit first${ds.includes(0) ? ' – but a number cannot start with 0, so 0 goes second' : ''}.` });
    }],
    [1, () => {
      const to = L() === 3 && Math.random() < .5 ? 100 : 10, N = to === 10 ? ri(lvl(11, 101, 1001), lvl(98, 998, 9998)) : ri(101, 9899);
      if (N % to === 0) return genNumbers();
      const lo = Math.floor(N / to) * to, r = Math.round(N / to) * to, other = r === lo ? lo + to : lo, dig = to === 10 ? N % 10 : Math.floor(N / 10) % 10;
      return C(`Round ${N} to the nearest ${to}.`, r, uniq(r, [other, r + to, r - to]), { explain: `${N} is between ${lo} and ${lo + to}. The ${to === 10 ? 'ones' : 'tens'} digit is ${dig}: 5 or more rounds up, less than 5 rounds down → ${r}.` });
    }],
    [1, () => {
      const line = shuffle(['🐘', '🐯', '🐒', '🦁', '🐼', '🐰', '🦊', '🐸', '🐢']).slice(0, 7), n = ri(1, 7), left = L() === 1 || Math.random() < .6;
      const ans = left ? line[n - 1] : line[7 - n];
      return C(`Which animal is ${ordShort(n)} from the ${left ? 'LEFT' : 'RIGHT'}?`, ans, uniq(ans, shuffle(line)), { promptHtml: `<div class="qrow">${line.join('')}</div>`, explain: `Count from the ${left ? 'left' : 'right'}: the ${ordShort(n)} one is ${ans}.`, optClass: 'bigopt' });
    }]
  ]);

  const genAddSub = () => {
    const l = L(), r = Math.random();
    if (r < .2) return wordProblem(['add', 'sub', 'more']);
    const add = Math.random() < .5; let a, b;
    if (l === 1) {
      if (add) do { a = ri(15, 79); b = ri(11, 84); } while (a + b > 99 || (a % 10) + (b % 10) < 10);
      else do { a = ri(30, 99); b = ri(11, a - 5); } while (a % 10 >= b % 10);
    } else if (l === 2) {
      if (add) do { a = ri(100, 899); b = ri(100, 899); } while (a + b > 999);
      else { a = ri(200, 999); b = ri(100, a - 50); }
    } else {
      if (add) do { a = ri(1000, 8999); b = ri(Math.random() < .3 ? 100 : 1000, 8999); } while (a + b > 9999);
      else { a = ri(2000, 9999); b = ri(Math.random() < .3 ? 100 : 1000, a - 100); }
    }
    if (r < .38) {
      return add ? Q(`${a} + ? = ${a + b}`, b, { explain: `Missing part = total − known part: ${a + b} − ${a} = ${b}` })
        : Q(`? − ${b} = ${a - b}`, a, { explain: `Add back what was taken away: ${a - b} + ${b} = ${a}` });
    }
    return Q(add ? `${a} + ${b} = ?` : `${a} − ${b} = ?`, add ? a + b : a - b, { explain: add ? addSteps(a, b) : subSteps(a, b) });
  };

  const mulSplit = (a, b) => { const t = a - a % 10, o = a % 10; return `${a} × ${b} = (${t} × ${b}) + (${o} × ${b}) = ${t * b} + ${o * b} = ${a * b}`; };
  const genMult = () => fromTypes([
    [1, () => { const a = pick(lvl([2, 3, 4, 5, 10], [2, 3, 4, 5, 6, 7, 8, 9, 10], [6, 7, 8, 9])), b = ri(1, 10); return Q(`${a} × ${b} = ?`, a * b, { explain: `${b} groups of ${a}: ${[...Array(b)].map(() => a).join(' + ')} = ${a * b}` }); }],
    [1, () => { const a = pick(lvl([2, 3, 4, 5, 10], [3, 4, 6, 7, 8, 9], [6, 7, 8, 9])), b = ri(2, 10); return Q(`${a} × ? = ${a * b}`, b, { explain: `Say the ${a} times table until you reach ${a * b}: ${a} × ${b} = ${a * b}` }); }],
    [1, () => { const n = lvl(ri(2, 9), ri(11, 99), ri(101, 999)), k = L() === 1 ? 10 : pick([10, 100]); return Q(`${n} × ${k} = ?`, n * k, { explain: `× ${k}: write ${k === 10 ? 'one zero' : 'two zeros'} after the number → ${n * k}` }); }],
    [1, () => {
      const n = lvl(ri(2, 10), ri(12, 99), ri(120, 999)), t = ri(1, 3);
      if (t === 1) return Q(`${n} × 0 = ?`, 0, { explain: 'Any number × 0 = 0 (zero groups means nothing).' });
      if (t === 2) return Q(`1 × ${n} = ?`, n, { explain: 'Any number × 1 = the same number.' });
      const b = ri(2, 9); return Q(`${n} × ${b} = ${b} × ?`, n, { explain: 'Changing the order does not change the answer: a × b = b × a.' });
    }],
    [2, () => { const a = lvl(0, ri(12, 49), ri(23, 99)), b = lvl(0, ri(2, 5), ri(3, 9)); return Q(`${a} × ${b} = ?`, a * b, { explain: mulSplit(a, b) }); }],
    [2, () => wordProblem(['mul'])],
    [3, () => { const a = ri(101, 999), b = ri(2, 9); return Q(`${a} × ${b} = ?`, a * b, { explain: `${a} × ${b} = ${(a - a % 100) * b} + ${(a % 100 - a % 10) * b} + ${(a % 10) * b} = ${a * b}` }); }],
    [3, () => { const a = ri(11, 45), b = ri(11, 25), bt = b - b % 10, bo = b % 10; return Q(`${a} × ${b} = ?`, a * b, { explain: `${a} × ${b} = ${a} × ${bt} + ${a} × ${bo} = ${a * bt} + ${a * bo} = ${a * b}` }); }]
  ]);

  const remOpts = (q, r, b) => uniq(`${q} r ${r}`, shuffle([`${q + 1} r ${r}`, `${q} r ${r < b - 1 ? r + 1 : r - 1}`, `${q - 1} r ${r + b}`, `${q} r 0`]));
  const genDiv = () => fromTypes([
    [1, () => { const b = pick(lvl([2, 3, 4, 5, 10], [2, 3, 4, 5, 6, 7, 8, 9, 10], [6, 7, 8, 9])), q = ri(1, 10); return Q(`${b * q} ÷ ${b} = ?`, q, { explain: `${b} × ${q} = ${b * q}, so ${b * q} ÷ ${b} = ${q}` }); }],
    [1, () => wordProblem(['div', 'rem'])],
    [1, () => {
      const n = ri(2, lvl(10, 99, 999)), t = ri(1, 3);
      if (t === 1) return Q(`${n} ÷ 1 = ?`, n, { explain: 'Any number ÷ 1 = the same number.' });
      if (t === 2) return Q(`${n} ÷ ${n} = ?`, 1, { explain: 'Any number ÷ itself = 1.' });
      return Q(`0 ÷ ${n} = ?`, 0, { explain: '0 shared among any number of people = 0 each.' });
    }],
    [2, () => { const b = ri(2, 9), q = ri(2, 10), r = ri(1, b - 1), a = b * q + r; return C(`${a} ÷ ${b} = ?\n(q r = quotient and remainder)`, `${q} r ${r}`, remOpts(q, r, b), { explain: `${b} × ${q} = ${b * q}; ${a} − ${b * q} = ${r} left over. The remainder is always smaller than ${b}.` }); }],
    [2, () => { const q = ri(2, lvl(9, 50, 99)); return Q(`${q * 10} ÷ 10 = ?`, q, { explain: `÷ 10: remove one zero from the end → ${q}` }); }],
    [2, () => { const b = ri(2, 6), q = ri(11, Math.floor(99 / b)), a = b * q; return Q(`${a} ÷ ${b} = ?`, q, { explain: `Divide the tens first, then the ones. Check: ${b} × ${q} = ${a}` }); }],
    [3, () => { const b = ri(2, 9), q = ri(11, Math.floor(98 / b)), r = ri(1, b - 1), a = b * q + r; return a > 99 ? Q(`${b * q} ÷ ${b} = ?`, q, { explain: `Check: ${b} × ${q} = ${b * q}` }) : C(`${a} ÷ ${b} = ?`, `${q} r ${r}`, remOpts(q, r, b), { explain: `${b} × ${q} = ${b * q}; ${a} − ${b * q} = ${r}. Check: ${b} × ${q} + ${r} = ${a}` }); }],
    [3, () => { const b = ri(3, 9), q = ri(2, 12); return Q(`? ÷ ${b} = ${q}`, b * q, { explain: `Dividend = divisor × quotient = ${b} × ${q} = ${b * q}` }); }]
  ]);

  const FRUIT = ['🍓', '🍎', '🍋', '🥕', '⭐', '🌸'];
  const FNAME = [['1/2', 'one half'], ['1/3', 'one third'], ['1/4', 'one quarter'], ['3/4', 'three quarters'], ['2/3', 'two thirds'], ['1/5', 'one fifth']];
  const genFractions = () => fromTypes([
    [1, () => {
      const n = pick(lvl([2, 3, 4], [2, 3, 4, 5, 6], [3, 4, 5, 6, 8])), k = ri(1, n - 1), ans = `${k}/${n}`;
      const c = [`${n - k}/${n}`, `${n}/${k}`, `${k}/${n + 1}`, `${k + 1}/${n}`, `${k}/${n - 1}`].filter(x => x !== ans);
      return C('What fraction is shaded?', ans, uniq(ans, shuffle(c)), { promptHtml: pieSVG(n, k), explain: `${k} of the ${n} equal parts are shaded → ${ans}. Bottom = equal parts in all, top = shaded parts.`, optClass: 'bigopt' });
    }],
    [1, () => {
      const d = pick(lvl([2, 4], [2, 3, 4], [2, 3, 4, 5])), g = ri(2, lvl(5, 6, 10)), e = pick(FRUIT), tot = d * g;
      const label = d === 2 ? 'half' : d === 4 ? 'a quarter' : `one ${d === 3 ? 'third' : 'fifth'} (1/${d})`;
      return Q(`What is ${label} of ${tot}?`, g, { promptHtml: tot <= 24 ? `<div class="qrow small">${e.repeat(tot)}</div>` : undefined, explain: `Make ${d} equal groups: ${tot} ÷ ${d} = ${g}` });
    }],
    [2, () => { const [f, w] = pick(L() === 2 ? FNAME.slice(0, 4) : FNAME); return C(`Which fraction is “${w}”?`, f, uniq(f, shuffle(FNAME.map(x => x[0]))), { explain: `${w} = ${f}`, optClass: 'bigopt' }); }],
    [2, () => { const d = ri(5, 9); let a = ri(1, d - 1), b = ri(1, d - 1); while (a === b) b = ri(1, d - 1); const ans = `${Math.max(a, b)}/${d}`; return C('Which is bigger?', ans, [`${a}/${d}`, `${b}/${d}`], { explain: `The parts are the same size (both are out of ${d}), so more parts is bigger: ${ans}`, optClass: 'bigopt' }); }],
    [2, () => { const a = ri(2, 8); let b = ri(2, 8); while (a === b) b = ri(2, 8); const big = Math.random() < .5, ans = `1/${big ? Math.min(a, b) : Math.max(a, b)}`; return C(`Which is ${big ? 'bigger' : 'smaller'}?`, ans, [`1/${a}`, `1/${b}`], { explain: 'With 1 on top, the bigger the bottom number, the smaller each piece. 1/2 of a roti is more than 1/8!', optClass: 'bigopt' }); }],
    [2, () => { const d = ri(3, 9), n = ri(1, d - 1), top = Math.random() < .5; return C(`In ${n}/${d}, what is the ${top ? 'numerator' : 'denominator'}?`, top ? n : d, [n, d], { explain: `Numerator = top number (${n}, the parts taken). Denominator = bottom number (${d}, the equal parts in all).`, optClass: 'bigopt' }); }],
    [3, () => { const d = pick([3, 4, 5]), k = ri(2, d - 1), g = ri(2, 6), tot = d * g; return Q(`What is ${k}/${d} of ${tot}?`, k * g, { explain: `1/${d} of ${tot} = ${g}, so ${k}/${d} of ${tot} = ${k} × ${g} = ${k * g}` }); }]
  ]);

  const AMPM = [['Anvitha wakes up at 7:00', 'a.m.'], ['School assembly starts at 8:30', 'a.m.'], ['We eat lunch at 1:00', 'p.m.'], ['Bedtime is at 9:00 at night', 'p.m.'],
    ['We play in the park at 5:30 in the evening', 'p.m.'], ['The sun rises at 6:00', 'a.m.'], ['School ends at 3:15', 'p.m.'], ['The milk packet comes at 6:30 in the morning', 'a.m.'], ['Dinner is at 8:00 at night', 'p.m.'], ['Breakfast is at 7:45', 'a.m.']];
  const dur = m => `${Math.floor(m / 60) ? Math.floor(m / 60) + ' h ' : ''}${m % 60 ? m % 60 + ' min' : ''}`.trim();
  const genTime = () => fromTypes([
    [1, () => {
      const mins = lvl([0, 15, 30, 45], [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55], [...Array(60).keys()]);
      const hr = ri(1, 12), m = pick(mins), ans = fmtTime(hr, m), alt = (m / 5 | 0) % 12 || 12;
      return C('What time is it?', ans, uniq(ans, shuffle([fmtTime(hr % 12 + 1, m), fmtTime(alt, (hr * 5) % 60), fmtTime(hr, (m + 30) % 60), fmtTime(hr === 1 ? 12 : hr - 1, m)])), { promptHtml: clockSVG(hr, m), explain: `Short blue hand = hour, long red hand = minutes: ${timeWords(hr, m)}.`, optClass: 'bigopt' });
    }],
    [1, () => { const [s, a] = pick(AMPM); return C(`${s}. Is that a.m. or p.m.?`, a, ['a.m.', 'p.m.'], { explain: 'a.m. = from midnight to noon (morning). p.m. = from noon to midnight (afternoon, evening, night).', optClass: 'bigopt' }); }],
    [1, () => {
      const t = ri(1, 3);
      if (t === 1) { const d = ri(0, 6), k = ri(1, lvl(2, 5, 10)); return C(`Today is ${DAYS[d]}. What day will it be after ${k} day${k > 1 ? 's' : ''}?`, DAYS[(d + k) % 7], uniq(DAYS[(d + k) % 7], shuffle(DAYS)), { explain: `Count on ${k} from ${DAYS[d]}${k >= 7 ? ' (7 days later it is the same day again)' : ''}.` }); }
      if (t === 2) { const m = ri(0, 11); return C(`Which month comes just after ${MONTHS[m]}?`, MONTHS[(m + 1) % 12], uniq(MONTHS[(m + 1) % 12], [MONTHS[(m + 11) % 12], MONTHS[(m + 2) % 12], ...shuffle(MONTHS)]), { explain: `${MONTHS[m]} → ${MONTHS[(m + 1) % 12]}` }); }
      const k = ri(1, 12); return C(`What is the ${ordShort(k)} month of the year?`, MONTHS[k - 1], uniq(MONTHS[k - 1], [MONTHS[k % 12], MONTHS[(k + 10) % 12], ...shuffle(MONTHS)]), { explain: `${MONTHS[k - 1]} is month number ${k}.` });
    }],
    [1, () => {
      const q = pick(lvl([['How many days are in a week?', 7], ['How many months are in a year?', 12], ['How many minutes are in one hour?', 60], ['How many hours are in one day?', 24]],
        [['How many days are in April?', 30], ['How many days are in January?', 31], ['How many days are in February in a leap year?', 29], ['How many days are in a year (not a leap year)?', 365], ['How many seconds are in one minute?', 60]],
        [['How many days are in a leap year?', 366], ['How many days are in September?', 30], ['How many days are in August?', 31], ['How many weeks are in a year?', 52]]));
      return Q(q[0], q[1], { explain: 'Knuckle trick: months on a knuckle have 31 days, months in a dip have 30 (February has 28, or 29 in a leap year).' });
    }],
    [2, () => {
      const t = ri(1, 4);
      if (t === 1) { const k = ri(2, 5); return Q(`${k} hours = ? minutes`, k * 60, { explain: `1 hour = 60 minutes, so ${k} × 60 = ${k * 60}` }); }
      if (t === 2) { const k = ri(2, 5); return Q(`${k * 60} minutes = ? hours`, k, { explain: `${k * 60} ÷ 60 = ${k}` }); }
      if (t === 3) { const k = ri(2, 6); return Q(`${k} weeks = ? days`, k * 7, { explain: `1 week = 7 days, so ${k} × 7 = ${k * 7}` }); }
      const hh = ri(1, 3), mm = pick([15, 30, 45]); return Q(`${hh} hour${hh > 1 ? 's' : ''} ${mm} minutes = ? minutes`, hh * 60 + mm, { explain: `${hh} × 60 + ${mm} = ${hh * 60 + mm}` });
    }],
    [2, () => {
      const step = L() === 2 ? 30 : 15, h0 = ri(1, 8), m0 = pick(L() === 2 ? [0, 30] : [0, 15, 30, 45]), d = step * ri(2, L() === 2 ? 6 : 10);
      const end = h0 * 60 + m0 + d, eh = Math.floor(end / 60), em = end % 60, ans = fmtTime(eh, em);
      if (Math.random() < .5) return C(`A class starts at ${fmtTime(h0, m0)} and lasts ${dur(d)}.\nWhen does it end?`, ans, uniq(ans, shuffle([fmtTime(eh + 1, em), fmtTime(eh, (em + 30) % 60), fmtTime(eh - 1 || 12, em), fmtTime(eh, (em + 15) % 60)])), { explain: `${fmtTime(h0, m0)} + ${dur(d)} = ${ans}`, optClass: 'bigopt' });
      return C(`A film starts at ${fmtTime(h0, m0)} and ends at ${ans}.\nHow long is it?`, dur(d), uniq(dur(d), shuffle([dur(d + 60), dur(d + step), dur(d - step), dur(d + 30)])), { explain: `Count on from ${fmtTime(h0, m0)} to ${ans}: ${dur(d)}` });
    }]
  ]);

  const ITEMS = [['🎒', 'school bag'], ['👟', 'pair of shoes'], ['🧸', 'teddy bear'], ['📚', 'set of books'], ['🚲', 'toy cycle'], ['⌚', 'watch'], ['🎨', 'paint box'], ['🪀', 'yo-yo']];
  const SNACKS = [['🍎', 'apple'], ['🍌', 'banana'], ['🍪', 'biscuit pack'], ['✏️', 'pencil'], ['🍦', 'ice cream'], ['📒', 'notebook'], ['🎈', 'balloon'], ['🍫', 'chocolate']];
  const genMoney = () => fromTypes([
    [1, () => {
      const [[e1, n1], [e2, n2]] = shuffle(ITEMS), p1 = ri(lvl(10, 60, 150), lvl(45, 400, 1800)), p2 = ri(lvl(10, 60, 150), lvl(45, 450, 2500));
      return Q(`${e1} A ${n1} costs ₹${p1}. ${e2} A ${n2} costs ₹${p2}.\nHow much for both? (₹)`, p1 + p2, { explain: `${p1} + ${p2} = ${p1 + p2}` });
    }],
    [1, () => { const pay = lvl(50, 100, pick([500, 1000])), cost = ri(Math.floor(pay / 5), pay - 1); return Q(`Something costs ₹${cost}. You pay with a ₹${pay} note.\nHow much change do you get? (₹)`, pay - cost, { explain: `Change = money given − price = ${pay} − ${cost} = ${pay - cost}` }); }],
    [1, () => {
      const note = pick(lvl([2, 5, 10], [10, 20, 50], [50, 100, 200, 500])), k = ri(2, 10), what = note < 10 ? 'coins' : 'notes';
      if (Math.random() < .5) return Q(`How many ₹${note} ${what} make ₹${note * k}?`, k, { explain: `${note * k} ÷ ${note} = ${k}` });
      return Q(`${k} ${what} of ₹${note} = ₹ ?`, note * k, { explain: `${k} × ${note} = ${note * k}` });
    }],
    [2, () => {
      const t = ri(1, 3);
      if (t === 1) { const r = ri(1, 9); return Q(`₹${r} = ? paise`, r * 100, { explain: `₹1 = 100 paise, so ₹${r} = ${r * 100} paise` }); }
      if (t === 2) { const r = ri(1, 5); return Q(`How many 50-paise coins make ₹${r}?`, r * 2, { explain: `Two 50-paise coins make ₹1, so ₹${r} needs ${r} × 2 = ${r * 2}` }); }
      const p = ri(1, 9) * 100 + pick([25, 50, 75]); return C(`${p} paise = ?`, rs(p), uniq(rs(p), shuffle([`₹${p}`, rs(p + 100), rs(p - 100), `₹${p % 100}.${String(Math.floor(p / 100)).padStart(2, '0')}`])), { explain: `100 paise = ₹1, so ${p} paise = ${Math.floor(p / 100)} rupees ${p % 100} paise = ${rs(p)}` });
    }],
    [2, () => {
      const [[e1, n1], [e2, n2]] = shuffle(SNACKS), q1 = ri(2, 5), q2 = ri(2, 4), r1 = lvl(0, ri(3, 20), ri(15, 80)), r2 = lvl(0, ri(2, 15), ri(10, 60));
      const html = `<table class="picto bill"><caption>Shop bill</caption><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr><tr><td>${e1} ${n1}</td><td>${q1}</td><td>₹${r1}</td><td>?</td></tr><tr><td>${e2} ${n2}</td><td>${q2}</td><td>₹${r2}</td><td>?</td></tr></table>`;
      return Q('Work out each amount. What is the TOTAL? (₹)', q1 * r1 + q2 * r2, { promptHtml: html, explain: `${q1} × ${r1} = ${q1 * r1}; ${q2} × ${r2} = ${q2 * r2}; total ${q1 * r1} + ${q2 * r2} = ${q1 * r1 + q2 * r2}` });
    }],
    [3, () => {
      const a = ri(5, 60) * 100 + pick([25, 50, 75, 0, 40, 60]), b = ri(2, 30) * 100 + pick([25, 50, 75, 10, 20, 0]), add = Math.random() < .5 || a <= b;
      const ans = add ? a + b : a - b;
      return C(`${rs(a)} ${add ? '+' : '−'} ${rs(b)} = ?`, rs(ans), uniq(rs(ans), shuffle([rs(ans + 100), rs(Math.abs(ans - 100)), rs(ans + 10), rs(Math.abs(ans - 50))])), { explain: `Line up the dots. Work the paise first, then the rupees: ${rs(a)} ${add ? '+' : '−'} ${rs(b)} = ${rs(ans)}` });
    }]
  ]);

  const UNIT_Q = [['the length of a pencil', 'cm'], ['the length of a classroom', 'm'], ['the weight of an apple', 'g'], ['the weight of a bag of rice', 'kg'],
    ['the water in a bucket', 'L'], ['the medicine in a spoon', 'mL'], ['the height of a door', 'm'], ['the weight of a feather', 'g'],
    ['the distance from Bengaluru to Mysuru', 'km'], ['the distance from Forlì to Bologna', 'km'], ['the milk in a glass', 'mL'], ['the width of a book', 'cm']];
  const CONV = [['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['L', 'mL', 1000]];
  const genMeasure = () => fromTypes([
    [1, () => { const [what, u] = pick(UNIT_Q); return C(`Which unit is best for ${what}?`, u, uniq(u, shuffle(['cm', 'm', 'km', 'g', 'kg', 'L', 'mL'])), { explain: `We use ${u} for ${what}.` }); }],
    [1, () => { const [big, small, f] = pick(L() === 1 ? CONV.filter(c => c[0] !== 'km') : CONV), k = ri(2, 9); return L() === 1 || Math.random() < .6 ? Q(`${k} ${big} = ? ${small}`, k * f, { explain: `1 ${big} = ${f} ${small}, so ${k} × ${f} = ${k * f}` }) : Q(`${k * f} ${small} = ? ${big}`, k, { explain: `${f} ${small} = 1 ${big}, so ${k * f} ÷ ${f} = ${k}` }); }],
    [1, () => {
      const [big, small, f] = pick(CONV.filter(c => c[0] !== 'km')), k = ri(1, 3), other = k * f + pick([-1, 1]) * ri(1, 9) * (f / 10);
      const word = { m: 'longer', kg: 'heavier', L: 'more' }[big], ans = k * f > other ? `${k} ${big}` : `${other} ${small}`;
      return C(`Which is ${word}?`, ans, [`${k} ${big}`, `${other} ${small}`], { explain: `${k} ${big} = ${k * f} ${small}. Now compare ${k * f} ${small} and ${other} ${small}.`, optClass: 'bigopt' });
    }],
    [2, () => { const [big, small, f] = pick(CONV), a = ri(1, 9), b = f === 100 ? ri(5, 95) : ri(50, 950); return Q(`${a} ${big} ${b} ${small} = ? ${small}`, a * f + b, { explain: `${a} ${big} = ${a * f} ${small}; ${a * f} + ${b} = ${a * f + b}` }); }],
    [3, () => { let c = ri(105, 980); if (c % 100 < 10) c += 15; return C(`${c} cm = ?`, mcm(c), uniq(mcm(c), shuffle([`${Math.floor(c / 10)} m ${c % 10} cm`, mcm(c + 100), `${c % 100} m ${Math.floor(c / 100)} cm`, mcm(c - 100)])), { explain: `100 cm = 1 m, so ${c} cm = ${mcm(c)}` }); }],
    [3, () => {
      const a = ri(2, 6) * 100 + ri(10, 90), b = ri(1, 4) * 100 + ri(10, 90), add = Math.random() < .5 || a <= b, ans = add ? a + b : a - b;
      return C(add ? `${mcm(a)} + ${mcm(b)} = ?` : `A ribbon is ${mcm(a)} long. ${mcm(b)} is cut off.\nHow much is left?`, mcm(ans), uniq(mcm(ans), shuffle([mcm(ans + 100), mcm(Math.abs(ans - 100)), mcm(ans + 10), mcm(Math.abs(ans - 10))])), { explain: `Change to cm: ${a} ${add ? '+' : '−'} ${b} = ${ans} cm = ${mcm(ans)}` });
    }]
  ]);

  const LINE_SVG = {
    point: '<svg viewBox="0 0 120 30"><circle cx="60" cy="15" r="4" fill="#0b1a3a"/><text x="68" y="10" font-size="9">P</text></svg>',
    'line segment': '<svg viewBox="0 0 120 30"><line x1="15" y1="15" x2="105" y2="15" stroke="#0b1a3a" stroke-width="2.5"/><circle cx="15" cy="15" r="4" fill="#0b1a3a"/><circle cx="105" cy="15" r="4" fill="#0b1a3a"/></svg>',
    ray: '<svg viewBox="0 0 120 30"><line x1="15" y1="15" x2="108" y2="15" stroke="#0b1a3a" stroke-width="2.5"/><circle cx="15" cy="15" r="4" fill="#0b1a3a"/><path d="M104 9 L114 15 L104 21" fill="none" stroke="#0b1a3a" stroke-width="2.5"/></svg>',
    line: '<svg viewBox="0 0 120 30"><line x1="12" y1="15" x2="108" y2="15" stroke="#0b1a3a" stroke-width="2.5"/><path d="M16 9 L6 15 L16 21 M104 9 L114 15 L104 21" fill="none" stroke="#0b1a3a" stroke-width="2.5"/></svg>'
  };
  const SOLIDS = [['cube', '🎲 dice'], ['cuboid', '🧱 brick'], ['sphere', '⚽ ball'], ['cylinder', '🥫 tin'], ['cone', '🍦 ice-cream cone']];
  const SOLID_Q = [['a dice', 'cube'], ['a brick', 'cuboid'], ['a lunch box', 'cuboid'], ['a football', 'sphere'], ['an orange', 'sphere'], ['a drum', 'cylinder'], ['a candle', 'cylinder'], ['a birthday cap', 'cone'], ['an ice-cream cone', 'cone'], ['a sugar cube', 'cube']];
  const SYM = [
    ['<rect x="20" y="25" width="60" height="50"', 'M50 15 V85', 'Yes'], ['<rect x="20" y="25" width="60" height="50"', 'M10 50 H90', 'Yes'], ['<rect x="15" y="30" width="70" height="40"', 'M15 30 L85 70', 'No'],
    ['<rect x="22" y="22" width="56" height="56"', 'M22 22 L78 78', 'Yes'], ['<polygon points="50,12 86,84 14,84"', 'M50 6 V90', 'Yes'], ['<circle cx="50" cy="50" r="35"', 'M15 50 H85', 'Yes'],
    ['<polygon points="20,20 50,20 50,55 80,55 80,80 20,80"', 'M50 12 V88', 'No'], ['<polygon points="15,80 85,80 30,20"', 'M50 12 V88', 'No'], ['<polygon points="50,15 85,50 50,85 15,50"', 'M50 8 V92', 'Yes']];
  const symSVG = ([el, d]) => `<svg viewBox="0 0 100 100">${el} fill="#ffd1d6" stroke="#0b1a3a" stroke-width="3"/><path d="${d}" stroke="#e8364a" stroke-width="2.5" stroke-dasharray="6 4"/></svg>`;
  const circleSVG = part => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#fff" stroke="#0b1a3a" stroke-width="3"/>${part === 'radius' ? '<line x1="50" y1="50" x2="78.3" y2="78.3" stroke="#e8364a" stroke-width="3.5"/>' : part === 'diameter' ? '<line x1="10" y1="50" x2="90" y2="50" stroke="#e8364a" stroke-width="3.5"/>' : '<circle cx="50" cy="50" r="10" fill="none" stroke="#e8364a" stroke-width="2.5"/>'}<circle cx="50" cy="50" r="3" fill="${part === 'centre' ? '#e8364a' : '#0b1a3a'}"/></svg>`;
  const rectSVG = labels => `<svg viewBox="-12 0 154 95"><rect x="25" y="18" width="80" height="55" fill="#ffd1d6" stroke="#0b1a3a" stroke-width="3"/><g font-size="10" font-weight="700" fill="#0b1a3a"><text x="65" y="12" text-anchor="middle">${labels[0]}</text><text x="109" y="49">${labels[1]}</text><text x="65" y="88" text-anchor="middle">${labels[0]}</text><text x="21" y="49" text-anchor="end">${labels[1]}</text></g></svg>`;
  const EMO = ['🔴', '🔵', '🟡', '🟢', '⭐', '🌙', '🍎', '🍌'];
  const genShapes = () => fromTypes([
    [1, () => { const names = lvl(['triangle', 'square', 'rectangle', 'circle', 'pentagon'], ['triangle', 'square', 'rectangle', 'circle', 'pentagon', 'hexagon'], Object.keys(shapeDefs)), s = pick(names); return C('What is this shape?', s, uniq(s, shuffle(names)), { promptHtml: shapeSVG(s) }); }],
    [1, () => { const s = pick(lvl(['triangle', 'square', 'pentagon'], ['triangle', 'square', 'pentagon', 'hexagon'], ['pentagon', 'hexagon', 'octagon'])), c = Math.random() < .5 ? 'sides' : 'corners'; return C(`How many ${c} does this shape have?`, shapeDefs[s].sides, numOpts(shapeDefs[s].sides, 3, 0), { promptHtml: shapeSVG(s), explain: `A ${s} has ${shapeDefs[s].sides} sides and ${shapeDefs[s].sides} corners.` }); }],
    [1, () => { const n = pick(Object.keys(LINE_SVG)); return C('What is this called?', n, Object.keys(LINE_SVG), { promptHtml: LINE_SVG[n], explain: { point: 'A point is a dot that marks a place.', 'line segment': 'Two end points – it has a fixed length, so we can measure it.', ray: 'One end point, and it goes on forever in one direction (arrow).', line: 'No end points – arrows both ways, it goes on forever.' }[n] }); }],
    [1, () => { const [o, s] = pick(SOLID_Q); return C(`What solid shape is ${o}?`, s, uniq(s, shuffle(SOLIDS.map(x => x[0]))), { explain: SOLIDS.map(x => `${x[0]} = ${x[1]}`).join(' · ') }); }],
    [1, () => {
      if (Math.random() < .5) {
        const step = pick(lvl([2, 5, 10, 3], [4, 6, 7, 8, 9, 25, 50], [11, 12, 15, 25, 50, 100])), s = lvl(ri(1, 20), ri(10, 99), ri(100, 999)), dec = L() > 1 && Math.random() < .4;
        const seq = [...Array(4).keys()].map(i => dec ? s + step * 5 - step * i : s + step * i), nxt = dec ? seq[3] - step : seq[3] + step;
        return Q(`What comes next?\n${seq.join(', ')}, __`, nxt, { explain: `The pattern ${dec ? 'goes down' : 'goes up'} by ${step} each time.` });
      }
      const set = shuffle(EMO).slice(0, 3), unit = pick([[0, 1], [0, 1, 2], [0, 0, 1], [0, 1, 1, 2]]);
      const seq = [...Array(7).keys()].map(i => set[unit[i % unit.length]]), ans = seq[6];
      return C(`What comes next?\n${seq.slice(0, 6).join(' ')} __`, ans, uniq(ans, [...set, EMO.find(e => !set.includes(e))]), { explain: 'Find the group that repeats, then carry on.' });
    }],
    [2, () => { const s = pick(SYM); return C('Is the red dashed line a line of symmetry?\n(Would the two halves match if you folded it?)', s[2], ['Yes', 'No'], { promptHtml: symSVG(s), explain: s[2] === 'Yes' ? 'Fold on the line: both halves fit exactly.' : 'Fold on the line: the two halves do NOT fit on each other.', optClass: 'bigopt' }); }],
    [2, () => { const sym = pick(['A', 'H', 'M', 'O', 'T', 'U', 'V', 'W', 'X', 'Y']), non = shuffle(['F', 'G', 'J', 'L', 'N', 'P', 'Q', 'R', 'S', 'Z']).slice(0, 3); return C('Which letter has a line of symmetry?', sym, [sym, ...non], { explain: `${sym} can be folded down the middle into two matching halves.`, optClass: 'bigopt' }); }],
    [2, () => {
      const t = ri(1, 3);
      if (t === 1) { const w = ri(4, lvl(9, 12, 25)), hh = ri(2, w - 1); return Q('Perimeter of this rectangle = ? cm', 2 * (w + hh), { promptHtml: rectSVG([`${w} cm`, `${hh} cm`]), explain: `Perimeter = the distance all the way round = ${w} + ${hh} + ${w} + ${hh} = ${2 * (w + hh)} cm` }); }
      if (t === 2) { const s = ri(3, lvl(9, 12, 25)); return Q(`A square has each side ${s} cm.\nWhat is its perimeter? (cm)`, 4 * s, { explain: `4 equal sides: ${s} + ${s} + ${s} + ${s} = ${4 * s} cm` }); }
      const a = ri(3, 12), b = ri(3, 12), c = ri(Math.abs(a - b) + 1, a + b - 1); return Q(`A triangle has sides ${a} cm, ${b} cm and ${c} cm.\nWhat is its perimeter? (cm)`, a + b + c, { explain: `${a} + ${b} + ${c} = ${a + b + c} cm` });
    }],
    [2, () => { const p = pick(['centre', 'radius', 'diameter']); return C('What is the red part of the circle called?', p, ['centre', 'radius', 'diameter'], { promptHtml: circleSVG(p), explain: 'Centre = the middle point. Radius = from the centre to the edge. Diameter = edge to edge through the centre.' }); }],
    [3, () => { const r = ri(2, 15); return Math.random() < .5 ? Q(`The radius of a circle is ${r} cm.\nWhat is its diameter? (cm)`, 2 * r, { explain: `Diameter = 2 × radius = ${2 * r} cm` }) : Q(`The diameter of a circle is ${2 * r} cm.\nWhat is its radius? (cm)`, r, { explain: `Radius = diameter ÷ 2 = ${r} cm` }); }],
    [3, () => { const [q, a] = pick([['faces', 6], ['edges', 12], ['corners (vertices)', 8]]), s = pick(['cube', 'cuboid']); return Q(`How many ${q} does a ${s} have?`, a, { explain: `A ${s} has 6 flat faces, 12 edges and 8 corners.` }); }]
  ]);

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
    const out = h('pre'), ia = h('input', { type: 'number', value: a, min: 0, max: 9999 }), ib = h('input', { type: 'number', value: b, min: 0, max: 9999 });
    const paint = () => {
      a = Math.max(0, Math.min(9999, +ia.value || 0)); b = Math.max(0, Math.min(9999, +ib.value || 0));
      if (!add && b > a) { out.textContent = 'For take-away, the first number must be bigger.'; return; }
      if (add && a + b > 9999) { out.textContent = 'Class 3 sums stay up to 9999. Try smaller numbers.'; return; }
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
    return h('div', { class: 'panel' }, h('h3', {}, '🍬 Share equally'), h('p', { class: 'sub' }, 'Division means sharing into equal groups.'), out,
      h('p', { class: 'note' }, 'Names: dividend ÷ divisor = quotient, with a remainder left over. The remainder is always smaller than the divisor. Check: divisor × quotient + remainder = dividend.'));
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
    return h('div', { class: 'panel' }, h('h3', {}, '🍕 Pizza fractions'), h('p', { class: 'sub' }, 'Tap the slices to colour them. The bottom number (denominator) = equal parts. The top number (numerator) = coloured parts.'), out,
      h('p', { class: 'note' }, 'Comparing: same bottom number → more top parts is bigger (3/5 > 2/5). Top number 1 → the bigger the bottom, the smaller the piece (1/2 > 1/4). Fraction of a group: 1/3 of 12 = 12 ÷ 3 = 4.'));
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
      h('p', { class: 'note' }, 'a.m. = midnight to noon (morning) · p.m. = noon to midnight. Time taken: count on from the start time to the end time (3:30 → 5:00 is 1 h 30 min).'),
      h('p', { class: 'note' }, 'Months: Jan 31 · Feb 28/29 · Mar 31 · Apr 30 · May 31 · Jun 30 · Jul 31 · Aug 31 · Sep 30 · Oct 31 · Nov 30 · Dec 31'));
  };

  const learnMoney = () => {
    let total = 0, list = [];
    const out = h('div');
    const MONEY = [[50, '🪙 50 p'], [100, '🪙 ₹1'], [200, '🪙 ₹2'], [500, '🪙 ₹5'], [1000, '💵 ₹10'], [2000, '💵 ₹20'], [5000, '💵 ₹50'], [10000, '💵 ₹100'], [50000, '💵 ₹500']];
    const paint = () => {
      out.replaceChildren(h('div', { class: 'row' }, MONEY.map(([v, lab]) => h('button', { class: 'btn sm', onclick: () => { total += v; list.push(lab.slice(3)); paint(); } }, lab))),
        h('div', { class: 'bignum' }, rs(total)), h('p', {}, list.length ? `${list.join(' + ')} = ${rs(total)} = ${total} paise` : 'Tap coins and notes to add money.'),
        h('button', { class: 'btn alt sm', onclick: () => { total = 0; list = []; paint(); } }, 'Clear'));
    };
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '₹ Rupees and paise'), h('p', { class: 'sub' }, '₹1 = 100 paise. ₹3.50 means 3 rupees 50 paise = 350 paise. Coins: 50 p, ₹1, ₹2, ₹5, ₹10, ₹20. Notes: ₹10, ₹20, ₹50, ₹100, ₹200, ₹500.'), out,
      h('p', { class: 'note' }, 'Bills: amount = quantity × rate, then add the amounts. Change = money given − total. When adding rupees and paise, line up the dots.'));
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
      h('h3', {}, 'Try converting'), conv('m', x => x * 100, 'cm'), conv('km', x => x * 1000, 'm'), conv('kg', x => x * 1000, 'g'), conv('L', x => x * 1000, 'mL'),
      h('p', { class: 'note' }, 'Mixed units: 2 m 35 cm = 200 + 35 = 235 cm. To add or subtract, change both to the small unit first, then change back: 235 cm = 2 m 35 cm.'));
  };

  const learnShapes = () => h('div', { class: 'panel' }, h('h3', {}, '🔷 2D shapes'), h('div', { class: 'shapes' },
    Object.entries(shapeDefs).map(([n, d]) => h('button', { class: 'shapecard', onclick: () => A.speak(`${n}. ${n === 'circle' ? 'no corners' : d.sides + ' sides'}`, 'en-IN') }, h('div', { html: shapeSVG(n) }), h('strong', {}, n), h('small', {}, n === 'circle' ? '0 corners · 1 curved side' : n === 'rectangle' ? '4 sides (opposite equal)' : n === 'square' ? '4 equal sides' : `${d.sides} sides · ${d.sides} corners`)))),
    h('h3', {}, '📐 Lines (ICSE Class 3)'),
    h('div', { class: 'lines' },
      h('div', {}, h('div', { html: '<svg viewBox="0 0 120 30"><circle cx="60" cy="15" r="4" fill="#0b1a3a"/><text x="68" y="10" font-size="9">P</text></svg>' }), h('b', {}, 'Point'), h('small', {}, 'a dot that shows a place')),
      h('div', {}, h('div', { html: '<svg viewBox="0 0 120 30"><line x1="15" y1="15" x2="105" y2="15" stroke="#0b1a3a" stroke-width="2.5"/><circle cx="15" cy="15" r="4" fill="#0b1a3a"/><circle cx="105" cy="15" r="4" fill="#0b1a3a"/></svg>' }), h('b', {}, 'Line segment'), h('small', {}, 'two end points; we can measure it')),
      h('div', {}, h('div', { html: '<svg viewBox="0 0 120 30"><line x1="15" y1="15" x2="108" y2="15" stroke="#0b1a3a" stroke-width="2.5"/><circle cx="15" cy="15" r="4" fill="#0b1a3a"/><path d="M104 9 L114 15 L104 21" fill="none" stroke="#0b1a3a" stroke-width="2.5"/></svg>' }), h('b', {}, 'Ray'), h('small', {}, 'one end point, goes on forever one way')),
      h('div', {}, h('div', { html: '<svg viewBox="0 0 120 30"><line x1="12" y1="15" x2="108" y2="15" stroke="#0b1a3a" stroke-width="2.5"/><path d="M16 9 L6 15 L16 21 M104 9 L114 15 L104 21" fill="none" stroke="#0b1a3a" stroke-width="2.5"/></svg>' }), h('b', {}, 'Line'), h('small', {}, 'no end points, goes on forever both ways'))),
    h('h3', {}, '⭕ Circle · symmetry · perimeter'),
    h('div', { class: 'lines figs' },
      h('div', {}, h('div', { html: circleSVG('radius') }), h('b', {}, 'Radius'), h('small', {}, 'centre to the edge')),
      h('div', {}, h('div', { html: circleSVG('diameter') }), h('b', {}, 'Diameter'), h('small', {}, 'edge to edge through the centre = 2 × radius')),
      h('div', {}, h('div', { html: symSVG(SYM[0]) }), h('b', {}, 'Line of symmetry'), h('small', {}, 'fold here and both halves match')),
      h('div', {}, h('div', { html: rectSVG(['6 cm', '4 cm']) }), h('b', {}, 'Perimeter'), h('small', {}, 'distance all round: 6 + 4 + 6 + 4 = 20 cm'))),
    h('h3', {}, '🧊 Solids'),
    h('table', { class: 'picto solids' }, h('tr', {}, ['Solid', 'Faces', 'Edges', 'Corners', 'At home'].map(t => h('th', {}, t))),
      [['Cube', 6, 12, 8, 'dice'], ['Cuboid', 6, 12, 8, 'brick, box'], ['Cylinder', 3, 2, 0, 'glass, tin'], ['Cone', 2, 1, 1, 'ice-cream cone'], ['Sphere', 1, 0, 0, 'ball']].map(r => h('tr', {}, r.map(c => h('td', {}, String(c)))))),
    h('p', { class: 'note' }, 'Cylinder: 2 flat faces + 1 curved face. Cone: 1 flat + 1 curved face. Sphere: 1 curved face. Patterns: look at what repeats, or how much the numbers jump each time.'));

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
    const t = ri(1, l === 1 ? 4 : 6), [a, b] = shuffle(rows);
    if (t === 5) { const n = ri(4, l === 2 ? 18 : 28); return Q('How many do these tally marks show?', n, { promptHtml: `<div class="qtally">${tallySVG(n)}</div>`, explain: `Each crossed bundle = 5. ${Math.floor(n / 5)} bundles × 5 = ${Math.floor(n / 5) * 5}, plus ${n % 5} = ${n}` }); }
    if (t === 6) {
      const votes = shuffle([['🔴', 'red'], ['🔵', 'blue'], ['🟢', 'green'], ['🟡', 'yellow']]).slice(0, 3).map(([e, c]) => [e, c, ri(3, 16)]);
      while (new Set(votes.map(v => v[2])).size < 3) votes.forEach(v => { v[2] = ri(3, 16); });
      const html = `<table class="picto"><caption>Favourite colour</caption>${votes.map(([e, c, n]) => `<tr><th>${e} ${c}</th><td class="marks">${tallySVG(n)}</td></tr>`).join('')}</table>`;
      const most = votes.reduce((x, y) => y[2] > x[2] ? y : x), tot = votes.reduce((s, v) => s + v[2], 0);
      return Math.random() < .5 ? C('Which colour got the MOST votes?', most[1], votes.map(v => v[1]), { promptHtml: html, explain: votes.map(v => `${v[1]} ${v[2]}`).join(', ') })
        : Q('How many children voted in all?', tot, { promptHtml: html, explain: `${votes.map(v => v[2]).join(' + ')} = ${tot}` });
    }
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
    { id: 'numbers', icon: '🔢', title: 'Numbers & Place Value', short: 'Place value', kn: 'ಸ್ಥಾನಬೆಲೆ', hi: 'स्थानीय मान', unit: '4-digit numbers to 9999: place value, expanded form, compare & order, number names, even/odd, rounding, ordinals', learn: learnNumbers, gen: genNumbers },
    { id: 'roman', icon: '🏛️', title: 'Roman Numerals', short: 'Roman', kn: 'ರೋಮನ್ ಅಂಕಿಗಳು', hi: 'रोमन अंक', unit: 'I, V, X, L: read and write Roman numbers up to 50', learn: learnRoman, gen: genRoman },
    { id: 'addsub', icon: '➕', title: 'Add & Subtract', short: 'Add & take', kn: 'ಕೂಡುವಿಕೆ / ಕಳೆಯುವಿಕೆ', hi: 'जोड़ / घटाव', unit: 'Column method with carrying and borrowing up to 4 digits, missing numbers, story sums', learn: learnAddSub, gen: genAddSub },
    { id: 'mult', icon: '✖️', title: 'Multiplication', short: 'Times', kn: 'ಗುಣಾಕಾರ', hi: 'गुणा', unit: 'Tables 2–10, properties (×0, ×1, order), ×10/×100, 2- and 3-digit × 1-digit, 2-digit × 2-digit', learn: learnMult, gen: genMult },
    { id: 'div', icon: '➗', title: 'Division', short: 'Sharing', kn: 'ಭಾಗಾಕಾರ', hi: 'भाग', unit: 'Sharing and grouping, ÷ facts, ÷1 and ÷ itself, remainders, 2-digit ÷ 1-digit', learn: learnDiv, gen: genDiv },
    { id: 'frac', icon: '🍕', title: 'Fractions', short: 'Fractions', kn: 'ಭಿನ್ನರಾಶಿ', hi: 'भिन्न', unit: 'Half, third, quarter; numerator and denominator; fraction of a collection; compare like fractions', learn: learnFractions, gen: genFractions },
    { id: 'shape', icon: '🔷', title: 'Geometry & Patterns', short: 'Shapes', kn: 'ಆಕಾರ / ಮಾದರಿ', hi: 'आकृतियाँ / पैटर्न', unit: 'Point, line, ray, segment; 2D shapes; circle parts; symmetry; perimeter; solids; patterns', learn: learnShapes, gen: genShapes },
    { id: 'time', icon: '🕒', title: 'Time & Calendar', short: 'Time', kn: 'ಸಮಯ', hi: 'समय', unit: 'Clock to the minute, a.m./p.m., time taken, hours & minutes, days, weeks, months, calendar', learn: learnTime, gen: genTime },
    { id: 'money', icon: '₹', title: 'Money', short: 'Money', kn: 'ಹಣ', hi: 'पैसे', unit: 'Rupees and paise, conversion, adding & subtracting money, bills and change', learn: learnMoney, gen: genMoney },
    { id: 'measure', icon: '📏', title: 'Measurement', short: 'Measure', kn: 'ಅಳತೆ', hi: 'माप', unit: 'Length (cm, m, km), weight (g, kg), capacity (mL, L); converting and mixed units', learn: learnMeasure, gen: genMeasure },
    { id: 'data', icon: '📊', title: 'Data Handling', short: 'Data', kn: 'ದತ್ತಾಂಶ', hi: 'आँकड़े', unit: 'Tally marks and pictographs: read the key, compare, total', learn: learnData, gen: genData },
    { id: 'word', icon: '📖', title: 'Word Problems', short: 'Stories', kn: 'ಕಥಾ ಲೆಕ್ಕಗಳು', hi: 'कहानी वाले सवाल', unit: 'Story sums: pick + − × ÷ from clue words', learn: learnWord, gen: wordProblem },
    { id: 'mixed', icon: '🎲', title: 'Mixed Challenge', short: 'Mixed', kn: 'ಮಿಶ್ರ ಸವಾಲು', hi: 'मिश्रित चुनौती', unit: 'Everything together, like a school test', learn: null, gen: genMixed }
  ];
  A.mathGen = () => (A.grade('math') === 4 && A.math4Gen ? A.math4Gen : genMixed)();
  A.mathList = () => (A.grade('math') === 4 && A.math4Topics ? A.math4Topics : A.mathTopics);
  A.mathKit = { Q, C, L, lvl, fromTypes, uniq, rs, mcm, pieSVG, clockSVG, shapeSVG, toRoman, NAMES, THINGS, DAYS, MONTHS, ordShort, tallySVG };
  const listOf = t => (A.math4Topics && A.math4Topics.includes(t) ? A.math4Topics : A.mathTopics);
  const topicOf = id => A.mathTopics.find(t => t.id === id) || (A.math4Topics || []).find(t => t.id === id);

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
      const list = A.mathList(), g4 = list !== A.mathTopics;
      const ids = list.map(t => 'math-' + t.id);
      const next = topicOf((A.nextStop(ids) || ids[ids.length - 1]).slice(5));
      root.append(
        A.lineHead('math', 'M', 'Maths line', 'ಗಣಿತ · गणित', g4 ? 'ICSE Class 4 preview: lakhs, long division, factors, decimals, angles and area. Learn at each station, then ride the 10-question quiz.' : 'ICSE Class 3 bridge. Learn at each station, then ride the 10-question quiz. 8 or more lights the station.', ids),
        A.gradeSwitch('math', g4 ? 'Class 4 is what her Bengaluru class will study from June 2027. Finish the Class 3 line first, then start here.' : 'Class 3 is the bridge until April. Switch to Class 4 once most of these stations are lit.'),
        h('div', { class: 'split' },
          h('ol', { class: 'strip' }, list.map(t => h('li', { class: 'stop ' + A.status('math-' + t.id) + (t === next ? ' here' : '') },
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
    const L4 = listOf(t), idx = L4.indexOf(t), prev = L4[idx - 1], nxt = L4[idx + 1];
    root.append(
      h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' }, h('a', { href: '#/math' }, 'Maths line'), h('span', {}, '›'), L4 !== A.mathTopics ? h('span', { class: 'gtag' }, 'Class 4') : null, h('span', {}, t.title)),
      h('header', { class: 'stationhead' },
        h('span', { class: 'sicon', 'aria-hidden': 'true' }, t.icon),
        h('div', {}, h('h1', {}, t.title), h('p', { class: 'sub' }, t.unit),
          h('div', { class: 'termline' }, h('span', { class: 'term' }, h('small', {}, 'Kannada'), t.kn), h('span', { class: 'term' }, h('small', {}, 'Hindi'), t.hi))),
        A.stopBadge('math-' + t.id)),
      h('div', { class: 'split station' },
        h('div', { class: 'learn' }, t.learn ? t.learn() : h('div', { class: 'panel' }, h('h3', {}, '🎲 Everything together'), h('p', {}, 'This station mixes questions from every other station, like a real school test. Try it after a few stations are lit.'))),
        h('aside', { class: 'side' },
          h('div', { class: 'panel practice' }, h('h3', {}, '🎯 Ride the quiz'), h('p', { class: 'sub' }, '10 questions. Score 8 or more to light this station.'),
            A.levelPicker(), h('a', { class: 'btn big', href: `#/math/${t.id}/quiz` }, 'Start ▶'), A.resetBtn('math-' + t.id, t.title)),
          h('div', { class: 'panel hops' },
            prev ? h('a', { href: `#/math/${prev.id}` }, h('small', {}, '← Previous'), h('b', {}, prev.title)) : h('span'),
            nxt ? h('a', { href: `#/math/${nxt.id}` }, h('small', {}, 'Next →'), h('b', {}, nxt.title)) : h('span')))));
  };

  /* ---------- printable worksheet: every line, with a score and signature strip for the parent ---------- */
  const WS_LINES = [['math', 'M', 'Maths'], ['science', 'S', 'Science'], ['kn', 'ಕ', 'Kannada'], ['english', 'E', 'English'], ['hi', 'क', 'Hindi'], ['gk', 'G', 'GK'], ['evs', 'EV', 'EVS']];
  A.worksheetLines = WS_LINES.map(x => x[0]);
  const PASSAGE = /class="passage"/;
  /* topics grouped by class; language "Listen" quizzes need sound, so they stay on screen */
  const wsTopics = s => {
    if (s === 'math') return [[3, A.mathTopics], [4, A.math4Topics || []]].map(([g, list]) => [g, list.map(t => ({ id: t.id, title: t.title, gen: t.gen, cls: g }))]);
    if (s === 'kn' || s === 'hi') {
      const G = Object.entries(A.langGens(s)).filter(([k]) => !/listen$/.test(k));
      return [3, 4].map(g => {
        const list = G.filter(([k]) => k.startsWith('c4') === (g === 4)).map(([k, x]) => ({ id: k, title: x.title, gen: x.gen, cls: g }));
        const mixable = list.filter(t => !/read$/.test(t.id));
        return [g, [{ id: `mix${g}`, title: `Mixed: all Class ${g} topics`, gen: () => pick(mixable).gen(), cls: g }, ...list]];
      });
    }
    return [3, 4].map(g => {
      const list = A.subjectStations4(s, g).map(st => ({ id: st.id, title: st.title, pool: st.lesson.questions, cls: g }));
      return [g, [{ id: `mix${g}`, title: `Mixed: all Class ${g} lessons`, pool: list.flatMap(t => t.pool), cls: g }, ...list]];
    });
  };
  const wsMake = (t, n) => {
    if (t.pool) return shuffle(t.pool).slice(0, n);
    const qs = [], seen = new Set();
    let g = 0; while (qs.length < n && g++ < 400) { const q = t.gen(); const k = q.prompt + (q.promptHtml || '') + q.answer; if (!seen.has(k)) { seen.add(k); qs.push(q); } }
    return qs;
  };

  A.routes.worksheet = (root, p) => {
    const line = WS_LINES.find(x => x[0] === p[0]) || WS_LINES[0], s = line[0];
    const groups = wsTopics(s), all = groups.flatMap(x => x[1]);
    const cls = s === 'math' && !A.math4Topics ? 3 : A.grade(s);
    let tid = s === 'math' ? (cls === 4 ? 'c4-addsub' : 'addsub') : `mix${cls}`;
    const n = s === 'math' ? 20 : 15;
    const sheet = h('div', { class: 'ws' });
    const draw = () => {
      const t = all.find(x => x.id === tid) || all[0];
      let qs = wsMake(t, n);
      if (qs.some(q => PASSAGE.test(q.promptHtml || ''))) qs = qs.map((q, i) => [q, i]).sort((a, b) => (a[0].promptHtml || '').localeCompare(b[0].promptHtml || '') || a[1] - b[1]).map(x => x[0]);
      const withOpts = qs.filter(q => q.options).length;
      let lastPassage = '';
      sheet.className = 'ws';
      sheet.replaceChildren(
        h('header', { class: 'wshead' },
          h('div', {}, h('b', {}, `${line[2]} · Class ${t.cls}`), h('span', {}, t.title + (s === 'math' ? ` · ${['Easy', 'Medium', 'Hard'][L() - 1]}` : ''))),
          h('div', { class: 'wsname' }, h('span', {}, 'Name: ', h('em', {}, 'Anvitha')), h('span', {}, 'Date: ', h('i', { class: 'ansline' })))),
        h('p', { class: 'wsinstr' }, withOpts === qs.length ? 'Circle the correct answer.' : withOpts ? 'Circle the correct answer, or write it on the line.' : 'Write the answer on the line.'),
        h('ol', {}, qs.map(q => {
          const html = q.promptHtml || '', passage = PASSAGE.test(html), showHtml = html && !(passage && html === lastPassage);
          if (passage) lastPassage = html;
          return h('li', { class: passage && showHtml ? 'haspassage' : null },
            showHtml ? h('div', { class: 'wshtml', html, style: s === 'math' ? 'max-width:110px' : null }) : null,
            h('span', { class: 'wsq' + (q.big ? ' big' : '') }, q.prompt),
            q.options ? h('div', { class: 'wsopts' + (q.optClass ? ' ' + q.optClass : '') }, q.options.map((o, i) => h('span', {}, h('i', {}, 'abcd'[i]), o))) : h('span', {}, ' ', h('span', { class: 'ansline' })),
            ' ', h('span', { class: 'key' }, `[${q.answer}]`));
        })),
        h('footer', { class: 'wsfoot' },
          h('div', { class: 'wsscore' }, h('small', {}, 'Score'), h('b', {}, h('i', {}), ` / ${qs.length}`)),
          h('div', {}, h('small', {}, 'Parent’s signature'), h('i', { class: 'sig' })),
          h('div', {}, h('small', {}, 'Date checked'), h('i', { class: 'sig' }))));
    };
    root.append(h('div', { class: 'noprint' }, h('h1', {}, '🖨️ Worksheet maker'),
      h('nav', { class: 'wssubj', 'aria-label': 'Subject' }, WS_LINES.map(([k, b, name]) =>
        h('a', { class: k + (k === s ? ' on' : ''), href: `#/worksheet/${k}`, 'aria-current': k === s ? 'page' : null }, h('i', { 'aria-hidden': 'true' }, b), name))),
      h('div', { class: 'row' },
        h('select', { class: 'mini', style: 'width:auto', 'aria-label': 'Topic', onchange: e => { tid = e.target.value; draw(); } },
          groups.filter(([, list]) => list.length).map(([g, list]) => h('optgroup', { label: `Class ${g}` }, list.map(t => h('option', { value: t.id, selected: t.id === tid }, t.title))))),
        s === 'math' ? A.levelPicker(draw) : null,
        h('button', { class: 'btn alt sm', onclick: draw }, '🔄 New questions'),
        h('button', { class: 'btn alt sm', onclick: () => document.getElementById('app').classList.toggle('showkey') }, '🔑 Show/hide answers'),
        h('button', { class: 'btn sm', onclick: () => print() }, '🖨️ Print')),
      h('p', { class: 'sub' }, 'Tip: hide the answers before printing for Anvitha; keep a second copy with answers for you. Score and sign the strip at the bottom when she is done.')), sheet);
    draw();
  };
})();
