'use strict';
/* Content for Kannada (kn) and Hindi (hi). Item format: [word, roman, english, emoji] */
A.LANGS = {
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
    letterWords: {
      'ಅ': ['ಅಮ್ಮ', 'amma', 'mother', '👩'], 'ಆ': ['ಆನೆ', 'aane', 'elephant', '🐘'], 'ಇ': ['ಇಲಿ', 'ili', 'mouse', '🐭'], 'ಈ': ['ಈಜು', 'eeju', 'swimming', '🏊'],
      'ಉ': ['ಉಂಗುರ', 'ungura', 'ring', '💍'], 'ಊ': ['ಊಟ', 'oota', 'meal', '🍛'], 'ಋ': ['ಋಷಿ', 'rushi', 'sage', '🧘'], 'ಎ': ['ಎಲೆ', 'ele', 'leaf', '🍃'],
      'ಏ': ['ಏಣಿ', 'eni', 'ladder', ''], 'ಐ': ['ಐದು', 'aidu', 'five', '5️⃣'], 'ಒ': ['ಒಂಟೆ', 'onte', 'camel', '🐪'], 'ಓ': ['ಓಟ', 'ota', 'run', '🏃'],
      'ಔ': ['ಔಷಧ', 'aushadha', 'medicine', '💊'], 'ಅಂ': ['ಅಂಗಡಿ', 'angadi', 'shop', '🏪'],
      'ಕ': ['ಕಮಲ', 'kamala', 'lotus', '🪷'], 'ಖ': ['ಖಗ', 'khaga', 'bird', '🐦'], 'ಗ': ['ಗಡಿಯಾರ', 'gadiyaara', 'clock', '🕰️'], 'ಘ': ['ಘಂಟೆ', 'ghante', 'bell', '🔔'],
      'ಚ': ['ಚಮಚ', 'chamacha', 'spoon', '🥄'], 'ಛ': ['ಛತ್ರಿ', 'chhatri', 'umbrella', '☂️'], 'ಜ': ['ಜಿಂಕೆ', 'jinke', 'deer', '🦌'], 'ಝ': ['ಝರಿ', 'jhari', 'stream', '🏞️'],
      'ಟ': ['ಟೋಪಿ', 'topi', 'cap', '🧢'], 'ಡ': ['ಡಬ್ಬಿ', 'dabbi', 'box', '📦'], 'ಣ': ['ಹಣ', 'hana (ಣ in the middle)', 'money', '💰'],
      'ತ': ['ತಟ್ಟೆ', 'tatte', 'plate', '🍽️'], 'ದ': ['ದ್ರಾಕ್ಷಿ', 'draakshi', 'grapes', '🍇'], 'ಧ': ['ಧ್ವಜ', 'dhvaja', 'flag', '🚩'], 'ನ': ['ನವಿಲು', 'navilu', 'peacock', '🦚'],
      'ಪ': ['ಪುಸ್ತಕ', 'pustaka', 'book', '📖'], 'ಫ': ['ಫಲ', 'phala', 'fruit', '🍎'], 'ಬ': ['ಬಸ್', 'bus', 'bus', '🚌'], 'ಭ': ['ಭೂಮಿ', 'bhoomi', 'earth', '🌍'], 'ಮ': ['ಮರ', 'mara', 'tree', '🌳'],
      'ರ': ['ರೈಲು', 'railu', 'train', '🚆'], 'ಲ': ['ಲಂಗ', 'langa', 'skirt', '👗'], 'ವ': ['ವಜ್ರ', 'vajra', 'diamond', '💎'], 'ಶ': ['ಶಂಖ', 'shankha', 'conch', '🐚'],
      'ಸ': ['ಸೇಬು', 'sebu', 'apple', '🍎'], 'ಹ': ['ಹೂವು', 'hoovu', 'flower', '🌸'], 'ಳ': ['ಬಳೆ', 'bale (ಳ in the middle)', 'bangle', '💫']
    },
    vocab: {
      family: { title: 'Family', icon: '👪', items: [['ಅಮ್ಮ', 'amma', 'mother', '👩'], ['ಅಪ್ಪ', 'appa', 'father', '👨'], ['ಅಣ್ಣ', 'anna', 'elder brother', '👦'], ['ಅಕ್ಕ', 'akka', 'elder sister', '👧'], ['ತಮ್ಮ', 'tamma', 'younger brother', '🧒'], ['ತಂಗಿ', 'tangi', 'younger sister', '👧'], ['ತಾತ', 'taata', 'grandfather', '👴'], ['ಅಜ್ಜಿ', 'ajji', 'grandmother', '👵']] },
      animals: { title: 'Animals', icon: '🐘', items: [['ಆನೆ', 'aane', 'elephant', '🐘'], ['ಹಸು', 'hasu', 'cow', '🐄'], ['ನಾಯಿ', 'naayi', 'dog', '🐕'], ['ಬೆಕ್ಕು', 'bekku', 'cat', '🐈'], ['ಹುಲಿ', 'huli', 'tiger', '🐅'], ['ಸಿಂಹ', 'simha', 'lion', '🦁'], ['ಕುದುರೆ', 'kudure', 'horse', '🐎'], ['ಮೀನು', 'meenu', 'fish', '🐟'], ['ಹಕ್ಕಿ', 'hakki', 'bird', '🐦'], ['ಇಲಿ', 'ili', 'mouse', '🐭'], ['ಕೋತಿ', 'koti', 'monkey', '🐒'], ['ಮೊಲ', 'mola', 'rabbit', '🐇']] },
      fruits: { title: 'Fruits', icon: '🍎', items: [['ಮಾವಿನಹಣ್ಣು', 'maavinahannu', 'mango', '🥭'], ['ಬಾಳೆಹಣ್ಣು', 'baalehannu', 'banana', '🍌'], ['ಸೇಬು', 'sebu', 'apple', '🍎'], ['ದ್ರಾಕ್ಷಿ', 'draakshi', 'grapes', '🍇'], ['ಕಲ್ಲಂಗಡಿ', 'kallangadi', 'watermelon', '🍉'], ['ಕಿತ್ತಳೆ', 'kittale', 'orange', '🍊'], ['ತೆಂಗಿನಕಾಯಿ', 'tenginakaayi', 'coconut', '🥥']] },
      colors: { title: 'Colours', icon: '🎨', items: [['ಕೆಂಪು', 'kempu', 'red', '🔴'], ['ನೀಲಿ', 'neeli', 'blue', '🔵'], ['ಹಳದಿ', 'haladi', 'yellow', '🟡'], ['ಹಸಿರು', 'hasiru', 'green', '🟢'], ['ಬಿಳಿ', 'bili', 'white', '⚪'], ['ಕಪ್ಪು', 'kappu', 'black', '⚫']] },
      body: { title: 'Body', icon: '🧍', items: [['ಕಣ್ಣು', 'kannu', 'eye', '👁️'], ['ಮೂಗು', 'moogu', 'nose', '👃'], ['ಕಿವಿ', 'kivi', 'ear', '👂'], ['ಬಾಯಿ', 'baayi', 'mouth', '👄'], ['ಕೈ', 'kai', 'hand', '✋'], ['ಕಾಲು', 'kaalu', 'leg / foot', '🦶'], ['ಹಲ್ಲು', 'hallu', 'tooth', '🦷'], ['ತಲೆ', 'tale', 'head', '🙂']] },
      nature: { title: 'Nature', icon: '🌳', items: [['ಸೂರ್ಯ', 'soorya', 'sun', '☀️'], ['ಚಂದ್ರ', 'chandra', 'moon', '🌙'], ['ನೀರು', 'neeru', 'water', '💧'], ['ಮರ', 'mara', 'tree', '🌳'], ['ಹೂವು', 'hoovu', 'flower', '🌸'], ['ಮಳೆ', 'male', 'rain', '🌧️'], ['ನದಿ', 'nadi', 'river', '🏞️'], ['ಬೆಟ್ಟ', 'betta', 'hill', '⛰️']] },
      numbers: { title: 'Numbers 1–10', icon: '🔟', items: [['ಒಂದು', 'ondu', '1 – one', '1️⃣'], ['ಎರಡು', 'eradu', '2 – two', '2️⃣'], ['ಮೂರು', 'mooru', '3 – three', '3️⃣'], ['ನಾಲ್ಕು', 'naalku', '4 – four', '4️⃣'], ['ಐದು', 'aidu', '5 – five', '5️⃣'], ['ಆರು', 'aaru', '6 – six', '6️⃣'], ['ಏಳು', 'elu', '7 – seven', '7️⃣'], ['ಎಂಟು', 'entu', '8 – eight', '8️⃣'], ['ಒಂಬತ್ತು', 'ombattu', '9 – nine', '9️⃣'], ['ಹತ್ತು', 'hattu', '10 – ten', '🔟']] },
      days: { title: 'Days of the week', icon: '📅', items: [['ಸೋಮವಾರ', 'somavaara', 'Monday', ''], ['ಮಂಗಳವಾರ', 'mangalavaara', 'Tuesday', ''], ['ಬುಧವಾರ', 'budhavaara', 'Wednesday', ''], ['ಗುರುವಾರ', 'guruvaara', 'Thursday', ''], ['ಶುಕ್ರವಾರ', 'shukravaara', 'Friday', ''], ['ಶನಿವಾರ', 'shanivaara', 'Saturday', ''], ['ಭಾನುವಾರ', 'bhaanuvaara', 'Sunday', '']] }
    },
    digits: [['೦', 'ಸೊನ್ನೆ', 'sonne', '0'], ['೧', 'ಒಂದು', 'ondu', '1'], ['೨', 'ಎರಡು', 'eradu', '2'], ['೩', 'ಮೂರು', 'mooru', '3'], ['೪', 'ನಾಲ್ಕು', 'naalku', '4'], ['೫', 'ಐದು', 'aidu', '5'], ['೬', 'ಆರು', 'aaru', '6'], ['೭', 'ಏಳು', 'elu', '7'], ['೮', 'ಎಂಟು', 'entu', '8'], ['೯', 'ಒಂಬತ್ತು', 'ombattu', '9']],
    sentences: [
      ['ನಮಸ್ಕಾರ!', 'namaskaara!', 'Hello!'], ['ಶುಭೋದಯ.', 'shubhodaya.', 'Good morning.'], ['ಧನ್ಯವಾದಗಳು.', 'dhanyavaadagalu.', 'Thank you.'],
      ['ನನ್ನ ಹೆಸರು ಅನ್ವಿತಾ.', 'nanna hesaru Anvitha.', 'My name is Anvitha.'], ['ಇದು ಮರ.', 'idu mara.', 'This is a tree.'], ['ಅದು ಆನೆ.', 'adu aane.', 'That is an elephant.'],
      ['ಇದು ನನ್ನ ಪುಸ್ತಕ.', 'idu nanna pustaka.', 'This is my book.'], ['ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ.', 'naanu shaalege hoguttene.', 'I go to school.'],
      ['ನನಗೆ ಮಾವಿನಹಣ್ಣು ಇಷ್ಟ.', 'nanage maavinahannu ishta.', 'I like mangoes.'], ['ಅಮ್ಮ ಅಡುಗೆ ಮಾಡುತ್ತಾರೆ.', 'amma aduge maaduttaare.', 'Mother cooks.'],
      ['ಹಸು ಹಾಲು ಕೊಡುತ್ತದೆ.', 'hasu haalu koduttade.', 'The cow gives milk.'], ['ನಾನು ನೀರು ಕುಡಿಯುತ್ತೇನೆ.', 'naanu neeru kudiyuttene.', 'I drink water.']
    ],
    opposites: [['ದೊಡ್ಡ', 'dodda', 'ಚಿಕ್ಕ', 'chikka', 'big / small'], ['ಹಗಲು', 'hagalu', 'ರಾತ್ರಿ', 'raatri', 'day / night'], ['ಮೇಲೆ', 'mele', 'ಕೆಳಗೆ', 'kelage', 'up / down'], ['ಬಿಸಿ', 'bisi', 'ತಂಪು', 'tampu', 'hot / cold'], ['ಒಳ್ಳೆಯ', 'olleya', 'ಕೆಟ್ಟ', 'kette', 'good / bad'], ['ಹೊಸ', 'hosa', 'ಹಳೆಯ', 'haleya', 'new / old'], ['ಉದ್ದ', 'udda', 'ಗಿಡ್ಡ', 'giddha', 'long / short']],
    plurals: [['ಮರ', 'ಮರಗಳು'], ['ಪುಸ್ತಕ', 'ಪುಸ್ತಕಗಳು'], ['ಹಕ್ಕಿ', 'ಹಕ್ಕಿಗಳು'], ['ಹೂವು', 'ಹೂವುಗಳು'], ['ಆನೆ', 'ಆನೆಗಳು'], ['ಮಗು', 'ಮಕ್ಕಳು'], ['ಹಣ್ಣು', 'ಹಣ್ಣುಗಳು']],
    pluralNote: 'Add “ಗಳು” (galu) to make many: ಮರ → ಮರಗಳು. (A few words change: ಮಗು → ಮಕ್ಕಳು)'
  },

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
      { title: 'संयुक्त (joined)', letters: ['क्ष', 'त्र', 'ज्ञ'] }
    ],
    signs: [['ा', 'aa'], ['ि', 'i'], ['ी', 'ee'], ['ु', 'u'], ['ू', 'oo'], ['ृ', 'ri'], ['े', 'e'], ['ै', 'ai'], ['ो', 'o'], ['ौ', 'au'], ['ं', 'an'], ['ः', 'ah']],
    quizSigns: ['ा', 'ि', 'ी', 'ु', 'ू', 'े', 'ै', 'ो', 'ौ'],
    noMatra: ['ङ', 'ञ', 'क्ष', 'त्र', 'ज्ञ'],
    letterWords: {
      'अ': ['अनार', 'anaar', 'pomegranate', ''], 'आ': ['आम', 'aam', 'mango', '🥭'], 'इ': ['इमली', 'imli', 'tamarind', ''], 'ई': ['ईख', 'eekh', 'sugarcane', ''],
      'उ': ['उल्लू', 'ullu', 'owl', '🦉'], 'ऊ': ['ऊन', 'oon', 'wool', '🧶'], 'ऋ': ['ऋषि', 'rishi', 'sage', '🧘'], 'ए': ['एक', 'ek', 'one', '1️⃣'],
      'ऐ': ['ऐनक', 'ainak', 'spectacles', '👓'], 'ओ': ['ओखली', 'okhli', 'mortar', ''], 'औ': ['औरत', 'aurat', 'woman', '👩'], 'अं': ['अंगूर', 'angoor', 'grapes', '🍇'],
      'क': ['कबूतर', 'kabootar', 'pigeon', '🕊️'], 'ख': ['खरगोश', 'khargosh', 'rabbit', '🐰'], 'ग': ['गाय', 'gaay', 'cow', '🐄'], 'घ': ['घर', 'ghar', 'house', '🏠'],
      'च': ['चम्मच', 'chammach', 'spoon', '🥄'], 'छ': ['छतरी', 'chhatri', 'umbrella', '☂️'], 'ज': ['जहाज़', 'jahaaz', 'ship', '🚢'], 'झ': ['झंडा', 'jhanda', 'flag', '🚩'],
      'ट': ['टमाटर', 'tamaatar', 'tomato', '🍅'], 'ठ': ['ठेला', 'thela', 'handcart', ''], 'ड': ['डमरू', 'damru', 'damaru drum', ''], 'ढ': ['ढोल', 'dhol', 'drum', '🥁'],
      'त': ['तरबूज़', 'tarbooz', 'watermelon', '🍉'], 'थ': ['थाली', 'thaali', 'plate', '🍽️'], 'द': ['दरवाज़ा', 'darwaaza', 'door', '🚪'], 'ध': ['धनुष', 'dhanush', 'bow', '🏹'], 'न': ['नल', 'nal', 'tap', '🚰'],
      'प': ['पतंग', 'patang', 'kite', '🪁'], 'फ': ['फल', 'phal', 'fruit', '🍎'], 'ब': ['बतख', 'batakh', 'duck', '🦆'], 'भ': ['भालू', 'bhaalu', 'bear', '🐻'], 'म': ['मछली', 'machhli', 'fish', '🐟'],
      'य': ['यज्ञ', 'yagya', 'holy fire ritual', ''], 'र': ['रथ', 'rath', 'chariot', ''], 'ल': ['लट्टू', 'lattoo', 'spinning top', ''], 'व': ['वन', 'van', 'forest', '🌲'],
      'श': ['शेर', 'sher', 'lion', '🦁'], 'ष': ['षट्कोण', 'shatkon', 'hexagon', '⬡'], 'स': ['सेब', 'seb', 'apple', '🍎'], 'ह': ['हाथी', 'haathi', 'elephant', '🐘'],
      'क्ष': ['क्षत्रिय', 'kshatriya', 'warrior', ''], 'त्र': ['त्रिशूल', 'trishul', 'trident', ''], 'ज्ञ': ['ज्ञानी', 'gyaani', 'wise person', '']
    },
    vocab: {
      family: { title: 'Family', icon: '👪', items: [['माँ', 'maa', 'mother', '👩'], ['पापा', 'paapaa', 'father', '👨'], ['भाई', 'bhaai', 'brother', '👦'], ['बहन', 'bahan', 'sister', '👧'], ['दादा', 'daada', "father's father", '👴'], ['दादी', 'daadi', "father's mother", '👵'], ['नाना', 'naana', "mother's father", '👴'], ['नानी', 'naani', "mother's mother", '👵']] },
      animals: { title: 'Animals', icon: '🐘', items: [['हाथी', 'haathi', 'elephant', '🐘'], ['गाय', 'gaay', 'cow', '🐄'], ['कुत्ता', 'kutta', 'dog', '🐕'], ['बिल्ली', 'billi', 'cat', '🐈'], ['शेर', 'sher', 'lion', '🦁'], ['बाघ', 'baagh', 'tiger', '🐅'], ['घोड़ा', 'ghoda', 'horse', '🐎'], ['मछली', 'machhli', 'fish', '🐟'], ['चिड़िया', 'chidiya', 'bird', '🐦'], ['चूहा', 'choohaa', 'mouse', '🐭'], ['बंदर', 'bandar', 'monkey', '🐒'], ['खरगोश', 'khargosh', 'rabbit', '🐰']] },
      fruits: { title: 'Fruits', icon: '🍎', items: [['आम', 'aam', 'mango', '🥭'], ['केला', 'kela', 'banana', '🍌'], ['सेब', 'seb', 'apple', '🍎'], ['अंगूर', 'angoor', 'grapes', '🍇'], ['तरबूज़', 'tarbooz', 'watermelon', '🍉'], ['संतरा', 'santara', 'orange', '🍊'], ['नारियल', 'nariyal', 'coconut', '🥥']] },
      colors: { title: 'Colours', icon: '🎨', items: [['लाल', 'laal', 'red', '🔴'], ['नीला', 'neela', 'blue', '🔵'], ['पीला', 'peela', 'yellow', '🟡'], ['हरा', 'hara', 'green', '🟢'], ['सफ़ेद', 'safed', 'white', '⚪'], ['काला', 'kaala', 'black', '⚫']] },
      body: { title: 'Body', icon: '🧍', items: [['आँख', 'aankh', 'eye', '👁️'], ['नाक', 'naak', 'nose', '👃'], ['कान', 'kaan', 'ear', '👂'], ['मुँह', 'munh', 'mouth', '👄'], ['हाथ', 'haath', 'hand', '✋'], ['पैर', 'pair', 'foot / leg', '🦶'], ['दाँत', 'daant', 'tooth', '🦷'], ['सिर', 'sir', 'head', '🙂']] },
      nature: { title: 'Nature', icon: '🌳', items: [['सूरज', 'sooraj', 'sun', '☀️'], ['चाँद', 'chaand', 'moon', '🌙'], ['पानी', 'paani', 'water', '💧'], ['पेड़', 'ped', 'tree', '🌳'], ['फूल', 'phool', 'flower', '🌸'], ['बारिश', 'baarish', 'rain', '🌧️'], ['नदी', 'nadi', 'river', '🏞️'], ['पहाड़', 'pahaad', 'mountain', '⛰️']] },
      numbers: { title: 'Numbers 1–10', icon: '🔟', items: [['एक', 'ek', '1 – one', '1️⃣'], ['दो', 'do', '2 – two', '2️⃣'], ['तीन', 'teen', '3 – three', '3️⃣'], ['चार', 'chaar', '4 – four', '4️⃣'], ['पाँच', 'paanch', '5 – five', '5️⃣'], ['छह', 'chhah', '6 – six', '6️⃣'], ['सात', 'saat', '7 – seven', '7️⃣'], ['आठ', 'aath', '8 – eight', '8️⃣'], ['नौ', 'nau', '9 – nine', '9️⃣'], ['दस', 'das', '10 – ten', '🔟']] },
      days: { title: 'Days of the week', icon: '📅', items: [['सोमवार', 'somvaar', 'Monday', ''], ['मंगलवार', 'mangalvaar', 'Tuesday', ''], ['बुधवार', 'budhvaar', 'Wednesday', ''], ['गुरुवार', 'guruvaar', 'Thursday', ''], ['शुक्रवार', 'shukravaar', 'Friday', ''], ['शनिवार', 'shanivaar', 'Saturday', ''], ['रविवार', 'ravivaar', 'Sunday', '']] }
    },
    digits: [['०', 'शून्य', 'shoonya', '0'], ['१', 'एक', 'ek', '1'], ['२', 'दो', 'do', '2'], ['३', 'तीन', 'teen', '3'], ['४', 'चार', 'chaar', '4'], ['५', 'पाँच', 'paanch', '5'], ['६', 'छह', 'chhah', '6'], ['७', 'सात', 'saat', '7'], ['८', 'आठ', 'aath', '8'], ['९', 'नौ', 'nau', '9']],
    sentences: [
      ['नमस्ते!', 'namaste!', 'Hello!'], ['शुभ प्रभात।', 'shubh prabhaat.', 'Good morning.'], ['धन्यवाद।', 'dhanyavaad.', 'Thank you.'],
      ['मेरा नाम अन्विता है।', 'meraa naam Anvitha hai.', 'My name is Anvitha.'], ['यह आम है।', 'yah aam hai.', 'This is a mango.'], ['वह हाथी है।', 'vah haathi hai.', 'That is an elephant.'],
      ['यह मेरी किताब है।', 'yah meri kitaab hai.', 'This is my book.'], ['मैं स्कूल जाती हूँ।', 'main school jaati hoon.', 'I go to school.'],
      ['मुझे आम पसंद है।', 'mujhe aam pasand hai.', 'I like mangoes.'], ['माँ खाना बनाती हैं।', 'maa khaana banaati hain.', 'Mother cooks food.'],
      ['गाय दूध देती है।', 'gaay doodh deti hai.', 'The cow gives milk.'], ['मैं पानी पीती हूँ।', 'main paani peeti hoon.', 'I drink water.']
    ],
    opposites: [['बड़ा', 'bada', 'छोटा', 'chhota', 'big / small'], ['दिन', 'din', 'रात', 'raat', 'day / night'], ['ऊपर', 'oopar', 'नीचे', 'neeche', 'up / down'], ['गर्म', 'garm', 'ठंडा', 'thanda', 'hot / cold'], ['अच्छा', 'achchha', 'बुरा', 'bura', 'good / bad'], ['हँसना', 'hansna', 'रोना', 'rona', 'laugh / cry'], ['आना', 'aana', 'जाना', 'jaana', 'come / go']],
    plurals: [['लड़का', 'लड़के'], ['लड़की', 'लड़कियाँ'], ['किताब', 'किताबें'], ['कुत्ता', 'कुत्ते'], ['घोड़ा', 'घोड़े'], ['चिड़िया', 'चिड़ियाँ'], ['बिल्ली', 'बिल्लियाँ']],
    pluralNote: 'Hindi plurals change the ending: लड़का → लड़के, किताब → किताबें, लड़की → लड़कियाँ.',
    gender: [['लड़का', 'm'], ['लड़की', 'f'], ['राजा', 'm'], ['रानी', 'f'], ['घोड़ा', 'm'], ['गाय', 'f'], ['किताब', 'f'], ['कलम', 'f'], ['आम', 'm'], ['सेब', 'm'], ['नदी', 'f'], ['चिड़िया', 'f'], ['कुत्ता', 'm'], ['बिल्ली', 'f'], ['पहाड़', 'm'], ['मेज़', 'f']]
  }
};
