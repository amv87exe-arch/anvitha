'use strict';
/* Content for Kannada (kn) and Hindi (hi).
   Each language has its own syllabus and its own words. A word used to teach a letter is never reused in the word lists.
   Word item format: [word, roman, english, emoji] */
A.LANGS = {
  /* ================= KANNADA · third-language style course, ICSE Class 3 (Karnataka) ================= */
  kn: {
    key: 'kn', name: 'ಕನ್ನಡ', eng: 'Kannada', code: 'kn-IN', theme: 'kn', icon: '🟠', myName: 'ಅನ್ವಿತಾ',
    greeting: 'ನಮಸ್ಕಾರ ಅನ್ವಿತಾ!',
    swarasTitle: 'ಸ್ವರಗಳು (Vowels)',
    swaras: ['ಅ', 'ಆ', 'ಇ', 'ಈ', 'ಉ', 'ಊ', 'ಋ', 'ಎ', 'ಏ', 'ಐ', 'ಒ', 'ಓ', 'ಔ'],
    yoga: ['ಅಂ', 'ಅಃ'],
    vargas: [
      { title: 'ಕ-ವರ್ಗ', letters: ['ಕ', 'ಖ', 'ಗ', 'ಘ', 'ಙ'] },
      { title: 'ಚ-ವರ್ಗ', letters: ['ಚ', 'ಛ', 'ಜ', 'ಝ', 'ಞ'] },
      { title: 'ಟ-ವರ್ಗ', letters: ['ಟ', 'ಠ', 'ಡ', 'ಢ', 'ಣ'] },
      { title: 'ತ-ವರ್ಗ', letters: ['ತ', 'ಥ', 'ದ', 'ಧ', 'ನ'] },
      { title: 'ಪ-ವರ್ಗ', letters: ['ಪ', 'ಫ', 'ಬ', 'ಭ', 'ಮ'] },
      { title: 'ಅವರ್ಗೀಯ (others)', letters: ['ಯ', 'ರ', 'ಲ', 'ವ', 'ಶ', 'ಷ', 'ಸ', 'ಹ', 'ಳ'] }
    ],
    signs: [['ಾ', 'aa'], ['ಿ', 'i'], ['ೀ', 'ee'], ['ು', 'u'], ['ೂ', 'oo'], ['ೃ', 'ru'], ['ೆ', 'e'], ['ೇ', 'ē'], ['ೈ', 'ai'], ['ೊ', 'o'], ['ೋ', 'ō'], ['ೌ', 'au'], ['ಂ', 'am'], ['ಃ', 'ah']],
    quizSigns: ['ಾ', 'ಿ', 'ೀ', 'ು', 'ೂ', 'ೆ', 'ೇ', 'ೈ', 'ೊ', 'ೋ', 'ೌ'],
    noMatra: ['ಙ', 'ಞ'],
    /* ಣ and ಳ never begin a Kannada word, so their picture word has the letter inside it */
    letterWords: {
      'ಅ': ['ಅಕ್ಕಿ', 'akki', 'rice grains', '🌾'], 'ಆ': ['ಆನೆ', 'aane', 'elephant', '🐘'], 'ಇ': ['ಇಲಿ', 'ili', 'mouse', '🐭'], 'ಈ': ['ಈರುಳ್ಳಿ', 'eerulli', 'onion', '🧅'],
      'ಉ': ['ಉಪ್ಪು', 'uppu', 'salt', '🧂'], 'ಊ': ['ಊಟ', 'oota', 'meal', '🍛'], 'ಋ': ['ಋಷಿ', 'rushi', 'sage', '🧘'], 'ಎ': ['ಎಲೆ', 'ele', 'leaf', '🍃'],
      'ಏ': ['ಏಣಿ', 'eni', 'ladder', '🪜'], 'ಐ': ['ಐದು', 'aidu', 'five', '✋'], 'ಒ': ['ಒಂಟೆ', 'onte', 'camel', '🐪'], 'ಓ': ['ಓಟ', 'ota', 'race', '🏁'],
      'ಔ': ['ಔಷಧ', 'aushadha', 'medicine', '💊'], 'ಅಂ': ['ಅಂಗಡಿ', 'angadi', 'shop', '🏪'],
      'ಕ': ['ಕಮಲ', 'kamala', 'lotus', '🪷'], 'ಖ': ['ಖಡ್ಗ', 'khadga', 'sword', '🗡️'], 'ಗ': ['ಗಡಿಯಾರ', 'gadiyaara', 'clock', '🕰️'], 'ಘ': ['ಘಂಟೆ', 'ghante', 'bell', '🔔'],
      'ಚ': ['ಚಮಚ', 'chamacha', 'spoon', '🥄'], 'ಛ': ['ಛತ್ರಿ', 'chhatri', 'umbrella', '☂️'], 'ಜ': ['ಜಿಂಕೆ', 'jinke', 'deer', '🦌'], 'ಝ': ['ಝರಿ', 'jhari', 'stream', '🏞️'],
      'ಟ': ['ಟೋಪಿ', 'topi', 'cap', '🧢'], 'ಡ': ['ಡೋಲು', 'dolu', 'drum', '🥁'], 'ಣ': ['ಹಣ', 'hana (ಣ is inside)', 'money', '💰'],
      'ತ': ['ತಟ್ಟೆ', 'tatte', 'plate', '🍽️'], 'ದ': ['ದೋಣಿ', 'doni', 'boat', '⛵'], 'ಧ': ['ಧ್ವಜ', 'dhvaja', 'flag', '🚩'], 'ನ': ['ನವಿಲು', 'navilu', 'peacock', '🦚'],
      'ಪ': ['ಪುಸ್ತಕ', 'pustaka', 'book', '📖'], 'ಫ': ['ಫಲ', 'phala', 'fruit', '🍇'], 'ಬ': ['ಬಲೂನು', 'baloonu', 'balloon', '🎈'], 'ಭ': ['ಭೂಮಿ', 'bhoomi', 'earth', '🌍'], 'ಮ': ['ಮನೆ', 'mane', 'house', '🏠'],
      'ಯ': ['ಯಂತ್ರ', 'yantra', 'machine', '⚙️'], 'ರ': ['ರೈಲು', 'railu', 'train', '🚆'], 'ಲ': ['ಲಂಗ', 'langa', 'skirt', '👗'], 'ವ': ['ವಜ್ರ', 'vajra', 'diamond', '💎'], 'ಶ': ['ಶಂಖ', 'shankha', 'conch', '🐚'],
      'ಸ': ['ಸೂರ್ಯ', 'soorya', 'sun', '☀️'], 'ಹ': ['ಹೂವು', 'hoovu', 'flower', '🌸'], 'ಳ': ['ಕೋಳಿ', 'koli (ಳ is inside)', 'hen', '🐔']
    },
    vocab: {
      family: { title: 'Family', icon: '👪', items: [['ಅಮ್ಮ', 'amma', 'mother', '👩'], ['ಅಪ್ಪ', 'appa', 'father', '👨'], ['ಅಣ್ಣ', 'anna', 'elder brother', '👦'], ['ಅಕ್ಕ', 'akka', 'elder sister', '👧'], ['ತಮ್ಮ', 'tamma', 'younger brother', '🧒'], ['ತಂಗಿ', 'tangi', 'younger sister', '👶'], ['ತಾತ', 'taata', 'grandfather', '👴'], ['ಅಜ್ಜಿ', 'ajji', 'grandmother', '👵'], ['ಮಾವ', 'maava', "mother's brother", '🧔']] },
      home: { title: 'At home', icon: '🏠', items: [['ಬಾಗಿಲು', 'baagilu', 'door', '🚪'], ['ಕಿಟಕಿ', 'kitaki', 'window', '🪟'], ['ಕುರ್ಚಿ', 'kurchi', 'chair', '🪑'], ['ಮಂಚ', 'mancha', 'bed', '🛏️'], ['ದೀಪ', 'deepa', 'lamp', '🪔'], ['ಕನ್ನಡಿ', 'kannadi', 'mirror', '🪞'], ['ಲೋಟ', 'lota', 'tumbler', '🥛'], ['ಬೀಗ', 'beega', 'lock', '🔒'], ['ಪೊರಕೆ', 'porake', 'broom', '🧹'], ['ಸಾಬೂನು', 'saabunu', 'soap', '🧼']] },
      veg: { title: 'Vegetables', icon: '🥕', items: [['ಆಲೂಗಡ್ಡೆ', 'aalugadde', 'potato', '🥔'], ['ಗಜ್ಜರಿ', 'gajjari', 'carrot', '🥕'], ['ಬದನೆಕಾಯಿ', 'badanekaayi', 'brinjal', '🍆'], ['ಮೆಣಸಿನಕಾಯಿ', 'menasinakaayi', 'chilli', '🌶️'], ['ಸೌತೆಕಾಯಿ', 'sautekaayi', 'cucumber', '🥒'], ['ಬೆಳ್ಳುಳ್ಳಿ', 'bellulli', 'garlic', '🧄'], ['ಜೋಳ', 'jola', 'corn', '🌽'], ['ಅಣಬೆ', 'anabe', 'mushroom', '🍄']] },
      animals: { title: 'Animals', icon: '🐄', items: [['ಹಸು', 'hasu', 'cow', '🐄'], ['ನಾಯಿ', 'naayi', 'dog', '🐕'], ['ಬೆಕ್ಕು', 'bekku', 'cat', '🐈'], ['ಹುಲಿ', 'huli', 'tiger', '🐅'], ['ಸಿಂಹ', 'simha', 'lion', '🦁'], ['ಕುದುರೆ', 'kudure', 'horse', '🐎'], ['ಕೋತಿ', 'koti', 'monkey', '🐒'], ['ಮೊಲ', 'mola', 'rabbit', '🐇'], ['ಕರಡಿ', 'karadi', 'bear', '🐻'], ['ಮೇಕೆ', 'meke', 'goat', '🐐'], ['ಹಾವು', 'haavu', 'snake', '🐍']] },
      birds: { title: 'Birds & insects', icon: '🦜', items: [['ಗಿಳಿ', 'gili', 'parrot', '🦜'], ['ಬಾತುಕೋಳಿ', 'baatukoli', 'duck', '🦆'], ['ಗೂಬೆ', 'goobe', 'owl', '🦉'], ['ಪಾರಿವಾಳ', 'paarivaala', 'pigeon', '🕊️'], ['ಹದ್ದು', 'haddu', 'eagle', '🦅'], ['ಚಿಟ್ಟೆ', 'chitte', 'butterfly', '🦋'], ['ಇರುವೆ', 'iruve', 'ant', '🐜'], ['ಜೇನುನೊಣ', 'jenunona', 'honeybee', '🐝'], ['ಜೇಡ', 'jeda', 'spider', '🕷️']] },
      fruits: { title: 'Fruits', icon: '🥭', items: [['ಮಾವಿನಹಣ್ಣು', 'maavinahannu', 'mango', '🥭'], ['ಬಾಳೆಹಣ್ಣು', 'baalehannu', 'banana', '🍌'], ['ಸೇಬು', 'sebu', 'apple', '🍎'], ['ದ್ರಾಕ್ಷಿ', 'draakshi', 'grapes', '🍇'], ['ಕಲ್ಲಂಗಡಿ', 'kallangadi', 'watermelon', '🍉'], ['ಕಿತ್ತಳೆ', 'kittale', 'orange', '🍊'], ['ತೆಂಗಿನಕಾಯಿ', 'tenginakaayi', 'coconut', '🥥'], ['ಅನಾನಸ್', 'anaanas', 'pineapple', '🍍'], ['ನಿಂಬೆಹಣ್ಣು', 'nimbehannu', 'lemon', '🍋']] },
      body: { title: 'Body', icon: '🧍', items: [['ಕಣ್ಣು', 'kannu', 'eye', '👁️'], ['ಮೂಗು', 'moogu', 'nose', '👃'], ['ಕಿವಿ', 'kivi', 'ear', '👂'], ['ಬಾಯಿ', 'baayi', 'mouth', '👄'], ['ಕೈ', 'kai', 'hand', '✋'], ['ಕಾಲು', 'kaalu', 'leg', '🦵'], ['ಹಲ್ಲು', 'hallu', 'tooth', '🦷'], ['ಕೂದಲು', 'koodalu', 'hair', '💇'], ['ನಾಲಿಗೆ', 'naalige', 'tongue', '👅'], ['ಬೆರಳು', 'beralu', 'finger', '☝️']] },
      colors: { title: 'Colours', icon: '🎨', items: [['ಕೆಂಪು', 'kempu', 'red', '🔴'], ['ನೀಲಿ', 'neeli', 'blue', '🔵'], ['ಹಳದಿ', 'haladi', 'yellow', '🟡'], ['ಹಸಿರು', 'hasiru', 'green', '🟢'], ['ಬಿಳಿ', 'bili', 'white', '⚪'], ['ಕಪ್ಪು', 'kappu', 'black', '⚫'], ['ನೇರಳೆ', 'nerale', 'purple', '🟣'], ['ಕಂದು', 'kandu', 'brown', '🟤']] },
      school: { title: 'School', icon: '🏫', items: [['ಶಾಲೆ', 'shaale', 'school', '🏫'], ['ಚೀಲ', 'cheela', 'school bag', '🎒'], ['ಪೆನ್ಸಿಲ್', 'pensil', 'pencil', '✏️'], ['ಪೆನ್ನು', 'pennu', 'pen', '🖊️'], ['ಕತ್ತರಿ', 'kattari', 'scissors', '✂️'], ['ಅಳತೆಪಟ್ಟಿ', 'alatepatti', 'ruler', '📏'], ['ಕಾಗದ', 'kaagada', 'paper', '📄'], ['ಶಿಕ್ಷಕಿ', 'shikshaki', 'teacher (woman)', '👩‍🏫']] },
      vehicles: { title: 'Vehicles', icon: '🛺', items: [['ಬಸ್', 'bas', 'bus', '🚌'], ['ಆಟೋ', 'aato', 'auto-rickshaw', '🛺'], ['ಮೆಟ್ರೋ', 'metro', 'metro', '🚇'], ['ಕಾರು', 'kaaru', 'car', '🚗'], ['ಸೈಕಲ್', 'saikal', 'bicycle', '🚲'], ['ವಿಮಾನ', 'vimaana', 'aeroplane', '✈️'], ['ಹಡಗು', 'hadagu', 'ship', '🚢'], ['ಲಾರಿ', 'laari', 'lorry', '🚚']] }
    },
    /* ಒತ್ತಕ್ಷರ: [word, roman, english, emoji, joined letter] */
    ottu: [
      ['ಹಕ್ಕಿ', 'hakki', 'bird', '🐦', 'ಕ್ಕ'], ['ಕತ್ತಿ', 'katti', 'knife', '🔪', 'ತ್ತ'], ['ಚಪ್ಪಲಿ', 'chappali', 'slippers', '🩴', 'ಪ್ಪ'], ['ಅನ್ನ', 'anna', 'cooked rice', '🍚', 'ನ್ನ'],
      ['ಕಲ್ಲು', 'kallu', 'stone', '🪨', 'ಲ್ಲ'], ['ಹುಲ್ಲು', 'hullu', 'grass', '🌱', 'ಲ್ಲ'], ['ಹಳ್ಳಿ', 'halli', 'village', '🏡', 'ಳ್ಳ'], ['ಗುಡ್ಡ', 'gudda', 'hill', '⛰️', 'ಡ್ಡ'],
      ['ಮೊಟ್ಟೆ', 'motte', 'egg', '🥚', 'ಟ್ಟ'], ['ಬುಟ್ಟಿ', 'butti', 'basket', '🧺', 'ಟ್ಟ'], ['ಎತ್ತು', 'ettu', 'ox', '🐂', 'ತ್ತ'], ['ಅಜ್ಜ', 'ajja', 'grandpa', '👴', 'ಜ್ಜ'],
      ['ಹಣ್ಣು', 'hannu', 'fruit', '🍑', 'ಣ್ಣ'], ['ಚಂದ್ರ', 'chandra', 'moon', '🌙', 'ದ್ರ'], ['ಪತ್ರ', 'patra', 'letter', '✉️', 'ತ್ರ'], ['ಪದ್ಮ', 'padma', 'lotus', '🌺', 'ದ್ಮ']
    ],
    /* ಕ್ರಿಯಾಪದ (action words) */
    verbs: [['ಓದು', 'ōdu', 'read', '📖'], ['ಬರೆ', 'bare', 'write', '✍️'], ['ಆಡು', 'aadu', 'play', '⚽'], ['ತಿನ್ನು', 'tinnu', 'eat', '😋'], ['ಕುಡಿ', 'kudi', 'drink', '🥤'], ['ಮಲಗು', 'malagu', 'sleep', '😴'],
      ['ನಗು', 'nagu', 'laugh', '😂'], ['ಅಳು', 'alu', 'cry', '😢'], ['ಓಡು', 'ōḍu', 'run', '🏃'], ['ಹಾಡು', 'haadu', 'sing', '🎤'], ['ಕುಣಿ', 'kuni', 'dance', '💃'], ['ನೋಡು', 'nōdu', 'look', '👀'], ['ಈಜು', 'eeju', 'swim', '🏊'], ['ಹೋಗು', 'hōgu', 'go', '🚶']],
    digits: [['೦', 'ಸೊನ್ನೆ', 'sonne', '0'], ['೧', 'ಒಂದು', 'ondu', '1'], ['೨', 'ಎರಡು', 'eradu', '2'], ['೩', 'ಮೂರು', 'mooru', '3'], ['೪', 'ನಾಲ್ಕು', 'naalku', '4'], ['೫', 'ಐದು', 'aidu', '5'], ['೬', 'ಆರು', 'aaru', '6'], ['೭', 'ಏಳು', 'elu', '7'], ['೮', 'ಎಂಟು', 'entu', '8'], ['೯', 'ಒಂಬತ್ತು', 'ombattu', '9']],
    opposites: [['ದೊಡ್ಡ', 'dodda', 'ಚಿಕ್ಕ', 'chikka', 'big / small'], ['ಹಗಲು', 'hagalu', 'ರಾತ್ರಿ', 'raatri', 'day / night'], ['ಮೇಲೆ', 'mele', 'ಕೆಳಗೆ', 'kelage', 'up / down'], ['ಬಿಸಿ', 'bisi', 'ತಣ್ಣಗೆ', 'tannage', 'hot / cold'],
      ['ಒಳಗೆ', 'olage', 'ಹೊರಗೆ', 'horage', 'inside / outside'], ['ಹೊಸ', 'hosa', 'ಹಳೆಯ', 'haleya', 'new / old'], ['ಉದ್ದ', 'udda', 'ಗಿಡ್ಡ', 'gidda', 'tall / short'], ['ಸಿಹಿ', 'sihi', 'ಕಹಿ', 'kahi', 'sweet / bitter'],
      ['ಮುಂದೆ', 'munde', 'ಹಿಂದೆ', 'hinde', 'front / back'], ['ಹತ್ತಿರ', 'hattira', 'ದೂರ', 'doora', 'near / far'], ['ಎಡ', 'eda', 'ಬಲ', 'bala', 'left / right'], ['ಸುಖ', 'sukha', 'ದುಃಖ', 'duhkha', 'happy / sad']],
    /* [one, many, a common wrong form] */
    plurals: [['ಮರ', 'ಮರಗಳು', 'ಮರರು'], ['ಪುಸ್ತಕ', 'ಪುಸ್ತಕಗಳು', 'ಪುಸ್ತಕರು'], ['ಹಕ್ಕಿ', 'ಹಕ್ಕಿಗಳು', 'ಹಕ್ಕಿರು'], ['ಹೂವು', 'ಹೂವುಗಳು', 'ಹೂವರು'], ['ಮನೆ', 'ಮನೆಗಳು', 'ಮನೆರು'], ['ಕಾಗದ', 'ಕಾಗದಗಳು', 'ಕಾಗದರು'],
      ['ಮಗು', 'ಮಕ್ಕಳು', 'ಮಗುಗಳು'], ['ಹುಡುಗ', 'ಹುಡುಗರು', 'ಹುಡುಗಗಳು'], ['ಹುಡುಗಿ', 'ಹುಡುಗಿಯರು', 'ಹುಡುಗಿಗಳು'], ['ಶಿಕ್ಷಕ', 'ಶಿಕ್ಷಕರು', 'ಶಿಕ್ಷಕಗಳು'], ['ಹಣ್ಣು', 'ಹಣ್ಣುಗಳು', 'ಹಣ್ಣರು']],
    pluralNote: 'Things and animals take “ಗಳು” (galu): ಮರ → ಮರಗಳು. People take “ರು” (ru): ಹುಡುಗ → ಹುಡುಗರು, ಹುಡುಗಿ → ಹುಡುಗಿಯರು. Learn ಮಗು → ಮಕ್ಕಳು by heart.',
    /* ಲಿಂಗ: m = ಪುಲ್ಲಿಂಗ (ಅವನು), f = ಸ್ತ್ರೀಲಿಂಗ (ಅವಳು), n = ನಪುಂಸಕಲಿಂಗ (ಅದು) */
    genderWords: [['ಹುಡುಗ', 'boy', 'm'], ['ಹುಡುಗಿ', 'girl', 'f'], ['ಅಪ್ಪ', 'father', 'm'], ['ಅಮ್ಮ', 'mother', 'f'], ['ರಾಜ', 'king', 'm'], ['ರಾಣಿ', 'queen', 'f'], ['ಶಿಕ್ಷಕ', 'teacher (man)', 'm'], ['ಶಿಕ್ಷಕಿ', 'teacher (woman)', 'f'],
      ['ತಾತ', 'grandfather', 'm'], ['ಅಜ್ಜಿ', 'grandmother', 'f'], ['ಮರ', 'tree', 'n'], ['ಕಲ್ಲು', 'stone', 'n'], ['ಪುಸ್ತಕ', 'book', 'n'], ['ಮನೆ', 'house', 'n'], ['ಹಸು', 'cow', 'n'], ['ನಾಯಿ', 'dog', 'n'], ['ಬಸ್', 'bus', 'n'], ['ಹೂವು', 'flower', 'n']],
    genderPairs: [['ಹುಡುಗ', 'ಹುಡುಗಿ', 'boy / girl'], ['ರಾಜ', 'ರಾಣಿ', 'king / queen'], ['ಅಣ್ಣ', 'ಅಕ್ಕ', 'elder brother / elder sister'], ['ತಮ್ಮ', 'ತಂಗಿ', 'younger brother / younger sister'], ['ಅಪ್ಪ', 'ಅಮ್ಮ', 'father / mother'],
      ['ತಾತ', 'ಅಜ್ಜಿ', 'grandfather / grandmother'], ['ಶಿಕ್ಷಕ', 'ಶಿಕ್ಷಕಿ', 'teacher'], ['ಮಾವ', 'ಅತ್ತೆ', 'uncle / aunt'], ['ಅರಸ', 'ಅರಸಿ', 'king / queen (old words)']],
    genderNote: 'Kannada has three genders. A man or boy is ಪುಲ್ಲಿಂಗ: say ಅವನು (he). A woman or girl is ಸ್ತ್ರೀಲಿಂಗ: say ಅವಳು (she). Animals and things are ನಪುಂಸಕಲಿಂಗ: say ಅದು (it). Yes, even a cow is ಅದು!',
    /* ವಾರ, ತಿಂಗಳು, ಹಬ್ಬ */
    days: [['ಭಾನುವಾರ', 'bhaanuvaara', 'Sunday'], ['ಸೋಮವಾರ', 'somavaara', 'Monday'], ['ಮಂಗಳವಾರ', 'mangalavaara', 'Tuesday'], ['ಬುಧವಾರ', 'budhavaara', 'Wednesday'], ['ಗುರುವಾರ', 'guruvaara', 'Thursday'], ['ಶುಕ್ರವಾರ', 'shukravaara', 'Friday'], ['ಶನಿವಾರ', 'shanivaara', 'Saturday']],
    months: [['ಚೈತ್ರ', 'chaitra'], ['ವೈಶಾಖ', 'vaishaakha'], ['ಜ್ಯೇಷ್ಠ', 'jyeshtha'], ['ಆಷಾಢ', 'aashaadha'], ['ಶ್ರಾವಣ', 'shraavana'], ['ಭಾದ್ರಪದ', 'bhaadrapada'], ['ಆಶ್ವಯುಜ', 'aashvayuja'], ['ಕಾರ್ತಿಕ', 'kaartika'], ['ಮಾರ್ಗಶಿರ', 'maargashira'], ['ಪುಷ್ಯ', 'pushya'], ['ಮಾಘ', 'maagha'], ['ಫಾಲ್ಗುಣ', 'phaalguna']],
    timeWords: [['ನಿನ್ನೆ', 'ninne', 'yesterday'], ['ಇಂದು', 'indu', 'today'], ['ನಾಳೆ', 'naale', 'tomorrow'], ['ಬೆಳಿಗ್ಗೆ', 'beligge', 'morning'], ['ಮಧ್ಯಾಹ್ನ', 'madhyaahna', 'afternoon'], ['ಸಂಜೆ', 'sanje', 'evening'], ['ರಾತ್ರಿ', 'raatri', 'night']],
    festivals: [['ಯುಗಾದಿ', 'Yugaadi', 'Kannada New Year, in ಚೈತ್ರ. We eat bevu-bella (neem and jaggery).', '🌿'], ['ಸಂಕ್ರಾಂತಿ', 'Sankraanti', 'Harvest festival in January. We share ellu-bella.', '🌾'],
      ['ದಸರಾ', 'Dasaraa', 'Mysuru’s big festival with the elephant procession.', '🐘'], ['ದೀಪಾವಳಿ', 'Deepaavali', 'Festival of lamps.', '🪔'],
      ['ಗಣೇಶ ಚತುರ್ಥಿ', 'Ganesha Chaturthi', 'Lord Ganesha’s birthday festival.', '🙏'], ['ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ', 'Kannada Raajyotsava', 'Karnataka’s birthday, 1 November. Yellow and red flags everywhere.', '💛']],
    /* [sentence, roman, english, word to blank out, two wrong words] */
    sentences: [
      ['ನನ್ನ ಹೆಸರು ಅನ್ವಿತಾ.', 'nanna hesaru Anvitha.', 'My name is Anvitha.', 'ಹೆಸರು', ['ಮನೆ', 'ಚೀಲ']],
      ['ನಾನು ಮೂರನೇ ತರಗತಿಯಲ್ಲಿ ಓದುತ್ತೇನೆ.', 'naanu moorane taragatiyalli oduttene.', 'I study in Class 3.', 'ತರಗತಿಯಲ್ಲಿ', ['ಮರದಲ್ಲಿ', 'ನೀರಿನಲ್ಲಿ']],
      ['ನಾನು ಬೆಂಗಳೂರಿನಲ್ಲಿ ಇರುತ್ತೇನೆ.', 'naanu Bengaloorinalli iruttene.', 'I live in Bengaluru.', 'ಇರುತ್ತೇನೆ', ['ಕುಡಿಯುತ್ತೇನೆ', 'ತಿನ್ನುತ್ತೇನೆ']],
      ['ಬೆಕ್ಕು ಹಾಲು ಕುಡಿಯುತ್ತದೆ.', 'bekku haalu kudiyuttade.', 'The cat drinks milk.', 'ಹಾಲು', ['ಕಲ್ಲು', 'ಬಸ್']],
      ['ಆಕಾಶ ನೀಲಿ ಬಣ್ಣದಲ್ಲಿದೆ.', 'aakaasha neeli bannadallide.', 'The sky is blue.', 'ನೀಲಿ', ['ಕೆಂಪು', 'ಹಸಿರು']],
      ['ನಾನು ಮೆಟ್ರೋದಲ್ಲಿ ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ.', 'naanu metrodalli shaalege hoguttene.', 'I go to school by metro.', 'ಶಾಲೆಗೆ', ['ಹಾಲಿಗೆ', 'ಮರಕ್ಕೆ']],
      ['ಅಮ್ಮ ರುಚಿಯಾದ ದೋಸೆ ಮಾಡುತ್ತಾರೆ.', 'amma ruchiyaada dose maaduttaare.', 'Mother makes tasty dosa.', 'ದೋಸೆ', ['ಕುರ್ಚಿ', 'ಪೆನ್ಸಿಲ್']],
      ['ಮಳೆ ಬರುತ್ತಿದೆ, ಛತ್ರಿ ತೆಗೆದುಕೋ.', 'male baruttide, chhatri tegeduko.', 'It is raining, take an umbrella.', 'ಛತ್ರಿ', ['ಚಮಚ', 'ಹಾಲು']],
      ['ನನಗೆ ಬಾಯಾರಿಕೆ ಆಗಿದೆ, ನೀರು ಕೊಡಿ.', 'nanage baayaarike aagide, neeru kodi.', 'I am thirsty, please give me water.', 'ನೀರು', ['ಪುಸ್ತಕ', 'ಕಲ್ಲು']],
      ['ಉದ್ಯಾನದಲ್ಲಿ ಮಕ್ಕಳು ಆಡುತ್ತಿದ್ದಾರೆ.', 'udyaanadalli makkalu aaduttiddaare.', 'Children are playing in the park.', 'ಆಡುತ್ತಿದ್ದಾರೆ', ['ಮಲಗಿದೆ', 'ತಿನ್ನುತ್ತದೆ']],
      ['ಇಂದು ಭಾನುವಾರ, ಶಾಲೆಗೆ ರಜೆ.', 'indu bhaanuvaara, shaalege raje.', 'Today is Sunday, no school.', 'ಭಾನುವಾರ', ['ಮಾವಿನಹಣ್ಣು', 'ಕೆಂಪು']],
      ['ನನ್ನ ಅಜ್ಜಿ ಮೈಸೂರಿನಲ್ಲಿ ಇದ್ದಾರೆ.', 'nanna ajji Maisoorinalli iddaare.', 'My grandmother lives in Mysuru.', 'ಅಜ್ಜಿ', ['ಬಸ್', 'ಮರ']],
      ['ದಯವಿಟ್ಟು ಬಾಗಿಲು ಮುಚ್ಚಿ.', 'dayavittu baagilu muchchi.', 'Please close the door.', 'ಬಾಗಿಲು', ['ಹಾಲು', 'ಹೂವು']],
      ['ಧನ್ಯವಾದಗಳು, ಮಿಸ್!', 'dhanyavaadagalu, Miss!', 'Thank you, Miss!', 'ಧನ್ಯವಾದಗಳು', ['ಶುಭರಾತ್ರಿ', 'ಹೋಗು']]
    ],
    /* ಓದಿ ಉತ್ತರಿಸಿ: original passages. Questions: [question, answer, wrong, wrong] */
    passages: [
      { title: 'ನನ್ನ ಮನೆ', en: 'My house', text: 'ನನ್ನ ಮನೆ ಚಿಕ್ಕದು. ಮನೆಯಲ್ಲಿ ಅಪ್ಪ, ಅಮ್ಮ, ಅಜ್ಜಿ ಮತ್ತು ನಾನು ಇದ್ದೇವೆ. ಮನೆಯ ಮುಂದೆ ಒಂದು ತೆಂಗಿನ ಮರ ಇದೆ. ನನಗೆ ನನ್ನ ಮನೆ ತುಂಬಾ ಇಷ್ಟ.',
        trans: 'My house is small. Father, mother, grandmother and I live in it. There is a coconut tree in front of the house. I like my house very much.',
        qs: [['ಮನೆ ಹೇಗಿದೆ? (What is the house like?)', 'ಚಿಕ್ಕದು', 'ದೊಡ್ಡದು', 'ಹಳೆಯದು'], ['ಮನೆಯ ಮುಂದೆ ಏನಿದೆ? (What is in front?)', 'ತೆಂಗಿನ ಮರ', 'ಮಾವಿನ ಮರ', 'ಬಸ್'], ['ಮನೆಯಲ್ಲಿ ಯಾರು ಇದ್ದಾರೆ? (Who lives there?)', 'ಅಪ್ಪ, ಅಮ್ಮ, ಅಜ್ಜಿ', 'ಅಣ್ಣ, ಅಕ್ಕ, ತಾತ', 'ಮಾವ, ಅತ್ತೆ']] },
      { title: 'ಬೆಂಗಳೂರು', en: 'Bengaluru', text: 'ಬೆಂಗಳೂರು ಕರ್ನಾಟಕದ ರಾಜಧಾನಿ. ಇದು ದೊಡ್ಡ ನಗರ. ಇಲ್ಲಿ ಮೆಟ್ರೋ ರೈಲು ಇದೆ. ಉದ್ಯಾನಗಳಲ್ಲಿ ತುಂಬಾ ಹೂವುಗಳು ಇವೆ. ಇಲ್ಲಿನ ಜನರು ಕನ್ನಡ ಮಾತನಾಡುತ್ತಾರೆ.',
        trans: 'Bengaluru is the capital of Karnataka. It is a big city. There is a metro train here. The parks have lots of flowers. People here speak Kannada.',
        qs: [['ಬೆಂಗಳೂರು ಯಾವ ರಾಜ್ಯದ ರಾಜಧಾನಿ? (Capital of which state?)', 'ಕರ್ನಾಟಕ', 'ಕೇರಳ', 'ಗೋವಾ'], ['ಉದ್ಯಾನಗಳಲ್ಲಿ ಏನು ಇವೆ? (What is in the parks?)', 'ಹೂವುಗಳು', 'ಬಸ್ಸುಗಳು', 'ಪುಸ್ತಕಗಳು'], ['ಇಲ್ಲಿನ ಜನರು ಯಾವ ಭಾಷೆ ಮಾತನಾಡುತ್ತಾರೆ? (Which language?)', 'ಕನ್ನಡ', 'ಇಟಾಲಿಯನ್', 'ಫ್ರೆಂಚ್']] },
      { title: 'ನಮ್ಮ ಶಾಲೆ', en: 'Our school', text: 'ನಮ್ಮ ಶಾಲೆ ದೊಡ್ಡದು. ಶಾಲೆಯಲ್ಲಿ ಒಂದು ಆಟದ ಮೈದಾನ ಇದೆ. ನಮ್ಮ ಶಿಕ್ಷಕಿಯ ಹೆಸರು ಲತಾ. ಅವರು ನಮಗೆ ಕನ್ನಡ ಕಲಿಸುತ್ತಾರೆ. ನಾನು ಗೆಳತಿಯರ ಜೊತೆ ಆಟ ಆಡುತ್ತೇನೆ.',
        trans: 'Our school is big. It has a playground. Our teacher’s name is Latha. She teaches us Kannada. I play with my friends.',
        qs: [['ಶಿಕ್ಷಕಿಯ ಹೆಸರು ಏನು? (Teacher’s name?)', 'ಲತಾ', 'ಗೀತಾ', 'ಸೀತಾ'], ['ಶಿಕ್ಷಕಿ ಏನು ಕಲಿಸುತ್ತಾರೆ? (What does she teach?)', 'ಕನ್ನಡ', 'ಗಣಿತ', 'ಹಾಡು'], ['ಶಾಲೆಯಲ್ಲಿ ಏನು ಇದೆ? (What does the school have?)', 'ಆಟದ ಮೈದಾನ', 'ಈಜುಕೊಳ', 'ಮೃಗಾಲಯ']] },
      { title: 'ಹಸು', en: 'The cow', text: 'ಹಸು ಸಾಕು ಪ್ರಾಣಿ. ಅದಕ್ಕೆ ನಾಲ್ಕು ಕಾಲುಗಳು ಮತ್ತು ಎರಡು ಕೊಂಬುಗಳು ಇವೆ. ಹಸು ಹುಲ್ಲು ತಿನ್ನುತ್ತದೆ. ಅದು ನಮಗೆ ಹಾಲು ಕೊಡುತ್ತದೆ.',
        trans: 'The cow is a pet animal. It has four legs and two horns. The cow eats grass. It gives us milk.',
        qs: [['ಹಸುವಿಗೆ ಎಷ್ಟು ಕಾಲುಗಳಿವೆ? (How many legs?)', 'ನಾಲ್ಕು', 'ಎರಡು', 'ಆರು'], ['ಹಸು ಏನು ತಿನ್ನುತ್ತದೆ? (What does it eat?)', 'ಹುಲ್ಲು', 'ಮೀನು', 'ಬಿಸ್ಕತ್ತು'], ['ಹಸು ನಮಗೆ ಏನು ಕೊಡುತ್ತದೆ? (What does it give us?)', 'ಹಾಲು', 'ಮೊಟ್ಟೆ', 'ಜೇನು']] }
    ]
  },

  /* ================= HINDI · second-language course, ICSE Class 3 ================= */
  hi: {
    key: 'hi', name: 'हिन्दी', eng: 'Hindi', code: 'hi-IN', theme: 'hi', icon: '🟢', myName: 'अन्विता',
    greeting: 'नमस्ते अन्विता!',
    swarasTitle: 'स्वर (Vowels)',
    swaras: ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ए', 'ऐ', 'ओ', 'औ'],
    yoga: ['अं', 'अः'],
    vargas: [
      { title: 'क-वर्ग', letters: ['क', 'ख', 'ग', 'घ', 'ङ'] },
      { title: 'च-वर्ग', letters: ['च', 'छ', 'ज', 'झ', 'ञ'] },
      { title: 'ट-वर्ग', letters: ['ट', 'ठ', 'ड', 'ढ', 'ण'] },
      { title: 'त-वर्ग', letters: ['त', 'थ', 'द', 'ध', 'न'] },
      { title: 'प-वर्ग', letters: ['प', 'फ', 'ब', 'भ', 'म'] },
      { title: 'अंतस्थ व ऊष्म', letters: ['य', 'र', 'ल', 'व', 'श', 'ष', 'स', 'ह'] },
      { title: 'संयुक्त (joined)', letters: ['क्ष', 'त्र', 'ज्ञ', 'श्र'] }
    ],
    signs: [['ा', 'aa'], ['ि', 'i'], ['ी', 'ee'], ['ु', 'u'], ['ू', 'oo'], ['ृ', 'ri'], ['े', 'e'], ['ै', 'ai'], ['ो', 'o'], ['ौ', 'au'], ['ं', 'an'], ['ः', 'ah']],
    quizSigns: ['ा', 'ि', 'ी', 'ु', 'ू', 'े', 'ै', 'ो', 'ौ'],
    noMatra: ['ङ', 'ञ', 'क्ष', 'त्र', 'ज्ञ', 'श्र'],
    letterWords: {
      'अ': ['अनानास', 'anaanaas', 'pineapple', '🍍'], 'आ': ['आम', 'aam', 'mango', '🥭'], 'इ': ['इंद्रधनुष', 'indradhanush', 'rainbow', '🌈'], 'ई': ['ईंट', 'eent', 'brick', '🧱'],
      'उ': ['उल्लू', 'ullu', 'owl', '🦉'], 'ऊ': ['ऊन', 'oon', 'wool', '🧶'], 'ऋ': ['ऋषि', 'rishi', 'sage', '🧘'], 'ए': ['एड़ी', 'edi', 'heel', '🦶'],
      'ऐ': ['ऐनक', 'ainak', 'spectacles', '👓'], 'ओ': ['ओला', 'olaa', 'hailstone', '🧊'], 'औ': ['औरत', 'aurat', 'woman', '👩'], 'अं': ['अंडा', 'andaa', 'egg', '🥚'],
      'क': ['कबूतर', 'kabootar', 'pigeon', '🕊️'], 'ख': ['खरगोश', 'khargosh', 'rabbit', '🐰'], 'ग': ['गमला', 'gamlaa', 'flowerpot', '🪴'], 'घ': ['घर', 'ghar', 'house', '🏠'],
      'च': ['चम्मच', 'chammach', 'spoon', '🥄'], 'छ': ['छिपकली', 'chhipkali', 'lizard', '🦎'], 'ज': ['जूता', 'jootaa', 'shoe', '👟'], 'झ': ['झाड़ू', 'jhaadu', 'broom', '🧹'],
      'ट': ['टमाटर', 'tamaatar', 'tomato', '🍅'], 'ठ': ['ठंडा', 'thandaa', 'cold', '🥶'], 'ड': ['डिब्बा', 'dibbaa', 'box', '📦'], 'ढ': ['ढोल', 'dhol', 'drum', '🥁'],
      'त': ['तितली', 'titli', 'butterfly', '🦋'], 'थ': ['थाली', 'thaali', 'plate', '🍽️'], 'द': ['दरवाज़ा', 'darwaazaa', 'door', '🚪'], 'ध': ['धनुष', 'dhanush', 'bow', '🏹'], 'न': ['नल', 'nal', 'tap', '🚰'],
      'प': ['पतंग', 'patang', 'kite', '🪁'], 'फ': ['फूल', 'phool', 'flower', '🌸'], 'ब': ['बतख', 'batakh', 'duck', '🦆'], 'भ': ['भालू', 'bhaalu', 'bear', '🐻'], 'म': ['मछली', 'machhli', 'fish', '🐟'],
      'य': ['यात्री', 'yaatri', 'traveller', '🧳'], 'र': ['रोटी', 'roti', 'roti', '🫓'], 'ल': ['लालटेन', 'laalten', 'lantern', '🏮'], 'व': ['वन', 'van', 'forest', '🌲'],
      'श': ['शेर', 'sher', 'lion', '🦁'], 'स': ['सेब', 'seb', 'apple', '🍎'], 'ह': ['हिरन', 'hiran', 'deer', '🦌'],
      'क्ष': ['क्षितिज', 'kshitij', 'horizon', '🌅'], 'त्र': ['त्रिशूल', 'trishool', 'trident', '🔱'], 'ज्ञ': ['ज्ञानी', 'gyaani', 'wise person', '📚'], 'श्र': ['श्रमिक', 'shramik', 'worker', '👷']
    },
    vocab: {
      family: { title: 'परिवार · Family', icon: '👪', items: [['माँ', 'maa', 'mother', '👩'], ['पापा', 'paapaa', 'father', '👨'], ['भाई', 'bhaai', 'brother', '👦'], ['बहन', 'bahan', 'sister', '👧'], ['दादा', 'daadaa', "father's father", '👴'], ['दादी', 'daadi', "father's mother", '👵'], ['चाचा', 'chaachaa', "father's younger brother", '🧔'], ['मामा', 'maamaa', "mother's brother", '🧑']] },
      kitchen: { title: 'रसोई · Kitchen', icon: '🍳', items: [['कटोरी', 'katori', 'small bowl', '🥣'], ['चाकू', 'chaaku', 'knife', '🔪'], ['दूध', 'doodh', 'milk', '🥛'], ['चावल', 'chaawal', 'rice', '🍚'], ['दाल', 'daal', 'lentils', '🍲'], ['नमक', 'namak', 'salt', '🧂'], ['चीनी', 'cheeni', 'sugar', '🍬'], ['चाय', 'chaay', 'tea', '🍵'], ['शहद', 'shahad', 'honey', '🍯']] },
      clothes: { title: 'कपड़े · Clothes', icon: '👕', items: [['कमीज़', 'kameez', 'shirt', '👕'], ['साड़ी', 'saadi', 'sari', '🥻'], ['मोज़े', 'moze', 'socks', '🧦'], ['दस्ताने', 'dastaane', 'gloves', '🧤'], ['फ़्रॉक', 'frock', 'frock', '👗'], ['दुपट्टा', 'dupattaa', 'scarf', '🧣'], ['चप्पल', 'chappal', 'slippers', '🩴']] },
      animals: { title: 'जानवर · Animals', icon: '🐘', items: [['गाय', 'gaay', 'cow', '🐄'], ['कुत्ता', 'kuttaa', 'dog', '🐕'], ['बिल्ली', 'billi', 'cat', '🐈'], ['बाघ', 'baagh', 'tiger', '🐅'], ['घोड़ा', 'ghodaa', 'horse', '🐎'], ['हाथी', 'haathi', 'elephant', '🐘'], ['बंदर', 'bandar', 'monkey', '🐒'], ['चूहा', 'choohaa', 'mouse', '🐭'], ['भेड़', 'bhed', 'sheep', '🐑'], ['ज़ेबरा', 'zebraa', 'zebra', '🦓']] },
      birds: { title: 'पक्षी · Birds', icon: '🦜', items: [['तोता', 'totaa', 'parrot', '🦜'], ['मोर', 'mor', 'peacock', '🦚'], ['मुर्गा', 'murgaa', 'rooster', '🐓'], ['चिड़िया', 'chidiyaa', 'sparrow', '🐦'], ['हंस', 'hans', 'swan', '🦢'], ['बाज़', 'baaz', 'hawk', '🦅']] },
      fruitveg: { title: 'फल-सब्ज़ी · Fruit & veg', icon: '🥕', items: [['आलू', 'aalu', 'potato', '🥔'], ['प्याज़', 'pyaaz', 'onion', '🧅'], ['गाजर', 'gaajar', 'carrot', '🥕'], ['बैंगन', 'baingan', 'brinjal', '🍆'], ['मिर्च', 'mirch', 'chilli', '🌶️'], ['खीरा', 'kheeraa', 'cucumber', '🥒'], ['केला', 'kelaa', 'banana', '🍌'], ['नारियल', 'naariyal', 'coconut', '🥥'], ['नींबू', 'neemboo', 'lemon', '🍋'], ['तरबूज़', 'tarbooz', 'watermelon', '🍉']] },
      body: { title: 'शरीर · Body', icon: '🧍', items: [['आँख', 'aankh', 'eye', '👁️'], ['नाक', 'naak', 'nose', '👃'], ['कान', 'kaan', 'ear', '👂'], ['मुँह', 'munh', 'mouth', '👄'], ['हाथ', 'haath', 'hand', '✋'], ['पैर', 'pair', 'leg', '🦵'], ['दाँत', 'daant', 'tooth', '🦷'], ['बाल', 'baal', 'hair', '💇'], ['सिर', 'sir', 'head', '🙂']] },
      colors: { title: 'रंग · Colours', icon: '🎨', items: [['लाल', 'laal', 'red', '🔴'], ['नीला', 'neelaa', 'blue', '🔵'], ['पीला', 'peelaa', 'yellow', '🟡'], ['हरा', 'haraa', 'green', '🟢'], ['सफ़ेद', 'safed', 'white', '⚪'], ['काला', 'kaalaa', 'black', '⚫'], ['नारंगी', 'naarangi', 'orange', '🟠'], ['बैंगनी', 'baingani', 'purple', '🟣'], ['भूरा', 'bhooraa', 'brown', '🟤']] },
      weather: { title: 'मौसम · Weather', icon: '🌦️', items: [['बारिश', 'baarish', 'rain', '🌧️'], ['धूप', 'dhoop', 'sunshine', '🌞'], ['बादल', 'baadal', 'cloud', '☁️'], ['हवा', 'havaa', 'wind', '💨'], ['बिजली', 'bijli', 'lightning', '⚡'], ['आँधी', 'aandhi', 'storm', '🌪️']] },
      helpers: { title: 'सहायक · Helpers', icon: '🧑‍🌾', items: [['डॉक्टर', 'doctor', 'doctor', '🧑‍⚕️'], ['किसान', 'kisaan', 'farmer', '🧑‍🌾'], ['डाकिया', 'daakiyaa', 'postman', '📮'], ['दर्ज़ी', 'darzi', 'tailor', '🧵'], ['नाई', 'naai', 'barber', '💈'], ['ड्राइवर', 'driver', 'driver', '🚕'], ['रसोइया', 'rasoiyaa', 'cook', '🧑‍🍳']] },
      days: { title: 'दिन · Days', icon: '📅', items: [['सोमवार', 'somvaar', 'Monday', ''], ['मंगलवार', 'mangalvaar', 'Tuesday', ''], ['बुधवार', 'budhvaar', 'Wednesday', ''], ['गुरुवार', 'guruvaar', 'Thursday', ''], ['शुक्रवार', 'shukravaar', 'Friday', ''], ['शनिवार', 'shanivaar', 'Saturday', ''], ['रविवार', 'ravivaar', 'Sunday', '']] }
    },
    /* अनुस्वार ( ं ) and चंद्रबिंदु ( ँ ): [word, roman, english] */
    anusvara: [['अंगूर', 'angoor', 'grapes'], ['संतरा', 'santaraa', 'orange'], ['डंडा', 'dandaa', 'stick'], ['कंघा', 'kanghaa', 'comb'], ['पंखा', 'pankhaa', 'fan'], ['झंडा', 'jhandaa', 'flag'], ['मंदिर', 'mandir', 'temple'], ['गेंद', 'gend', 'ball'], ['पलंग', 'palang', 'bed'], ['शंख', 'shankh', 'conch']],
    chandrabindu: [['चाँद', 'chaand', 'moon'], ['ऊँट', 'oont', 'camel'], ['गाँव', 'gaanv', 'village'], ['साँप', 'saanp', 'snake'], ['बाँसुरी', 'baansuri', 'flute'], ['पूँछ', 'poonchh', 'tail'], ['कुआँ', 'kuaan', 'well'], ['धुआँ', 'dhuaan', 'smoke'], ['आँगन', 'aangan', 'courtyard']],
    /* संयुक्त अक्षर: [word, roman, english, joined letter, half letter, full letter] */
    joined: [['बच्चा', 'bachchaa', 'child', 'च्च', 'च्', 'च'], ['पत्ता', 'pattaa', 'leaf', 'त्त', 'त्', 'त'], ['रस्सी', 'rassi', 'rope', 'स्स', 'स्', 'स'], ['बस्ता', 'bastaa', 'school bag', 'स्त', 'स्', 'त'],
      ['प्यार', 'pyaar', 'love', 'प्य', 'प्', 'य'], ['क्या', 'kyaa', 'what', 'क्य', 'क्', 'य'], ['स्कूल', 'school', 'school', 'स्क', 'स्', 'क'], ['गुब्बारा', 'gubbaaraa', 'balloon', 'ब्ब', 'ब्', 'ब'], ['अच्छा', 'achchhaa', 'good', 'च्छ', 'च्', 'छ'], ['मक्खी', 'makkhi', 'housefly', 'क्ख', 'क्', 'ख']],
    /* र के रूप: below = पदेन (प्र), tr = ट्र / ड्र, reph = रेफ on top (र्म) */
    rForms: [['प्रणाम', 'pranaam', 'greeting', 'below'], ['ग्रह', 'grah', 'planet', 'below'], ['क्रोध', 'krodh', 'anger', 'below'], ['प्रकाश', 'prakaash', 'light', 'below'], ['ब्रश', 'brush', 'brush', 'below'],
      ['ट्रक', 'truck', 'truck', 'tr'], ['ट्रेन', 'train', 'train', 'tr'], ['ड्रम', 'drum', 'drum', 'tr'],
      ['कुर्सी', 'kursi', 'chair', 'reph'], ['गर्मी', 'garmi', 'summer heat', 'reph'], ['सर्दी', 'sardi', 'winter cold', 'reph'], ['बर्फ़', 'barf', 'snow', 'reph'], ['दर्पण', 'darpan', 'mirror', 'reph']],
    synonyms: [['पानी', 'जल', 'water'], ['सूरज', 'सूर्य', 'sun'], ['चाँद', 'चंद्रमा', 'moon'], ['घर', 'मकान', 'house'], ['फूल', 'पुष्प', 'flower'], ['पेड़', 'वृक्ष', 'tree'], ['आँख', 'नेत्र', 'eye'], ['हवा', 'पवन', 'wind'],
      ['धरती', 'पृथ्वी', 'earth'], ['आसमान', 'आकाश', 'sky'], ['माँ', 'माता', 'mother'], ['दोस्त', 'मित्र', 'friend'], ['जंगल', 'वन', 'forest'], ['बादल', 'मेघ', 'cloud'], ['हाथी', 'गज', 'elephant'], ['रात', 'रात्रि', 'night']],
    digits: [['०', 'शून्य', 'shoonya', '0'], ['१', 'एक', 'ek', '1'], ['२', 'दो', 'do', '2'], ['३', 'तीन', 'teen', '3'], ['४', 'चार', 'chaar', '4'], ['५', 'पाँच', 'paanch', '5'], ['६', 'छह', 'chhah', '6'], ['७', 'सात', 'saat', '7'], ['८', 'आठ', 'aath', '8'], ['९', 'नौ', 'nau', '9']],
    opposites: [['आना', 'aanaa', 'जाना', 'jaanaa', 'come / go'], ['हँसना', 'hansnaa', 'रोना', 'ronaa', 'laugh / cry'], ['सच', 'sach', 'झूठ', 'jhooth', 'truth / lie'], ['अमीर', 'ameer', 'गरीब', 'gareeb', 'rich / poor'],
      ['जीत', 'jeet', 'हार', 'haar', 'win / lose'], ['मोटा', 'motaa', 'पतला', 'patlaa', 'fat / thin'], ['सुबह', 'subah', 'शाम', 'shaam', 'morning / evening'], ['खुला', 'khulaa', 'बंद', 'band', 'open / closed'],
      ['भारी', 'bhaari', 'हल्का', 'halkaa', 'heavy / light'], ['साफ़', 'saaf', 'गंदा', 'gandaa', 'clean / dirty'], ['सूखा', 'sookhaa', 'गीला', 'geelaa', 'dry / wet'], ['तेज़', 'tez', 'धीमा', 'dheemaa', 'fast / slow']],
    /* [one, many, a common wrong form] */
    plurals: [['लड़का', 'लड़के', 'लड़काएँ'], ['लड़की', 'लड़कियाँ', 'लड़कें'], ['किताब', 'किताबें', 'किताबे'], ['कुत्ता', 'कुत्ते', 'कुत्तें'], ['कमरा', 'कमरे', 'कमराएँ'], ['चिड़िया', 'चिड़ियाँ', 'चिड़ियें'],
      ['बिल्ली', 'बिल्लियाँ', 'बिल्लीयाँ'], ['नदी', 'नदियाँ', 'नदीएँ'], ['बात', 'बातें', 'बाते'], ['बच्चा', 'बच्चे', 'बच्चें'], ['माला', 'मालाएँ', 'माले'], ['गुड़िया', 'गुड़ियाँ', 'गुड़ियें'], ['घर', 'घर', 'घरें'], ['फल', 'फल', 'फलें']],
    pluralNote: 'Masculine words ending in ा change ा → े (लड़का → लड़के). Masculine words with other endings stay the same (घर → घर). Feminine: ी/ि → ियाँ (लड़की → लड़कियाँ), most others add ें (किताब → किताबें), and ा adds एँ (माला → मालाएँ).',
    /* लिंग: pairs (masculine → feminine) and things to classify */
    genderPairs: [['लड़का', 'लड़की'], ['राजा', 'रानी'], ['घोड़ा', 'घोड़ी'], ['शेर', 'शेरनी'], ['मोर', 'मोरनी'], ['बेटा', 'बेटी'], ['दादा', 'दादी'], ['नाना', 'नानी'], ['चाचा', 'चाची'], ['मामा', 'मामी'],
      ['धोबी', 'धोबिन'], ['माली', 'मालिन'], ['अध्यापक', 'अध्यापिका'], ['देव', 'देवी'], ['बकरा', 'बकरी'], ['हाथी', 'हथिनी']],
    genderThings: [['किताब', 'f'], ['कलम', 'f'], ['आम', 'm'], ['सेब', 'm'], ['नदी', 'f'], ['पहाड़', 'm'], ['मेज़', 'f'], ['दूध', 'm'], ['चाय', 'f'], ['पानी', 'm'], ['घर', 'm'], ['रोटी', 'f'], ['दही', 'm'], ['सड़क', 'f'], ['फूल', 'm'], ['गाड़ी', 'f']],
    genderNote: 'Every Hindi noun is पुल्लिंग (masculine) or स्त्रीलिंग (feminine), even things. To check, say it with अच्छा / अच्छी: अच्छा घर, अच्छी किताब. Feminine forms often end in ी, नी, इन or इका: शेर → शेरनी, माली → मालिन, अध्यापक → अध्यापिका.',
    /* शब्द-भेद: the [bracketed] word is the one to classify */
    parts: [['[राधा] गाना गाती है।', 'n'], ['[मोहन] स्कूल जाता है।', 'n'], ['मेरी [गुड़िया] सुंदर है।', 'n'], ['[दिल्ली] भारत की राजधानी है।', 'n'], ['मेज़ पर [किताब] रखी है।', 'n'],
      ['[वह] मेरी सहेली है।', 'p'], ['[मैं] रोज़ दूध पीती हूँ।', 'p'], ['[तुम] कहाँ जा रहे हो?', 'p'], ['[हम] पार्क में खेलते हैं।', 'p'], ['[वे] बाज़ार गए हैं।', 'p'],
      ['बच्चा [सो] रहा है।', 'v'], ['चिड़िया [उड़] रही है।', 'v'], ['अन्विता किताब [पढ़ती] है।', 'v'], ['माँ खाना [बनाती] हैं।', 'v'], ['कुत्ता [भौंकता] है।', 'v'],
      ['आम [मीठा] है।', 'a'], ['यह [लाल] गुलाब है।', 'a'], ['हाथी [बड़ा] जानवर है।', 'a'], ['मेरे पास [दो] पेंसिलें हैं।', 'a'], ['[सुंदर] तितली उड़ रही है।', 'a']],
    partNames: { n: 'संज्ञा (naming word)', p: 'सर्वनाम (pronoun)', v: 'क्रिया (action word)', a: 'विशेषण (describing word)' },
    /* [sentence, roman, english, word to blank out, two wrong words]. Most blanks test agreement: रहा / रही / रहे */
    sentences: [
      ['मेरा नाम अन्विता है।', 'meraa naam Anvitha hai.', 'My name is Anvitha.', 'मेरा', ['मेरी', 'मेरे']],
      ['मैं तीसरी कक्षा में पढ़ती हूँ।', 'main teesri kakshaa mein padhti hoon.', 'I study in Class 3.', 'पढ़ती', ['पढ़ता', 'पढ़ते']],
      ['राम खेल रहा है।', 'Raam khel rahaa hai.', 'Ram is playing.', 'रहा', ['रही', 'रहे']],
      ['सीता गाना गा रही है।', 'Seetaa gaanaa gaa rahi hai.', 'Sita is singing a song.', 'रही', ['रहा', 'रहे']],
      ['बच्चे पार्क में दौड़ रहे हैं।', 'bachche park mein daud rahe hain.', 'The children are running in the park.', 'हैं', ['है', 'हूँ']],
      ['बारिश में मोर नाचता है।', 'baarish mein mor naachtaa hai.', 'The peacock dances in the rain.', 'नाचता', ['नाचती', 'नाचते']],
      ['चिड़िया पेड़ पर बैठी है।', 'chidiyaa ped par baithi hai.', 'The bird is sitting on the tree.', 'बैठी', ['बैठा', 'बैठे']],
      ['मेरे पापा दफ़्तर जाते हैं।', 'mere paapaa daftar jaate hain.', 'My father goes to the office.', 'जाते', ['जाती', 'जाता']],
      ['हम दीवाली पर दीये जलाते हैं।', 'ham Deewaali par deeye jalaate hain.', 'We light lamps on Diwali.', 'दीये', ['किताबें', 'बादल']],
      ['सूरज पूरब में निकलता है।', 'sooraj poorab mein nikaltaa hai.', 'The sun rises in the east.', 'पूरब', ['पश्चिम', 'नीचे']],
      ['कृपया दरवाज़ा बंद करो।', 'kripayaa darwaazaa band karo.', 'Please close the door.', 'बंद', ['खाना', 'सोना']],
      ['मुझे भूख लगी है।', 'mujhe bhookh lagi hai.', 'I am hungry.', 'लगी', ['लगा', 'लगे']],
      ['क्या आप मेरी मदद करेंगे?', 'kyaa aap meri madad karenge?', 'Will you help me?', 'मदद', ['मेज़', 'नदी']],
      ['धन्यवाद, दीदी!', 'dhanyavaad, didi!', 'Thank you, didi!', 'धन्यवाद', ['नमक', 'बादल']]
    ],
    /* अपठित गद्यांश: original passages. Questions: [question, answer, wrong, wrong] */
    passages: [
      { title: 'मेरा बगीचा', en: 'My garden', text: 'मेरे घर के पीछे एक छोटा बगीचा है। उसमें गुलाब, गेंदा और चमेली के फूल हैं। मेरे दादाजी रोज़ सुबह पौधों को पानी देते हैं। शाम को मैं बगीचे में तितलियाँ देखती हूँ।',
        trans: 'Behind my house there is a small garden. It has roses, marigolds and jasmine. My grandfather waters the plants every morning. In the evening I watch butterflies in the garden.',
        qs: [['बगीचा कहाँ है? (Where is the garden?)', 'घर के पीछे', 'घर के सामने', 'स्कूल में'], ['पौधों को पानी कौन देता है? (Who waters the plants?)', 'दादाजी', 'माँ', 'अन्विता'], ['शाम को अन्विता क्या देखती है? (What does she watch?)', 'तितलियाँ', 'तारे', 'बादल']] },
      { title: 'बेंगलुरु की मेट्रो', en: 'Bengaluru’s metro', text: 'बेंगलुरु एक बड़ा शहर है। यहाँ की मेट्रो को ‘नम्मा मेट्रो’ कहते हैं। मेट्रो बहुत तेज़ चलती है। अन्विता अपने पापा के साथ मेट्रो से लालबाग़ गई। वहाँ उसने बहुत सारे फूल देखे।',
        trans: 'Bengaluru is a big city. Its metro is called “Namma Metro”. The metro is very fast. Anvitha went to Lalbagh by metro with her father. She saw lots of flowers there.',
        qs: [['बेंगलुरु की मेट्रो को क्या कहते हैं? (What is the metro called?)', 'नम्मा मेट्रो', 'दिल्ली मेट्रो', 'लाल मेट्रो'], ['अन्विता किसके साथ गई? (Who did she go with?)', 'पापा के साथ', 'दादी के साथ', 'सहेली के साथ'], ['अन्विता कहाँ गई? (Where did she go?)', 'लालबाग़', 'स्कूल', 'बाज़ार']] },
      { title: 'हमारी गाय', en: 'Our cow', text: 'हमारे गाँव में एक गाय है। उसका नाम गौरी है। गौरी का रंग सफ़ेद है। वह हरी घास खाती है और हमें मीठा दूध देती है। हम गौरी से बहुत प्यार करते हैं।',
        trans: 'There is a cow in our village. Her name is Gauri. Gauri is white. She eats green grass and gives us sweet milk. We love Gauri very much.',
        qs: [['गाय का नाम क्या है? (The cow’s name?)', 'गौरी', 'मोती', 'राधा'], ['गौरी का रंग कैसा है? (What colour is she?)', 'सफ़ेद', 'काला', 'भूरा'], ['गौरी क्या खाती है? (What does she eat?)', 'हरी घास', 'रोटी', 'फल']] },
      { title: 'बारिश का दिन', en: 'A rainy day', text: 'आज सुबह से बारिश हो रही है। आसमान में काले बादल हैं। रोहन और मीना ने कागज़ की नाव बनाई। उन्होंने नाव पानी में छोड़ी। नाव तैरती हुई दूर चली गई।',
        trans: 'It has been raining since morning. There are dark clouds in the sky. Rohan and Meena made a paper boat. They put it in the water. The boat floated far away.',
        qs: [['आसमान में कैसे बादल हैं? (What clouds are in the sky?)', 'काले', 'सफ़ेद', 'लाल'], ['बच्चों ने क्या बनाया? (What did the children make?)', 'कागज़ की नाव', 'पतंग', 'घर'], ['नाव का क्या हुआ? (What happened to the boat?)', 'दूर चली गई', 'डूब गई', 'फट गई']] }
    ]
  }
};

