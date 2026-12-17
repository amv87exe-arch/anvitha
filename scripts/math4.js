'use strict';
/* ICSE Class 4 maths layer. Uses the Class 3 helpers exported as A.mathKit. */
(() => {
  const { h, ri, pick, shuffle } = A;
  const { Q, C, L, lvl, fromTypes, uniq, rs, clockSVG, NAMES, DAYS, MONTHS } = A.mathKit;
  const IN = n => A.commaIN(n), INTL = n => A.commaINTL(n);
  const PL = ['Ones', 'Tens', 'Hundreds', 'Thousands', 'Ten thousands', 'Lakhs', 'Ten lakhs'];
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const fix = x => String(Number(x.toFixed(2)));
  const f3 = x => String(Number(x.toFixed(3)));
  const dig = (n, p) => Math.floor(n / 10 ** p) % 10;
  const len = n => String(n).length;
  const placeParts = n => String(n).split('').map((d, i, s) => Number(d) * 10 ** (s.length - 1 - i)).filter(Boolean);
  const ROM = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  const roman = n => { let s = ''; for (const [v, r] of ROM) while (n >= v) { s += r; n -= v; } return s; };
  const romanSplit = n => { const out = []; for (const [v, r] of ROM) while (n >= v) { out.push(`${r} = ${v}`); n -= v; } return out.join(', '); };
  const tn = n => `${IN(n)}`;

  const colSteps = (a, b, op) => {
    const out = []; let carry = 0;
    for (let p = 0; p < Math.max(len(a), len(b)); p++) {
      const x = dig(a, p), y = dig(b, p);
      if (op === '+') {
        const s = x + y + carry;
        out.push(`${PL[p]}: ${x} + ${y}${carry ? ' + 1 carried' : ''} = ${s}${s > 9 ? `, write ${s % 10} carry 1` : ''}`);
        carry = s > 9 ? 1 : 0;
      } else {
        let top = x - carry; const need = top < y;
        if (need) top += 10;
        out.push(`${PL[p]}: ${need ? `borrow, ${top}` : top} − ${y} = ${top - y}`);
        carry = need ? 1 : 0;
      }
    }
    return out.join('\n');
  };

  const longDiv = (a, b) => {
    const ds = String(a).split('').map(Number), steps = []; let cur = 0, q = '';
    for (const d of ds) {
      cur = cur * 10 + d;
      const k = Math.floor(cur / b);
      if (q || k) { steps.push({ cur, d: k, prod: k * b, rem: cur - k * b }); q += k; }
      cur -= k * b;
    }
    return { steps, q: Number(q || 0), r: cur };
  };
  const ldExplain = (a, b) => {
    const { steps, q, r } = longDiv(a, b);
    return steps.map(s => `${s.cur} ÷ ${b} → ${s.d}, ${s.d} × ${b} = ${s.prod}, left ${s.rem}`).join('\n') + `\nQuotient ${q}${r ? `, remainder ${r}` : ''}. Check: ${b} × ${q}${r ? ` + ${r}` : ''} = ${a}`;
  };

  const factors = n => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
  const isPrime = n => n > 1 && factors(n).length === 2;
  const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

  /* ---------- 1. Large numbers ---------- */
  const genNumbers = () => fromTypes([
    [1, () => {
      const n = lvl(ri(10000, 99999), ri(100000, 999999), ri(1000000, 9999999));
      const s = String(n), cand = [...s].map((d, i) => [d, s.length - 1 - i]).filter(([d], i, arr) => d !== '0' && arr.filter(x => x[0] === d).length === 1);
      if (!cand.length) return genNumbers();
      const [d, p] = pick(cand), val = Number(d) * 10 ** p;
      return C(`What is the place value of ${d} in ${IN(n)}?`, IN(val), uniq(IN(val), [d, IN(val * 10), IN(val / 10 >= 1 ? val / 10 : val * 100), IN(val * 100)]), { explain: `${d} is in the ${PL[p]} place, so its value is ${d} × ${IN(10 ** p)} = ${IN(val)}.` });
    }],
    [1, () => {
      const n = lvl(ri(10000, 99999), ri(100000, 999999), ri(1000000, 9999999));
      const up = Math.random() < .5, x = L() === 1 ? n : pick([n, Math.ceil(n / 1000) * 1000 - (up ? 1 : 0), Math.ceil(n / 100000) * 100000 - (up ? 1 : 0)]);
      const ans = up ? x + 1 : x - 1;
      return Q(`Write the ${up ? 'successor (number just after)' : 'predecessor (number just before)'} of ${IN(x)}.`, ans, { explain: `${up ? 'Add' : 'Take away'} 1: ${IN(x)} ${up ? '+' : '−'} 1 = ${IN(ans)}.` });
    }],
    [1, () => {
      const a = lvl(ri(10000, 99999), ri(100000, 999999), ri(1000000, 9999999));
      const b = Math.random() < .15 ? a : Math.random() < .5 ? a + pick([1, 10, 100, 1000, 9000]) * pick([1, -1]) : Number(String(a).split('').reverse().join('')) || a + 1;
      const ans = a > b ? '>' : a < b ? '<' : '=';
      return C(`Choose the sign:\n${IN(a)}  ?  ${IN(b)}`, ans, ['>', '<', '='], { optClass: 'bigopt', explain: len(a) !== len(b) ? 'The number with more digits is bigger.' : 'Same number of digits, so compare from the left until two digits differ.' });
    }],
    [1, () => {
      const n = lvl(ri(10000, 99999), ri(100000, 999999), ri(1000000, 9999999));
      return Q(`Write in numerals (Indian commas are fine):\n${A.wordsIN(n)}`, n, { explain: `${A.wordsIN(n)} = ${IN(n)}` });
    }],
    [1, () => {
      const n = lvl(ri(10000, 99999), ri(100000, 999999), ri(100000, 999999));
      const parts = placeParts(n);
      const wrong = [placeParts(n + 10 ** ri(0, 2)), placeParts(Number(String(n).split('').reverse().join('')) || n + 1), parts.map((x, i) => i === 0 ? x / 10 : x)].map(p => p.map(IN).join(' + '));
      return C(`Which is the expanded form of ${IN(n)}?`, parts.map(IN).join(' + '), uniq(parts.map(IN).join(' + '), wrong), { explain: `Break it by places: ${parts.map(IN).join(' + ')}.` });
    }],
    [2, () => {
      const n = ri(100000, 9999999);
      const intl = Math.random() < .5;
      const ans = intl ? INTL(n) : IN(n), other = intl ? IN(n) : INTL(n);
      const s = String(n), odd = s.replace(/(\d)(?=(\d{2})+$)/g, '$1,');
      return C(`Write ${s} with ${intl ? 'international' : 'Indian'} commas.`, ans, uniq(ans, [other, odd, s.replace(/(\d)(?=(\d{4})+$)/g, '$1,')]), { explain: intl ? 'International system: commas after every 3 digits from the right (thousands, millions).' : 'Indian system: first comma after 3 digits from the right, then after every 2 (thousands, lakhs, crores).' });
    }],
    [1, () => {
      const to = lvl(pick([10, 100]), pick([100, 1000]), pick([1000, 10000]));
      const n = lvl(ri(1000, 9999), ri(10000, 99999), ri(100000, 999999));
      const ans = Math.round(n / to) * to;
      return Q(`Round ${IN(n)} to the nearest ${IN(to)}.`, ans, { explain: `Look at the digit after the ${IN(to)}s place: ${dig(n, len(to) - 2)}. ${dig(n, len(to) - 2) >= 5 ? '5 or more, round up' : 'less than 5, round down'} → ${IN(ans)}.` });
    }],
    [1, () => {
      const n = lvl(ri(11, 50), ri(20, 89), ri(40, 100));
      if (Math.random() < .5) return C(`What is ${n} in Roman numerals?`, roman(n), uniq(roman(n), [roman(n + 1), roman(n - 1), roman(n + 10 > 100 ? n - 10 : n + 10), roman(n).split('').reverse().join('')]), { explain: romanSplit(n) });
      return Q(`Write ${roman(n)} as a number.`, n, { explain: romanSplit(n) });
    }],
    [3, () => {
      const ds = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5), big = Math.random() < .5;
      const sorted = [...ds].sort((a, b) => big ? b - a : a - b);
      if (!big && sorted[0] === 0) { const k = sorted.findIndex(x => x); [sorted[0], sorted[k]] = [sorted[k], sorted[0]]; }
      const ans = Number(sorted.join(''));
      return Q(`Use each digit once: ${ds.join(', ')}.\nMake the ${big ? 'greatest' : 'smallest'} 5-digit number.`, ans, { explain: big ? 'Put the biggest digits in the highest places.' : 'Smallest digits first, but a number cannot start with 0, so put the smallest non-zero digit first.' });
    }],
    [3, () => pick([
      C('1 lakh = how many thousands?', '100', ['10', '100', '1000', '1,00,000']),
      C('10 lakhs = ?', '1 million', ['1 million', '1 crore', '1 thousand', '10 million']),
      C('1 crore = how many lakhs?', '100', ['10', '100', '1000', '10,000']),
      C('The smallest 6-digit number is…', '1,00,000', ['1,00,000', '99,999', '10,000', '9,99,999']),
      C('The greatest 5-digit number is…', '99,999', ['99,999', '1,00,000', '9,999', '90,000']),
      C('100 thousand in the international system =', '1 lakh', ['1 lakh', '10 lakhs', '1 crore', '1 thousand'])
    ])],
    [3, () => {
      const n = ri(1000000, 9999999);
      return C(`Read in the international system: ${INTL(n)}`, A.wordsINTL(n), uniq(A.wordsINTL(n), [A.wordsIN(n), A.wordsINTL(n + 100000), A.wordsINTL(n - 10000)]), { explain: 'International periods: millions, thousands, ones.' });
    }]
  ]);

  /* ---------- 2. Add & subtract ---------- */
  const genAddSub = () => fromTypes([
    [1, () => {
      const a = lvl(ri(10000, 49999), ri(100000, 499999), ri(100000, 899999)), b = lvl(ri(10000, 49999), ri(10000, 399999), ri(100000, 99999 + 999999 - a));
      return Q(`${IN(a)} + ${IN(b)} = ?`, a + b, { explain: colSteps(a, b, '+') + `\nAnswer: ${IN(a + b)}` });
    }],
    [1, () => {
      const a = lvl(ri(20000, 99999), ri(100000, 999999), pick([100000, 200000, 400000, 500000]) + pick([0, 0, 2000, 30]));
      const b = ri(Math.floor(a / 5), a - 1);
      return Q(`${IN(a)} − ${IN(b)} = ?`, a - b, { explain: colSteps(a, b, '−') + `\nAnswer: ${IN(a - b)}. Check: ${IN(a - b)} + ${IN(b)} = ${IN(a)}` });
    }],
    [1, () => {
      const a = ri(10000, 89999), b = ri(10000, 89999), to = 1000, plus = Math.random() < .5;
      const x = Math.max(a, b), y = Math.min(a, b), ra = Math.round(x / to) * to, rb = Math.round(y / to) * to;
      const ans = plus ? ra + rb : ra - rb;
      return Q(`Estimate by rounding each number to the nearest 1000:\n${IN(x)} ${plus ? '+' : '−'} ${IN(y)}`, ans, { explain: `${IN(x)} ≈ ${IN(ra)}, ${IN(y)} ≈ ${IN(rb)}, so about ${IN(ra)} ${plus ? '+' : '−'} ${IN(rb)} = ${IN(ans)}.` });
    }],
    [2, () => {
      const a = ri(10000, 499999), b = ri(10000, 499999), s = a + b;
      return Math.random() < .5
        ? Q(`${IN(a)} + ____ = ${IN(s)}`, b, { explain: `Missing part = total − known part: ${IN(s)} − ${IN(a)} = ${IN(b)}.` })
        : Q(`${IN(s)} − ____ = ${IN(a)}`, b, { explain: `${IN(s)} − ${IN(a)} = ${IN(b)}.` });
    }],
    [1, () => {
      const T = [
        () => { const a = ri(20000, 60000), b = ri(10000, 40000); return Q(`A cricket stadium had ${IN(a)} people on Saturday and ${IN(b)} on Sunday. How many people came in all?`, a + b, { explain: `In all → add: ${IN(a)} + ${IN(b)} = ${IN(a + b)}.` }); },
        () => { const a = ri(200000, 900000), b = ri(50000, a - 10000); return Q(`A town had ${IN(a)} trees. ${IN(b)} were cut for a road. How many are left?`, a - b, { explain: `Left → subtract: ${IN(a)} − ${IN(b)} = ${IN(a - b)}.` }); },
        () => { const a = ri(100000, 400000), b = ri(10000, 90000); return Q(`A car costs ₹${IN(a)}. A scooter costs ₹${IN(b)}. How much more does the car cost?`, a - b, { explain: `How much more → subtract: ${IN(a)} − ${IN(b)} = ₹${IN(a - b)}.` }); },
        () => { const a = ri(10000, 50000), b = ri(10000, 50000), c = ri(10000, 50000); return Q(`A library got ${IN(a)} books in June, ${IN(b)} in July and ${IN(c)} in August. How many books in the three months?`, a + b + c, { explain: `${IN(a)} + ${IN(b)} + ${IN(c)} = ${IN(a + b + c)}.` }); },
        () => { const t = pick([100000, 1000000]), a = ri(t / 10, t - 1); return Q(`What must be added to ${IN(a)} to make ${IN(t)}?`, t - a, { explain: `${IN(t)} − ${IN(a)} = ${IN(t - a)}.` }); }
      ];
      return pick(T)();
    }]
  ]);

  /* ---------- 3. Multiplication ---------- */
  const genMult = () => fromTypes([
    [1, () => { const a = ri(12, 999), m = pick([10, 100, 1000]); return Q(`${IN(a)} × ${IN(m)} = ?`, a * m, { explain: `× ${IN(m)} → put ${len(m) - 1} zero${m > 10 ? 's' : ''} after the number: ${IN(a * m)}.` }); }],
    [1, () => {
      const a = lvl(ri(102, 999), ri(1001, 4999), ri(1001, 9999)), b = ri(3, 9);
      const parts = placeParts(a);
      return Q(`${IN(a)} × ${b} = ?`, a * b, { explain: parts.map(p => `${IN(p)} × ${b} = ${IN(p * b)}`).join('\n') + `\nAdd: ${IN(a * b)}` });
    }],
    [1, () => {
      const a = lvl(ri(11, 49), ri(21, 99), ri(41, 99)), b = lvl(ri(11, 19), ri(12, 49), ri(21, 99));
      const t = Math.floor(b / 10) * 10, o = b % 10;
      return Q(`${a} × ${b} = ?`, a * b, { explain: `${a} × ${o} = ${a * o}\n${a} × ${t} = ${IN(a * t)}\nAdd: ${a * o} + ${IN(a * t)} = ${IN(a * b)}` });
    }],
    [2, () => {
      const a = ri(101, 999), b = ri(12, lvl(29, 59, 99)), t = Math.floor(b / 10) * 10, o = b % 10;
      return Q(`${a} × ${b} = ?`, a * b, { explain: `${a} × ${o} = ${IN(a * o)}\n${a} × ${t} = ${IN(a * t)}\nAdd: ${IN(a * b)}` });
    }],
    [1, () => {
      const a = ri(12, 99), m = pick([20, 30, 40, 50, 60, 200, 300, 500]);
      return Q(`${a} × ${m} = ?`, a * m, { explain: `${a} × ${m / 10 ** (len(m) - 1)} = ${a * m / 10 ** (len(m) - 1)}, then add ${len(m) - 1} zero${m >= 100 ? 's' : ''} → ${IN(a * m)}.` });
    }],
    [2, () => pick([
      () => { const n = ri(12, 99); return Q(`Use a trick: 25 × ${n} × 4 = ?`, 100 * n, { explain: `Swap the order: 25 × 4 = 100, then 100 × ${n} = ${IN(100 * n)}.` }); },
      () => { const n = ri(12, 99), m = ri(3, 9); return Q(`${n} × ${m} = ${n * m}, so ${m} × ${n} = ?`, n * m, { explain: 'Order property: changing the order does not change the product.' }); },
      () => { const a = ri(11, 49), b = pick([99, 101, 98, 102]); const near = b > 100 ? 100 : 100, d = b - near; return Q(`Break it up: ${a} × ${b} = ?`, a * b, { explain: `${a} × ${b} = ${a} × 100 ${d < 0 ? '−' : '+'} ${a} × ${Math.abs(d)} = ${IN(a * 100)} ${d < 0 ? '−' : '+'} ${a * Math.abs(d)} = ${IN(a * b)}.` }); },
      () => { const a = ri(100, 9999); return C(`${IN(a)} × 0 = ?`, '0', ['0', '1', IN(a), '10']); },
      () => { const a = ri(12, 50), b = ri(3, 9), c = ri(2, 5); return Q(`(${a} × ${b}) × ${c} = ${a} × (${b} × ${c}) = ?`, a * b * c, { explain: `Grouping property: ${b} × ${c} = ${b * c}, then ${a} × ${b * c} = ${IN(a * b * c)}.` }); }
    ])()],
    [1, () => {
      const T = [
        () => { const n = ri(12, 60), p = ri(120, 950); return Q(`One school bag costs ₹${p}. What do ${n} bags cost?`, n * p, { explain: `${p} × ${n} = ₹${IN(n * p)}` }); },
        () => { const r = ri(15, 45), s = ri(12, 40); return Q(`A hall has ${r} rows with ${s} chairs in each row. How many chairs?`, r * s, { explain: `${r} × ${s} = ${IN(r * s)}` }); },
        () => { const d = ri(120, 480); return Q(`A train travels ${d} km every day. How far in a week?`, d * 7, { explain: `1 week = 7 days. ${d} × 7 = ${IN(d * 7)} km` }); },
        () => { const k = ri(3, 9), each = ri(15, 60), n = ri(12, 30); return Q(`${k} pens cost ₹${k * each}. What do ${n} pens cost?`, each * n, { explain: `Unitary method: 1 pen = ₹${k * each} ÷ ${k} = ₹${each}. ${n} pens = ${each} × ${n} = ₹${IN(each * n)}.` }); }
      ];
      return pick(T)();
    }]
  ]);

  /* ---------- 4. Division ---------- */
  const genDiv = () => fromTypes([
    [1, () => { const m = pick([10, 100, 1000]), q = ri(12, 999); return Q(`${IN(q * m)} ÷ ${IN(m)} = ?`, q, { explain: `÷ ${IN(m)} → remove ${len(m) - 1} zero${m > 10 ? 's' : ''}: ${q}.` }); }],
    [1, () => {
      const b = ri(3, 9), q = lvl(ri(21, 199), ri(101, 999), ri(1001, 2999)), a = b * q;
      return Q(`${IN(a)} ÷ ${b} = ?`, q, { explain: ldExplain(a, b) });
    }],
    [1, () => {
      const b = ri(3, 9), q = lvl(ri(21, 99), ri(101, 999), ri(1001, 2999)), r = ri(1, b - 1), a = b * q + r, askQ = Math.random() < .5;
      return Q(`${IN(a)} ÷ ${b}: what is the ${askQ ? 'quotient' : 'remainder'}?`, askQ ? q : r, { explain: ldExplain(a, b) });
    }],
    [2, () => {
      const d = ri(4, 25), q = ri(12, 99), r = ri(0, d - 1);
      return Q(`Divisor ${d}, quotient ${q}, remainder ${r}. What is the dividend?`, d * q + r, { explain: `Dividend = divisor × quotient + remainder = ${d} × ${q} + ${r} = ${IN(d * q + r)}.` });
    }],
    [2, () => {
      const b = ri(11, lvl(19, 25, 49)), q = ri(lvl(3, 12, 21), lvl(9, 40, 99)), r = Math.random() < .5 ? 0 : ri(1, b - 1), a = b * q + r;
      return r ? Q(`${a} ÷ ${b}: what is the quotient?`, q, { explain: ldExplain(a, b) }) : Q(`${a} ÷ ${b} = ?`, q, { explain: ldExplain(a, b) });
    }],
    [1, () => {
      const T = [
        () => { const k = ri(4, 9), each = ri(105, 450); return Q(`₹${IN(k * each)} is shared equally among ${k} children. How much does each get?`, each, { explain: ldExplain(k * each, k) }); },
        () => { const box = pick([6, 8, 12, 24]), n = ri(10, 60) * box; return Q(`${IN(n)} eggs are packed in trays of ${box}. How many trays?`, n / box, { explain: `${IN(n)} ÷ ${box} = ${n / box}` }); },
        () => { const seats = pick([40, 45, 50, 52]), kids = ri(3, 9) * seats + ri(1, seats - 1), ans = Math.ceil(kids / seats); return Q(`${kids} children go on a trip. A bus holds ${seats}. How many buses are needed?`, ans, { explain: `${kids} ÷ ${seats} = ${ans - 1} remainder ${kids - (ans - 1) * seats}. The leftover children need one more bus, so ${ans}.` }); },
        () => { const k = ri(3, 9), each = ri(15, 99); return Q(`${k} kg of rice costs ₹${k * each}. What is the cost of 1 kg?`, each, { explain: `${k * each} ÷ ${k} = ₹${each}` }); }
      ];
      return pick(T)();
    }]
  ]);
  /* ---------- 5. Factors & multiples ---------- */
  const genFactors = () => fromTypes([
    [1, () => {
      const n = pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 54, 56, 60, 63, 72]), f = factors(n).filter(x => x > 1 && x < n);
      const ans = pick(f), wrong = shuffle([...Array(n).keys()].slice(2, Math.min(n, 15)).filter(x => n % x)).slice(0, 3);
      return C(`Which of these is a factor of ${n}?`, ans, [ans, ...wrong], { explain: `${n} ÷ ${ans} = ${n / ans} with nothing left over, so ${ans} is a factor. Factors of ${n}: ${factors(n).join(', ')}.` });
    }],
    [1, () => {
      const n = ri(3, 12), k = ri(3, 12), ans = n * k, wrong = [ans + 1, ans - 1, ans + 2, ans - 2, ans + Math.ceil(n / 2), ans + n - 1].filter(x => x % n);
      return C(`Which of these is a multiple of ${n}?`, ans, uniq(ans, shuffle(wrong)), { explain: `${n} × ${k} = ${ans}, so ${ans} is in the ${n} times table.` });
    }],
    [1, () => { const n = ri(4, 15), k = ri(3, 10); return Q(`What is the ${k}${k === 3 ? 'rd' : 'th'} multiple of ${n}?`, n * k, { explain: `${n} × ${k} = ${n * k}` }); }],
    [2, () => { const n = pick([12, 16, 18, 20, 24, 30, 36, 40, 48, 60]), f = factors(n); return Q(`How many factors does ${n} have?`, f.length, { explain: `Pairs that make ${n}: ${f.slice(0, Math.ceil(f.length / 2)).map(x => `${x} × ${n / x}`).join(', ')}.\nFactors: ${f.join(', ')} → ${f.length}.` }); }],
    [1, () => {
      const n = Math.random() < .5 ? pick(PRIMES.slice(2)) : pick([9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57, 63, 77, 91]);
      const p = isPrime(n);
      return C(`Is ${n} prime or composite?`, p ? 'Prime' : 'Composite', ['Prime', 'Composite'], { explain: p ? `${n} has only two factors: 1 and ${n}.` : `${n} = ${factors(n)[1]} × ${n / factors(n)[1]}, so it has more than two factors.` });
    }],
    [2, () => {
      const by = pick([2, 3, 5, 9, 10]), yes = Math.random() < .5;
      let n = ri(100, 9999); if (yes) n -= n % by; else if (n % by === 0) n += 1;
      const rule = { 2: 'the ones digit is 0, 2, 4, 6 or 8', 3: 'the sum of the digits divides by 3', 5: 'the ones digit is 0 or 5', 9: 'the sum of the digits divides by 9', 10: 'the ones digit is 0' }[by];
      const sum = String(n).split('').reduce((s, d) => s + Number(d), 0);
      return C(`Is ${IN(n)} divisible by ${by}?`, n % by === 0 ? 'Yes' : 'No', ['Yes', 'No'], { explain: `Rule: ${rule}.${by === 3 || by === 9 ? ` Digit sum = ${sum}.` : ''} So ${n % by === 0 ? 'yes' : 'no'}.` });
    }],
    [3, () => {
      const g = ri(2, 9), a = g * ri(2, 7), b = g * ri(2, 7);
      if (a === b) return genFactors();
      return Math.random() < .5
        ? Q(`HCF (highest common factor) of ${a} and ${b} = ?`, gcd(a, b), { explain: `Factors of ${a}: ${factors(a).join(', ')}\nFactors of ${b}: ${factors(b).join(', ')}\nBiggest in both: ${gcd(a, b)}` })
        : Q(`LCM (lowest common multiple) of ${a / g + 1} and ${b / g + 1} = ?`, lcm(a / g + 1, b / g + 1), { explain: `List multiples of each until one matches: ${lcm(a / g + 1, b / g + 1)}.` });
    }],
    [2, () => { const p = pick([2, 3, 5, 7]), q = pick([3, 5, 7, 11]); if (p === q) return genFactors(); return C(`The factors of ${p * q} are…`, factors(p * q).join(', '), uniq(factors(p * q).join(', '), [`1, ${p}, ${q}`, `${p}, ${q}`, `1, ${p * q}`])); }]
  ]);

  /* ---------- 6. Fractions ---------- */
  const fr = (a, b) => `${a}/${b}`;
  const simp = (a, b) => { const g = gcd(a, b); return [a / g, b / g]; };
  const mixed = (a, b) => (a % b ? `${Math.floor(a / b)} ${a % b}/${b}` : String(a / b));
  const genFrac = () => fromTypes([
    [1, () => {
      const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 6], [5, 6]]), k = ri(2, lvl(4, 6, 9)), hideTop = Math.random() < .5;
      return hideTop
        ? Q(`Fill in: ${fr(a, b)} = ?/${b * k}`, a * k, { explain: `${b} × ${k} = ${b * k}, so multiply the top by ${k} too: ${a} × ${k} = ${a * k}.` })
        : Q(`Fill in: ${fr(a, b)} = ${a * k}/?`, b * k, { explain: `${a} × ${k} = ${a * k}, so multiply the bottom by ${k} too: ${b} × ${k} = ${b * k}.` });
    }],
    [1, () => {
      const b = pick([5, 7, 8, 9, 10, 11, 12]), add = Math.random() < .5;
      let x = ri(1, b - 2), y = ri(1, b - 1 - x);
      if (!add && x < y) [x, y] = [y, x];
      if (!add && x === y) x++;
      const top = add ? x + y : x - y, [s1, s2] = simp(top, b), ans = fr(s1, s2);
      return C(`${fr(x, b)} ${add ? '+' : '−'} ${fr(y, b)} = ?`, ans, uniq(ans, [fr(top, b * 2), fr(add ? x + y + 1 : Math.abs(x - y) + 1, b), fr(top, b) === ans ? fr(top, b + b) : fr(top, b), fr(x * y, b)]), { explain: `Same bottom number, so ${add ? 'add' : 'subtract'} the tops: ${x} ${add ? '+' : '−'} ${y} = ${top}. Keep ${b}: ${fr(top, b)}${fr(top, b) !== ans ? ` = ${ans} in simplest form` : ''}.` });
    }],
    [2, () => {
      const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8]]), k = ri(2, 6);
      return C(`Write ${fr(a * k, b * k)} in its simplest form.`, fr(a, b), uniq(fr(a, b), [fr(a * k / gcd(k, 2) || a, b * k / gcd(k, 2)), fr(a + 1, b), fr(a, b + 1), fr(b, a)]), { explain: `Divide top and bottom by ${k}: ${a * k} ÷ ${k} = ${a}, ${b * k} ÷ ${k} = ${b}.` });
    }],
    [2, () => {
      const pairs = [[[1, 2], [2, 3]], [[3, 4], [2, 3]], [[2, 5], [1, 2]], [[3, 8], [1, 4]], [[5, 6], [3, 4]], [[1, 3], [2, 5]], [[4, 5], [7, 10]]];
      const pr = pick(pairs), [[a, b], [c, d]] = Math.random() < .5 ? pr : [pr[1], pr[0]]; const m = lcm(b, d), A1 = a * m / b, C1 = c * m / d;
      const ans = A1 > C1 ? '>' : A1 < C1 ? '<' : '=';
      return C(`Compare: ${fr(a, b)}  ?  ${fr(c, d)}`, ans, ['>', '<', '='], { optClass: 'bigopt', explain: `Make the bottoms the same (${m}): ${fr(a, b)} = ${fr(A1, m)}, ${fr(c, d)} = ${fr(C1, m)}. ${A1} ${ans} ${C1}.` });
    }],
    [2, () => {
      const b = pick([2, 3, 4, 5, 6, 8]), w = ri(1, 4), r = ri(1, b - 1), top = w * b + r;
      return Math.random() < .5
        ? C(`Change ${fr(top, b)} into a mixed number.`, mixed(top, b), uniq(mixed(top, b), [`${w + 1} ${r}/${b}`, `${w} ${b - r}/${b}`, `${r} ${w}/${b}`, `${w} ${r}/${top}`]), { explain: `${top} ÷ ${b} = ${w} remainder ${r} → ${mixed(top, b)}.` })
        : C(`Change ${mixed(top, b)} into an improper fraction.`, fr(top, b), uniq(fr(top, b), [fr(w + r, b), fr(w * r + b, b), fr(top + 1, b), fr(top, b + 1)]), { explain: `${w} × ${b} + ${r} = ${top}, keep the bottom ${b} → ${fr(top, b)}.` });
    }],
    [1, () => {
      const b = pick([2, 3, 4, 5, 6, 8, 10]), a = ri(1, b - 1), each = ri(2, lvl(6, 12, 25)), n = b * each, ans = a * each, thing = pick(['₹', 'mangoes', 'children', 'km']);
      const what = thing === '₹' ? `₹${n}` : `${n} ${thing}`;
      return Q(`What is ${fr(a, b)} of ${what}?`, ans, { explain: `${n} ÷ ${b} = ${each} (that is ${fr(1, b)}). Then × ${a} = ${ans}.` });
    }],
    [3, () => {
      const d = pick([6, 8, 10, 12]), tops = shuffle([...Array(d - 1).keys()].map(x => x + 1)).slice(0, 3), asc = Math.random() < .5;
      const set = tops.map(t => { const [p, q] = simp(t, d); return { v: t, s: fr(p, q) }; });
      const ord = [...set].sort((x, y) => asc ? x.v - y.v : y.v - x.v).map(x => x.s).join(', ');
      return C(`Put in ${asc ? 'ascending (smallest first)' : 'descending (biggest first)'} order:\n${set.map(x => x.s).join(', ')}`, ord, uniq(ord, [[...set].sort((x, y) => asc ? y.v - x.v : x.v - y.v).map(x => x.s).join(', '), set.map(x => x.s).join(', '), [set[1], set[0], set[2]].map(x => x.s).join(', '), [set[2], set[0], set[1]].map(x => x.s).join(', ')]), { explain: `Write all with bottom ${d}: ${set.map(x => `${x.s} = ${fr(x.v, d)}`).join(', ')}.` });
    }],
    [1, () => {
      const kind = pick(['proper', 'improper', 'mixed']), b = ri(3, 9);
      const show = kind === 'proper' ? fr(ri(1, b - 1), b) : kind === 'improper' ? fr(ri(b + 1, b * 3), b) : `${ri(1, 5)} ${ri(1, b - 1)}/${b}`;
      return C(`What kind of fraction is ${show}?`, `${kind[0].toUpperCase() + kind.slice(1)} fraction`, ['Proper fraction', 'Improper fraction', 'Mixed fraction'], { explain: 'Proper: top smaller than bottom. Improper: top equal or bigger. Mixed: a whole number with a fraction.' });
    }],
    [2, () => {
      const b = pick([4, 5, 6, 8, 10]), a = ri(1, b - 2), c = ri(1, b - 1 - a), total = b * ri(4, 12), name = pick(NAMES);
      const ans = total * (b - a - c) / b;
      return Q(`${name} has ₹${total}. ${name} spends ${fr(a, b)} on books and ${fr(c, b)} on snacks. How much money is left?`, ans, { explain: `Spent ${fr(a, b)} + ${fr(c, b)} = ${fr(a + c, b)}, left ${fr(b - a - c, b)}. ${fr(b - a - c, b)} of ₹${total} = ₹${ans}.` });
    }]
  ]);

  /* ---------- 7. Decimals ---------- */
  const genDec = () => fromTypes([
    [1, () => { const b = pick([10, 100]), a = ri(1, b - 1); return Q(`Write ${fr(a, b)} as a decimal.`, fix(a / b), { explain: `${b === 10 ? 'Tenths: 1 place' : 'Hundredths: 2 places'} after the point → ${(a / b).toFixed(b === 10 ? 1 : 2)}. (On a tablet you may type a comma like Italy: ${(a / b).toFixed(b === 10 ? 1 : 2).replace('.', ',')}.)` }); }],
    [1, () => { const k = ri(3, 97); return Q('What decimal does the shaded part show?', fix(k / 100), { promptHtml: gridSVG(k), explain: `${k} out of 100 small squares are shaded = ${fr(k, 100)} = ${(k / 100).toFixed(2)}.` }); }],
    [1, () => {
      const n = ri(11, 999) + ri(1, 99) / 100, s = n.toFixed(2), p = pick(['tenths', 'hundredths', 'ones']);
      const d = p === 'tenths' ? s[s.length - 2] : p === 'hundredths' ? s[s.length - 1] : s[s.length - 4];
      return Q(`In ${s}, which digit is in the ${p} place?`, d, { explain: `${s}: after the point come tenths, then hundredths. Before the point come ones, tens, hundreds.` });
    }],
    [2, () => { const n = ri(1, 9) + ri(1, 99) / 100, s = n.toFixed(2), w = Math.floor(n), c = Math.round((n - w) * 100); return C(`Write ${s} as a fraction (or mixed number).`, `${w} ${c}/100`, uniq(`${w} ${c}/100`, [`${w} ${c}/10`, `${c} ${w}/100`, `${w}${c}/1000`]), { explain: `${s} = ${w} whole and ${c} hundredths.` }); }],
    [1, () => {
      const a = ri(1, 9) + ri(1, 99) / 100, b = Math.random() < .5 ? Number((a + pick([.1, -.1, .01, -.01, .09])).toFixed(2)) : Math.floor(a) + ri(1, 9) / 10;
      const ans = a > b ? '>' : a < b ? '<' : '=';
      return C(`Compare: ${a.toFixed(2)}  ?  ${String(b).includes('.') ? b : b.toFixed(1)}`, ans, ['>', '<', '='], { optClass: 'bigopt', explain: 'Add a zero so both have 2 decimal places, then compare whole numbers, then tenths, then hundredths.' });
    }],
    [1, () => {
      const dp = lvl(1, 2, 2), a = ri(10, 999) / 10 ** dp, b = ri(10, 999) / 10 ** dp, add = Math.random() < .5;
      const x = Math.max(a, b), y = Math.min(a, b), ans = add ? x + y : x - y;
      return Q(`${x.toFixed(dp)} ${add ? '+' : '−'} ${y.toFixed(dp)} = ?`, fix(ans), { explain: `Line up the decimal points, then ${add ? 'add' : 'subtract'} like whole numbers: ${ans.toFixed(dp)}.` });
    }],
    [2, () => pick([
      () => { const m = ri(1, 9), c = ri(5, 95); return Q(`${m} m ${c} cm = ? m (as a decimal)`, fix(m + c / 100), { explain: `100 cm = 1 m, so ${c} cm = ${(c / 100).toFixed(2)} m. Total ${(m + c / 100).toFixed(2)} m.` }); },
      () => { const r = ri(1, 99), p = ri(5, 95); return Q(`₹${r} and ${p} paise = ₹ ? (as a decimal)`, fix(r + p / 100), { explain: `100 paise = ₹1, so ${p} paise = ₹${(p / 100).toFixed(2)}. Total ₹${(r + p / 100).toFixed(2)}.` }); },
      () => { const k = ri(1, 9) + ri(1, 9) / 10; return Q(`${k.toFixed(1)} kg = ? g`, Math.round(k * 1000), { explain: `1 kg = 1000 g. ${k.toFixed(1)} × 1000 = ${Math.round(k * 1000)} g.` }); }
    ])()],
    [3, () => {
      const set = shuffle([ri(100, 999) / 100, ri(10, 99) / 10, ri(100, 999) / 100, ri(1, 9) + ri(1, 9) / 100]).map(x => Number(x.toFixed(2)));
      if (new Set(set).size < 4) return genDec();
      const big = Math.random() < .5, ans = fix(big ? Math.max(...set) : Math.min(...set));
      return C(`Which is the ${big ? 'biggest' : 'smallest'}?`, ans, set.map(fix), { explain: `Write them all with 2 decimal places: ${set.map(x => x.toFixed(2)).join(', ')}.` });
    }],
    [3, () => { const o = ri(1, 9), t = ri(0, 9), hu = ri(1, 9), tens = ri(1, 9); return Q(`${tens} tens + ${o} ones + ${t} tenths + ${hu} hundredths = ?`, fix(tens * 10 + o + t / 10 + hu / 100), { explain: `${tens}${o}.${t}${hu}` }); }],
    [2, () => { const price = ri(105, 95000), note = [100, 200, 500, 1000, 5000].find(n => n * 100 > price); return Q(`A toy costs ₹${(price / 100).toFixed(2)}. You pay ₹${note}. How much change do you get? (₹)`, fix(note - price / 100), { explain: `₹${note}.00 − ₹${(price / 100).toFixed(2)} = ₹${(note - price / 100).toFixed(2)}` }); }]
  ]);

  /* ---------- 8. Measurement & money ---------- */
  const UNITS = [
    { big: 'km', small: 'm', k: 1000, things: ['A bus route', 'A cycle ride', 'A walk to the lake'] },
    { big: 'm', small: 'cm', k: 100, things: ['A ribbon', 'A rope', 'A curtain'] },
    { big: 'kg', small: 'g', k: 1000, things: ['A bag of rice', 'A watermelon', 'A parcel'] },
    { big: 'L', small: 'mL', k: 1000, things: ['A bucket', 'A water can', 'A jug of juice'] }
  ];
  const cmp = (u, x) => `${Math.floor(x / u.k)} ${u.big} ${x % u.k} ${u.small}`;
  const genMeasure = () => fromTypes([
    [1, () => { const u = pick(UNITS), x = ri(u.k + 1, u.k * 9) ; return Q(`${cmp(u, x)} = ? ${u.small}`, x, { explain: `1 ${u.big} = ${IN(u.k)} ${u.small}. ${Math.floor(x / u.k)} × ${IN(u.k)} + ${x % u.k} = ${IN(x)} ${u.small}.` }); }],
    [1, () => { const u = pick(UNITS), x = ri(u.k + 1, u.k * 9); return C(`${IN(x)} ${u.small} = ?`, cmp(u, x), uniq(cmp(u, x), [cmp(u, x + u.k), `${Math.floor(x / 100)} ${u.big} ${x % 100} ${u.small}`, `${x % u.k} ${u.big} ${Math.floor(x / u.k)} ${u.small}`, cmp(u, x - u.k > 0 ? x - u.k : x + 2 * u.k)]), { explain: `${IN(x)} ÷ ${IN(u.k)} = ${Math.floor(x / u.k)} remainder ${x % u.k}.` }); }],
    [2, () => {
      const u = pick(UNITS), add = Math.random() < .5, a = ri(u.k * 2, u.k * 8), b = ri(Math.floor(u.k / 2), u.k * 2), ans = add ? a + b : a - b;
      const story = add ? `${pick(u.things)} measures ${cmp(u, a)}. Another measures ${cmp(u, b)}. Total?` : `${pick(u.things)} measures ${cmp(u, a)}. ${cmp(u, b)} is used. How much is left?`;
      return C(story, cmp(u, ans), uniq(cmp(u, ans), [cmp(u, ans + u.k), cmp(u, ans - Math.min(u.k, ans - 1)), cmp(u, add ? a - b : a + b), `${Math.floor(ans / u.k)} ${u.big} ${(ans % u.k + 100) % u.k} ${u.small}`]), { explain: `Change both to ${u.small}: ${IN(a)} ${add ? '+' : '−'} ${IN(b)} = ${IN(ans)} ${u.small} = ${cmp(u, ans)}.` });
    }],
    [1, () => {
      const items = shuffle([['notebook', ri(35, 80)], ['pencil box', ri(90, 250)], ['crayons', ri(45, 120)], ['water bottle', ri(150, 400)], ['eraser', ri(5, 15)]]).slice(0, lvl(2, 3, 3));
      const qty = items.map(() => ri(1, lvl(1, 3, 4))), paise = items.map(() => pick([0, 50, 25, 75])).map(p => (L() === 1 ? 0 : p));
      const tot = items.reduce((s, it, i) => s + (it[1] * 100 + paise[i]) * qty[i], 0);
      return C(`Bill:\n${items.map((it, i) => `${qty[i]} × ${it[0]} @ ${rs(it[1] * 100 + paise[i])}`).join('\n')}\nTotal?`, rs(tot), uniq(rs(tot), [rs(tot + 100), rs(tot - 50), rs(tot + 1000), rs(tot - 100)]), { explain: items.map((it, i) => `${qty[i]} × ${rs(it[1] * 100 + paise[i])} = ${rs((it[1] * 100 + paise[i]) * qty[i])}`).join('\n') + `\nTotal ${rs(tot)}` });
    }],
    [2, () => { const ml = pick([200, 250, 500, 750]), n = ri(4, 12); return Q(`A glass holds ${ml} mL. How many litres do ${n} glasses hold? (decimal is fine)`, fix(ml * n / 1000), { explain: `${ml} × ${n} = ${IN(ml * n)} mL = ${fix(ml * n / 1000)} L.` }); }],
    [2, () => { const p = ri(3, 8), each = ri(15, 60); return Q(`A ribbon ${p * each / 100 >= 1 ? cmp(UNITS[1], p * each) : p * each + ' cm'} long is cut into ${p} equal pieces. How long is each piece in cm?`, each, { explain: `${p * each} cm ÷ ${p} = ${each} cm.` }); }],
    [3, () => pick([
      () => { const k = ri(11, 95) / 10; return Q(`${k} km = ? m`, Math.round(k * 1000), { explain: `× 1000 → ${Math.round(k * 1000)} m.` }); },
      () => { const g = 10 * ri(11, 995); return Q(`${IN(g)} g = ? kg (decimal)`, f3(g / 1000), { explain: `÷ 1000 → ${(g / 1000).toFixed(3).replace(/0+$/, '')} kg.` }); },
      () => { const l = ri(11, 95) / 10; return Q(`${l} L = ? mL`, Math.round(l * 1000), { explain: `× 1000 → ${Math.round(l * 1000)} mL.` }); }
    ])()],
    [3, () => { const each = ri(1200, 4500), n = ri(3, 8); return Q(`One bag of cement weighs ${cmp(UNITS[2], each)}. What do ${n} bags weigh in grams?`, each * n, { explain: `${IN(each)} g × ${n} = ${IN(each * n)} g = ${cmp(UNITS[2], each * n)}.` }); }]
  ]);
  /* ---------- svg helpers ---------- */
  function gridSVG(k, cell = 10) {
    let s = `<svg viewBox="0 0 ${cell * 10 + 2} ${cell * 10 + 2}" class="hgrid">`;
    for (let i = 0; i < 100; i++) { const c = Math.floor(i / 10), r = i % 10; s += `<rect x="${1 + c * cell}" y="${1 + r * cell}" width="${cell}" height="${cell}" fill="${i < k ? '#ff4b5c' : '#fff'}" stroke="#0b1a3a" stroke-width=".4"/>`; }
    return s + `<rect x="1" y="1" width="${cell * 10}" height="${cell * 10}" fill="none" stroke="#0b1a3a" stroke-width="1.2"/></svg>`;
  }
  function angleSVG(deg) {
    const R = 75, cx = 90, cy = 85, a = deg * Math.PI / 180, x = cx + R * Math.cos(a), y = cy - R * Math.sin(a);
    let mark = '';
    if (deg === 90) mark = `<path d="M${cx + 14} ${cy} V${cy - 14} H${cx}" fill="none" stroke="#0b1a3a" stroke-width="2"/>`;
    else { const r = 22, ex = cx + r * Math.cos(a), ey = cy - r * Math.sin(a); mark = `<path d="M${cx + r} ${cy} A${r} ${r} 0 0 0 ${ex} ${ey}" fill="none" stroke="#ff4b5c" stroke-width="3"/>`; }
    return `<svg viewBox="0 0 180 100" class="angsvg"><line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="#0b1a3a" stroke-width="3" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#0b1a3a" stroke-width="3" stroke-linecap="round"/>${mark}<circle cx="${cx}" cy="${cy}" r="3.5" fill="#0b1a3a"/></svg>`;
  }
  function rectSVG(w, hh, grid, label = 'cm') {
    const u = Math.min(150 / w, 90 / hh, 22), W = w * u, H = hh * u, x0 = (190 - W) / 2, y0 = 8;
    let s = `<svg viewBox="0 0 190 ${H + 34}" class="rectsvg"><rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#ffe4e7" stroke="#0b1a3a" stroke-width="2"/>`;
    if (grid) { for (let i = 1; i < w; i++) s += `<line x1="${x0 + i * u}" y1="${y0}" x2="${x0 + i * u}" y2="${y0 + H}" stroke="#0b1a3a" stroke-width=".6"/>`; for (let j = 1; j < hh; j++) s += `<line x1="${x0}" y1="${y0 + j * u}" x2="${x0 + W}" y2="${y0 + j * u}" stroke="#0b1a3a" stroke-width=".6"/>`; }
    if (!grid) s += `<text x="${x0 + W / 2}" y="${y0 + H + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#0b1a3a">${w} ${label}</text><text x="${x0 + W + 6}" y="${y0 + H / 2 + 4}" font-size="12" font-weight="700" fill="#0b1a3a">${hh} ${label}</text>`;
    return s + '</svg>';
  }
  function barSVG(rows, step, max) {
    const top = Math.max(max || 0, Math.ceil(Math.max(...rows.map(r => r[1])) / step) * step), n = rows.length, bw = 150 / n;
    let s = '<svg viewBox="0 0 200 150" class="barsvg">';
    for (let v = 0; v <= top; v += step) { const y = 120 - v / top * 105; s += `<line x1="34" y1="${y}" x2="196" y2="${y}" stroke="#d9dce6" stroke-width=".7"/><text x="30" y="${y + 3}" text-anchor="end" font-size="8" fill="#555">${v}</text>`; }
    rows.forEach(([lab, v], i) => { const hgt = v / top * 105, x = 40 + i * bw + bw * .15; s += `<rect x="${x}" y="${120 - hgt}" width="${bw * .7}" height="${hgt}" rx="2" fill="${['#ff4b5c', '#ffb020', '#2fb67c', '#3d7cf2', '#8a5cf6', '#f06292'][i % 6]}"/><text x="${x + bw * .35}" y="134" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0b1a3a">${lab}</text>`; });
    return s + '<line x1="34" y1="120" x2="196" y2="120" stroke="#0b1a3a" stroke-width="1.2"/><line x1="34" y1="12" x2="34" y2="120" stroke="#0b1a3a" stroke-width="1.2"/></svg>';
  }
  const t24 = (hh, m) => `${String(hh).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  const t12 = (hh, m) => `${hh % 12 || 12}:${String(m).padStart(2, '0')} ${hh < 12 ? 'a.m.' : 'p.m.'}`;
  const hm = mins => `${Math.floor(mins / 60)} h ${mins % 60} min`;
  const isLeap = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  /* ---------- 9. Time ---------- */
  const genTime = () => fromTypes([
    [1, () => {
      const hh = ri(0, 23), m = pick([0, 5, 10, 15, 20, 30, 40, 45, 50]), to24 = Math.random() < .5;
      const shift = (x, d) => { const v = ((x + d) % 24 + 24) % 24; return v; };
      return to24
        ? C(`Write ${t12(hh, m)} in 24-hour time.`, t24(hh, m), uniq(t24(hh, m), [t24(shift(hh, 12), m), t24(hh % 12, m), t24(shift(hh, 1), m), t24(shift(hh, -12), (m + 30) % 60)]), { explain: hh >= 12 ? `p.m. after 12 noon → add 12 to the hour: ${hh % 12 || 12} + 12 = ${hh}.` : hh === 0 ? '12 midnight is 00 in 24-hour time.' : 'a.m. times keep the same hour (with a 0 in front if needed).' })
        : C(`Write ${t24(hh, m)} in 12-hour time.`, t12(hh, m), uniq(t12(hh, m), [t12(shift(hh, 12), m), `${hh} :${String(m).padStart(2, '0')}`.replace(' ', '') + ' p.m.', t12(shift(hh, 1), m), t12(shift(hh, 11), m)]), { explain: hh >= 12 ? `Hour ${hh} is after noon: ${hh} − 12 = ${hh % 12 || 12} p.m.` : `Before noon, so a.m.${hh === 0 ? ' 00 means 12 midnight.' : ''}` });
    }],
    [1, () => pick([
      () => { const a = ri(1, 5), b = ri(5, 55); return Q(`${a} h ${b} min = ? minutes`, a * 60 + b, { explain: `${a} × 60 + ${b} = ${a * 60 + b}` }); },
      () => { const m = ri(70, 400); return C(`${m} minutes = ?`, hm(m), uniq(hm(m), [hm(m + 60), hm(m - 10 > 0 ? m - 10 : m + 10), `${Math.floor(m / 100)} h ${m % 100} min`, hm(m + 20)]), { explain: `${m} ÷ 60 = ${Math.floor(m / 60)} remainder ${m % 60}.` }); },
      () => { const a = ri(2, 6), b = ri(1, 59); return Q(`${a} min ${b} s = ? seconds`, a * 60 + b, { explain: `${a} × 60 + ${b} = ${a * 60 + b}` }); },
      () => { const d = ri(2, 6); return Q(`${d} days = ? hours`, d * 24, { explain: `1 day = 24 hours. ${d} × 24 = ${d * 24}` }); },
      () => { const w = ri(2, 9), d = ri(1, 6); return Q(`${w} weeks ${d} days = ? days`, w * 7 + d, { explain: `${w} × 7 + ${d} = ${w * 7 + d}` }); }
    ])()],
    [2, () => {
      const s = 5 * ri(60, 180), dur = 5 * ri(lvl(6, 9, 15), lvl(30, 60, 100)), e = s + dur;
      const sS = t24(Math.floor(s / 60), s % 60), eS = t24(Math.floor(e / 60) % 24, e % 60);
      return Math.random() < .5
        ? C(`The Shatabdi leaves Bengaluru at ${sS} and reaches at ${eS}. How long is the journey?`, hm(dur), uniq(hm(dur), [hm(dur + 60), hm(Math.abs(dur - 40)), hm(dur + 20), hm(dur - 60 > 0 ? dur - 60 : dur + 120)]), { explain: `From ${sS} to ${eS}: count hours, then minutes → ${hm(dur)}.` })
        : C(`A film starts at ${sS} and lasts ${hm(dur)}. When does it end?`, eS, uniq(eS, [t24(Math.floor((e + 60) / 60) % 24, e % 60), t24(Math.floor((e - 60) / 60) % 24, e % 60), t24(Math.floor(e / 60) % 24, (e + 10) % 60), t24(Math.floor(e / 60) % 24 + 12 > 23 ? Math.floor(e / 60) % 24 - 1 : Math.floor(e / 60) % 24 + 1, (e + 30) % 60)]), { explain: `${sS} + ${hm(dur)} = ${eS}` });
    }],
    [1, () => {
      const y = L() === 3 && Math.random() < .4 ? pick([1900, 2000, 2100, 1800, 2400]) : ri(1990, 2040);
      return C(`Is ${y} a leap year?`, isLeap(y) ? 'Yes' : 'No', ['Yes', 'No'], { explain: y % 100 === 0 ? `Century years must divide by 400. ${y} ÷ 400 ${y % 400 ? 'does not divide' : 'divides'}, so ${isLeap(y) ? 'leap' : 'not leap'}.` : `${y} ÷ 4 ${y % 4 ? 'leaves a remainder' : 'divides exactly'}, so ${isLeap(y) ? 'leap year (366 days, 29 February)' : 'not a leap year (365 days)'}.` });
    }],
    [2, () => {
      const mi = ri(0, 11), d1 = ri(1, 10), gap = ri(3, 18), d0 = ri(0, 6), d2 = d1 + gap;
      return C(`${d1} ${MONTHS[mi]} is a ${DAYS[d0]}. What day is ${d2} ${MONTHS[mi]}?`, DAYS[(d0 + gap) % 7], shuffle(DAYS).slice(0, 7).filter(x => x !== DAYS[(d0 + gap) % 7]).slice(0, 3).concat(DAYS[(d0 + gap) % 7]), { explain: `${gap} days later = ${Math.floor(gap / 7)} week${Math.floor(gap / 7) === 1 ? '' : 's'} and ${gap % 7} day${gap % 7 === 1 ? '' : 's'}. Count ${gap % 7} on from ${DAYS[d0]} → ${DAYS[(d0 + gap) % 7]}.` });
    }],
    [3, () => {
      const m = ri(0, 10), a = ri(5, MDAYS[m]), b = ri(1, 25), ans = MDAYS[m] - a + b;
      return Q(`How many days from ${a} ${MONTHS[m]} to ${b} ${MONTHS[m + 1]}? (Not a leap year)`, ans, { explain: `${MONTHS[m]} has ${MDAYS[m]} days: ${MDAYS[m]} − ${a} = ${MDAYS[m] - a} days left, plus ${b} in ${MONTHS[m + 1]} = ${ans}.` });
    }],
    [1, () => { const k = pick([[365, 'days in an ordinary year'], [366, 'days in a leap year'], [12, 'months in a year'], [52, 'whole weeks in a year'], [60, 'seconds in a minute'], [24, 'hours in a day']]); return Q(`How many ${k[1]}?`, k[0]); }]
  ]);

  /* ---------- 10. Geometry ---------- */
  const angType = d => (d < 90 ? 'Acute' : d === 90 ? 'Right' : d < 180 ? 'Obtuse' : 'Straight');
  const genGeo = () => fromTypes([
    [1, () => { const d = pick([ri(20, 75), 90, 90, ri(105, 165), 180]); return C('What kind of angle is this?', `${angType(d)} angle`, ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle'], { promptHtml: angleSVG(d), explain: 'Acute: less than a right angle (90°). Right: exactly 90°, a square corner. Obtuse: between 90° and 180°. Straight: 180°, a straight line.' }); }],
    [1, () => { const r = ri(3, lvl(12, 25, 60)); return Math.random() < .5 ? Q(`A circle has radius ${r} cm. What is its diameter in cm?`, 2 * r, { explain: `Diameter = 2 × radius = ${2 * r} cm.` }) : Q(`A circle has diameter ${2 * r} cm. What is its radius in cm?`, r, { explain: `Radius = diameter ÷ 2 = ${r} cm.` }); }],
    [1, () => pick([
      C('The line from the centre of a circle to its edge is the…', 'Radius', ['Radius', 'Diameter', 'Chord', 'Centre']),
      C('A line joining any two points on a circle is a…', 'Chord', ['Chord', 'Radius', 'Ray', 'Centre']),
      C('The longest chord of a circle is the…', 'Diameter', ['Diameter', 'Radius', 'Circumference', 'Arc']),
      C('The boundary (edge) of a circle is called the…', 'Circumference', ['Circumference', 'Diameter', 'Radius', 'Chord']),
      C('How many radii make one diameter?', '2', ['1', '2', '3', '4'])
    ])],
    [1, () => { const NM = ['Triangle', 'Quadrilateral', 'Pentagon', 'Hexagon', 'Octagon'], SD = [3, 4, 5, 6, 8], i = ri(0, 4); return Math.random() < .5 ? Q(`How many sides does a ${NM[i].toLowerCase()} have?`, SD[i]) : C(`A closed shape with ${SD[i]} straight sides is a…`, NM[i], [NM[i], ...shuffle(NM.filter((_, j) => j !== i)).slice(0, 3)]); }],
    [2, () => { const t = pick([[3, 0, 'Right'], [9, 0, 'Right'], [2, 0, 'Acute'], [1, 0, 'Acute'], [4, 0, 'Obtuse'], [5, 0, 'Obtuse'], [6, 0, 'Straight'], [10, 0, 'Obtuse'], [11, 0, 'Acute']]); return C(`At ${t[0]} o'clock, the hands of a clock make which angle?`, `${t[2]} angle`, ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle'], { promptHtml: clockSVG(t[0], 0), explain: `Each hour mark is 30°. ${Math.min(t[0], 12 - t[0])} hours apart = ${Math.min(t[0], 12 - t[0]) * 30}° → ${t[2].toLowerCase()}.` }); }],
    [2, () => { const k = pick([[1, 4, 90], [1, 2, 180], [3, 4, 270], [1, 1, 360]]); const nm = k[0] === k[1] ? 'one full turn' : `${k[0]}/${k[1]} turn`; return C(`${nm[0].toUpperCase() + nm.slice(1)} is how many degrees?`, `${k[2]}°`, ['90°', '180°', '270°', '360°'], { explain: 'A full turn is 360°. Half is 180°, a quarter is 90°.' }); }],
    [2, () => { const s = pick([['a square', '4'], ['a rectangle', '2'], ['an equilateral triangle', '3'], ['a circle', 'Many'], ['the letter A', '1'], ['the letter F', '0'], ['a regular hexagon', '6'], ['the letter H', '2']]); return C(`How many lines of symmetry does ${s[0]} have?`, s[1], uniq(s[1], shuffle(['0', '1', '2', '3', '4', '6', 'Many'])), { explain: 'A line of symmetry folds the shape into two halves that match exactly.' }); }],
    [3, () => { const tot = pick([90, 180]), a = 5 * ri(4, tot === 90 ? 14 : 32), b = tot - a; return Q(`Two angles together make a ${tot === 90 ? 'right angle (90°)' : 'straight angle (180°)'}. One is ${a}°. How many degrees is the other?`, b, { explain: `${tot} − ${a} = ${b}°.` }); }]
  ]);

  /* ---------- 11. Perimeter & area ---------- */
  const genArea = () => fromTypes([
    [1, () => { const w = ri(3, lvl(12, 25, 60)), hh = ri(2, w - 1); return Q(`Perimeter of this rectangle in cm?`, 2 * (w + hh), { promptHtml: rectSVG(w, hh), explain: `Perimeter = 2 × (length + breadth) = 2 × (${w} + ${hh}) = ${2 * (w + hh)} cm.` }); }],
    [1, () => { const s = ri(3, lvl(12, 25, 60)); return Q(`A square has side ${s} cm. What is its perimeter in cm?`, 4 * s, { explain: `4 × side = 4 × ${s} = ${4 * s} cm.` }); }],
    [1, () => { const w = ri(3, 7), hh = ri(2, 5); return Q('Each small square is 1 square cm. What is the area in square cm?', w * hh, { promptHtml: rectSVG(w, hh, true), explain: `${hh} rows of ${w} = ${w * hh} square cm.` }); }],
    [1, () => { const w = ri(4, lvl(12, 25, 50)), hh = ri(2, w - 1); return Q(`A rectangle is ${w} m long and ${hh} m wide. What is its area in square metres?`, w * hh, { explain: `Area = length × breadth = ${w} × ${hh} = ${w * hh} sq m.` }); }],
    [2, () => { const sides = [...Array(pick([3, 5, 6]))].map(() => ri(4, 20)); return Q(`A shape has sides ${sides.join(' cm, ')} cm. What is its perimeter in cm?`, sides.reduce((a, b) => a + b, 0), { explain: `Add all sides: ${sides.join(' + ')} = ${sides.reduce((a, b) => a + b, 0)} cm.` }); }],
    [2, () => { const w = ri(5, 30), hh = ri(3, w - 1), byP = Math.random() < .5; return byP ? Q(`A rectangle has perimeter ${2 * (w + hh)} cm and length ${w} cm. What is its breadth in cm?`, hh, { explain: `Half the perimeter = length + breadth = ${w + hh}. ${w + hh} − ${w} = ${hh} cm.` }) : Q(`A rectangle has area ${w * hh} sq cm and length ${w} cm. What is its breadth in cm?`, hh, { explain: `Area ÷ length = ${w * hh} ÷ ${w} = ${hh} cm.` }); }],
    [2, () => { const w = ri(10, 40), hh = ri(5, 30), r = pick([5, 10, 12, 15, 20]); return Q(`A garden is ${w} m by ${hh} m. Fencing costs ₹${r} per metre. What does it cost to fence the garden?`, 2 * (w + hh) * r, { explain: `Perimeter = 2 × (${w} + ${hh}) = ${2 * (w + hh)} m. Cost = ${2 * (w + hh)} × ₹${r} = ₹${IN(2 * (w + hh) * r)}.` }); }],
    [3, () => { const t = pick([1, 2]), w = t * ri(3, 8), hh = t * ri(2, 6); return Q(`A floor is ${w} m by ${hh} m. Square tiles of side ${t} m cover it. How many tiles?`, (w / t) * (hh / t), { explain: `${w / t} tiles along, ${hh / t} tiles across: ${w / t} × ${hh / t} = ${(w / t) * (hh / t)}.` }); }],
    [3, () => { const a = [ri(4, 12), ri(2, 9)], b = [ri(4, 12), ri(2, 9)]; if (a[0] * a[1] === b[0] * b[1]) return genArea(); const big = a[0] * a[1] > b[0] * b[1] ? 'A' : 'B'; return C(`Field A is ${a[0]} m × ${a[1]} m. Field B is ${b[0]} m × ${b[1]} m. Which has the bigger area?`, `Field ${big}`, ['Field A', 'Field B'], { explain: `A = ${a[0] * a[1]} sq m, B = ${b[0] * b[1]} sq m.` }); }]
  ]);

  /* ---------- 12. Bar graphs ---------- */
  const DATASETS = [
    { t: 'Fruit sold at a stall', u: 'kg', labs: ['Mango', 'Apple', 'Banana', 'Grapes', 'Guava'] },
    { t: 'Books read by each class', u: 'books', labs: ['4A', '4B', '4C', '4D'] },
    { t: 'Rainy days in Bengaluru', u: 'days', labs: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct'] },
    { t: 'Vehicles passing the school gate', u: 'vehicles', labs: ['Car', 'Bus', 'Auto', 'Bike'] },
    { t: 'Runs scored by players', u: 'runs', labs: ['Riya', 'Kabir', 'Diya', 'Arjun', 'Meera'] }
  ];
  const genData = () => {
    const ds = pick(DATASETS), step = lvl(2, 5, 10), rows = ds.labs.map(l => [l, step * ri(1, 8)]);
    if (new Set(rows.map(r => r[1])).size < rows.length) return genData();
    const vis = barSVG(rows, step), [x, y] = shuffle(rows).slice(0, 2), mx = rows.reduce((a, b) => (b[1] > a[1] ? b : a)), mn = rows.reduce((a, b) => (b[1] < a[1] ? b : a));
    const ex = { promptHtml: vis };
    return pick([
      () => Q(`${ds.t}: how many ${ds.u} for ${x[0]}?`, x[1], Object.assign(ex, { explain: `Each line on the scale is ${step}. The ${x[0]} bar reaches ${x[1]}.` })),
      () => C(`${ds.t}: which has the most?`, mx[0], rows.map(r => r[0]).slice(0, 4).concat(mx[0]).filter((v, i, a) => a.indexOf(v) === i).slice(-4), Object.assign(ex, { explain: `The tallest bar is ${mx[0]} (${mx[1]}).` })),
      () => C(`${ds.t}: which has the least?`, mn[0], rows.map(r => r[0]).slice(0, 4).concat(mn[0]).filter((v, i, a) => a.indexOf(v) === i).slice(-4), Object.assign(ex, { explain: `The shortest bar is ${mn[0]} (${mn[1]}).` })),
      () => Q(`${ds.t}: how many more for ${x[1] > y[1] ? x[0] : y[0]} than ${x[1] > y[1] ? y[0] : x[0]}?`, Math.abs(x[1] - y[1]), Object.assign(ex, { explain: `${Math.max(x[1], y[1])} − ${Math.min(x[1], y[1])} = ${Math.abs(x[1] - y[1])}.` })),
      () => Q(`${ds.t}: what is the total?`, rows.reduce((s, r) => s + r[1], 0), Object.assign(ex, { explain: rows.map(r => r[1]).join(' + ') + ` = ${rows.reduce((s, r) => s + r[1], 0)}` })),
      () => Q(`${ds.t}: how many more does ${mn[0]} need to equal ${mx[0]}?`, mx[1] - mn[1], Object.assign(ex, { explain: `${mx[1]} − ${mn[1]} = ${mx[1] - mn[1]}.` }))
    ])();
  };

  const genMixed = () => pick([genNumbers, genAddSub, genMult, genDiv, genFactors, genFrac, genDec, genMeasure, genTime, genGeo, genArea, genData])();
  A.math4Gen = genMixed;
  /* ---------- learn widgets ---------- */
  const slide = (label, min, max, val, on, step = 1) => {
    const out = h('output', {}, val);
    return h('label', { class: 'slider' }, h('span', {}, label, ' ', out),
      h('input', { type: 'range', min, max, step, value: val, oninput: e => { out.textContent = e.target.value; on(+e.target.value); } }));
  };
  const tabs = (items, cur, on) => h('div', { class: 'tabs', role: 'group' }, items.map(([v, lab]) => h('button', { class: v === cur ? 'on' : '', 'aria-pressed': String(v === cur), onclick: () => on(v) }, lab)));
  const numIn = (val, max, on, label) => h('input', { class: 'mini', type: 'text', inputmode: 'numeric', 'aria-label': label, value: IN(val), onchange: e => { const v = Math.min(max, Math.max(0, Number(e.target.value.replace(/[^\d]/g, '')) || 0)); e.target.value = IN(v); on(v); } });

  const learnNumbers = () => {
    const d = [4, 2, 5, 0, 8, 6];
    const COLS = [['L', 'Lakhs'], ['TTh', 'Ten thousands'], ['Th', 'Thousands'], ['H', 'Hundreds'], ['T', 'Tens'], ['O', 'Ones']];
    const out = h('div');
    const paint = () => {
      const N = Number(d.join(''));
      out.replaceChildren(
        h('div', { class: 'c4pv' },
          h('span', { class: 'per p-l' }, 'Lakhs'), h('span', { class: 'per p-t' }, 'Thousands'), h('span', { class: 'per p-o' }, 'Ones'),
          COLS.map(([ab, nm], i) => h('div', { class: 'pc pc' + i },
            h('abbr', { title: nm }, ab), h('b', { class: 'digit' }, d[i]),
            h('div', { class: 'step' },
              h('button', { 'aria-label': `One less in ${nm}`, onclick: () => { d[i] = (d[i] + 9) % 10; if (i === 0 && !d[0]) d[0] = 1; paint(); } }, '−'),
              h('button', { 'aria-label': `One more in ${nm}`, onclick: () => { d[i] = (d[i] + 1) % 10; if (i === 0 && !d[0]) d[0] = 1; paint(); } }, '+'))))),
        h('div', { class: 'sys' },
          h('div', {}, h('small', {}, 'Indian system'), h('b', {}, IN(N)), h('p', { class: 'words' }, A.wordsIN(N))),
          h('div', {}, h('small', {}, 'International system'), h('b', {}, INTL(N)), h('p', { class: 'words' }, A.wordsINTL(N)))),
        h('p', { class: 'expand' }, placeParts(N).map(IN).join(' + ')),
        h('div', { class: 'row', style: 'justify-content:center' },
          h('button', { class: 'btn alt sm', onclick: () => A.speak(A.wordsIN(N), 'en-IN') }, '🔊 Say it'),
          h('button', { class: 'btn alt sm', onclick: () => { d.splice(0, 6, ri(1, 9), ...[...Array(5)].map(() => ri(0, 9))); paint(); } }, '🎲 New number')));
    };
    paint();
    let r = 49; const rOut = h('div');
    const rPaint = () => rOut.replaceChildren(h('div', { class: 'bignum roman' }, roman(r)), h('p', { class: 'expand', style: 'text-align:center' }, `${r} = ${romanSplit(r)}`));
    rPaint();
    return [
      h('div', { class: 'panel' }, h('h3', {}, '🏦 The lakh place chart'),
        h('p', { class: 'sub' }, 'Tap + and − in each column. Indian commas follow the coloured groups: Lakhs, then Thousands, then Ones.'), out,
        h('p', { class: 'note' }, 'Same number, three ways: Italy writes 425.086, the international system writes 425,086, and India writes 4,25,086 (groups of 3, then 2s). 10 lakh = 1 million.')),
      h('div', { class: 'panel' }, h('h3', {}, '🏛️ Roman numerals to 100'),
        h('p', { class: 'sub' }, 'C = 100 is new in Class 4. A smaller letter before a bigger one takes away: XC = 90, XL = 40, IX = 9.'),
        slide('Number', 1, 100, r, v => { r = v; rPaint(); }), rOut,
        h('p', { class: 'note' }, 'No letter repeats more than 3 times, and V and L never repeat.'))
    ];
  };

  const learnAddSub = () => {
    let a = 352418, b = 187695, op = '+';
    const out = h('div');
    const paint = () => {
      let x = a, y = b;
      if (op === '−' && y > x) [x, y] = [y, x];
      const res = op === '+' ? x + y : x - y, n = Math.max(len(x), len(y), len(res));
      const marks = []; let c = 0;
      for (let p = 0; p < n; p++) {
        if (op === '+') { const s = dig(x, p) + dig(y, p) + c; c = s > 9 ? 1 : 0; marks[p + 1] = c ? '1' : ''; }
        else { const t = dig(x, p) - c; c = t < dig(y, p) ? 1 : 0; marks[p] = c ? '↓10' : ''; }
      }
      const cols = [...Array(n).keys()].reverse();
      const row = (cls, cells, lead = '') => h('tr', { class: cls }, h('th', {}, lead), cols.map(p => h('td', {}, cells(p))));
      out.replaceChildren(
        h('table', { class: 'colgrid' },
          h('thead', {}, h('tr', {}, h('th'), cols.map(p => h('th', { scope: 'col' }, ['O', 'T', 'H', 'Th', 'TTh', 'L', 'TL'][p])))),
          h('tbody', {},
            row('marks', p => marks[p] || ''),
            row('', p => (p < len(x) ? dig(x, p) : '')),
            row('', p => (p < len(y) ? dig(y, p) : ''), op),
            row('ans', p => (p < len(res) ? dig(res, p) : ''), '=')),
          h('caption', {}, op === '+' ? 'Small 1s on top are carries.' : '↓10 shows where a column borrowed 10 from its left neighbour.')),
        h('p', { class: 'expand', style: 'text-align:center' }, `${IN(x)} ${op} ${IN(y)} = ${IN(res)}`),
        h('p', { class: 'note' }, `Estimate first: ${IN(Math.round(x / 1000) * 1000)} ${op} ${IN(Math.round(y / 1000) * 1000)} ≈ ${IN(op === '+' ? Math.round(x / 1000) * 1000 + Math.round(y / 1000) * 1000 : Math.round(x / 1000) * 1000 - Math.round(y / 1000) * 1000)}. If the real answer is far from this, check again. ${op === '−' ? 'Check a subtraction by adding the answer to the smaller number.' : ''}`));
    };
    paint();
    return h('div', { class: 'panel col-calc' }, h('h3', {}, '🧮 Column calculator'),
      h('p', { class: 'sub' }, 'Type two numbers up to 9,99,999 and watch every carry and borrow.'),
      h('div', { class: 'row' }, numIn(a, 999999, v => { a = v; paint(); }, 'First number'),
        h('div', { class: 'tabs' }, ['+', '−'].map(o => h('button', { class: o === op ? 'on' : '', onclick: e => { op = o; e.currentTarget.parentNode.querySelectorAll('button').forEach(bn => bn.classList.toggle('on', bn.textContent === o)); paint(); } }, o))),
        numIn(b, 999999, v => { b = v; paint(); }, 'Second number')), out);
  };

  const learnMult = () => {
    let a = 236, b = 34;
    const out = h('div');
    const paint = () => {
      const ap = placeParts(a), bp = placeParts(b);
      out.replaceChildren(
        h('table', { class: 'amodel' },
          h('thead', {}, h('tr', {}, h('th', {}, '×'), ap.map(x => h('th', { scope: 'col' }, IN(x))))),
          h('tbody', {}, bp.map(y => h('tr', {}, h('th', { scope: 'row' }, y), ap.map(x => h('td', {}, IN(x * y))))))),
        h('pre', {}, bp.map(y => `${IN(a)} × ${String(y).padStart(2)} = ${IN(a * y).padStart(8)}`).join('\n') + `\n${''.padStart(18, ' ')}${'—'.repeat(8)}\n${'Product'.padEnd(18)}${IN(a * b).padStart(8)}`));
    };
    paint();
    return [
      h('div', { class: 'panel col-calc' }, h('h3', {}, '🟥 Area model'),
        h('p', { class: 'sub' }, 'Split both numbers by place value. Each box is one small multiplication; add all the boxes.'),
        h('div', { class: 'row' }, numIn(a, 9999, v => { a = Math.max(1, v); paint(); }, 'First number'), h('b', {}, '×'), numIn(b, 99, v => { b = Math.max(1, v); paint(); }, 'Second number')), out),
      h('div', { class: 'panel' }, h('h3', {}, '✨ Handy properties'),
        h('div', { class: 'units' },
          h('div', { class: 'unit' }, h('b', {}, 'Order'), h('span', {}, '24 × 7 = 7 × 24')),
          h('div', { class: 'unit' }, h('b', {}, 'Grouping'), h('span', {}, '(25 × 4) × 9 = 100 × 9')),
          h('div', { class: 'unit' }, h('b', {}, 'Breaking up'), h('span', {}, '46 × 99 = 46 × 100 − 46')),
          h('div', { class: 'unit' }, h('b', {}, 'Zero'), h('span', {}, '5,431 × 0 = 0')),
          h('div', { class: 'unit' }, h('b', {}, '× 10, 100, 1000'), h('span', {}, 'Add 1, 2 or 3 zeros')),
          h('div', { class: 'unit' }, h('b', {}, '× 30'), h('span', {}, '× 3, then add one 0'))))
    ];
  };

  const learnDiv = () => {
    let a = 7856, b = 6, shown = 0;
    const out = h('div');
    const paint = () => {
      const { steps, q, r } = longDiv(a, b), done = shown >= steps.length;
      out.replaceChildren(
        h('div', { class: 'ldhead' }, h('span', {}, IN(a)), h('span', {}, '÷'), h('span', {}, b), h('span', {}, '='), h('b', {}, done ? `${IN(q)}${r ? ` r ${r}` : ''}` : String(q).slice(0, shown).padEnd(String(q).length, '_'))),
        h('ol', { class: 'ldsteps' }, steps.slice(0, shown).map((s, i) => h('li', {},
          h('span', { class: 'ldn' }, i === 0 ? `Take ${s.cur}` : `Bring down → ${s.cur}`),
          h('span', {}, `${s.cur} ÷ ${b} = ${s.d}`), h('span', {}, `${s.d} × ${b} = ${s.prod}`), h('span', {}, `${s.cur} − ${s.prod} = ${s.rem}`)))),
        done ? h('p', { class: 'note' }, `Check: ${b} × ${IN(q)}${r ? ` + ${r}` : ''} = ${IN(b * q + r)}. Divisor × quotient + remainder = dividend.`) : null,
        h('div', { class: 'row' },
          !done ? h('button', { class: 'btn sm', onclick: () => { shown++; paint(); } }, 'Next step ▶') : null,
          h('button', { class: 'btn alt sm', onclick: () => { shown = 0; paint(); } }, '↺ Start again'),
          h('button', { class: 'btn alt sm', onclick: () => { b = ri(3, 9); a = ri(1000, 9999); shown = 0; paint(); } }, '🎲 New sum')));
    };
    paint();
    return h('div', { class: 'panel col-calc' }, h('h3', {}, '➗ Long division, one step at a time'),
      h('p', { class: 'sub' }, 'Divide, Multiply, Subtract, Bring down. Say “Does McDonald’s Sell Burgers?” to remember the order.'),
      h('div', { class: 'row' }, numIn(a, 99999, v => { a = Math.max(1, v); shown = 0; paint(); }, 'Dividend'), h('b', {}, '÷'), numIn(b, 99, v => { b = Math.max(2, v); shown = 0; paint(); }, 'Divisor')), out);
  };

  const learnFactors = () => {
    let n = 24, t = 2345;
    const out = h('div'), dOut = h('div');
    const dots = (r, c) => { const u = 7, w = c * u, hh = r * u; let s = `<svg viewBox="0 0 ${w + 2} ${hh + 2}" style="width:${Math.min(160, (w + 2) * 1.6)}px">`; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) s += `<circle cx="${1 + u / 2 + j * u}" cy="${1 + u / 2 + i * u}" r="2.6" fill="#ff4b5c"/>`; return s + '</svg>'; };
    const paint = () => {
      const f = factors(n), pairs = f.filter(x => x * x <= n).map(x => [x, n / x]);
      out.replaceChildren(
        h('div', { class: 'row', style: 'justify-content:space-between' }, h('div', { class: 'bignum' }, n), h('span', { class: 'badge ' + (isPrime(n) ? 'done' : 'tried') }, n === 1 ? 'Neither prime nor composite' : isPrime(n) ? 'Prime: only 2 factors' : `Composite: ${f.length} factors`)),
        h('div', { class: 'fpairs' }, pairs.map(([p, q]) => h('figure', {}, h('div', { html: dots(p, q) }), h('figcaption', {}, `${p} × ${q}`)))),
        h('p', {}, h('b', {}, 'Factors: '), h('span', { class: 'chips' }, f.map(x => h('i', {}, x)))),
        h('p', {}, h('b', {}, 'Multiples: '), h('span', { class: 'chips m' }, [...Array(10)].map((_, i) => h('i', {}, n * (i + 1)))), ' …'));
    };
    const dPaint = () => {
      const s = String(t).split('').reduce((x, y) => x + Number(y), 0), last = t % 10;
      const R = [[2, last % 2 === 0, `ones digit ${last} is ${last % 2 ? 'odd' : 'even'}`], [3, s % 3 === 0, `digit sum ${s}`], [5, last % 5 === 0, `ones digit ${last}`], [9, s % 9 === 0, `digit sum ${s}`], [10, last === 0, `ones digit ${last}`]];
      dOut.replaceChildren(h('ul', { class: 'divtest' }, R.map(([k, ok, why]) => h('li', { class: ok ? 'yes' : 'no' }, h('b', {}, `÷ ${k}`), h('span', {}, ok ? '✓ Yes' : '✗ No'), h('small', {}, why)))));
    };
    paint(); dPaint();
    return [
      h('div', { class: 'panel' }, h('h3', {}, '🧩 Factor rectangles'),
        h('p', { class: 'sub' }, 'Arrange dots in a rectangle. Every rectangle you can make gives a factor pair.'),
        slide('Number', 1, 60, n, v => { n = v; paint(); }), out),
      h('div', { class: 'panel col-calc' }, h('h3', {}, '🔍 Divisibility tester'),
        h('p', { class: 'sub' }, 'Type any number. The rules only look at the last digit or the digit sum, no dividing needed.'),
        h('div', { class: 'row' }, numIn(t, 9999999, v => { t = v; dPaint(); }, 'Number to test')), dOut)
    ];
  };

  const learnFrac = () => {
    let base = [2, 3], k = 2, top = 7, bot = 4;
    const out = h('div'), mOut = h('div');
    const bar = (a, b, cls = '') => h('div', { class: 'fbar ' + cls, role: 'img', 'aria-label': `${a} out of ${b}` }, [...Array(b)].map((_, i) => h('i', { class: i < a ? 'on' : '' })));
    const paint = () => {
      const [a, b] = base;
      out.replaceChildren(
        h('div', { class: 'fwall' }, h('div', { class: 'frow' }, h('b', {}, `${a}/${b}`), bar(a, b)), h('div', { class: 'frow' }, h('b', {}, `${a * k}/${b * k}`), bar(a * k, b * k, 'alt'))),
        h('p', { class: 'expand', style: 'text-align:center' }, `${a}/${b} = ${a} × ${k} / ${b} × ${k} = ${a * k}/${b * k}. The shaded length is the same, only the pieces are smaller.`));
    };
    const mPaint = () => {
      const w = Math.floor(top / bot), r = top % bot, bars = [];
      for (let i = 0; i < Math.ceil(top / bot); i++) bars.push(bar(Math.min(bot, top - i * bot), bot));
      mOut.replaceChildren(h('div', { class: 'fwall stack' }, bars),
        h('p', { class: 'expand', style: 'text-align:center' }, top < bot ? `${top}/${bot} is a proper fraction: less than one whole.` : `${top}/${bot} = ${w} whole${w > 1 ? 's' : ''}${r ? ` and ${r}/${bot}` : ''} = ${mixed(top, bot)}`));
    };
    paint(); mPaint();
    const BASES = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]];
    const bTabs = h('div');
    const drawTabs = () => bTabs.replaceChildren(tabs(BASES.map(x => [x.join('/'), x.join('/')]), base.join('/'), v => { base = v.split('/').map(Number); drawTabs(); paint(); }));
    drawTabs();
    const dTabs = h('div');
    const drawD = () => dTabs.replaceChildren(tabs([2, 3, 4, 5, 6, 8].map(x => [x, `÷ ${x}`]), bot, v => { bot = v; drawD(); mPaint(); }));
    drawD();
    return [
      h('div', { class: 'panel' }, h('h3', {}, '🍫 Equivalent fractions'), h('p', { class: 'sub' }, 'Pick a fraction, then cut every piece into more pieces.'), bTabs,
        slide('Multiply top and bottom by', 1, 6, k, v => { k = v; paint(); }), out,
        h('p', { class: 'note' }, 'To simplify, go backwards: divide top and bottom by the same number. 6/8 ÷ 2 = 3/4.')),
      h('div', { class: 'panel' }, h('h3', {}, '🧱 Improper to mixed'), h('p', { class: 'sub' }, 'Choose the size of the pieces and how many pieces you have.'), dTabs,
        slide('Pieces (top number)', 1, 20, top, v => { top = v; mPaint(); }), mOut)
    ];
  };
  const learnDec = () => {
    let k = 37;
    const grid = h('div', { class: 'hgridwrap' }), out = h('div');
    grid.addEventListener('click', e => { const c = e.target.closest('[data-i]'); if (c) { k = Number(c.dataset.i) + 1; paint(); } });
    const paint = () => {
      grid.innerHTML = gridSVG(k).replace(/<rect x="(\d+(?:\.\d+)?)" y="(\d+(?:\.\d+)?)"/g, (m, x, y) => `<rect data-i="${Math.round((x - 1) / 10) * 10 + Math.round((y - 1) / 10)}" x="${x}" y="${y}"`);
      const t = Math.floor(k / 10), hu = k % 10, s = (k / 100).toFixed(2);
      out.replaceChildren(
        h('div', { class: 'bignum' }, s),
        h('div', { class: 'sys' },
          h('div', {}, h('small', {}, 'Fraction'), h('b', {}, `${k}/100`)),
          h('div', {}, h('small', {}, 'Places'), h('b', {}, `${t} tenth${t === 1 ? '' : 's'} ${hu} hundredth${hu === 1 ? '' : 's'}`))),
        h('div', { class: 'units' },
          h('div', { class: 'unit' }, h('span', { class: 'uem' }, '₹'), h('b', {}, `₹${s}`), h('small', {}, `${k} paise`)),
          h('div', { class: 'unit' }, h('span', { class: 'uem' }, '📏'), h('b', {}, `${s} m`), h('small', {}, `${k} cm`)),
          h('div', { class: 'unit' }, h('span', { class: 'uem' }, '🔢'), h('b', {}, `${s.split('.')[0]} point ${s.split('.')[1].split('').join(' ')}`), h('small', {}, 'say each digit after the point'))),
        h('div', { class: 'row', style: 'justify-content:center' }, h('div', { class: 'step' },
          h('button', { 'aria-label': 'One hundredth less', onclick: () => { if (k > 1) { k--; paint(); } } }, '−'),
          h('button', { 'aria-label': 'One hundredth more', onclick: () => { if (k < 100) { k++; paint(); } } }, '+'))));
    };
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '🔟 Hundredths grid'),
      h('p', { class: 'sub' }, 'Tap a square to shade up to it. A full column is one tenth (0.1); one small square is one hundredth (0.01).'),
      h('div', { class: 'decsplit' }, grid, out),
      h('p', { class: 'note' }, 'India and the UK write a decimal point: 3.75. Italy writes a comma: 3,75. Both mean the same. In quizzes here, either is accepted.'));
  };

  const learnMeasure = () => {
    let u = 0, x = 2350;
    const out = h('div'), tb = h('div'), sl = h('div');
    const RULES = ['1 km = 1,000 m', '1 m = 100 cm', '1 kg = 1,000 g', '1 L = 1,000 mL'];
    const paint = () => {
      const U = UNITS[u];
      out.replaceChildren(
        h('div', { class: 'units' },
          h('div', { class: 'unit' }, h('small', {}, `In ${U.small}`), h('strong', {}, `${IN(x)} ${U.small}`)),
          h('div', { class: 'unit' }, h('small', {}, 'Mixed units'), h('strong', {}, cmp(U, x))),
          h('div', { class: 'unit' }, h('small', {}, `In ${U.big} (decimal)`), h('strong', {}, `${x / U.k} ${U.big}`))),
        h('div', { class: 'mbar', role: 'img', 'aria-label': cmp(U, x) }, [...Array(Math.ceil(x / U.k))].map((_, i) => h('i', { style: `--f:${Math.min(1, x / U.k - i)}` }, h('small', {}, `${i + 1} ${U.big}`)))),
        h('p', { class: 'note' }, `${RULES[u]}. Big unit → small unit: multiply by ${IN(U.k)}. Small → big: divide by ${IN(U.k)}.`));
    };
    const drawUI = () => {
      tb.replaceChildren(tabs([[0, '📍 km & m'], [1, '📏 m & cm'], [2, '⚖️ kg & g'], [3, '🥛 L & mL']], u, v => { u = v; x = Math.round(UNITS[u].k * 2.35); drawUI(); paint(); }));
      const U = UNITS[u];
      sl.replaceChildren(slide(`Amount in ${U.small}:`, U.k / 10, U.k * 6, x, v => { x = v; paint(); }, U.k / 100 >= 10 ? 10 : 1));
    };
    drawUI(); paint();
    return h('div', { class: 'panel' }, h('h3', {}, '📏 Unit converter'), h('p', { class: 'sub' }, 'Slide to change the amount and see it three ways.'), tb, sl, out);
  };

  const learnTime = () => {
    let m = 15 * 60 + 40, y = 2028;
    const out = h('div'), lOut = h('div');
    const phase = hh => (hh < 5 ? '🌙 Night' : hh < 12 ? '🌅 Morning' : hh < 17 ? '☀️ Afternoon' : hh < 21 ? '🌇 Evening' : '🌙 Night');
    const paint = () => {
      const hh = Math.floor(m / 60), mm = m % 60;
      out.replaceChildren(h('div', { class: 'tdisp' },
        h('div', { html: clockSVG(hh, mm) }),
        h('div', { class: 'treads' },
          h('div', {}, h('small', {}, '24-hour (railway) time'), h('b', { class: 'bignum' }, t24(hh, mm))),
          h('div', {}, h('small', {}, '12-hour time'), h('b', {}, t12(hh, mm))),
          h('div', {}, h('small', {}, 'Part of day'), h('b', {}, phase(hh))),
          h('p', { class: 'sub' }, hh >= 12 ? `After noon: ${hh % 12 || 12} + 12 = ${hh}` : hh === 0 ? 'Midnight hour is written 00' : 'Before noon: hour stays the same'))),
        h('div', { class: 'tline', 'aria-hidden': 'true' }, h('i', { style: `left:${m / 1440 * 100}%` }), ['00', '06', '12', '18', '24'].map(v => h('span', {}, v))));
    };
    const lPaint = () => {
      const ok = isLeap(y), c = y % 100 === 0;
      lOut.replaceChildren(h('div', { class: 'units' },
        h('div', { class: 'unit' }, h('small', {}, `${y} ÷ 4`), h('strong', {}, y % 4 ? `remainder ${y % 4}` : 'exact ✓')),
        c ? h('div', { class: 'unit' }, h('small', {}, `Century year: ${y} ÷ 400`), h('strong', {}, y % 400 ? 'not exact ✗' : 'exact ✓')) : null,
        h('div', { class: 'unit' }, h('small', {}, 'Result'), h('strong', {}, ok ? 'Leap year: 366 days' : 'Ordinary: 365 days'), h('small', {}, ok ? 'February has 29 days' : 'February has 28 days'))));
    };
    paint(); lPaint();
    return [
      h('div', { class: 'panel' }, h('h3', {}, '🚆 24-hour clock'), h('p', { class: 'sub' }, 'Indian trains, flights and Italian timetables all use 24-hour time. Slide through a whole day.'),
        slide('Time of day (minutes after midnight):', 0, 1435, m, v => { m = v; paint(); }, 5), out),
      h('div', { class: 'panel col-calc' }, h('h3', {}, '📅 Leap-year checker'), h('p', { class: 'sub' }, 'Type a year. Anvitha was born in 2018: was that a leap year?'),
        h('div', { class: 'row' }, h('input', { class: 'mini', inputmode: 'numeric', value: y, 'aria-label': 'Year', onchange: e => { y = Number(e.target.value.replace(/\D/g, '')) || 2028; e.target.value = y; lPaint(); } })), lOut)
    ];
  };

  const learnGeo = () => {
    let d = 60, r = 4;
    const out = h('div'), cOut = h('div');
    const paint = () => out.replaceChildren(h('div', { class: 'angbox', html: angleSVG(d) }),
      h('div', { class: 'row', style: 'justify-content:center' }, h('b', { class: 'bignum' }, `${d}°`), h('span', { class: 'badge ' + (d === 90 ? 'done' : 'tried') }, d === 0 ? 'Zero angle' : d === 360 ? '' : `${angType(d)} angle`)));
    const cPaint = () => {
      const R = r * 9;
      cOut.replaceChildren(h('div', { class: 'angbox', html: `<svg viewBox="0 0 200 200" class="circsvg"><circle cx="100" cy="100" r="${R}" fill="#ffe4e7" stroke="#0b1a3a" stroke-width="2.5"/><line x1="${100 - R}" y1="100" x2="${100 + R}" y2="100" stroke="#3d7cf2" stroke-width="3"/><line x1="100" y1="100" x2="${100 + R * Math.cos(-1)}" y2="${100 + R * Math.sin(-1)}" stroke="#ff4b5c" stroke-width="3"/><line x1="${100 + R * Math.cos(2.2)}" y1="${100 + R * Math.sin(2.2)}" x2="${100 + R * Math.cos(.9)}" y2="${100 + R * Math.sin(.9)}" stroke="#2fb67c" stroke-width="3"/><circle cx="100" cy="100" r="3.5" fill="#0b1a3a"/></svg>` }),
        h('div', { class: 'units' },
          h('div', { class: 'unit' }, h('b', { style: 'color:#ff4b5c' }, 'Radius'), h('strong', {}, `${r} cm`), h('small', {}, 'centre to edge')),
          h('div', { class: 'unit' }, h('b', { style: 'color:#3d7cf2' }, 'Diameter'), h('strong', {}, `${2 * r} cm`), h('small', {}, 'edge to edge through the centre = 2 × radius')),
          h('div', { class: 'unit' }, h('b', { style: 'color:#2fb67c' }, 'Chord'), h('strong', {}, 'any length'), h('small', {}, 'joins two points on the circle; the diameter is the longest'))));
    };
    paint(); cPaint();
    return [
      h('div', { class: 'panel' }, h('h3', {}, '📐 Angle maker'), h('p', { class: 'sub' }, 'Open the arm. Under 90° is acute, exactly 90° is right (a square corner), between 90° and 180° is obtuse, 180° is straight.'),
        slide('Angle in degrees:', 0, 180, d, v => { d = v; paint(); }, 5), out),
      h('div', { class: 'panel' }, h('h3', {}, '⭕ Parts of a circle'), h('p', { class: 'sub' }, 'Use a compass and a bangle at home to draw circles of different sizes.'),
        slide('Radius (cm):', 1, 10, r, v => { r = v; cPaint(); }), cOut)
    ];
  };

  const learnArea = () => {
    let w = 6, hh = 4;
    const out = h('div');
    const paint = () => out.replaceChildren(h('div', { class: 'angbox', html: rectSVG(w, hh, true) }),
      h('div', { class: 'units' },
        h('div', { class: 'unit' }, h('b', {}, '🧵 Perimeter (border)'), h('span', {}, `2 × (${w} + ${hh})`), h('strong', {}, `${2 * (w + hh)} cm`)),
        h('div', { class: 'unit' }, h('b', {}, '🟧 Area (inside)'), h('span', {}, `${w} × ${hh}`), h('strong', {}, `${w * hh} sq cm`)),
        w === hh ? h('div', { class: 'unit' }, h('b', {}, '⬜ It is a square!'), h('span', {}, `4 × ${w} = ${4 * w} cm`), h('strong', {}, `${w} × ${w} = ${w * w} sq cm`)) : null));
    paint();
    return h('div', { class: 'panel' }, h('h3', {}, '🟧 Perimeter and area'),
      h('p', { class: 'sub' }, 'Perimeter is the fence around a field. Area is the grass inside. Each small square is 1 square centimetre.'),
      h('div', { class: 'row' }, slide('Length (cm):', 1, 12, w, v => { w = v; paint(); }), slide('Breadth (cm):', 1, 8, hh, v => { hh = v; paint(); })), out,
      h('p', { class: 'note' }, 'Try 6 × 2 and 4 × 4: the same 16 cm fence, but different areas (12 and 16 sq cm). A square gives the most space.'));
  };

  const learnData = () => {
    const rows = [['Idli', 8], ['Dosa', 14], ['Pasta', 10], ['Poha', 4]];
    let step = 2;
    const out = h('div'), sc = h('div');
    const paint = () => {
      const mx = rows.reduce((a, b) => (b[1] > a[1] ? b : a)), mn = rows.reduce((a, b) => (b[1] < a[1] ? b : a));
      out.replaceChildren(h('div', { class: 'decsplit' },
        h('div', { class: 'angbox', html: barSVG(rows, step, 20) }),
        h('div', { class: 'brows' }, rows.map((r, i) => h('div', { class: 'trow' }, h('b', {}, r[0]), h('strong', {}, r[1]),
          h('div', { class: 'step' },
            h('button', { 'aria-label': `Fewer ${r[0]}`, onclick: () => { if (rows[i][1] > 0) { rows[i][1] -= step; if (rows[i][1] < 0) rows[i][1] = 0; paint(); } } }, '−'),
            h('button', { 'aria-label': `More ${r[0]}`, onclick: () => { if (rows[i][1] < 20) { rows[i][1] = Math.min(20, rows[i][1] + step); paint(); } } }, '+')))))),
        h('p', { class: 'expand' }, `Most liked: ${mx[0]} (${mx[1]}). Least: ${mn[0]} (${mn[1]}). Difference: ${mx[1] - mn[1]}. Total children asked: ${rows.reduce((s, r) => s + r[1], 0)}.`));
    };
    const drawSc = () => sc.replaceChildren(tabs([[1, 'Scale 1'], [2, 'Scale 2'], [5, 'Scale 5']], step, v => { step = v; rows.forEach(r => { r[1] = Math.round(r[1] / step) * step; }); drawSc(); paint(); }));
    drawSc(); paint();
    return h('div', { class: 'panel' }, h('h3', {}, '📊 Make a bar graph'),
      h('p', { class: 'sub' }, 'A class voted for their favourite breakfast. Change the votes and the bars redraw. Always read the scale on the side first.'), sc, out,
      h('p', { class: 'note' }, 'Survey idea: ask family in Italy and India their favourite food, then draw the bar graph on squared paper.'));
  };

  /* ---------- topics ---------- */
  A.math4Topics = [
    { id: 'c4-numbers', icon: '🔢', title: 'Large Numbers', short: 'Lakhs', kn: 'ದೊಡ್ಡ ಸಂಖ್ಯೆಗಳು', hi: 'बड़ी संख्याएँ', unit: '5- and 6-digit numbers: lakhs, Indian and international systems, place value, compare, round, Roman numerals to 100', learn: learnNumbers, gen: genNumbers },
    { id: 'c4-addsub', icon: '➕', title: 'Add & Subtract Big Numbers', short: 'Add & take', kn: 'ಕೂಡುವಿಕೆ / ಕಳೆಯುವಿಕೆ', hi: 'जोड़ / घटाव', unit: 'Up to 6 digits, borrowing across zeros, estimating, missing numbers, story sums', learn: learnAddSub, gen: genAddSub },
    { id: 'c4-mult', icon: '✖️', title: 'Multiplication', short: 'Times', kn: 'ಗುಣಾಕಾರ', hi: 'गुणा', unit: '× 10/100/1000, 4-digit × 1-digit, 2- and 3-digit × 2-digit, properties, unitary method', learn: learnMult, gen: genMult },
    { id: 'c4-div', icon: '➗', title: 'Long Division', short: 'Division', kn: 'ಭಾಗಾಕಾರ', hi: 'भाग', unit: '4-digit ÷ 1-digit, ÷ 2-digit, quotient and remainder, checking, ÷ 10/100/1000, story sums', learn: learnDiv, gen: genDiv },
    { id: 'c4-factors', icon: '🧩', title: 'Factors & Multiples', short: 'Factors', kn: 'ಅಪವರ್ತನ / ಅಪವರ್ತ್ಯ', hi: 'गुणनखंड / गुणज', unit: 'Factors, multiples, prime and composite, divisibility by 2, 3, 5, 9, 10, simple HCF and LCM', learn: learnFactors, gen: genFactors },
    { id: 'c4-frac', icon: '🍕', title: 'Fractions', short: 'Fractions', kn: 'ಭಿನ್ನರಾಶಿ', hi: 'भिन्न', unit: 'Equivalent fractions, simplest form, like fractions + −, compare, mixed and improper, fraction of a number', learn: learnFrac, gen: genFrac },
    { id: 'c4-dec', icon: '🔟', title: 'Decimals', short: 'Decimals', kn: 'ದಶಮಾಂಶ', hi: 'दशमलव', unit: 'Tenths and hundredths, place value, compare, add and subtract, money and length as decimals', learn: learnDec, gen: genDec },
    { id: 'c4-measure', icon: '📏', title: 'Measurement & Money', short: 'Measure', kn: 'ಅಳತೆ', hi: 'माप', unit: 'km-m, m-cm, kg-g, L-mL: convert, add and subtract mixed units, bills', learn: learnMeasure, gen: genMeasure },
    { id: 'c4-time', icon: '🕒', title: 'Time & Calendar', short: 'Time', kn: 'ಸಮಯ', hi: 'समय', unit: '24-hour clock, time taken, converting units of time, leap years, calendar sums', learn: learnTime, gen: genTime },
    { id: 'c4-geo', icon: '📐', title: 'Angles, Circles & Shapes', short: 'Geometry', kn: 'ಕೋನ / ವೃತ್ತ', hi: 'कोण / वृत्त', unit: 'Acute, right, obtuse, straight angles; radius, diameter, chord; polygons; symmetry', learn: learnGeo, gen: genGeo },
    { id: 'c4-area', icon: '🟧', title: 'Perimeter & Area', short: 'Area', kn: 'ಸುತ್ತಳತೆ / ವಿಸ್ತೀರ್ಣ', hi: 'परिमाप / क्षेत्रफल', unit: 'Perimeter of rectangles, squares and polygons; area by counting and by formula; fencing and tiles', learn: learnArea, gen: genArea },
    { id: 'c4-data', icon: '📊', title: 'Bar Graphs', short: 'Data', kn: 'ಸ್ತಂಭಾಲೇಖ', hi: 'दंड आलेख', unit: 'Read and draw bar graphs with a scale; most, least, difference, total', learn: learnData, gen: genData },
    { id: 'c4-mixed', icon: '🎲', title: 'Class 4 Mixed Test', short: 'Mixed', kn: 'ಮಿಶ್ರ ಸವಾಲು', hi: 'मिश्रित चुनौती', unit: 'Everything from Class 4 together, like a term test', learn: null, gen: genMixed }
  ];
})();
