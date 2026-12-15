'use strict';
(() => {
  const { h, ri, pick, shuffle } = A;
  const DOT = '\u25CC';
  const allLetters = c => [...c.swaras, ...c.vargas.flatMap(v => v.letters)];
  const mainLetters = c => [...c.swaras, ...c.vargas.filter(v => !/joined|संयुक्त/.test(v.title)).flatMap(v => v.letters)];
  const spk = (c, t) => A.speak(t, c.code);

  const allItems = c => Object.entries(c.vocab).flatMap(([cat, v]) => v.items.map(([w, r, e, em]) => ({ cat, w, r, e, em })));
  const distract = (correct, pool, n = 3) => shuffle([...new Set(pool)].filter(x => x !== correct)).slice(0, n);

  /* ---------- quiz generators ---------- */
  const gens = c => ({
    start: {
      title: 'Picture → first letter', icon: '🔤', gen: () => {
        const pool = mainLetters(c);
        const cands = pool.filter(l => c.letterWords[l] && c.letterWords[l][3] && c.letterWords[l][0].startsWith(l));
        const l = pick(cands), [w, , e, em] = c.letterWords[l];
        return { prompt: 'Which letter does this word start with?', promptHtml: em, options: [l, ...distract(l, cands, 3)], answer: l, optClass: 'bigopt', speak: { text: w, lang: c.code }, explain: `${w} (${e}) starts with ${l}` };
      }
    },
    picword: {
      title: 'Picture → word', icon: '🖼️', gen: () => {
        const items = allItems(c).filter(i => i.em && i.cat !== 'numbers');
        const it = pick(items), same = items.filter(i => i.cat === it.cat);
        return { prompt: `What is this in ${c.eng}?`, promptHtml: it.em, options: [it.w, ...distract(it.w, same.map(i => i.w), 3)], answer: it.w, optClass: 'bigopt', explain: `${it.w} (${it.r}) = ${it.e}` };
      }
    },
    meaning: {
      title: 'Word → English', icon: '🔠', gen: () => {
        const items = allItems(c).filter(i => i.cat !== 'numbers' && i.cat !== 'days'), it = pick(items), same = items.filter(i => i.cat === it.cat);
        return { prompt: it.w, big: true, speak: { text: it.w, lang: c.code }, options: [it.e, ...distract(it.e, same.map(i => i.e), 3)], answer: it.e, explain: `${it.w} (${it.r}) = ${it.e}` };
      }
    },
    matra: {
      title: c.key === 'kn' ? 'ಗುಣಿತಾಕ್ಷರ builder' : 'मात्रा builder', icon: '🧩', gen: () => {
        const cons = c.vargas.slice(0, 6).flatMap(v => v.letters).filter(x => !c.noMatra.includes(x)), x = pick(cons), s = pick(c.quizSigns);
        const ans = x + s, opts = [ans, ...shuffle(c.quizSigns.filter(z => z !== s)).slice(0, 3).map(z => x + z)];
        return { prompt: `${x} + ${DOT}${s} = ?`, big: true, options: opts, answer: ans, optClass: 'bigopt', speak: { text: ans, lang: c.code }, explain: `${x} + ${DOT}${s} makes ${ans}` };
      }
    },
    listen: {
      title: 'Listen → letter', icon: '👂', gen: () => {
        const pool = mainLetters(c), l = pick(pool);
        return { prompt: 'Listen and pick the letter you hear.', options: [l, ...distract(l, pool, 3)], answer: l, optClass: 'bigopt', speak: { text: l, lang: c.code }, autoSpeak: true };
      }
    },
    digits: {
      title: `${c.eng} digits`, icon: '🔢', gen: () => {
        const d = pick(c.digits);
        return { prompt: d[0], big: true, speak: { text: d[1], lang: c.code }, options: [d[1], ...distract(d[1], c.digits.map(x => x[1]), 3)], answer: d[1], explain: `${d[0]} = ${d[3]} = ${d[1]} (${d[2]})` };
      }
    },
    opposite: {
      title: 'Opposites', icon: '↔️', gen: () => {
        const o = pick(c.opposites), flip = Math.random() < .5, a = flip ? [o[2], o[3]] : [o[0], o[1]], b = flip ? [o[0], o[1]] : [o[2], o[3]];
        const pool = c.opposites.flatMap(x => [x[0], x[2]]);
        return { prompt: `Opposite of ${a[0]} ?`, big: true, speak: { text: a[0], lang: c.code }, options: [b[0], ...distract(b[0], pool.filter(w => w !== a[0]), 3)], answer: b[0], explain: `${a[0]} (${a[1]}) ↔ ${b[0]} (${b[1]}) : ${o[4]}` };
      }
    },
    plural: {
      title: 'Singular → plural', icon: '👥', gen: () => {
        const p = pick(c.plurals);
        return { prompt: `Many ${p[0]} = ?`, big: true, options: [p[1], ...distract(p[1], c.plurals.map(x => x[1]), 3)], answer: p[1], explain: c.pluralNote };
      }
    },
    sentence: {
      title: 'Read the sentence', icon: '📖', gen: () => {
        const s = pick(c.sentences);
        return { prompt: s[0], speak: { text: s[0], lang: c.code }, options: [s[2], ...distract(s[2], c.sentences.map(x => x[2]), 3)], answer: s[2], explain: `${s[1]} = ${s[2]}` };
      }
    }
  });
  const genderQ = c => ({
    title: 'Masculine or feminine?', icon: '⚧', gen: () => {
      const g = pick(c.gender), m = 'Masculine (पुल्लिंग)', f = 'Feminine (स्त्रीलिंग)';
      return { prompt: g[0], big: true, speak: { text: g[0], lang: c.code }, options: [m, f], answer: g[1] === 'm' ? m : f, explain: 'Hint: words ending in ा are usually masculine; words ending in ी / ि / ें usually feminine.' };
    }
  });

  /* ---------- stations (learning order for a child who speaks but can't read) ---------- */
  const STATIONS = [
    ['listen', 'alphabet', 'Hear the letters', 'Tap each vowel and consonant, hear it, trace it'],
    ['start', 'alphabet', 'First sounds', 'Match a picture to the letter its word starts with'],
    ['matra', 'matra', 'Letter + sign', 'Add vowel signs: ka → kaa, ki, kee…'],
    ['picword', 'words', 'Picture words', 'Family, animals, fruit, colours, body, home'],
    ['meaning', 'words', 'Word meanings', 'Read a word, pick what it means in English'],
    ['digits', 'numbers', 'Digits', 'Indian digits and number words 0–10'],
    ['opposite', 'grammar', 'Opposites', 'big ↔ small, hot ↔ cold'],
    ['plural', 'grammar', 'One → many', 'Singular and plural'],
    ['gender', 'grammar', 'He or she words', 'पुल्लिंग / स्त्रीलिंग'],
    ['sentence', 'sentences', 'Read sentences', 'Short everyday sentences'],
  ];
  const LOCAL = {
    kn: { listen: 'ವರ್ಣಮಾಲೆ', start: 'ಮೊದಲ ಅಕ್ಷರ', matra: 'ಗುಣಿತಾಕ್ಷರ', picword: 'ಪದಗಳು', meaning: 'ಅರ್ಥ', digits: 'ಅಂಕಿಗಳು', opposite: 'ವಿರುದ್ಧ ಪದ', plural: 'ಬಹುವಚನ', sentence: 'ವಾಕ್ಯಗಳು' },
    hi: { listen: 'वर्णमाला', start: 'पहला अक्षर', matra: 'मात्राएँ', picword: 'शब्द', meaning: 'अर्थ', digits: 'गिनती', opposite: 'विलोम शब्द', plural: 'वचन', gender: 'लिंग', sentence: 'वाक्य' }
  };
  A.langStations = k => STATIONS.filter(s => s[0] !== 'gender' || A.LANGS[k].gender)
    .map(([q, page, title, desc]) => ({ key: `${k}-${q}`, quiz: q, page, title, local: LOCAL[k][q], desc, href: `#/${k}/${page}` }));

  const practiceBar = (c, qs) => {
    const G = gens(c); if (c.gender) G.gender = genderQ(c);
    const list = qs.filter(q => G[q]);
    return h('section', { class: 'panel practice wide' }, h('h3', {}, '🎯 Practise this station'),
      h('p', { class: 'sub' }, '10 questions each. Score 8 or more to light the station on the map.'),
      h('div', { class: 'qlinks' }, list.map(q => h('a', { class: 'qlink', href: `#/${c.key}/quiz/${q}` },
        h('span', { 'aria-hidden': 'true' }, G[q].icon), h('b', {}, G[q].title), A.stopBadge(`${c.key}-${q}`)))));
  };

  /* ---------- pages ---------- */
  const hub = (root, c) => {
    const st = A.langStations(c.key), ids = st.map(s => s.key);
    const next = st.find(s => A.status(s.key) !== 'done') || st[st.length - 1];
    const code = c.key === 'kn' ? 'ಕ' : 'क';
    root.append(
      A.lineHead(c.key, code, `${c.eng} line`, c.name, `${c.greeting}  Anvitha can already speak some ${c.eng}, so every station starts from sounds she knows and builds up to reading.`, ids),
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
            h('div', { class: 'pagelinks' }, [['alphabet', '🔤 Alphabet'], ['matra', '🧩 Signs'], ['words', '🖼️ Words'], ['numbers', '🔢 Digits'], ['grammar', '✏️ Grammar'], ['sentences', '💬 Sentences'], ['quiz', '🎯 All quizzes']]
              .map(([id, t]) => h('a', { href: `#/${c.key}/${id}` }, t)))),
          h('p', { class: 'note' }, `🔊 No ${c.eng} voice? Microsoft Edge has natural ${c.eng} voices. Or add the language in Windows Settings → Time & language → Speech.`))));
  };

  const letterDialog = (c, l) => {
    const info = c.letterWords[l];
    A.dialog(h('div', { class: 'ldlg' },
      h('button', { class: 'huge', 'aria-label': `Hear ${l}`, onclick: () => spk(c, l) }, l),
      info ? h('button', { class: 'lword', onclick: () => spk(c, info[0]) }, h('span', { class: 'em' }, info[3]), h('b', {}, info[0]), h('small', {}, `${info[1]} · ${info[2]}`))
        : h('p', { class: 'sub' }, 'This letter is used mostly inside words.'),
      h('h4', {}, '✍️ Trace it with your finger or the mouse'), A.tracePad(l, l.length > 1 ? 130 : 200)));
  };

  const alphabet = (root, c) => {
    const grid = ls => h('div', { class: 'letters' }, ls.map(l => h('button', { class: 'letter', onclick: () => { spk(c, l); letterDialog(c, l); } }, l)));
    root.append(back(c), h('h1', {}, `🔤 ${c.eng} alphabet`), h('p', { class: 'sub' }, 'Tap a letter: hear it, see a picture word, and trace it.'),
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
        h('div', { class: 'combos' }, c.signs.map(([s, n]) => h('button', { class: 'combo', onclick: () => spk(c, cons + s) }, h('b', {}, cons + s), h('small', {}, `${DOT}${s}  ${n}`)))));
    };
    paint();
    root.append(back(c), h('h1', {}, c.key === 'kn' ? '🧩 ಗುಣಿತಾಕ್ಷರ' : '🧩 मात्राएँ'),
      h('p', { class: 'sub' }, 'A consonant + a vowel sign makes a new sound. Choose a consonant and tap each result.'),
      h('div', { class: 'panel' }, h('h3', {}, 'The signs'), h('div', { class: 'signs' }, c.signs.map(([s, n]) => h('span', {}, `${DOT}${s} `, h('small', {}, n))))),
      h('div', { class: 'panel' }, out), practiceBar(c, ['matra']));
  };

  const words = (root, c) => {
    let cat = 'family';
    const out = h('div');
    const paint = () => {
      const v = c.vocab[cat];
      out.replaceChildren(h('div', { class: 'tabs' }, Object.entries(c.vocab).map(([k, x]) => h('button', { class: k === cat ? 'on' : '', onclick: () => { cat = k; paint(); } }, `${x.icon} ${x.title}`))),
        h('div', { class: 'vocab' }, v.items.map(([w, r, e, em]) => h('button', { class: 'vcard', onclick: () => spk(c, w) }, h('div', { class: 'e' }, em), h('div', { class: 'w' }, w), h('div', { class: 'r' }, r), h('div', { class: 'n' }, e)))));
    };
    paint();
    root.append(back(c), h('h1', {}, '🖼️ Words'), h('p', { class: 'sub' }, 'Tap a card to hear the word. Say it back and then write it in your notebook!'), h('div', { class: 'panel' }, out), practiceBar(c, ['picword', 'meaning']));
  };

  const numbers = (root, c) => root.append(back(c), h('h1', {}, `🔢 ${c.eng} digits`),
    h('div', { class: 'vocab' }, c.digits.map(([d, w, r, n]) => h('button', { class: 'vcard', onclick: () => spk(c, w) }, h('div', { class: 'e digit' }, d), h('div', { class: 'w' }, w), h('div', { class: 'r' }, r), h('div', { class: 'n' }, n)))), practiceBar(c, ['digits']));

  const sentences = (root, c) => root.append(back(c), h('h1', {}, '💬 Sentences'), h('p', { class: 'sub' }, 'Tap a sentence to hear it. Read it aloud 3 times!'),
    c.sentences.map(([t, r, e]) => h('div', { class: 'sent', onclick: () => spk(c, t) }, h('div', { class: 'w' }, t), h('div', { class: 'r' }, r), h('div', {}, e))),
    h('div', { class: 'panel' }, h('h3', {}, `✍️ Write your name: ${c.myName}`), A.tracePad(c.myName, c.myName.length > 4 ? 90 : 120)), practiceBar(c, ['sentence']));

  const grammar = (root, c) => {
    root.append(back(c), h('h1', {}, '✏️ Opposites & grammar'),
      h('div', { class: 'panel' }, h('h3', {}, '↔️ Opposites'), h('div', { class: 'vocab' }, c.opposites.map(o => h('button', { class: 'vcard', onclick: () => spk(c, `${o[0]}. ${o[2]}`) }, h('div', { class: 'w' }, `${o[0]} ↔ ${o[2]}`), h('div', { class: 'r' }, `${o[1]} ↔ ${o[3]}`), h('div', { class: 'n' }, o[4]))))),
      h('div', { class: 'panel' }, h('h3', {}, '👥 One → many'), h('p', { class: 'note' }, c.pluralNote), h('div', { class: 'vocab' }, c.plurals.map(p => h('button', { class: 'vcard', onclick: () => spk(c, `${p[0]}. ${p[1]}`) }, h('div', { class: 'w' }, `${p[0]} → ${p[1]}`))))),
      c.gender ? h('div', { class: 'panel' }, h('h3', {}, '⚧ पुल्लिंग / स्त्रीलिंग (masculine / feminine)'),
        h('p', { class: 'note' }, 'In Hindi every noun is masculine or feminine. Words ending in ा (लड़का, घोड़ा) are usually masculine; words ending in ी / ि (लड़की, नदी, बिल्ली) are usually feminine.'),
        h('div', { class: 'vocab' }, c.gender.map(g => h('button', { class: 'vcard', onclick: () => spk(c, g[0]) }, h('div', { class: 'w' }, g[0]), h('div', { class: 'n' }, g[1] === 'm' ? 'पुल्लिंग' : 'स्त्रीलिंग'))))) : null, practiceBar(c, ['opposite', 'plural', 'gender']));
  };

  const quiz = (root, c, p) => {
    const G = gens(c); if (c.gender) G.gender = genderQ(c);
    if (p[0] && G[p[0]]) {
      const g = G[p[0]];
      const st = STATIONS.find(s => s[0] === p[0]);
      return A.runQuiz(root, { title: `${g.icon} ${g.title}`, key: `${c.key}-${p[0]}`, gen: g.gen, onExit: () => { location.hash = `#/${c.key}/${st ? st[1] : 'quiz'}`; } });
    }
    root.append(back(c, 'All quizzes'), h('h1', {}, '🎯 All quizzes'), h('p', { class: 'sub' }, 'Each quiz has 10 questions. Score 8 or more to master it and light its station.'),
      h('div', { class: 'qlinks big' }, Object.entries(G).map(([k, g]) => h('a', { class: 'qlink', href: `#/${c.key}/quiz/${k}` }, h('span', { 'aria-hidden': 'true' }, g.icon), h('b', {}, g.title), A.stopBadge(`${c.key}-${k}`)))));
  };

  const TITLES = { alphabet: 'Alphabet', matra: 'Letter + sign', words: 'Words', numbers: 'Digits', sentences: 'Sentences', grammar: 'Grammar', quiz: 'Quizzes' };
  const back = (c, here) => h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' }, h('a', { href: `#/${c.key}` }, `${c.eng} line`), h('span', {}, '›'), h('span', {}, here || ''));
  const pages = { alphabet, matra, words, numbers, sentences, grammar, quiz };

  for (const k of ['kn', 'hi']) {
    A.routes[k] = (root, p) => {
      const c = A.LANGS[k];
      if (A.langGames && A.langGames[p[0]]) return A.langGames[p[0]](root, c);
      const f = pages[p[0]];
      if (!f) return hub(root, c);
      f(root, c, p.slice(1));
      const cr = root.querySelector('.crumbs span:last-child');
      if (cr && !cr.textContent) cr.textContent = TITLES[p[0]];
    };
  }
  A.langGens = k => gens(A.LANGS[k]);
  A.langItems = k => allItems(A.LANGS[k]);
  A.langQuizKeys = k => { const c = A.LANGS[k], g = gens(c); if (c.gender) g.gender = 1; return Object.keys(g).map(x => `${k}-${x}`); };
  A.langMixed = k => { const c = A.LANGS[k], g = gens(c); if (c.gender) g.gender = genderQ(c); const arr = Object.values(g); return () => pick(arr).gen(); };
})();
