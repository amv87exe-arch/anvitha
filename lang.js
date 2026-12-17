'use strict';
(() => {
  const { h, ri, pick, shuffle } = A;
  const DOT = '\u25CC';
  const mainLetters = c => [...c.swaras, ...c.vargas.filter(v => !/joined|संयुक्त/.test(v.title)).flatMap(v => v.letters)];
  const spk = (c, t) => A.speak(t, c.code);
  const EM = e => `<span class="qemoji">${e}</span>`;
  const native = (c, n) => String(n).split('').map(d => c.digits[+d][0]).join('');

  const allItems = c => Object.entries(c.vocab).flatMap(([cat, v]) => v.items.map(([w, r, e, em]) => ({ cat, w, r, e, em })));
  const distract = (correct, pool, n = 3) => shuffle([...new Set(pool)].filter(x => x !== correct)).slice(0, n);
  const opts = (ans, wrongs) => [...new Set([ans, ...wrongs])].slice(0, 4);
  /* each generator picks one of several question types, so a quiz never feels like the same question 10 times */
  const mix = (...types) => () => pick(types)();

  /* ---------- quiz generators (only the ones on a language's station list are used) ---------- */
  const ALL = c => ({
    listen: {
      title: 'Listen → letter', icon: '👂', gen: () => {
        const pool = mainLetters(c), l = pick(pool);
        return { prompt: 'Listen and pick the letter you hear.', promptHtml: `<span class="qemoji" aria-hidden="true">🔊</span><!--${l}-->`, options: [l, ...distract(l, pool, 3)], answer: l, optClass: 'bigopt', speak: { text: l, lang: c.code }, autoSpeak: true, explain: `That was ${l}.` };
      }
    },
    start: {
      title: 'First sounds', icon: '🔤', gen: (() => {
        const cands = mainLetters(c).filter(l => c.letterWords[l] && c.letterWords[l][3] && c.letterWords[l][0].startsWith(l));
        return mix(
          () => {
            const l = pick(cands), [w, , e, em] = c.letterWords[l];
            return { prompt: 'Which letter does this word start with?', promptHtml: EM(em), options: [l, ...distract(l, cands, 3)], answer: l, optClass: 'bigopt', speak: { text: w, lang: c.code }, explain: `${w} (${e}) starts with ${l}` };
          },
          () => {
            const l = pick(cands), [w, , e, em] = c.letterWords[l];
            return { prompt: `Which picture starts with ${l}?`, options: [em, ...distract(l, cands, 3).map(x => c.letterWords[x][3])], answer: em, optClass: 'bigopt', explain: `${em} ${w} (${e}) starts with ${l}` };
          });
      })()
    },
    matra: {
      title: c.key === 'kn' ? 'ಕಾಗುಣಿತ builder' : 'मात्रा builder', icon: '🧩', gen: (() => {
        const cons = c.vargas.slice(0, 6).flatMap(v => v.letters).filter(x => !c.noMatra.includes(x));
        return mix(
          () => {
            const x = pick(cons), s = pick(c.quizSigns), ans = x + s;
            return { prompt: `${x} + ${DOT}${s} = ?`, big: true, options: [ans, ...shuffle(c.quizSigns.filter(z => z !== s)).slice(0, 3).map(z => x + z)], answer: ans, optClass: 'bigopt', speak: { text: ans, lang: c.code }, explain: `${x} + ${DOT}${s} makes ${ans}` };
          },
          () => {
            const x = pick(cons), s = pick(c.quizSigns), ans = DOT + s;
            return { prompt: `${x + s}\nWhich sign was added to ${x}?`, options: [ans, ...shuffle(c.quizSigns.filter(z => z !== s)).slice(0, 3).map(z => DOT + z)], answer: ans, optClass: 'bigopt', speak: { text: x + s, lang: c.code }, explain: `${x} + ${DOT}${s} = ${x + s}` };
          });
      })()
    },
    picword: {
      title: 'Picture words', icon: '🖼️', gen: (() => {
        const items = allItems(c), pics = items.filter(i => i.em);
        return mix(
          () => {
            const it = pick(pics), same = pics.filter(i => i.cat === it.cat);
            return { prompt: `What is this in ${c.eng}?`, promptHtml: EM(it.em), options: [it.w, ...distract(it.w, same.map(i => i.w), 3)], answer: it.w, optClass: 'bigopt', explain: `${it.w} (${it.r}) = ${it.e}` };
          },
          () => {
            const it = pick(items), same = items.filter(i => i.cat === it.cat);
            return { prompt: it.w, big: true, speak: { text: it.w, lang: c.code }, options: [it.e, ...distract(it.e, same.map(i => i.e), 3)], answer: it.e, explain: `${it.w} (${it.r}) = ${it.e}` };
          });
      })()
    },
    digits: {
      title: 'Numbers 1–50', icon: '🔢', gen: mix(
        () => {
          const d = pick(c.digits);
          return { prompt: d[0], big: true, speak: { text: d[1], lang: c.code }, options: [d[1], ...distract(d[1], c.digits.map(x => x[1]), 3)], answer: d[1], explain: `${d[0]} = ${d[3]} = ${d[1]} (${d[2]})` };
        },
        () => {
          const n = ri(10, 50);
          return { prompt: `${native(c, n)}\nWhich number is this?`, options: A.numOpts(n, 9, 1), answer: String(n), explain: `${native(c, n)} = ${n} = ${c.numWords[n][0]}` };
        },
        () => {
          const n = ri(11, 50), [w, r] = c.numWords[n];
          return { prompt: w, big: true, speak: { text: w, lang: c.code }, options: A.numOpts(n, 6, 1), answer: String(n), explain: `${w} (${r}) = ${n}` };
        },
        () => {
          const n = ri(11, 50), near = shuffle([n - 1, n + 1, n - 10, n + 10, n + 2, n - 2].filter(x => x >= 1 && x <= 50)).slice(0, 3);
          return { prompt: `Which word means ${n}?`, options: [c.numWords[n][0], ...near.map(x => c.numWords[x][0])], answer: c.numWords[n][0], explain: `${n} = ${c.numWords[n][0]} (${c.numWords[n][1]})` };
        })
    },
    opposite: {
      title: 'Opposites', icon: '↔️', gen: () => {
        const o = pick(c.opposites), flip = Math.random() < .5, a = flip ? [o[2], o[3]] : [o[0], o[1]], b = flip ? [o[0], o[1]] : [o[2], o[3]];
        const pool = c.opposites.flatMap(x => [x[0], x[2]]).filter(w => w !== a[0]);
        return { prompt: `Opposite of ${a[0]} ?`, big: true, speak: { text: a[0], lang: c.code }, options: [b[0], ...distract(b[0], pool, 3)], answer: b[0], explain: `${a[0]} (${a[1]}) ↔ ${b[0]} (${b[1]}) : ${o[4]}` };
      }
    },
    plural: {
      title: 'One → many', icon: '👥', gen: mix(
        () => {
          const p = pick(c.plurals);
          return { prompt: `${p[0]} → many?`, big: true, options: opts(p[1], [p[2], ...distract(p[1], c.plurals.map(x => x[1]), 2)]), answer: p[1], explain: `${p[0]} → ${p[1]}. ${c.pluralNote}` };
        },
        () => {
          const p = pick(c.plurals.filter(x => x[0] !== x[1]));
          return { prompt: `${p[1]} → one?`, big: true, options: opts(p[0], distract(p[0], c.plurals.map(x => x[0]), 3)), answer: p[0], explain: `${p[0]} → ${p[1]}` };
        })
    },
    sentence: {
      title: 'Sentences', icon: '💬', gen: mix(
        () => {
          const s = pick(c.sentences);
          return { prompt: `${s[0].replace(s[3], '______')}\nWhich word fits?`, options: [s[3], ...s[4]], answer: s[3], explain: `${s[0]} = ${s[2]}` };
        },
        () => {
          const s = pick(c.sentences);
          return { prompt: s[0], speak: { text: s[0], lang: c.code }, options: [s[2], ...distract(s[2], c.sentences.map(x => x[2]), 3)], answer: s[2], explain: `${s[1]} = ${s[2]}` };
        })
    },
    read: {
      title: c.key === 'kn' ? 'Read & answer' : 'Unseen passage', icon: '📜', gen: () => {
        const p = pick(c.passages), q = pick(p.qs);
        return { prompt: q[0], promptHtml: `<div class="passage"><b>${p.title}</b>${p.text}</div>`, options: q.slice(1), answer: q[1], speak: { text: p.text, lang: c.code }, explain: p.trans };
      }
    },

    /* ---- Kannada only ---- */
    ottu: c.ottu && {
      title: 'ಒತ್ತಕ್ಷರ · joined letters', icon: '🔗', gen: (() => {
        const O = c.ottu, cl = [...new Set(O.map(o => o[4]))];
        return mix(
          () => {
            const o = pick(O);
            return { prompt: `${o[0]}\nWhich joined letter is in this word?`, promptHtml: EM(o[3]), options: [o[4], ...distract(o[4], cl, 3)], answer: o[4], optClass: 'bigopt', speak: { text: o[0], lang: c.code }, explain: `${o[0]} (${o[1]}, ${o[2]}) has ${o[4]}` };
          },
          () => {
            const x = pick(cl);
            return { prompt: `${x[0]}\u0CCD + ${x.slice(2)} = ?`, big: true, options: [x, ...distract(x, cl, 3)], answer: x, optClass: 'bigopt', explain: `${x[0]}\u0CCD + ${x.slice(2)} = ${x}. The second letter sits below as an ottu.` };
          },
          () => {
            const o = pick(O);
            return { prompt: 'Which word is this?', promptHtml: EM(o[3]), options: [o[0], ...distract(o[0], O.map(z => z[0]), 3)], answer: o[0], optClass: 'bigopt', explain: `${o[0]} (${o[1]}) = ${o[2]}` };
          });
      })()
    },
    verbs: c.verbs && {
      title: 'ಕ್ರಿಯಾಪದ · action words', icon: '🏃', gen: mix(
        () => {
          const v = pick(c.verbs);
          return { prompt: 'What is she doing? Pick the action word.', promptHtml: EM(v[3]), options: [v[0], ...distract(v[0], c.verbs.map(x => x[0]), 3)], answer: v[0], optClass: 'bigopt', explain: `${v[0]} (${v[1]}) = ${v[2]}` };
        },
        () => {
          const v = pick(c.verbs);
          return { prompt: v[0], big: true, speak: { text: v[0], lang: c.code }, options: [v[2], ...distract(v[2], c.verbs.map(x => x[2]), 3)], answer: v[2], explain: `${v[0]} (${v[1]}) = ${v[2]}` };
        })
    },
    days: c.festivals && {
      title: 'Days, months & festivals', icon: '📅', gen: mix(
        () => {
          const i = ri(0, 6), ans = c.days[(i + 1) % 7][0];
          return { prompt: `Which day comes after ${c.days[i][0]}?`, options: [ans, ...distract(ans, c.days.map(d => d[0]).filter(d => d !== c.days[i][0]), 3)], answer: ans, explain: `${c.days[i][0]} (${c.days[i][2]}) → ${ans} (${c.days[(i + 1) % 7][2]})` };
        },
        () => {
          const d = pick(c.days);
          return { prompt: d[0], big: true, speak: { text: d[0], lang: c.code }, options: [d[2], ...distract(d[2], c.days.map(x => x[2]), 3)], answer: d[2], explain: `${d[0]} (${d[1]}) = ${d[2]}` };
        },
        () => {
          const i = ri(0, 11), ans = c.months[(i + 1) % 12][0];
          return { prompt: `Which month comes after ${c.months[i][0]}?`, options: [ans, ...distract(ans, c.months.map(m => m[0]).filter(m => m !== c.months[i][0]), 3)], answer: ans, explain: `${c.months[i][0]} → ${ans}. The year starts with ${c.months[0][0]} at Yugaadi.` };
        },
        () => {
          const f = pick(c.festivals);
          return { prompt: `${f[2]}\nWhich festival is this?`, promptHtml: EM(f[3]), options: [f[0], ...distract(f[0], c.festivals.map(x => x[0]), 3)], answer: f[0], explain: `${f[0]} (${f[1]})` };
        },
        () => {
          const t = pick(c.timeWords);
          return { prompt: t[0], big: true, speak: { text: t[0], lang: c.code }, options: [t[2], ...distract(t[2], c.timeWords.map(x => x[2]), 3)], answer: t[2], explain: `${t[0]} (${t[1]}) = ${t[2]}` };
        })
    },

    /* ---- Hindi only ---- */
    bindu: c.anusvara && {
      title: 'ं and ँ', icon: '🌙', gen: (() => {
        const AN = `${DOT}ं अनुस्वार`, CH = `${DOT}ँ चंद्रबिंदु`;
        return mix(
          () => {
            const isC = Math.random() < .5, w = pick(isC ? c.chandrabindu : c.anusvara);
            return { prompt: `${w[0].replace(isC ? 'ँ' : 'ं', '_')}\nWhich sign goes in the gap?`, options: [AN, CH], answer: isC ? CH : AN, speak: { text: w[0], lang: c.code }, explain: `${w[0]} (${w[1]}) = ${w[2]}` };
          },
          () => {
            const w = pick(c.chandrabindu);
            return { prompt: `Which word has ँ (chandrabindu)? It means “${w[2]}”.`, options: [w[0], ...shuffle(c.anusvara).slice(0, 3).map(x => x[0])], answer: w[0], explain: `${w[0]} (${w[1]})` };
          },
          () => {
            const w = pick(c.anusvara);
            return { prompt: `Which word has ं (bindu)? It means “${w[2]}”.`, options: [w[0], ...shuffle(c.chandrabindu).slice(0, 3).map(x => x[0])], answer: w[0], explain: `${w[0]} (${w[1]})` };
          });
      })()
    },
    joined: c.joined && {
      title: 'संयुक्त अक्षर · joined letters', icon: '🔗', gen: (() => {
        const J = c.joined, cl = [...new Set(J.map(j => j[3]))];
        const RL = { below: 'Slanting stroke below (प्र)', tr: 'Small ^ below (ट्र)', reph: 'Hook on top, रेफ (र्म)' };
        return mix(
          () => {
            const j = pick(J);
            return { prompt: `${j[0]}\nWhich joined letter is in this word?`, options: [j[3], ...distract(j[3], cl, 3)], answer: j[3], optClass: 'bigopt', speak: { text: j[0], lang: c.code }, explain: `${j[0]} (${j[1]}, ${j[2]}): ${j[4]} + ${j[5]} = ${j[3]}` };
          },
          () => {
            const j = pick(J);
            return { prompt: `${j[4]} + ${j[5]} = ?`, big: true, options: [j[3], ...distract(j[3], cl, 3)], answer: j[3], optClass: 'bigopt', explain: `The half letter ${j[4]} loses its standing line and joins ${j[5]}: ${j[3]}, as in ${j[0]}.` };
          },
          () => {
            const r = pick(c.rForms);
            return { prompt: `${r[0]}\nHow is र written in this word?`, options: Object.values(RL), answer: RL[r[3]], speak: { text: r[0], lang: c.code }, explain: `${r[0]} (${r[1]}, ${r[2]})` };
          });
      })()
    },
    synonym: c.synonyms && {
      title: 'पर्यायवाची · same meaning', icon: '🟰', gen: () => {
        const s = pick(c.synonyms), flip = Math.random() < .5, a = flip ? s[1] : s[0], b = flip ? s[0] : s[1];
        return { prompt: `Same meaning as ${a}?`, big: true, options: [b, ...distract(b, c.synonyms.map(x => flip ? x[0] : x[1]), 3)], answer: b, explain: `${s[0]} = ${s[1]} (${s[2]})` };
      }
    },
    parts: c.parts && {
      title: 'शब्द-भेद · kinds of words', icon: '🏷️', gen: () => {
        const p = pick(c.parts);
        return { prompt: 'What kind of word is highlighted?', promptHtml: `<div class="psent">${p[0].replace(/\[(.+?)\]/, '<mark>$1</mark>')}</div>`, options: Object.values(c.partNames), answer: c.partNames[p[1]], speak: { text: p[0].replace(/[[\]]/g, ''), lang: c.code } };
      }
    },
    gender: {
      title: c.key === 'kn' ? 'ಲಿಂಗ · he, she, it' : 'लिंग · masculine & feminine', icon: '⚧', gen: c.key === 'kn' ? (() => {
        const L = { m: 'ಅವನು (he)', f: 'ಅವಳು (she)', n: 'ಅದು (it)' }, fem = c.genderPairs.map(p => p[1]), mas = c.genderPairs.map(p => p[0]);
        return mix(
          () => {
            const g = pick(c.genderWords);
            return { prompt: `${g[0]}  (${g[1]})\nHe, she or it?`, options: Object.values(L), answer: L[g[2]], speak: { text: g[0], lang: c.code }, explain: c.genderNote };
          },
          () => {
            const p = pick(c.genderPairs);
            return { prompt: `${p[0]} → ಸ್ತ್ರೀಲಿಂಗ (feminine)?`, big: true, options: [p[1], ...distract(p[1], fem, 3)], answer: p[1], explain: `${p[0]} → ${p[1]} (${p[2]})` };
          },
          () => {
            const p = pick(c.genderPairs);
            return { prompt: `${p[1]} → ಪುಲ್ಲಿಂಗ (masculine)?`, big: true, options: [p[0], ...distract(p[0], mas, 3)], answer: p[0], explain: `${p[0]} → ${p[1]} (${p[2]})` };
          });
      })() : (() => {
        const M = 'पुल्लिंग (masculine)', F = 'स्त्रीलिंग (feminine)', fem = c.genderPairs.map(p => p[1]), mas = c.genderPairs.map(p => p[0]);
        const words = [...c.genderThings, ...c.genderPairs.flatMap(p => [[p[0], 'm'], [p[1], 'f']])];
        return mix(
          () => {
            const g = pick(words);
            return { prompt: `${g[0]}\nपुल्लिंग or स्त्रीलिंग?`, options: [M, F], answer: g[1] === 'm' ? M : F, speak: { text: g[0], lang: c.code }, explain: c.genderNote };
          },
          () => {
            const p = pick(c.genderPairs);
            return { prompt: `${p[0]} → स्त्रीलिंग?`, big: true, options: [p[1], ...distract(p[1], fem, 3)], answer: p[1], explain: `${p[0]} → ${p[1]}` };
          },
          () => {
            const p = pick(c.genderPairs);
            return { prompt: `${p[1]} → पुल्लिंग?`, big: true, options: [p[0], ...distract(p[0], mas, 3)], answer: p[0], explain: `${p[0]} → ${p[1]}` };
          });
      })()
    }
  });

  /* ---------- stations: [quiz, page, title, short, local name, description] ---------- */
  const STATIONS = {
    kn: [
      ['listen', 'alphabet', 'Hear the letters', 'Letters', 'ವರ್ಣಮಾಲೆ', '13 ಸ್ವರಗಳು and 34 ವ್ಯಂಜನಗಳು: tap, hear, trace'],
      ['start', 'alphabet', 'First sounds', 'Sounds', 'ಮೊದಲ ಅಕ್ಷರ', 'ಆ for ಆನೆ, ಕ for ಕಮಲ: match pictures to letters'],
      ['matra', 'matra', 'Kagunita', 'Kagunita', 'ಕಾಗುಣಿತ', 'ಕ ಕಾ ಕಿ ಕೀ ಕು ಕೂ… every consonant with every sign'],
      ['ottu', 'ottu', 'Joined letters', 'Ottu', 'ಒತ್ತಕ್ಷರ', 'ಹಕ್ಕಿ, ಅಜ್ಜ, ಚಂದ್ರ: the second letter sits below'],
      ['picword', 'words', 'Picture words', 'Words', 'ಪದಗಳು', 'Family, home, vegetables, animals, school, vehicles'],
      ['verbs', 'verbs', 'Action words', 'Actions', 'ಕ್ರಿಯಾಪದ', 'ಓದು, ಬರೆ, ಆಡು, ಹಾಡು: words that do things'],
      ['digits', 'numbers', 'Numbers 1–50', '1–50', 'ಸಂಖ್ಯೆಗಳು', 'Kannada numerals ೧ ೨ ೩ and number names up to ಐವತ್ತು'],
      ['opposite', 'grammar', 'Opposites', 'Opposites', 'ವಿರುದ್ಧ ಪದ', 'ದೊಡ್ಡ ↔ ಚಿಕ್ಕ, ಹಗಲು ↔ ರಾತ್ರಿ'],
      ['plural', 'grammar', 'One → many', 'Plurals', 'ಏಕವಚನ, ಬಹುವಚನ', 'ಮರ → ಮರಗಳು, ಹುಡುಗ → ಹುಡುಗರು'],
      ['gender', 'grammar', 'He, she, it', 'Gender', 'ಲಿಂಗ', 'ಅವನು, ಅವಳು, ಅದು: three genders in Kannada'],
      ['days', 'days', 'Days & festivals', 'Days', 'ವಾರ, ತಿಂಗಳು', 'Days, months, ನಿನ್ನೆ-ಇಂದು-ನಾಳೆ, Karnataka festivals'],
      ['sentence', 'sentences', 'Sentences', 'Sentences', 'ವಾಕ್ಯಗಳು', 'Fill the gap, read and say everyday sentences'],
      ['read', 'read', 'Read a story', 'Reading', 'ಓದಿ ಉತ್ತರಿಸಿ', 'Short passages with questions to answer']
    ],
    hi: [
      ['listen', 'alphabet', 'Hear the letters', 'Letters', 'वर्णमाला', '11 स्वर and 33 व्यंजन + क्ष त्र ज्ञ श्र'],
      ['start', 'alphabet', 'First sounds', 'Sounds', 'पहला अक्षर', 'क से कबूतर, ख से खरगोश'],
      ['matra', 'matra', 'Matras', 'Matras', 'मात्राएँ', 'का कि की कु कू के कै को कौ'],
      ['bindu', 'bindu', 'Bindu & chandrabindu', 'Bindu', 'ं और ँ', 'अंगूर has a bindu, चाँद has a chandrabindu'],
      ['joined', 'joined', 'Joined letters', 'Joined', 'संयुक्त अक्षर', 'बच्चा, बस्ता, and the three ways to write र'],
      ['picword', 'words', 'Picture words', 'Words', 'शब्द', 'Kitchen, clothes, weather, birds, helpers and more'],
      ['synonym', 'grammar', 'Same-meaning words', 'Synonyms', 'पर्यायवाची', 'पानी = जल, सूरज = सूर्य'],
      ['digits', 'numbers', 'Numbers 1–50', '1–50', 'गिनती', 'Hindi numerals १ २ ३ and एक to पचास'],
      ['opposite', 'grammar', 'Opposites', 'Opposites', 'विलोम शब्द', 'आना ↔ जाना, सच ↔ झूठ'],
      ['plural', 'grammar', 'One → many', 'Plurals', 'वचन', 'लड़का → लड़के, किताब → किताबें'],
      ['gender', 'grammar', 'Masculine & feminine', 'Gender', 'लिंग', 'शेर → शेरनी, and is किताब masculine or feminine?'],
      ['parts', 'grammar', 'Kinds of words', 'Word kinds', 'शब्द-भेद', 'संज्ञा, सर्वनाम, क्रिया, विशेषण'],
      ['sentence', 'sentences', 'Sentences', 'Sentences', 'वाक्य', 'रहा, रही or रहे? Fill the gap correctly'],
      ['read', 'read', 'Unseen passage', 'Reading', 'अपठित गद्यांश', 'Read a short passage and answer questions']
    ]
  };
  const PAGES = {
    kn: [['alphabet', '🔤 Alphabet'], ['matra', '🧩 Kagunita'], ['ottu', '🔗 Ottu'], ['words', '🖼️ Words'], ['verbs', '🏃 Actions'], ['numbers', '🔢 1–50'], ['grammar', '✏️ Grammar'], ['days', '📅 Days'], ['sentences', '💬 Sentences'], ['read', '📜 Reading'], ['quiz', '🎯 All quizzes']],
    hi: [['alphabet', '🔤 Alphabet'], ['matra', '🧩 Matras'], ['bindu', '🌙 ं ँ'], ['joined', '🔗 Joined'], ['words', '🖼️ Words'], ['numbers', '🔢 1–50'], ['grammar', '✏️ Grammar'], ['sentences', '💬 Sentences'], ['read', '📜 Reading'], ['quiz', '🎯 All quizzes']]
  };
  const gens = c => { const all = ALL(c), g = {}; STATIONS[c.key].forEach(s => { if (all[s[0]]) g[s[0]] = all[s[0]]; }); if (c.key === 'hi' && A.hi4) Object.assign(g, A.hi4.gens(c)); if (c.key === 'kn' && A.kn4) Object.assign(g, A.kn4.gens(c)); return g; };
  /* the quizzes that belong to the grade currently chosen on this line */
  const gradeGens = c => Object.fromEntries(Object.entries(gens(c)).filter(([k]) => !['hi', 'kn'].includes(c.key) || k.startsWith('c4') === (A.grade(c.key) === 4)));

  A.langStations = (k, g = A.grade(k)) => k === 'hi' && g === 4 && A.hi4 ? A.hi4.stations() : k === 'kn' && g === 4 && A.kn4 ? A.kn4.stations() : STATIONS[k].map(([q, page, title, short, local, desc]) => ({ key: `${k}-${q}`, quiz: q, page, title, short, local, desc, href: `#/${k}/${page}` }));

  const practiceBar = (c, qs) => {
    const G = gens(c), list = qs.filter(q => G[q]);
    return h('section', { class: 'panel practice wide' }, h('h3', {}, '🎯 Practise this station'),
      h('p', { class: 'sub' }, '10 questions each. Score 8 or more to light the station on the map.'),
      h('div', { class: 'qlinks' }, list.map(q => h('a', { class: 'qlink', href: `#/${c.key}/quiz/${q}` },
        h('span', { 'aria-hidden': 'true' }, G[q].icon), h('b', {}, G[q].title), A.stopBadge(`${c.key}-${q}`)))),
      A.resetBtn(list.map(q => `${c.key}-${q}`), list.length === 1 ? G[list[0]].title : 'this station'));
  };
  const card = (c, say, ...kids) => h('button', { class: 'vcard', onclick: () => spk(c, say) }, ...kids);
  const panel = (title, ...kids) => h('div', { class: 'panel' }, h('h3', {}, title), ...kids);

  /* ---------- pages ---------- */
  const hub = (root, c) => {
    const st = A.langStations(c.key), ids = st.map(s => s.key);
    const next = st.find(s => A.status(s.key) !== 'done') || st[st.length - 1];
    const code = c.key === 'kn' ? 'ಕ' : 'क', g4 = A.grade(c.key) === 4;
    const intro = c.key === 'kn'
      ? g4 ? `${c.greeting} Class 4 Kannada practice: word kinds, tenses, word endings, vocabulary, spelling, numbers to 100, reading, and paragraph writing. Follow her Bengaluru school’s textbook for its exact order.`
        : `${c.greeting} Kannada beginner track: build from sounds and kagunita to ottu, grammar and short stories. Keep it as a foundation or revision alongside the Class 4 track.`
      : g4 ? `${c.greeting}  Class 4 Hindi: संज्ञा, सर्वनाम, विशेषण and काल in depth, मुहावरे, one word for many, spelling, punctuation, numbers to 100 and longer unseen passages.`
        : `${c.greeting}  Hindi is the ICSE second language, so this line follows the Class 3 book: matras, bindu, joined letters, grammar (वचन, लिंग, शब्द-भेद) and unseen passages.`;
    root.append(
      A.lineHead(c.key, code, `${c.eng} line`, c.name, intro, ids),
      ['hi', 'kn'].includes(c.key) ? A.gradeSwitch(c.key, g4 ? 'Class 4 is the next step for Bengaluru. Keep the beginner lessons available for revision.' : 'Use the beginner track for foundations; switch to Class 4 when she is ready or when the school book matches.') : null,
      h('div', { class: 'split' },
        h('ol', { class: 'strip' }, st.map(s => h('li', { class: 'stop ' + A.status(s.key) + (s === next ? ' here' : '') },
          h('a', { href: s.href },
            h('span', { class: 'dot', 'aria-hidden': 'true' }),
            h('span', { class: 'sname' }, h('b', {}, s.title, h('span', { class: 'local' }, s.local)), h('small', {}, s.desc)),
            s === next ? h('span', { class: 'herechip' }, 'You are here') : null,
            A.stopBadge(s.key))))),
        h('aside', { class: 'side' },
          h('div', { class: 'panel nextcard' }, h('small', {}, 'Next stop'), h('h2', {}, next.title, h('span', { class: 'local' }, next.local)), h('p', {}, next.desc),
            h('div', { class: 'row' }, h('a', { class: 'btn', href: next.href }, 'Learn →'), h('a', { class: 'btn alt', href: `#/${c.key}/quiz/${next.quiz}` }, 'Quiz'))),
          h('div', { class: 'panel' }, h('h3', {}, '🎮 Games'),
            h('a', { class: 'gamelink', href: `#/${c.key}/match` }, h('span', {}, '🃏'), h('b', {}, 'Memory match'), h('small', {}, 'Find the word that goes with each picture')),
            h('a', { class: 'gamelink', href: `#/${c.key}/build` }, h('span', {}, '🧱'), h('b', {}, 'Word builder'), h('small', {}, 'Put the letter tiles in the right order'))),
          h('div', { class: 'panel' }, h('h3', {}, '📚 All pages'),
            h('div', { class: 'pagelinks' }, g4 ? [...(c.key === 'hi' ? A.hi4.topics() : A.kn4.topics()).map(([id, t]) => h('a', { href: `#/${c.key}/c4/${id}` }, t)), h('a', { href: `#/${c.key}/quiz` }, '🎯 All quizzes')] : PAGES[c.key].map(([id, t]) => h('a', { href: `#/${c.key}/${id}` }, t)))),
          h('p', { class: 'note' }, `🔊 No ${c.eng} voice? Microsoft Edge has natural ${c.eng} voices. Or add the language in Windows Settings → Time & language → Speech.`))));
  };

  const letterDialog = (c, l) => {
    const info = c.letterWords[l];
    A.dialog(h('div', { class: 'ldlg' },
      h('button', { class: 'huge', 'aria-label': `Hear ${l}`, onclick: () => spk(c, l) }, l),
      info ? h('button', { class: 'lword', onclick: () => spk(c, info[0]) }, h('span', { class: 'em' }, info[3]), h('b', {}, info[0]), h('small', {}, `${info[1]} · ${info[2]}`))
        : h('p', { class: 'sub' }, 'No common word starts with this letter. You will meet it inside words.'),
      h('h4', {}, '✍️ Trace it with your finger or the mouse'), A.tracePad(l, l.length > 1 ? 130 : 200)));
  };

  const alphabet = (root, c) => {
    const grid = ls => h('div', { class: 'letters' }, ls.map(l => h('button', { class: 'letter', onclick: () => { spk(c, l); letterDialog(c, l); } }, l)));
    root.append(back(c), h('h1', {}, `🔤 ${c.eng} alphabet`), h('p', { class: 'sub' }, 'Tap a letter: hear it, see its picture word, and trace it.'),
      h('div', { class: 'panel' }, h('h3', {}, c.swarasTitle), grid(c.swaras), h('p', {}, h('b', {}, c.key === 'kn' ? 'ಯೋಗವಾಹಗಳು:' : 'अनुस्वार / विसर्ग:')), grid(c.yoga)),
      h('div', { class: 'panel' }, h('h3', {}, c.key === 'kn' ? 'ವ್ಯಂಜನಗಳು (Consonants)' : 'व्यंजन (Consonants)'),
        c.vargas.map(v => h('div', {}, h('h4', {}, v.title), grid(v.letters)))), practiceBar(c, ['listen', 'start']));
  };

  const matra = (root, c) => {
    let cons = c.key === 'kn' ? 'ಕ' : 'क';
    const out = h('div');
    const choices = c.vargas.slice(0, 6).flatMap(v => v.letters).filter(x => !c.noMatra.includes(x));
    const paint = () => {
      out.replaceChildren(
        h('div', { class: 'letters' }, choices.map(x => h('button', { class: 'letter' + (x === cons ? ' sel' : ''), onclick: () => { cons = x; paint(); } }, x))),
        h('div', { class: 'combos' }, [cons, ...c.signs.map(([s]) => cons + s)].map((t, i) => h('button', { class: 'combo', onclick: () => spk(c, t) }, h('b', {}, t), h('small', {}, i ? `${DOT}${c.signs[i - 1][0]}  ${c.signs[i - 1][1]}` : 'a')))));
    };
    paint();
    root.append(back(c), h('h1', {}, c.key === 'kn' ? '🧩 ಕಾಗುಣಿತ (Kagunita)' : '🧩 मात्राएँ (Matras)'),
      h('p', { class: 'sub' }, c.key === 'kn' ? 'Every consonant joins with every vowel sign. Say the row aloud: ಕ ಕಾ ಕಿ ಕೀ ಕು ಕೂ ಕೃ ಕೆ ಕೇ ಕೈ ಕೊ ಕೋ ಕೌ ಕಂ ಕಃ' : 'A consonant + a matra makes a new sound. Say the barakhadi aloud: क का कि की कु कू कृ के कै को कौ कं कः'),
      h('div', { class: 'panel' }, h('h3', {}, 'The signs'), h('div', { class: 'signs' }, c.signs.map(([s, n]) => h('span', {}, `${DOT}${s} `, h('small', {}, n))))),
      h('div', { class: 'panel' }, h('h3', {}, 'Pick a consonant'), out), practiceBar(c, ['matra']));
  };

  const words = (root, c) => {
    let cat = Object.keys(c.vocab)[0];
    const out = h('div');
    const paint = () => {
      const v = c.vocab[cat];
      out.replaceChildren(h('div', { class: 'tabs' }, Object.entries(c.vocab).map(([k, x]) => h('button', { class: k === cat ? 'on' : '', onclick: () => { cat = k; paint(); } }, `${x.icon} ${x.title}`))),
        h('div', { class: 'vocab' }, v.items.map(([w, r, e, em]) => card(c, w, em ? h('div', { class: 'e' }, em) : null, h('div', { class: 'w' }, w), h('div', { class: 'r' }, r), h('div', { class: 'n' }, e)))));
    };
    paint();
    root.append(back(c), h('h1', {}, '🖼️ Words'), h('p', { class: 'sub' }, 'Tap a card to hear the word. Say it back, then write it in your notebook!'), h('div', { class: 'panel' }, out), practiceBar(c, ['picword']));
  };

  const numbers = (root, c) => {
    const pattern = c.key === 'kn'
      ? 'Pattern: 21 = ಇಪ್ಪತ್ತೊಂದು (ippattondu), 31 = ಮೂವತ್ತೊಂದು, 41 = ನಲವತ್ತೊಂದು. Learn 11–19 by heart, then the tens ಇಪ್ಪತ್ತು, ಮೂವತ್ತು, ನಲವತ್ತು, ಐವತ್ತು.'
      : 'Hindi numbers 11–50 each have their own name, so learn them ten at a time. Say them aloud while skipping or climbing stairs!';
    root.append(back(c), h('h1', {}, `🔢 ${c.eng} numbers 1–50`),
      panel(`${c.eng} numerals`, h('div', { class: 'vocab' }, c.digits.map(([d, w, r, n]) => card(c, w, h('div', { class: 'e digit' }, d), h('div', { class: 'w' }, w), h('div', { class: 'r' }, r), h('div', { class: 'n' }, n))))),
      panel('11 to 50', h('p', { class: 'note' }, pattern),
        h('div', { class: 'vocab' }, c.numWords.slice(11).map(([w, r], i) => card(c, w, h('div', { class: 'e digit' }, native(c, i + 11)), h('div', { class: 'w' }, w), h('div', { class: 'r' }, r), h('div', { class: 'n' }, String(i + 11)))))),
      practiceBar(c, ['digits']));
  };

  const sentences = (root, c) => root.append(back(c), h('h1', {}, c.key === 'kn' ? '💬 ವಾಕ್ಯಗಳು · Sentences' : '💬 वाक्य · Sentences'), h('p', { class: 'sub' }, 'Tap a sentence to hear it. Read it aloud 3 times!'),
    c.sentences.map(([t, r, e]) => h('div', { class: 'sent', onclick: () => spk(c, t) }, h('div', { class: 'w' }, t), h('div', { class: 'r' }, r), h('div', {}, e))),
    h('div', { class: 'panel' }, h('h3', {}, `✍️ Write your name: ${c.myName}`), A.tracePad(c.myName, c.myName.length > 4 ? 90 : 120)), practiceBar(c, ['sentence']));

  const oppPanel = c => panel('↔️ Opposites', h('div', { class: 'vocab' }, c.opposites.map(o => card(c, `${o[0]}. ${o[2]}`, h('div', { class: 'w' }, `${o[0]} ↔ ${o[2]}`), h('div', { class: 'r' }, `${o[1]} ↔ ${o[3]}`), h('div', { class: 'n' }, o[4])))));
  const plPanel = c => panel('👥 One → many', h('p', { class: 'note' }, c.pluralNote), h('div', { class: 'vocab' }, c.plurals.map(p => card(c, `${p[0]}. ${p[1]}`, h('div', { class: 'w' }, `${p[0]} → ${p[1]}`)))));
  const grammar = (root, c) => {
    if (c.key === 'kn') {
      const G = { m: 'ಪುಲ್ಲಿಂಗ · ಅವನು', f: 'ಸ್ತ್ರೀಲಿಂಗ · ಅವಳು', n: 'ನಪುಂಸಕಲಿಂಗ · ಅದು' };
      root.append(back(c), h('h1', {}, '✏️ ವ್ಯಾಕರಣ · Grammar'), oppPanel(c), plPanel(c),
        panel('⚧ ಲಿಂಗ · He, she, it', h('p', { class: 'note' }, c.genderNote),
          ['m', 'f', 'n'].map(g => h('div', {}, h('h4', {}, G[g]), h('div', { class: 'vocab' }, c.genderWords.filter(x => x[2] === g).map(x => card(c, x[0], h('div', { class: 'w' }, x[0]), h('div', { class: 'n' }, x[1])))))),
          h('h4', {}, 'Pairs'), h('div', { class: 'vocab' }, c.genderPairs.map(p => card(c, `${p[0]}. ${p[1]}`, h('div', { class: 'w' }, `${p[0]} → ${p[1]}`), h('div', { class: 'n' }, p[2]))))),
        practiceBar(c, ['opposite', 'plural', 'gender']));
    } else {
      const ex = k => c.parts.filter(p => p[1] === k).map(p => h('li', { html: p[0].replace(/\[(.+?)\]/, '<mark>$1</mark>') }));
      root.append(back(c), h('h1', {}, '✏️ व्याकरण · Grammar'),
        panel('🟰 पर्यायवाची · Same meaning', h('div', { class: 'vocab' }, c.synonyms.map(s => card(c, `${s[0]}. ${s[1]}`, h('div', { class: 'w' }, `${s[0]} = ${s[1]}`), h('div', { class: 'n' }, s[2]))))),
        oppPanel(c), plPanel(c),
        panel('⚧ लिंग · Masculine & feminine', h('p', { class: 'note' }, c.genderNote),
          h('div', { class: 'vocab' }, c.genderPairs.map(p => card(c, `${p[0]}. ${p[1]}`, h('div', { class: 'w' }, `${p[0]} → ${p[1]}`)))),
          h('h4', {}, 'Things have a gender too'),
          h('div', { class: 'vocab' }, c.genderThings.map(t => card(c, t[0], h('div', { class: 'w' }, t[0]), h('div', { class: 'n' }, t[1] === 'm' ? 'पुल्लिंग · अच्छा' : 'स्त्रीलिंग · अच्छी'))))),
        panel('🏷️ शब्द-भेद · Kinds of words', h('p', { class: 'note' }, 'संज्ञा names a person, place or thing. सर्वनाम is used instead of a name (मैं, तुम, वह). क्रिया tells what someone does. विशेषण describes a noun (मीठा, लाल, दो).'),
          h('div', { class: 'cols2' }, Object.entries(c.partNames).map(([k, n]) => h('div', {}, h('h4', {}, n), h('ul', { class: 'psent' }, ex(k)))))),
        practiceBar(c, ['synonym', 'opposite', 'plural', 'gender', 'parts']));
    }
  };

  const ottu = (root, c) => root.append(back(c), h('h1', {}, '🔗 ಒತ್ತಕ್ಷರ · Joined letters'),
    h('p', { class: 'sub' }, 'When two consonants come together with no vowel between them, the second one is written small below the first. That small form is the ottu.'),
    panel('How it joins', h('div', { class: 'vocab' }, c.ottu.map(o => card(c, o[0], h('div', { class: 'e' }, o[3]), h('div', { class: 'w' }, o[0]), h('div', { class: 'r' }, `${o[4][0]}\u0CCD + ${o[4].slice(2)} = ${o[4]}`), h('div', { class: 'n' }, `${o[1]} · ${o[2]}`))))),
    h('p', { class: 'note' }, 'Double letters (ಕ್ಕ, ತ್ತ, ಲ್ಲ) are the most common. Ask her to clap twice for the double sound: ಹ-ಕ್ಕಿ.'),
    practiceBar(c, ['ottu']));

  const verbs = (root, c) => root.append(back(c), h('h1', {}, '🏃 ಕ್ರಿಯಾಪದ · Action words'),
    h('p', { class: 'sub' }, 'Act out each word while saying it: ಓಡು and she runs on the spot!'),
    panel('Actions', h('div', { class: 'vocab' }, c.verbs.map(v => card(c, v[0], h('div', { class: 'e' }, v[3]), h('div', { class: 'w' }, v[0]), h('div', { class: 'r' }, v[1]), h('div', { class: 'n' }, v[2]))))),
    h('p', { class: 'note' }, 'To say “I do it”: words ending in ು add ತ್ತೇನೆ (ಓದು → ಓದುತ್ತೇನೆ, I read). Words ending in ಿ or ೆ add ಯುತ್ತೇನೆ (ಕುಡಿ → ಕುಡಿಯುತ್ತೇನೆ, I drink; ಬರೆ → ಬರೆಯುತ್ತೇನೆ, I write).'),
    practiceBar(c, ['verbs']));

  const days = (root, c) => root.append(back(c), h('h1', {}, '📅 ವಾರ, ತಿಂಗಳು, ಹಬ್ಬ'),
    panel('ವಾರಗಳು · Days of the week', h('div', { class: 'vocab' }, c.days.map(d => card(c, d[0], h('div', { class: 'w' }, d[0]), h('div', { class: 'r' }, d[1]), h('div', { class: 'n' }, d[2]))))),
    panel('ಸಮಯ · Time words', h('div', { class: 'vocab' }, c.timeWords.map(d => card(c, d[0], h('div', { class: 'w' }, d[0]), h('div', { class: 'r' }, d[1]), h('div', { class: 'n' }, d[2]))))),
    panel('ತಿಂಗಳುಗಳು · Kannada months', h('p', { class: 'note' }, 'The Kannada year starts at Yugaadi (March/April) with ಚೈತ್ರ. School uses the English months too, so learn both.'),
      h('div', { class: 'vocab' }, c.months.map((m, i) => card(c, m[0], h('div', { class: 'e digit' }, native(c, i + 1)), h('div', { class: 'w' }, m[0]), h('div', { class: 'r' }, m[1]))))),
    panel('ಹಬ್ಬಗಳು · Festivals', h('div', { class: 'vocab' }, c.festivals.map(f => card(c, f[0], h('div', { class: 'e' }, f[3]), h('div', { class: 'w' }, f[0]), h('div', { class: 'n' }, f[2]))))),
    practiceBar(c, ['days']));

  const read = (root, c) => {
    let i = 0;
    const out = h('div');
    const paint = () => {
      const p = c.passages[i];
      out.replaceChildren(
        h('div', { class: 'tabs' }, c.passages.map((x, k) => h('button', { class: k === i ? 'on' : '', onclick: () => { i = k; paint(); } }, `${x.title} · ${x.en}`))),
        h('div', { class: 'passage', role: 'button', tabindex: '0', onclick: () => spk(c, p.text) }, h('b', {}, p.title), p.text),
        h('details', {}, h('summary', {}, 'Show English (for the parent)'), h('p', {}, p.trans)),
        h('h4', {}, 'Ask her (answer aloud, then try the quiz):'),
        h('ol', {}, p.qs.map(q => h('li', {}, q[0]))));
    };
    paint();
    root.append(back(c), h('h1', {}, c.key === 'kn' ? '📜 ಓದಿ ಉತ್ತರಿಸಿ · Read and answer' : '📜 अपठित गद्यांश · Unseen passage'),
      h('p', { class: 'sub' }, 'She reads the passage aloud first (tap it to hear it read). Then answer the questions together.'),
      h('div', { class: 'panel' }, out), practiceBar(c, ['read']));
  };

  const bindu = (root, c) => root.append(back(c), h('h1', {}, '🌙 अनुस्वार ं और चंद्रबिंदु ँ'),
    panel(`${DOT}ं  अनुस्वार (bindu): a short n / m sound`, h('div', { class: 'vocab' }, c.anusvara.map(w => card(c, w[0], h('div', { class: 'w' }, w[0]), h('div', { class: 'r' }, w[1]), h('div', { class: 'n' }, w[2]))))),
    panel(`${DOT}ँ  चंद्रबिंदु: the sound goes through the nose`, h('div', { class: 'vocab' }, c.chandrabindu.map(w => card(c, w[0], h('div', { class: 'w' }, w[0]), h('div', { class: 'r' }, w[1]), h('div', { class: 'n' }, w[2]))))),
    h('p', { class: 'note' }, 'Rule of thumb: if a matra already sits above the line (ि ी े ै ो ौ), write only the dot even for a nose sound: मैं, नहीं, गेंद.'),
    practiceBar(c, ['bindu']));

  const joined = (root, c) => {
    const RG = { below: 'Slanting stroke below: प्र, ग्र, क्र', tr: 'Small ^ below ट and ड: ट्र, ड्र', reph: 'रेफ: a hook on top when र comes first: र्म, र्स' };
    root.append(back(c), h('h1', {}, '🔗 संयुक्त अक्षर · Joined letters'),
      h('p', { class: 'sub' }, 'A half letter loses its standing line ( । ) and joins the next letter: च् + च = च्च.'),
      panel('Half letter + full letter', h('div', { class: 'vocab' }, c.joined.map(j => card(c, j[0], h('div', { class: 'w' }, j[0]), h('div', { class: 'r' }, `${j[4]} + ${j[5]} = ${j[3]}`), h('div', { class: 'n' }, `${j[1]} · ${j[2]}`))))),
      panel('र is written three ways', Object.entries(RG).map(([k, t]) => h('div', {}, h('h4', {}, t),
        h('div', { class: 'vocab' }, c.rForms.filter(r => r[3] === k).map(r => card(c, r[0], h('div', { class: 'w' }, r[0]), h('div', { class: 'r' }, r[1]), h('div', { class: 'n' }, r[2]))))))),
      practiceBar(c, ['joined']));
  };

  const quiz = (root, c, p) => {
    const G = gens(c);
    if (p[0] && G[p[0]]) {
      const g = G[p[0]], st = STATIONS[c.key].find(s => s[0] === p[0]);
      return A.runQuiz(root, { title: `${g.icon} ${g.title}`, key: `${c.key}-${p[0]}`, gen: g.gen, onExit: () => { location.hash = p[0].startsWith('c4') ? `#/${c.key}/c4/${p[0].slice(c.key === 'kn' ? 4 : 2)}` : `#/${c.key}/${st ? st[1] : 'quiz'}`; } });
    }
    root.append(back(c, 'All quizzes'), h('h1', {}, '🎯 All quizzes'), h('p', { class: 'sub' }, 'Each quiz has 10 questions. Score 8 or more to master it and light its station.'),
      h('div', { class: 'qlinks big' }, Object.entries(gradeGens(c)).map(([k, g]) => h('a', { class: 'qlink', href: `#/${c.key}/quiz/${k}` }, h('span', { 'aria-hidden': 'true' }, g.icon), h('b', {}, g.title), A.stopBadge(`${c.key}-${k}`)))));
  };

  const TITLES = { alphabet: 'Alphabet', matra: 'Vowel signs', words: 'Words', numbers: 'Numbers 1–50', sentences: 'Sentences', grammar: 'Grammar', quiz: 'Quizzes', ottu: 'Ottu', verbs: 'Action words', days: 'Days & festivals', read: 'Reading', bindu: 'Bindu', joined: 'Joined letters' };
  const back = (c, here) => h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' }, h('a', { href: `#/${c.key}` }, `${c.eng} line`), h('span', {}, '›'), h('span', {}, here || ''));
  const pages = { alphabet, matra, words, numbers, sentences, grammar, quiz, ottu, verbs, days, read, bindu, joined };

  for (const k of ['kn', 'hi']) {
    A.routes[k] = (root, p) => {
      const c = A.LANGS[k];
      if (A.langGames && A.langGames[p[0]]) return A.langGames[p[0]](root, c);
      if (p[0] === 'c4' && k === 'hi' && A.hi4) return A.hi4.page(root, c, p.slice(1));
      if (p[0] === 'c4' && k === 'kn' && A.kn4) return A.kn4.page(root, c, p.slice(1));
      const f = PAGES[k].some(x => x[0] === p[0]) ? pages[p[0]] : null;
      if (!f) return hub(root, c);
      f(root, c, p.slice(1));
      const cr = root.querySelector('.crumbs span:last-child');
      if (cr && !cr.textContent) cr.textContent = TITLES[p[0]];
    };
  }
  A.langGens = k => gens(A.LANGS[k]);
  A.langItems = k => allItems(A.LANGS[k]);
  A.langQuizKeys = k => Object.keys(gens(A.LANGS[k])).map(x => `${k}-${x}`);
  A.langMixed = k => { const arr = Object.values(gradeGens(A.LANGS[k])).filter(g => g.title !== 'Listen → letter'); return () => pick(arr).gen(); };
})();
