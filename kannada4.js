'use strict';
/* Class 4 Kannada practice. Chapter order and terminology should be checked against her school text. */
(() => {
  const { h, pick, shuffle } = A;
  const D = {
    parts: [
      ['ಅನ್ವಿತಾ ಪುಸ್ತಕ ಓದುತ್ತಾಳೆ.', 'ನಾಮಪದ', 'ಹೆಸರು'], ['ಅವಳು ಹಾಡುತ್ತಾಳೆ.', 'ಸರ್ವನಾಮ', 'ಹೆಸರಿನ ಬದಲು'], ['ಮಕ್ಕಳು ಆಟವಾಡುತ್ತಾರೆ.', 'ಕ್ರಿಯಾಪದ', 'ಕೆಲಸ'], ['ಹಸಿರು ಎಲೆ ಬಿದ್ದಿತು.', 'ವಿಶೇಷಣ', 'ಗುಣ']
    ],
    kaal: [
      ['ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ.', 'ವರ್ತಮಾನ ಕಾಲ'], ['ನಾನು ಶಾಲೆಗೆ ಹೋದೆ.', 'ಭೂತಕಾಲ'], ['ನಾನು ಶಾಲೆಗೆ ಹೋಗುವೆನು.', 'ಭವಿಷ್ಯತ್ ಕಾಲ'],
      ['ಅಮ್ಮ ಊಟ ಮಾಡುತ್ತಾರೆ.', 'ವರ್ತಮಾನ ಕಾಲ'], ['ಅಮ್ಮ ಊಟ ಮಾಡಿದರು.', 'ಭೂತಕಾಲ'], ['ಅಮ್ಮ ಊಟ ಮಾಡುವರು.', 'ಭವಿಷ್ಯತ್ ಕಾಲ'],
      ['ಮಳೆ ಬರುತ್ತಿದೆ.', 'ವರ್ತಮಾನ ಕಾಲ'], ['ನಿನ್ನೆ ಮಳೆ ಬಂದಿತು.', 'ಭೂತಕಾಲ'], ['ನಾಳೆ ಮಳೆ ಬರುವುದು.', 'ಭವಿಷ್ಯತ್ ಕಾಲ']
    ],
    vibhakti: [
      ['ಮನೆ + ಅಲ್ಲಿ', 'ಮನೆಯಲ್ಲಿ', 'in the house'], ['ಶಾಲೆ + ಗೆ', 'ಶಾಲೆಗೆ', 'to school'], ['ಮರ + ಇಂದ', 'ಮರದಿಂದ', 'from the tree'],
      ['ರಾಮನ + ಪುಸ್ತಕ', 'ರಾಮನ ಪುಸ್ತಕ', "Rama's book"], ['ಮಕ್ಕಳು + ಜೊತೆ', 'ಮಕ್ಕಳ ಜೊತೆ', 'with the children']
    ],
    synonyms: [
      ['ಸೂರ್ಯ', 'ರವಿ', 'ಮಳೆ', 'ನೆಲ'], ['ಭೂಮಿ', 'ನೆಲ', 'ಬೆಂಕಿ', 'ಗಾಳಿ'], ['ಸಮುದ್ರ', 'ಸಾಗರ', 'ಪರ್ವತ', 'ಹೂವು'],
      ['ಸಂತೋಷ', 'ಆನಂದ', 'ದುಃಖ', 'ಕೋಪ'], ['ಮನೆ', 'ಗೃಹ', 'ನದಿ', 'ಕಾಡು'], ['ಅರಣ್ಯ', 'ಕಾಡು', 'ಆಕಾಶ', 'ಕಲ್ಲು'],
      ['ಗೆಳೆಯ', 'ಸ್ನೇಹಿತ', 'ಶತ್ರು', 'ಅತಿಥಿ'], ['ಆಕಾಶ', 'ಬಾನ', 'ಭೂಮಿ', 'ಸಮುದ್ರ']
    ],
    opposites: [
      ['ಧೈರ್ಯ', 'ಭಯ', 'ಸಂತೋಷ', 'ಸ್ನೇಹ'], ['ಜಯ', 'ಸೋಲು', 'ಗೆಲುವು', 'ಸಾಧನೆ'], ['ಸ್ವಚ್ಛ', 'ಕೊಳಕು', 'ಸುಂದರ', 'ಮೃದು'],
      ['ಆರಂಭ', 'ಅಂತ್ಯ', 'ಮಧ್ಯ', 'ಮುಂದೆ'], ['ಪ್ರಶ್ನೆ', 'ಉತ್ತರ', 'ಅಕ್ಷರ', 'ಪದ'], ['ಒಳಗೆ', 'ಹೊರಗೆ', 'ಕೆಳಗೆ', 'ಮೇಲೆ'],
      ['ವೇಗ', 'ನಿಧಾನ', 'ಬಲ', 'ಎತ್ತರ'], ['ಸತ್ಯ', 'ಸುಳ್ಳು', 'ನ್ಯಾಯ', 'ಧರ್ಮ']
    ],
    words: [
      ['ಗ್ರಂಥಾಲಯ', 'library', 'ಶಾಲೆ', 'ಆಸ್ಪತ್ರೆ'], ['ವೈದ್ಯ', 'doctor', 'ಶಿಕ್ಷಕ', 'ರೈತ'], ['ರೈತ', 'farmer', 'ವೈದ್ಯ', 'ವಿದ್ಯಾರ್ಥಿ'],
      ['ವಿದ್ಯಾರ್ಥಿ', 'student', 'ಪ್ರಯಾಣಿಕ', 'ಕಲಾವಿದ'], ['ಪ್ರಯಾಣಿಕ', 'traveller', 'ವೈದ್ಯ', 'ಶಿಕ್ಷಕ'], ['ಪರಿಸರ', 'environment', 'ಆಹಾರ', 'ಪಾಠ'],
      ['ಹಬ್ಬ', 'festival', 'ಋತು', 'ಕವಿತೆ'], ['ಋತು', 'season', 'ಹಬ್ಬ', 'ಆಟ']
    ],
    spell: [
      ['ಶಿಕ್ಷಣ', 'ಶಿಕ್ಶಣ', 'ಶಿಕ್ಷನ್', 'ಶಿಕ್ಷಣ್', 'ಕ್ಷ is a joined consonant'], ['ವಿದ್ಯಾರ್ಥಿ', 'ವಿಧ್ಯಾರ್ಥಿ', 'ವಿದ್ಯಾರ್ತಿ', 'ವಿದ್ಯಾರ್ಥೀ', 'ಧ್ಯ is a joined consonant'],
      ['ಗ್ರಂಥಾಲಯ', 'ಗ್ರಂಥಲಯ', 'ಗ್ರಂಥಾಲಯ್', 'ಗೃಂಥಾಲಯ', 'Remember the full middle syllable: ಥಾ'], ['ಸ್ವಾತಂತ್ರ್ಯ', 'ಸ್ವಾತಂತ್ರ', 'ಸ್ವಾತಂತ್ರಿಯ', 'ಸವಾತಂತ್ರ್ಯ', 'The word ends in ತ್ರ್ಯ'],
      ['ಪರಿಸರ', 'ಪರೀಸರ', 'ಪರಿಸರ್', 'ಪರಿಸಾರ', 'The first ಇ is short'], ['ಸ್ನೇಹಿತ', 'ಸ್ನೇಹೀತ', 'ಸ್ನೆಹಿತ', 'ಸ್ನೇಹೀತ್', 'ಸ್ನೇ is written with ೇ'],
      ['ವಿಜ್ಞಾನ', 'ವಿಗ್ನಾನ', 'ವಿಜ್ನಾನ', 'ವಿಜ್ಞಾನಂ', 'ಜ್ಞ is a joined consonant'], ['ಹಬ್ಬ', 'ಹಬ', 'ಹಬ್ಬ್', 'ಹಭ್ಭ', 'The ಬ is doubled']
    ],
    numbers: [['ಐವತ್ತು', 50], ['ಐವತ್ತೊಂದು', 51], ['ಐವತ್ತೆರಡು', 52], ['ಅರವತ್ತು', 60], ['ಅರವತ್ತೈದು', 65], ['ಎಪ್ಪತ್ತು', 70], ['ಎಪ್ಪತ್ತೈದು', 75], ['ಎಂಬತ್ತು', 80], ['ಎಂಬತ್ತೈದು', 85], ['ತೊಂಬತ್ತು', 90], ['ತೊಂಬತ್ತೈದು', 95], ['ನೂರು', 100]],
    sentences: [
      ['ನಿನ್ನೆ ನಾವು ______ ಹೋದೆವು.', 'ಗ್ರಂಥಾಲಯಕ್ಕೆ', ['ಮರದಿಂದ', 'ಮನೆಯೊಳಗೆ']], ['ವೈದ್ಯರು ರೋಗಿಗೆ ______ ನೀಡಿದರು.', 'ಔಷಧಿ', ['ಪುಸ್ತಕ', 'ಹಬ್ಬ']],
      ['ಮಕ್ಕಳು ಮೈದಾನದಲ್ಲಿ ______.', 'ಆಡುತ್ತಿದ್ದಾರೆ', ['ಓದಿದೆ', 'ಮಲಗಿದೆ']], ['ಪರಿಸರವನ್ನು ನಾವು ______ಬೇಕು.', 'ರಕ್ಷಿಸ', ['ಮರೆತು', 'ಎಣಿಸ']],
      ['ಕವಿತೆಯನ್ನು ______ ಸುಂದರವಾಗಿ ಓದಿದಳು.', 'ಅನ್ವಿತಾ', ['ಹಸಿರು', 'ಓಡಿತು']]
    ],
    readings: [
      { title: 'ಮರದ ಉಪಕಾರ', text: 'ನಮ್ಮ ಮನೆಯ ಮುಂದೆ ಒಂದು ಮಾವಿನ ಮರ ಇದೆ. ಬೇಸಿಗೆಯಲ್ಲಿ ಅದು ಸಿಹಿಯಾದ ಹಣ್ಣುಗಳನ್ನು ಕೊಡುತ್ತದೆ. ಹಕ್ಕಿಗಳು ಅದರ ಕೊಂಬೆಗಳ ಮೇಲೆ ಗೂಡು ಕಟ್ಟುತ್ತವೆ. ನಾವು ಮರಕ್ಕೆ ನೀರು ಹಾಕಿ ಅದನ್ನು ಕಾಪಾಡುತ್ತೇವೆ.', qs: [['ಯಾವ ಮರ ಮನೆಯ ಮುಂದೆ ಇದೆ?', 'ಮಾವಿನ ಮರ', 'ಬೇವಿನ ಮರ', 'ತೆಂಗಿನ ಮರ'], ['ಹಕ್ಕಿಗಳು ಎಲ್ಲಿ ಗೂಡು ಕಟ್ಟುತ್ತವೆ?', 'ಕೊಂಬೆಗಳ ಮೇಲೆ', 'ನೆಲದ ಕೆಳಗೆ', 'ಮನೆಯೊಳಗೆ'], ['ಮರವನ್ನು ಹೇಗೆ ಕಾಪಾಡುತ್ತಾರೆ?', 'ನೀರು ಹಾಕಿ', 'ಕಲ್ಲು ಎಸೆದು', 'ಕತ್ತರಿಸಿ']] },
      { title: 'ಶಾಲೆಯ ಗ್ರಂಥಾಲಯ', text: 'ಅನ್ವಿತಾ ಪ್ರತಿ ಶುಕ್ರವಾರ ಗ್ರಂಥಾಲಯಕ್ಕೆ ಹೋಗುತ್ತಾಳೆ. ಅವಳು ಪ್ರಾಣಿಗಳ ಬಗ್ಗೆ ಒಂದು ಪುಸ್ತಕ ಆರಿಸಿದಳು. ಪುಸ್ತಕವನ್ನು ಜಾಗರೂಕತೆಯಿಂದ ಓದಿ, ಸೋಮವಾರ ಹಿಂತಿರುಗಿಸಿದಳು. ಓದಿದ ಕಥೆಯನ್ನು ಸ್ನೇಹಿತರಿಗೆ ಹೇಳಿದಳು.', qs: [['ಅನ್ವಿತಾ ಯಾವ ದಿನ ಗ್ರಂಥಾಲಯಕ್ಕೆ ಹೋಗುತ್ತಾಳೆ?', 'ಶುಕ್ರವಾರ', 'ಸೋಮವಾರ', 'ಭಾನುವಾರ'], ['ಅವಳು ಯಾವ ವಿಷಯದ ಪುಸ್ತಕ ಆರಿಸಿದಳು?', 'ಪ್ರಾಣಿಗಳು', 'ಗಣಿತ', 'ಸಂಗೀತ'], ['ಪುಸ್ತಕವನ್ನು ಯಾವಾಗ ಹಿಂತಿರುಗಿಸಿದಳು?', 'ಸೋಮವಾರ', 'ಶುಕ್ರವಾರ', 'ಶನಿವಾರ']] }
    ],
    writing: [
      ['ನನ್ನ ಶಾಲೆ', 'Describe your school: its name, classroom, friends and favourite subject.'], ['ನನ್ನ ನೆಚ್ಚಿನ ಹಬ್ಬ', 'Write 5–6 sentences: when it comes, what you do and what you enjoy.'],
      ['ಮರಗಳನ್ನು ಉಳಿಸೋಣ', 'Write a short paragraph about why trees matter and how children can help.'], ['ನನ್ನ ಸ್ನೇಹಿತೆ', 'Describe a friend using three describing words and two things you do together.']
    ],
    poem: [
      ['ಬೆಳಗಿನ ಸೂರ್ಯ ನಗುತ್ತಾನೆ', 'The morning sun smiles'], ['ಹೂವಿನ ಮೇಲೆ ಹನಿಯ ಮುತ್ತು', 'A dewdrop kisses the flower'], ['ಹಕ್ಕಿಯ ಹಾಡು ಕೇಳುತ್ತಾ', 'Listening to the bird sing'], ['ಶಾಲೆಯ ದಾರಿ ಹಿಡಿಯುವೆ', 'I set off along the road to school']
    ]
  };
  const ST = [
    ['parts', 'Kinds of words', 'Word kinds', 'ಪದಗಳ ವಿಧಗಳು', 'ನಾಮಪದ, ಸರ್ವನಾಮ, ಕ್ರಿಯಾಪದ and ವಿಶೇಷಣ in sentences'],
    ['kaal', 'Tenses', 'Tenses', 'ಕಾಲಗಳು', 'Recognise present, past and future in familiar sentences'],
    ['vibhakti', 'Word endings', 'Word endings', 'ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ', 'See how ಗೆ, ಅಲ್ಲಿ, ಇಂದ and ಜೊತೆ change a word’s role'],
    ['syn', 'Synonyms', 'Synonyms', 'ಸಮಾನಾರ್ಥಕ ಪದಗಳು', 'Build a wider vocabulary with same-meaning words'],
    ['opp', 'Opposites', 'Opposites', 'ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳು', 'Choose precise opposites in context'],
    ['words', 'Vocabulary', 'Vocabulary', 'ಪದ ಸಂಪತ್ತು', 'School, community, environment and seasons'],
    ['spell', 'Spelling', 'Spelling', 'ಶುದ್ಧ ಬರವಣಿಗೆ', 'Practise joined letters and commonly confused spellings'],
    ['numbers', 'Numbers 50–100', '50–100', 'ಸಂಖ್ಯೆಗಳು', 'Kannada number names from ಐವತ್ತು to ನೂರು'],
    ['sentences', 'Sentence meaning', 'Sentences', 'ವಾಕ್ಯ ರಚನೆ', 'Use context and grammar to complete a sentence'],
    ['read', 'Reading comprehension', 'Reading', 'ಓದಿ ಉತ್ತರಿಸಿ', 'Read original passages and find evidence for answers'],
    ['writing', 'Paragraph writing', 'Writing', 'ಅನುಚ್ಛೇದ ಬರವಣಿಗೆ', 'Plan and write 5–6 sentences on a familiar topic'],
    ['poem', 'Poetry & expression', 'Poetry', 'ಕವಿತೆ', 'Read a short original verse and discuss its images']
  ];
  const G = {
    parts: { title: 'Kinds of words', icon: '🏷️', gen: () => { const x = pick(D.parts); return { prompt: `${x[0]}\nWhich word kind does this example teach?`, options: [x[1], ...shuffle(['ನಾಮಪದ', 'ಸರ್ವನಾಮ', 'ಕ್ರಿಯಾಪದ', 'ವಿಶೇಷಣ'].filter(a => a !== x[1])).slice(0, 3)], answer: x[1], explain: `${x[2]}: ${x[1]}.` }; } },
    kaal: { title: 'Tenses', icon: '⏳', gen: () => { const x = pick(D.kaal); return { prompt: `${x[0]}\nಈ ವಾಕ್ಯ ಯಾವ ಕಾಲದಲ್ಲಿದೆ?`, options: [x[1], ...shuffle(['ಭೂತಕಾಲ', 'ವರ್ತಮಾನ ಕಾಲ', 'ಭವಿಷ್ಯತ್ ಕಾಲ'].filter(a => a !== x[1]))], answer: x[1], speak: { text: x[0], lang: 'kn-IN' }, explain: `ಈ ವಾಕ್ಯ ${x[1]}ದಲ್ಲಿದೆ.` }; } },
    vibhakti: { title: 'Word endings', icon: '🔗', gen: () => { const x = pick(D.vibhakti); return { prompt: `${x[0]} → ?`, options: [x[1], ...shuffle(D.vibhakti.map(y => y[1]).filter(y => y !== x[1])).slice(0, 3)], answer: x[1], explain: `${x[1]} means “${x[2]}”.` }; } },
    syn: { title: 'Synonyms', icon: '🔁', gen: () => { const x = pick(D.synonyms); return { prompt: `${x[0]}ಗೆ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು?`, options: [x[1], x[2], x[3]], answer: x[1], explain: `${x[0]} = ${x[1]}` }; } },
    opp: { title: 'Opposites', icon: '↔️', gen: () => { const x = pick(D.opposites); return { prompt: `${x[0]}ಗೆ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು?`, options: shuffle([x[1], x[2], x[3]]), answer: x[1], explain: `${x[0]} ↔ ${x[1]}` }; } },
    words: { title: 'Vocabulary', icon: '📚', gen: () => { const x = pick(D.words); return { prompt: `${x[0]} means…`, options: shuffle([x[1], x[2], x[3]]), answer: x[1], speak: { text: x[0], lang: 'kn-IN' }, explain: `${x[0]} = ${x[1]}` }; } },
    spell: { title: 'Spelling', icon: '✍️', gen: () => { const x = pick(D.spell); return { prompt: 'ಸರಿಯಾದ ಪದವನ್ನು ಆರಿಸಿ · Choose the correctly spelt word', options: shuffle(x.slice(0, 4)), answer: x[0], explain: `${x[0]} — ${x[4]}.` }; } },
    numbers: { title: 'Numbers 50–100', icon: '🔢', gen: () => { const x = pick(D.numbers); return { prompt: `${x[0]} = ?`, options: shuffle([String(x[1]), ...D.numbers.filter(y => y !== x).map(y => String(y[1])).slice(0, 3)]), answer: String(x[1]), explain: `${x[0]} = ${x[1]}` }; } },
    sentences: { title: 'Sentence meaning', icon: '💬', gen: () => { const x = pick(D.sentences); return { prompt: x[0], options: shuffle([x[1], ...x[2]]), answer: x[1], explain: `“${x[1]}” completes the sentence.` }; } },
    read: { title: 'Reading comprehension', icon: '📜', gen: () => { const p = pick(D.readings), q = pick(p.qs); return { prompt: q[0], promptHtml: `<div class="passage"><b>${p.title}</b>${p.text}</div>`, options: q.slice(1), answer: q[1], speak: { text: p.text, lang: 'kn-IN' }, explain: `“${q[1]}” is stated in the passage.` }; } },
    writing: { title: 'Paragraph writing', icon: '📝', gen: () => { const x = pick(D.writing); return { prompt: `Which topic matches this writing plan?\n${x[1]}`, options: shuffle([x[0], ...D.writing.filter(y => y !== x).map(y => y[0]).slice(0, 3)]), answer: x[0], explain: `Write 5–6 sentences about “${x[0]}”.` }; } },
    poem: { title: 'Poetry & expression', icon: '🎵', gen: () => { const x = pick(D.poem); return { prompt: `What does “${x[0]}” mean?`, options: shuffle([x[1], ...D.poem.filter(y => y !== x).map(y => y[1]).slice(0, 3)]), answer: x[1], speak: { text: x[0], lang: 'kn-IN' }, explain: `${x[0]} = ${x[1]}.` }; } }
  };
  const say = t => A.speak(t, 'kn-IN');
  const panel = (title, ...kids) => h('section', { class: 'panel' }, h('h3', {}, title), ...kids);
  const cards = (list, word, detail) => h('div', { class: 'vocab' }, list.map(x => h('button', { class: 'vcard', onclick: () => say(word(x)) }, h('div', { class: 'w' }, word(x)), h('div', { class: 'r' }, detail(x)))));
  const BODY = {
    parts: () => [panel('ಪದಗಳ ವಿಧಗಳು · Kinds of words', h('p', { class: 'note' }, 'ನಾಮಪದ names, ಸರ್ವನಾಮ stands in for a name, ಕ್ರಿಯಾಪದ tells an action, and ವಿಶೇಷಣ describes a noun.'), cards(D.parts, x => x[0], x => `${x[1]} · ${x[2]}`))],
    kaal: () => [panel('ಭೂತ, ವರ್ತಮಾನ, ಭವಿಷ್ಯತ್ · Past, present, future', cards(D.kaal, x => x[0], x => x[1]))],
    vibhakti: () => [panel('ಪದಗಳಿಗೆ ಪ್ರತ್ಯಯ ಸೇರಿಸುವುದು · Adding endings', h('p', { class: 'note' }, 'An ending can show where someone goes, where something is, where it came from, or who it belongs to. Learn these as examples; your school text may name the forms differently.'), cards(D.vibhakti, x => x[1], x => `${x[0]} · ${x[2]}`))],
    syn: () => [panel('ಸಮಾನಾರ್ಥಕ ಪದಗಳು · Same or similar meaning', cards(D.synonyms, x => x[0], x => `${x[0]} = ${x[1]}`))],
    opp: () => [panel('ವಿರುದ್ಧಾರ್ಥಕ ಪದಗಳು · Opposites', cards(D.opposites, x => x[0], x => `${x[0]} ↔ ${x[1]}`))],
    words: () => [panel('ಪದ ಸಂಪತ್ತು · Useful words', cards(D.words, x => x[0], x => x[1]))],
    spell: () => [panel('ಸರಿಯಾದ ಬರವಣಿಗೆ · Correct spelling', h('p', { class: 'note' }, 'Read the word aloud, look carefully at the joined consonants, then write it once in a notebook.'), cards(D.spell, x => x[0], x => x[4]))],
    numbers: () => [panel('ಸಂಖ್ಯೆಗಳು ೫೦–೧೦೦ · Number names', cards(D.numbers, x => `${x[0]} · ${x[1]}`, x => String(x[1])))],
    sentences: () => [panel('ವಾಕ್ಯವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ · Complete the sentence', cards(D.sentences, x => x[0].replace('______', x[1]), x => x[1]))],
    read: () => D.readings.map(p => panel(p.title, h('div', { class: 'passage', role: 'button', tabindex: '0', onclick: () => say(p.text) }, p.text), h('details', {}, h('summary', {}, 'Questions to discuss'), h('ol', {}, p.qs.map(q => h('li', {}, `${q[0]} — ${q[1]}`)))))),
    writing: () => [panel('ಬರೆಯೋಣ · Let’s write', h('p', { class: 'note' }, 'Say the ideas aloud first. Then write 5–6 short sentences, checking spelling and punctuation together.'), cards(D.writing, x => x[0], x => x[1]))],
    poem: () => [panel('ಚಿಕ್ಕ ಕವಿತೆ · An original four-line verse', h('ul', { class: 'psent' }, D.poem.map(x => h('li', { onclick: () => say(x[0]) }, `${x[0]} · ${x[1]}`))), h('p', { class: 'note' }, 'Read it aloud twice. Ask which image she likes, then invite her to add one line of her own.'))]
  };
  A.kn4 = {
    gens: () => Object.fromEntries(Object.entries(G).map(([k, v]) => ['c4kn' + k, v])),
    stations: () => ST.map(([id, title, short, local, desc]) => ({ key: `kn-c4kn${id}`, quiz: 'c4kn' + id, page: 'c4/' + id, title, short, local, desc, href: `#/kn/c4/${id}` })),
    topics: () => ST.map(([id, title]) => [id, title]),
    page: (root, c, p) => {
      const id = ST.some(s => s[0] === p[0]) ? p[0] : ST[0][0], station = ST.find(s => s[0] === id), g = G[id];
      root.append(h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' }, h('a', { href: '#/kn' }, 'Kannada line'), h('span', {}, '›'), h('span', {}, `Class 4 · ${station[1]}`)),
        h('h1', {}, `${g.icon} ${station[3]} · ${station[1]}`),
        h('p', { class: 'sub' }, 'Class 4 Kannada practice · The Bengaluru school’s textbook and teacher remain the guide for exact chapter order. Tap Kannada words to hear them.'),
        h('div', { class: 'tabs c4tabs' }, ST.map(s => h('a', { class: s[0] === id ? 'on' : '', href: `#/kn/c4/${s[0]}` }, s[2]))),
        ...BODY[id](),
        h('section', { class: 'panel practice wide' }, h('h3', {}, '🎯 Practise this station'), h('p', { class: 'sub' }, '10 questions. Score 8 or more to light the station on the map.'),
          h('div', { class: 'qlinks' }, h('a', { class: 'qlink', href: `#/kn/quiz/c4kn${id}` }, h('span', { 'aria-hidden': 'true' }, g.icon), h('b', {}, g.title), A.stopBadge(`kn-c4kn${id}`))),
          A.resetBtn(`kn-c4kn${id}`, station[1])));
    }
  };
})();