/* number names 0–50 */
(() => {
  const kn = A.LANGS.kn, hi = A.LANGS.hi;
  const knW = ['ಸೊನ್ನೆ', 'ಒಂದು', 'ಎರಡು', 'ಮೂರು', 'ನಾಲ್ಕು', 'ಐದು', 'ಆರು', 'ಏಳು', 'ಎಂಟು', 'ಒಂಬತ್ತು', 'ಹತ್ತು',
    'ಹನ್ನೊಂದು', 'ಹನ್ನೆರಡು', 'ಹದಿಮೂರು', 'ಹದಿನಾಲ್ಕು', 'ಹದಿನೈದು', 'ಹದಿನಾರು', 'ಹದಿನೇಳು', 'ಹದಿನೆಂಟು', 'ಹತ್ತೊಂಬತ್ತು', 'ಇಪ್ಪತ್ತು'];
  const knR = ['sonne', 'ondu', 'eradu', 'mooru', 'naalku', 'aidu', 'aaru', 'elu', 'entu', 'ombattu', 'hattu',
    'hannondu', 'hanneradu', 'hadimooru', 'hadinaalku', 'hadinaidu', 'hadinaaru', 'hadinelu', 'hadinentu', 'hattombattu', 'ippattu'];
  const endW = ['ತ್ತೊಂದು', 'ತ್ತೆರಡು', 'ತ್ಮೂರು', 'ತ್ನಾಲ್ಕು', 'ತ್ತೈದು', 'ತ್ತಾರು', 'ತ್ತೇಳು', 'ತ್ತೆಂಟು', 'ತ್ತೊಂಬತ್ತು'];
  const endR = ['tondu', 'teradu', 'mooru', 'naalku', 'taidu', 'taaru', 'telu', 'tentu', 'tombattu'];
  [['ಇಪ್ಪ', 'ippat'], ['ಮೂವ', 'moovat'], ['ನಲವ', 'nalavat']].forEach(([s, r], t) => {
    if (t) { knW.push(s + 'ತ್ತು'); knR.push(r + 'tu'); }
    endW.forEach((e, i) => { knW.push(s + e); knR.push(r + endR[i]); });
  });
  knW.push('ಐವತ್ತು'); knR.push('aivattu');
  const hiW = ['शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस', 'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस', 'बीस',
    'इक्कीस', 'बाईस', 'तेईस', 'चौबीस', 'पच्चीस', 'छब्बीस', 'सत्ताईस', 'अट्ठाईस', 'उनतीस', 'तीस', 'इकतीस', 'बत्तीस', 'तैंतीस', 'चौंतीस', 'पैंतीस', 'छत्तीस', 'सैंतीस', 'अड़तीस', 'उनतालीस', 'चालीस',
    'इकतालीस', 'बयालीस', 'तैंतालीस', 'चवालीस', 'पैंतालीस', 'छियालीस', 'सैंतालीस', 'अड़तालीस', 'उनचास', 'पचास'];
  const hiR = ['shoonya', 'ek', 'do', 'teen', 'chaar', 'paanch', 'chhah', 'saat', 'aath', 'nau', 'das', 'gyaarah', 'baarah', 'terah', 'chaudah', 'pandrah', 'solah', 'satrah', 'athaarah', 'unnees', 'bees',
    'ikkees', 'baaees', 'teis', 'chaubees', 'pachchees', 'chhabbees', 'sattaaees', 'atthaaees', 'untees', 'tees', 'ikattees', 'battees', 'taintees', 'chauntees', 'paintees', 'chhattees', 'saintees', 'adtees', 'untaalees', 'chaalees',
    'iktaalees', 'bayaalees', 'taintaalees', 'chavaalees', 'paintaalees', 'chhiyaalees', 'saintaalees', 'adtaalees', 'unchaas', 'pachaas'];
  kn.numWords = knW.map((w, i) => [w, knR[i]]);
  hi.numWords = hiW.map((w, i) => [w, hiR[i]]);
})();
