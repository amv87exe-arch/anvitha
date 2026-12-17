'use strict';
/* Learning journeys for the English line: each lesson id maps to its steps (see learn.js for the player). */
(A.learn = A.learn || {}).english = {
  'c3-alphabet': [
    { type: 'explain', title: 'Meet the alphabet', art: '🔤✏️',
      text: 'The English alphabet has <b>26 letters</b>, from a to z. Five of them, a, e, i, o and u, are called <b>vowels</b>. The other 21 letters, like b, c, d and m, are called <b>consonants</b>.',
      example: 'Look: in the word “mango”, a and o are vowels, and m, n and g are consonants.',
      fact: 'The letter e is the most used letter in English words.' },
    { type: 'sort', title: 'Vowel or consonant?', prompt: 'Is this letter a vowel or a consonant?',
      groups: ['Vowel', 'Consonant'],
      items: [
        { text: 'a', group: 'Vowel' }, { text: 'k', group: 'Consonant' }, { text: 'e', group: 'Vowel' },
        { text: 'm', group: 'Consonant' }, { text: 'o', group: 'Vowel' }, { text: 't', group: 'Consonant' },
        { text: 'u', group: 'Vowel' }, { text: 'r', group: 'Consonant' }, { text: 'i', group: 'Vowel' }
      ] },
    { type: 'explain', title: 'Lining up words', art: '🍎🍌🍒',
      text: 'Putting words in <b>ABC order</b> means arranging them by their first letter, just like the alphabet: apple, banana, cherry. If two words start with the same letter, look at the <b>second letter</b>. If those match too, look at the third.',
      example: 'Look: “cat” comes before “cup” because a comes before u. “ball” comes before “bat” because l comes before t.' },
    { type: 'order', title: 'Put them in ABC order', prompt: 'Arrange these words in alphabetical order.',
      items: ['ant', 'ball', 'bat', 'cup', 'dog', 'egg'] },
    { type: 'explain', title: 'Using a dictionary', art: '📖🔍',
      text: 'A <b>dictionary</b> lists words in ABC order. It tells us the <b>meaning</b> and the correct spelling of each word. The two <b>guide words</b> at the top of a page show the first and the last word on that page.',
      example: 'Look: if the guide words are “bag” and “bell”, the word “bat” is on that page, but “bird” is not.' },
    { type: 'fill', title: 'Dictionary detective', prompt: 'Choose the right answer.',
      items: [
        { text: 'A dictionary helps us find the ___ and spellings of words.', options: ['meanings', 'pictures', 'prices'], answer: 'meanings' },
        { text: 'Guide words “bag – bell”: the word “bed” ___ on this page.', options: ['is', 'is not'], answer: 'is', why: '“bed” comes after “bag” and before “bell” (d comes before l).' },
        { text: 'Guide words “bag – bell”: the word “bus” ___ on this page.', options: ['is', 'is not'], answer: 'is not', why: 'u comes after e, so “bus” comes after “bell”.' },
        { text: 'There are ___ vowels in the English alphabet.', options: ['five', 'six', 'ten'], answer: 'five', why: 'The vowels are a, e, i, o and u.' }
      ] }
  ],
  'c3-nouns': [
    { type: 'explain', title: 'Naming words', art: '👧🏞️🐕✏️',
      text: 'A <b>noun</b> is a naming word. It names a person, a place, an animal or a thing. Teacher, park, dog and pencil are all nouns.',
      example: 'Look: “The farmer (person) took his cow (animal) to the market (place) in a cart (thing).”' },
    { type: 'tapwords', title: 'Spot the nouns', prompt: 'Tap every noun (naming word).',
      items: [
        { sentence: 'The parrot is green.', answers: ['parrot'] },
        { sentence: 'My mother bought idli at the market.', answers: ['mother', 'idli', 'market'] },
        { sentence: 'The dog sleeps under the table.', answers: ['dog', 'table'] }
      ] },
    { type: 'explain', title: 'Common or proper?', art: '🏙️👧',
      text: 'A <b>common noun</b> is a general name, like city, river, girl or teacher. A <b>proper noun</b> is the special name of one particular person, place or thing, like Mysuru, Kaveri or Anvitha.',
      example: 'Look: city → Bengaluru, river → Kaveri, girl → Anvitha.' },
    { type: 'sort', title: 'Sort the nouns', prompt: 'Is it a common noun or a proper noun?',
      groups: ['Common noun', 'Proper noun'],
      items: [
        { text: 'teacher', group: 'Common noun' }, { text: 'Mysuru', group: 'Proper noun' },
        { text: 'river', group: 'Common noun' }, { text: 'Kaveri', group: 'Proper noun' },
        { text: 'girl', group: 'Common noun' }, { text: 'Anvitha', group: 'Proper noun' },
        { text: 'month', group: 'Common noun' }, { text: 'Lalbagh', group: 'Proper noun' },
        { text: 'city', group: 'Common noun' }
      ] },
    { type: 'explain', title: 'Capital letters', art: '🔠✨',
      text: 'A proper noun always begins with a <b>capital letter</b>, wherever it is in the sentence. Names of people, places, days and months are proper nouns. Every sentence also starts with a capital letter.',
      example: 'Look: “We went to Delhi in May.” We, Delhi and May all begin with capitals.' },
    { type: 'fill', title: 'Choose the capital', prompt: 'Pick the correct way to write the missing word.',
      items: [
        { text: 'We went to ___ in May.', options: ['delhi', 'Delhi'], answer: 'Delhi', why: 'Delhi is the name of a city, so it is a proper noun.' },
        { text: 'My best friend is called ___.', options: ['priya', 'Priya'], answer: 'Priya' },
        { text: 'We visit Lalbagh every ___.', options: ['sunday', 'Sunday'], answer: 'Sunday', why: 'Days of the week are proper nouns.' },
        { text: 'My ___ teaches music.', options: ['Aunt', 'aunt'], answer: 'aunt', why: 'Here “aunt” is a common noun, so it needs no capital.' }
      ] }
  ],
  'c3-number': [
    { type: 'explain', title: 'One or many?', art: '✏️✏️✏️',
      text: 'A noun that names one thing is <b>singular</b>: a pen, a bench. A noun that names more than one is <b>plural</b>. Most nouns just add <b>-s</b> to become plural: pen → pens, cup → cups, tree → trees.',
      example: 'Look: one pen, two pens.' },
    { type: 'sort', title: 'One or many?', prompt: 'Is this word singular (one) or plural (many)?',
      groups: ['Singular', 'Plural'],
      items: [
        { text: 'bench', group: 'Singular' }, { text: 'cups', group: 'Plural' }, { text: 'apple', group: 'Singular' },
        { text: 'trees', group: 'Plural' }, { text: 'box', group: 'Singular' }, { text: 'mangoes', group: 'Plural' },
        { text: 'bus', group: 'Singular' }, { text: 'children', group: 'Plural' }, { text: 'tooth', group: 'Singular' }
      ] },
    { type: 'explain', title: 'Adding -es', art: '📦🖌️',
      text: 'Words ending in <b>s, sh, ch or x</b> add <b>-es</b>, because it is easier to say: bus → buses, brush → brushes, bench → benches, box → boxes. Many words ending in o add -es too: mango → mangoes, potato → potatoes.',
      fact: 'Some words ending in o just add -s, like photo → photos and piano → pianos.' },
    { type: 'fill', title: 'Add -s or -es?', prompt: 'Choose the correct plural.',
      items: [
        { text: 'One box, two ___.', options: ['boxs', 'boxes'], answer: 'boxes' },
        { text: 'I have two ___.', options: ['brushs', 'brushes'], answer: 'brushes' },
        { text: 'Three ___ stand in the park.', options: ['benchs', 'benches'], answer: 'benches' },
        { text: 'Mum bought six ___.', options: ['tomatos', 'tomatoes'], answer: 'tomatoes' },
        { text: 'Two ___ stopped at the gate.', options: ['buses', 'buss'], answer: 'buses' }
      ] },
    { type: 'explain', title: 'Y and special plurals', art: '👶🐭🦷',
      text: 'When a word ends in a consonant + y, change the y to <b>-ies</b>: baby → babies, city → cities. (But boy → boys, because o is a vowel.) Some words change completely: child → children, man → men, tooth → teeth, mouse → mice.',
      fact: 'One foot, two feet; one goose, two geese! These special plurals are very old.' },
    { type: 'match', title: 'Special plurals', prompt: 'Match each singular word to its plural.',
      pairs: [['baby', 'babies'], ['child', 'children'], ['man', 'men'], ['tooth', 'teeth'], ['mouse', 'mice']] }
  ],
  'c3-gender': [
    { type: 'explain', title: 'Boys and girls in words', art: '🤴👸',
      text: 'Words that name males are <b>masculine</b>: king, father, uncle, boy. Words that name females are <b>feminine</b>: queen, mother, aunt, girl. They often come in pairs.',
      example: 'Look: king → queen, father → mother, uncle → aunt.' },
    { type: 'match', title: 'Find the pair', prompt: 'Match each masculine word to its feminine word.',
      pairs: [['king', 'queen'], ['father', 'mother'], ['uncle', 'aunt'], ['brother', 'sister'], ['son', 'daughter']] },
    { type: 'explain', title: 'Adding -ess and animal pairs', art: '🦁🐓🐴',
      text: 'Some feminine words just add <b>-ess</b>: lion → lioness, prince → princess, host → hostess. Animals have their own pairs too: cock → hen, horse → mare, bull → cow.',
      fact: 'A young horse is called a foal, and a young hen is called a chick.' },
    { type: 'fill', title: 'Pick the partner', prompt: 'Choose the right word.',
      items: [
        { text: 'The feminine of “lion” is ___.', options: ['lionness', 'lioness', 'liones'], answer: 'lioness' },
        { text: 'The feminine of “prince” is ___.', options: ['princess', 'queen'], answer: 'princess' },
        { text: 'The feminine of “cock” is ___.', options: ['mare', 'hen', 'cow'], answer: 'hen' },
        { text: 'The masculine of “mother” is ___.', options: ['uncle', 'brother', 'father'], answer: 'father' },
        { text: 'The masculine of “mare” is ___.', options: ['horse', 'bull', 'cock'], answer: 'horse' }
      ] },
    { type: 'explain', title: 'Either or neither', art: '👫📚',
      text: 'Some words can mean a male or a female, like child, friend, doctor and teacher. These are <b>common gender</b>. Things that are neither male nor female, like book, chair and tree, are <b>neuter gender</b>.',
      example: 'Look: “My friend is coming.” The friend could be a boy or a girl.' },
    { type: 'sort', title: 'Either or neither?', prompt: 'Can it be a boy or a girl (common), or is it neither (neuter)?',
      groups: ['Common gender', 'Neuter gender'],
      items: [
        { text: 'friend', group: 'Common gender' }, { text: 'pencil', group: 'Neuter gender' },
        { text: 'doctor', group: 'Common gender' }, { text: 'chair', group: 'Neuter gender' },
        { text: 'child', group: 'Common gender' }, { text: 'book', group: 'Neuter gender' },
        { text: 'teacher', group: 'Common gender' }, { text: 'tree', group: 'Neuter gender' },
        { text: 'cousin', group: 'Common gender' }
      ] }
  ],
  'c3-pronouns': [
    { type: 'explain', title: 'Words that stand in', art: '🙋👉',
      text: 'A <b>pronoun</b> takes the place of a noun, so we don’t repeat the same name again and again. The pronouns we use most are <b>I, you, he, she, it, we and they</b>.',
      example: 'Look: “Ravi is tall. Ravi plays cricket.” becomes “Ravi is tall. He plays cricket.”' },
    { type: 'tapwords', title: 'Spot the pronouns', prompt: 'Tap every pronoun.',
      items: [
        { sentence: 'She is my grandmother.', answers: ['She'] },
        { sentence: 'We saw a giraffe at the zoo.', answers: ['We'] },
        { sentence: 'You and I can share it.', answers: ['You', 'I', 'it'] },
        { sentence: 'They are flying kites today.', answers: ['They'] }
      ] },
    { type: 'explain', title: 'He, she or it?', art: '👦👧🪁',
      text: 'Use <b>he</b> for a boy or a man. Use <b>she</b> for a girl or a woman. Use <b>it</b> for a thing or an animal.',
      example: 'Look: Meera → she, Grandpa → he, the kite → it.' },
    { type: 'sort', title: 'He, she or it?', prompt: 'Which pronoun can take the place of this?',
      groups: ['he', 'she', 'it'],
      items: [
        { text: 'Meera', group: 'she' }, { text: 'Ravi', group: 'he' }, { text: 'the kite', group: 'it' },
        { text: 'Grandpa', group: 'he' }, { text: 'Aunt Lata', group: 'she' }, { text: 'the mango', group: 'it' },
        { text: 'Mr Rao', group: 'he' }, { text: 'the auto-rickshaw', group: 'it' }, { text: 'my sister', group: 'she' }
      ] },
    { type: 'explain', title: 'We, they and I', art: '👭👬',
      text: 'Use <b>we</b> when you are part of the group: “my brother and I” → we. Use <b>they</b> for other people or things: “Arjun and Sam” → they. The pronoun <b>I</b> is always a capital letter, even in the middle of a sentence.' },
    { type: 'fill', title: 'Fill in the pronoun', prompt: 'Choose the pronoun that fits.',
      items: [
        { text: 'The kite is flying high. ___ is red.', options: ['It', 'He', 'They'], answer: 'It' },
        { text: 'Arjun and Sam are friends. ___ play together.', options: ['We', 'They', 'She'], answer: 'They' },
        { text: 'My brother and I went to the zoo. ___ saw a giraffe.', options: ['They', 'We', 'He'], answer: 'We', why: 'You are part of the group, so use “we”.' },
        { text: 'Grandma makes dosa. ___ makes it every Sunday.', options: ['He', 'She', 'It'], answer: 'She' }
      ] }
  ],
  'c3-verbs': [
    { type: 'explain', title: 'Action words', art: '🏃🍽️🎤',
      text: 'A <b>verb</b> tells what someone or something <b>does</b>. Run, eat, sing, write, swim and laugh are all action words. Every sentence needs a verb.',
      example: 'Look: “The baby laughs loudly.” The verb is laughs.' },
    { type: 'tapwords', title: 'Find the action', prompt: 'Tap every verb (action word).',
      items: [
        { sentence: 'The baby laughs loudly.', answers: ['laughs'] },
        { sentence: 'Anvitha swims and Ravi runs.', answers: ['swims', 'runs'] },
        { sentence: 'Birds fly and sing in the morning.', answers: ['fly', 'sing'] },
        { sentence: 'Dad cuts the mango.', answers: ['cuts'] }
      ] },
    { type: 'explain', title: 'Is, am, are', art: '🙂😊',
      text: 'Some verbs don’t show an action; they tell us how someone or something is. Use <b>am</b> with I. Use <b>is</b> with he, she, it or one person or thing. Use <b>are</b> with you, we, they and many.',
      example: 'Look: I am happy. She is tall. They are kind.' },
    { type: 'fill', title: 'Am, is or are?', prompt: 'Choose the right word.',
      items: [
        { text: 'I ___ eight years old.', options: ['am', 'is', 'are'], answer: 'am' },
        { text: 'The children ___ playing in the park.', options: ['am', 'is', 'are'], answer: 'are', why: '“Children” means many, so use “are”.' },
        { text: 'The mango ___ sweet.', options: ['am', 'is', 'are'], answer: 'is' },
        { text: 'You ___ my best friend.', options: ['am', 'is', 'are'], answer: 'are' },
        { text: 'My grandfather ___ very kind.', options: ['am', 'is', 'are'], answer: 'is' }
      ] },
    { type: 'explain', title: 'Has and have', art: '🐱🐶',
      text: 'Use <b>has</b> with he, she, it or one name: “Neha has a red bicycle.” Use <b>have</b> with I, you, we, they and many names: “We have a dog.”' },
    { type: 'sort', title: 'Has or have?', prompt: 'Which word goes with this?',
      groups: ['has', 'have'],
      items: [
        { text: 'She', group: 'has' }, { text: 'We', group: 'have' }, { text: 'Neha', group: 'has' },
        { text: 'I', group: 'have' }, { text: 'They', group: 'have' }, { text: 'The dog', group: 'has' },
        { text: 'You', group: 'have' }, { text: 'My parents', group: 'have' }, { text: 'Grandpa', group: 'has' }
      ] }
  ],
  'c3-adjectives': [
    { type: 'explain', title: 'Describing words', art: '🥭🐘',
      text: 'An <b>adjective</b> is a describing word. It tells us more about a noun and usually comes <b>before</b> it. Adjectives can tell us colour and size.',
      example: 'Look: a yellow mango, a huge elephant, a tiny ant.' },
    { type: 'tapwords', title: 'Spot the adjectives', prompt: 'Tap every adjective (describing word).',
      items: [
        { sentence: 'She has a round ball.', answers: ['round'] },
        { sentence: 'The tiny ant carried a big crumb.', answers: ['tiny', 'big'] },
        { sentence: 'Three red birds sat on the tall tree.', answers: ['Three', 'red', 'tall'] }
      ] },
    { type: 'explain', title: 'Kinds of adjectives', art: '🔴🔺🔢',
      text: 'Adjectives can tell <b>colour</b> (green, blue), <b>size</b> (huge, tiny), shape (round, square), <b>number</b> (five, three) and quality, which means what someone or something is like (kind, strong, brave).',
      example: 'Look: “Five green parrots sat on a round plate.” Five tells number, green tells colour, round tells shape.' },
    { type: 'sort', title: 'What does it tell us?', prompt: 'Does this adjective tell colour, size or number?',
      groups: ['Colour', 'Size', 'Number'],
      items: [
        { text: 'yellow', group: 'Colour' }, { text: 'tiny', group: 'Size' }, { text: 'five', group: 'Number' },
        { text: 'huge', group: 'Size' }, { text: 'green', group: 'Colour' }, { text: 'three', group: 'Number' },
        { text: 'small', group: 'Size' }, { text: 'blue', group: 'Colour' }, { text: 'ten', group: 'Number' }
      ] },
    { type: 'explain', title: 'Opposites', art: '🔥❄️',
      text: 'Many adjectives have <b>opposites</b>: big – small, hot – cold, tall – short, fast – slow, happy – sad. Choosing the best adjective makes your writing clear and lively.' },
    { type: 'match', title: 'Match the opposites', prompt: 'Match each adjective to its opposite.',
      pairs: [['hot', 'cold'], ['big', 'small'], ['tall', 'short'], ['fast', 'slow'], ['happy', 'sad']] },
    { type: 'fill', title: 'Best describing word', prompt: 'Choose the adjective that fits best.',
      items: [
        { text: 'The ___ elephant lifted the heavy log.', options: ['weak', 'strong', 'tiny'], answer: 'strong' },
        { text: 'Ice cream is ___.', options: ['cold', 'hot', 'square'], answer: 'cold' },
        { text: 'A cheetah is a very ___ runner.', options: ['slow', 'round', 'fast'], answer: 'fast' },
        { text: 'A triangle has ___ sides.', options: ['three', 'ten', 'blue'], answer: 'three' }
      ] }
  ],
  'c3-reading': [
    { type: 'explain', title: 'Be a story detective', art: '🔍📖',
      text: 'Read a story <b>twice</b>: once to enjoy it and once to find the details. Ask: <b>who</b> is in it, what happens, where and when it happens, and why. If a word is new, the words around it can help. Answer in full sentences.',
      example: 'Look: “Tara (who) found a puppy (what) in the park (where).”' },
    { type: 'match', title: 'Question words', prompt: 'Match each question word to what it asks about.',
      pairs: [['Who?', 'a person or an animal'], ['Where?', 'a place'], ['When?', 'a time'], ['Why?', 'a reason'], ['What?', 'a thing or an event']] },
    { type: 'explain', title: 'Story: The Lalbagh parrot (1)', art: '🦜🌳',
      text: 'Every evening, Pooja and her grandmother walked in Lalbagh. One windy day, Pooja saw a little green parrot on the grass. It could not fly because its wing was hurt. Pooja wanted to help, but she was afraid to touch it. Grandmother took off her soft shawl and gently wrapped the bird in it.' },
    { type: 'fill', title: 'Check part 1', prompt: 'Choose the answer from the story.',
      items: [
        { text: 'Pooja walked in Lalbagh with her ___.', options: ['teacher', 'grandmother', 'brother'], answer: 'grandmother' },
        { text: 'Pooja saw a little green ___.', options: ['parrot', 'frog', 'kite'], answer: 'parrot' },
        { text: 'The bird could not fly because ___.', options: ['it was asleep', 'its wing was hurt', 'it was too fat'], answer: 'its wing was hurt' },
        { text: 'Grandmother wrapped the bird in her ___.', options: ['bag', 'sari', 'shawl'], answer: 'shawl' }
      ] },
    { type: 'explain', title: 'Story: The Lalbagh parrot (2)', art: '🧺🦜',
      text: 'At home, they put the parrot in a basket lined with cloth. It was famished, so it gobbled up bits of guava. Each day it grew stronger. After a week, it hopped onto the window sill and flapped its wings. Pooja opened the window, and the parrot flew away into the trees. Pooja waved, feeling sad and glad at the same time.' },
    { type: 'order', title: 'What happened first?', prompt: 'Put the story events in order.',
      items: [
        'Pooja saw a hurt parrot in Lalbagh.',
        'Grandmother wrapped it in her shawl.',
        'The parrot gobbled up bits of guava.',
        'The parrot grew stronger each day.',
        'The parrot flew away into the trees.'
      ] },
    { type: 'truefalse', title: 'Think about the story',
      items: [
        { text: 'Pooja was afraid to touch the bird at first.', answer: true, why: 'The story says she wanted to help but was afraid to touch it.' },
        { text: '“Famished” means very hungry.', answer: true, why: 'The parrot gobbled up its food, which is a clue that it was very hungry.' },
        { text: 'The parrot stayed with Pooja for a year.', answer: false, why: 'After a week, it flew away.' },
        { text: 'At the end, Pooja felt only angry.', answer: false, why: 'She felt sad to say goodbye and glad that the bird was well again.' },
        { text: 'Grandmother was kind and gentle.', answer: true, why: 'She gently wrapped the hurt bird in her own shawl.' }
      ] }
  ],
  reading: [
    { type: 'explain', title: 'Clues and smart guesses', art: '🕵️☁️☂️',
      text: 'Good readers read <b>twice</b>: first for the big idea, then for the details. Sometimes a story doesn’t tell us everything. Then we <b>infer</b>: we join clues in the text with what we already know to make a sensible guess.',
      example: 'Look: “Mira carried an umbrella because dark clouds filled the sky.” We can infer that she expected rain.' },
    { type: 'match', title: 'What can you infer?', prompt: 'Match each clue to the best inference.',
      pairs: [
        ['Dark clouds fill the sky.', 'Rain may come soon.'],
        ['Ravi yawns and rubs his eyes.', 'He is sleepy.'],
        ['Crumbs lie on an empty plate.', 'Someone has eaten the food.'],
        ['Meena is hot and panting.', 'She has been running.'],
        ['Everyone sings “Happy Birthday”.', 'It is someone’s birthday.']
      ] },
    { type: 'explain', title: 'Passage: The Sunday shower', art: '🚲🌧️🌳',
      text: 'On Sunday, Zara and her friend Kabir cycled to Cubbon Park. Suddenly a short shower fell, and they hid under a big rain tree. Kabir looked sad because his lunch box had slipped into a puddle. Zara opened her tiffin and gave him half of her lemon rice. When the sun came out, the path was slippery, so they pushed their bicycles home carefully.' },
    { type: 'fill', title: 'Find it in the passage', prompt: 'Choose the answer that the passage supports.',
      items: [
        { text: 'Zara and Kabir hid under a tree because ___.', options: ['a shower fell', 'it was night', 'they were lost'], answer: 'a shower fell' },
        { text: 'In this passage, “shower” means ___.', options: ['a bath', 'a short spell of rain', 'a party'], answer: 'a short spell of rain', why: 'They hid under a tree and the path became slippery, so it must be rain.' },
        { text: 'Zara gave Kabir half of her ___.', options: ['lemon rice', 'bicycle', 'umbrella'], answer: 'lemon rice' },
        { text: 'Zara shared her lunch, so she was ___.', options: ['selfish', 'lazy', 'generous'], answer: 'generous', why: 'A generous person happily shares with others.' },
        { text: 'They pushed their bicycles because the path was ___.', options: ['slippery', 'crowded', 'closed'], answer: 'slippery' }
      ] },
    { type: 'explain', title: 'Show your evidence', art: '👉📝',
      text: 'A good answer uses a <b>detail from the text</b>. Point to the words that helped you. If a word is new, don’t skip it: <b>reread</b> the sentence and use the clues around it. Words that describe a character, like generous or brave, come from what the character does.',
      example: 'Look: “The path was slippery after the shower.” Paths get slippery after rain, so “shower” here means a short spell of rain.' },
    { type: 'sort', title: 'Does the text say so?', prompt: 'Is this told in “The Sunday shower”, or not?',
      groups: ['In the passage', 'Not in the passage'],
      items: [
        { text: 'They cycled to Cubbon Park.', group: 'In the passage' },
        { text: 'Kabir’s lunch box fell in a puddle.', group: 'In the passage' },
        { text: 'Zara has a pet cat.', group: 'Not in the passage' },
        { text: 'It happened on a Sunday.', group: 'In the passage' },
        { text: 'Kabir loves cricket.', group: 'Not in the passage' },
        { text: 'The path was slippery.', group: 'In the passage' },
        { text: 'It rained all week.', group: 'Not in the passage' }
      ] },
    { type: 'truefalse', title: 'Smart reader tips',
      items: [
        { text: 'If a word is unfamiliar, reread the sentence and look for clues.', answer: true, why: 'The words around a new word often explain it.' },
        { text: 'The best answer is a guess with no clue from the text.', answer: false, why: 'A good answer is supported by a detail from the text.' },
        { text: 'An inference uses clues from the text plus what you already know.', answer: true, why: 'You join what the text says with what you know.' },
        { text: 'You should read a passage only once.', answer: false, why: 'Reading twice helps you catch the details.' }
      ] }
  ],
  vocabulary: [
    { type: 'explain', title: 'Same meaning: synonyms', art: '😊😀',
      text: '<b>Synonyms</b> are words with the same or nearly the same meaning. Glad and happy are synonyms. So are begin and start, and enormous and huge. Using synonyms makes your writing more interesting.',
      example: 'Look: “an enormous elephant” and “a huge elephant” mean the same.' },
    { type: 'match', title: 'Synonym pairs', prompt: 'Match each word to its synonym.',
      pairs: [['enormous', 'huge'], ['begin', 'start'], ['glad', 'happy'], ['tiny', 'little'], ['quick', 'fast']] },
    { type: 'explain', title: 'Opposite meaning: antonyms', art: '🌅🌙',
      text: '<b>Antonyms</b> are words with opposite meanings, like early – late and rich – poor. Some antonyms are made by changing the start or the end of a word: kind → unkind, happy → unhappy, careful → <b>careless</b>.',
      fact: 'Not every word has an antonym. What is the opposite of “banana”? There isn’t one!' },
    { type: 'sort', title: 'Synonyms or antonyms?', prompt: 'Are these two words synonyms or antonyms?',
      groups: ['Synonyms', 'Antonyms'],
      items: [
        { text: 'early – late', group: 'Antonyms' }, { text: 'begin – start', group: 'Synonyms' },
        { text: 'careful – careless', group: 'Antonyms' }, { text: 'big – large', group: 'Synonyms' },
        { text: 'shut – close', group: 'Synonyms' }, { text: 'rich – poor', group: 'Antonyms' },
        { text: 'glad – happy', group: 'Synonyms' }, { text: 'hot – cold', group: 'Antonyms' }
      ] },
    { type: 'explain', title: 'Clues from nearby words', art: '🔍🐶',
      text: 'When you meet a new word, look at the <b>words around it</b>. They are called the context. In “The puppy was timid, so it hid behind its mother,” hiding is a clue that timid means <b>shy or nervous</b>.',
      example: 'Look: “The glass is transparent, so I can see through it.” Transparent means clear enough to see through.' },
    { type: 'fill', title: 'Use the clues', prompt: 'Use the context to choose the answer.',
      items: [
        { text: 'The puppy was timid and hid behind its mother. Timid means ___.', options: ['brave', 'shy or nervous', 'hungry'], answer: 'shy or nervous' },
        { text: 'The glass is ___, so I can see through it.', options: ['transparent', 'heavy', 'broken'], answer: 'transparent' },
        { text: 'The jackfruit was enormous; Dad needed both arms to lift it. Enormous means ___.', options: ['tiny', 'sweet', 'huge'], answer: 'huge' },
        { text: 'Ravi was weary after the long walk, so he lay down to rest. Weary means ___.', options: ['tired', 'excited', 'angry'], answer: 'tired' }
      ] }
  ],
  grammar: [
    { type: 'explain', title: 'Words have jobs', art: '🧩',
      text: 'Every word in a sentence has a job. A <b>noun</b> names a person, place, animal or thing. A <b>pronoun</b> takes the place of a noun. A verb tells an action or a state, and an <b>adjective</b> describes a noun.',
      example: 'Look: “She found a shiny shell.” She = pronoun, found = verb, shiny = adjective, shell = noun.' },
    { type: 'cards', title: 'Meet the word jobs',
      cards: [
        { art: '🏷️', front: 'Noun', back: 'A naming word for a person, place, animal or thing: bird, Mysuru, teacher.' },
        { art: '🔁', front: 'Pronoun', back: 'A word that takes the place of a noun: I, you, he, she, it, we, they.' },
        { art: '🏃', front: 'Verb', back: 'A word for an action or a state: laughed, built, sings, is.' },
        { art: '🎨', front: 'Adjective', back: 'A word that describes a noun: bright, tall, gentle, three.' }
      ] },
    { type: 'explain', title: 'Finding nouns', art: '🐦🏠',
      text: 'To check if a word is a noun, ask: can I put <b>“a” or “the”</b> in front of it? A bird, the nest, a library, the teacher: all nouns. Names of people and places, like Ravi and Mysuru, are nouns too.',
      example: 'Look: “The bird built a nest.” The nouns are bird and nest.' },
    { type: 'tapwords', title: 'Tap the nouns', prompt: 'Tap every noun.',
      items: [
        { sentence: 'The bird built a nest.', answers: ['bird', 'nest'] },
        { sentence: 'My sister reads books in the library.', answers: ['sister', 'books', 'library'] },
        { sentence: 'A monkey stole a banana from the basket.', answers: ['monkey', 'banana', 'basket'] }
      ] },
    { type: 'explain', title: 'Pronoun, verb or adjective?', art: '🔁🏃🎨',
      text: 'A pronoun replaces a noun: “Ravi and I” becomes <b>we</b>. A verb is the doing word: in “The children laughed loudly,” the verb is <b>laughed</b>. An adjective answers “what kind?” or “how many?”: in “a bright star”, the adjective is <b>bright</b>.' },
    { type: 'sort', title: 'Sort the words', prompt: 'Is this word a pronoun, a verb or an adjective?',
      groups: ['Pronoun', 'Verb', 'Adjective'],
      items: [
        { text: 'we', group: 'Pronoun' }, { text: 'laughed', group: 'Verb' }, { text: 'bright', group: 'Adjective' },
        { text: 'they', group: 'Pronoun' }, { text: 'built', group: 'Verb' }, { text: 'gentle', group: 'Adjective' },
        { text: 'she', group: 'Pronoun' }, { text: 'sings', group: 'Verb' }, { text: 'tall', group: 'Adjective' }
      ] },
    { type: 'fill', title: 'Choose the right word', prompt: 'Choose the word that fits.',
      items: [
        { text: 'Ravi and I are cousins. ___ live in Mysuru.', options: ['They', 'We', 'He'], answer: 'We' },
        { text: 'Priya is reading. ___ loves stories.', options: ['She', 'He', 'It'], answer: 'She' },
        { text: 'A ___ star shone in the sky.', options: ['ran', 'bright', 'they'], answer: 'bright', why: '“Bright” is an adjective that describes the star.' },
        { text: 'The children ___ loudly at the clown.', options: ['happy', 'we', 'laughed'], answer: 'laughed', why: '“Laughed” is the verb: it tells what the children did.' }
      ] }
  ],
  sentences: [
    { type: 'explain', title: 'What is a sentence?', art: '💬✅',
      text: 'A <b>sentence</b> is a group of words that shares a <b>complete idea</b>. It tells us who or what, and what happens. “The garden” is not a sentence, but “Anvitha watered the garden.” is. A sentence starts with a capital letter and ends with a punctuation mark.' },
    { type: 'sort', title: 'Sentence or not?', prompt: 'Is this a complete sentence?',
      groups: ['Sentence', 'Not a sentence'],
      items: [
        { text: 'Anvitha watered the garden.', group: 'Sentence' }, { text: 'the big red', group: 'Not a sentence' },
        { text: 'The bus is late.', group: 'Sentence' }, { text: 'under the table', group: 'Not a sentence' },
        { text: 'We ate dosa for breakfast.', group: 'Sentence' }, { text: 'running very fast', group: 'Not a sentence' },
        { text: 'My cat sleeps a lot.', group: 'Sentence' }, { text: 'in the morning', group: 'Not a sentence' }
      ] },
    { type: 'explain', title: 'Capital letters', art: '🔠',
      text: 'Use a <b>capital letter</b> to begin every sentence. Also use capitals for the names of people and places, for days and months, and for the word <b>I</b>.',
      example: 'Look: “we visited bengaluru” should be “We visited Bengaluru.”' },
    { type: 'tapwords', title: 'Fix the capitals', prompt: 'Tap every word that should start with a capital letter.',
      items: [
        { sentence: 'we visited bengaluru in june.', answers: ['we', 'bengaluru', 'june'] },
        { sentence: 'my friend ravi lives in mysuru.', answers: ['my', 'ravi', 'mysuru'] },
        { sentence: 'on monday anvitha and i went to lalbagh.', answers: ['on', 'monday', 'anvitha', 'i', 'lalbagh'] }
      ] },
    { type: 'explain', title: 'How does it end?', art: '❓❗',
      text: 'A statement tells something and ends with a <b>full stop</b> ( . ). A question asks something and ends with a <b>question mark</b> ( ? ). A sentence that shows strong feeling, like surprise or excitement, ends with an <b>exclamation mark</b> ( ! ).',
      example: 'Look: “My bag is blue.” “Where is my blue pencil?” “What a wonderful rainbow!”' },
    { type: 'sort', title: 'Pick the end mark', prompt: 'Which mark should end this sentence?',
      groups: ['Full stop .', 'Question mark ?', 'Exclamation mark !'],
      items: [
        { text: 'Where is my blue pencil', group: 'Question mark ?' },
        { text: 'What a wonderful rainbow', group: 'Exclamation mark !' },
        { text: 'We live near the metro station', group: 'Full stop .' },
        { text: 'Do you like mangoes', group: 'Question mark ?' },
        { text: 'Hurray, we won the match', group: 'Exclamation mark !' },
        { text: 'My bag is blue', group: 'Full stop .' },
        { text: 'How old are you', group: 'Question mark ?' },
        { text: 'Ouch, that hurts', group: 'Exclamation mark !' },
        { text: 'The shop opens at nine', group: 'Full stop .' }
      ] },
    { type: 'order', title: 'Build a sentence', prompt: 'Put the words in order to make a sensible sentence.',
      items: ['Anvitha', 'watered', 'the', 'garden.'] }
  ],
  verbs: [
    { type: 'explain', title: 'Verbs tell the time', art: '📅⏰',
      text: 'A verb tells an action, and it also tells <b>when</b> it happens. The <b>present</b> tense tells what happens now or regularly: I play. The past tense tells what happened before: I played. The <b>future</b> tense tells what will happen: I will play.' },
    { type: 'sort', title: 'Past, present or future?', prompt: 'When does this happen?',
      groups: ['Past', 'Present', 'Future'],
      items: [
        { text: 'We visited the museum.', group: 'Past' }, { text: 'I will call you later.', group: 'Future' },
        { text: 'She plays the veena.', group: 'Present' }, { text: 'They walked to school.', group: 'Past' },
        { text: 'We will go to Mysuru.', group: 'Future' }, { text: 'Dad cooks dosa.', group: 'Present' },
        { text: 'I ate an idli.', group: 'Past' }, { text: 'The bus will come soon.', group: 'Future' },
        { text: 'Birds sing every morning.', group: 'Present' }
      ] },
    { type: 'explain', title: 'Making the past', art: '⬅️🕰️',
      text: 'Many verbs add <b>-ed</b> for the past: visit → visited, play → played, carry → carried. Some verbs change in their own way: go → went, eat → ate, see → saw, run → ran. These are called <b>irregular</b> verbs.',
      example: 'Look: “Today I go to school. Yesterday I went to the park.”' },
    { type: 'match', title: 'Now and before', prompt: 'Match each verb to its past tense.',
      pairs: [['go', 'went'], ['eat', 'ate'], ['carry', 'carried'], ['see', 'saw'], ['run', 'ran']] },
    { type: 'explain', title: 'Verbs that agree', art: '🐶🐶🐶',
      text: 'The verb must <b>agree</b> with its subject. With one person or thing, add -s in the present: “The puppy plays.” With many, don’t add -s: “The puppies play.” Use is with one and <b>are</b> with many: “The children are ready.”' },
    { type: 'fill', title: 'Choose the verb', prompt: 'Choose the verb that fits.',
      items: [
        { text: 'The puppy ___ in the garden.', options: ['play', 'plays'], answer: 'plays' },
        { text: 'The children ___ ready.', options: ['is', 'are'], answer: 'are' },
        { text: 'My brothers ___ cricket every evening.', options: ['play', 'plays'], answer: 'play' },
        { text: 'Yesterday we ___ the museum.', options: ['visit', 'visited', 'will visit'], answer: 'visited' },
        { text: 'Tomorrow I ___ my grandmother.', options: ['called', 'will call', 'calls'], answer: 'will call' }
      ] },
    { type: 'tapwords', title: 'Spot the verb', prompt: 'Tap every verb.',
      items: [
        { sentence: 'Maya carried the basket.', answers: ['carried'] },
        { sentence: 'The children laughed and clapped.', answers: ['laughed', 'clapped'] },
        { sentence: 'Grandpa reads the newspaper every morning.', answers: ['reads'] }
      ] }
  ],
  writing: [
    { type: 'explain', title: 'What is a paragraph?', art: '📝',
      text: 'A <b>paragraph</b> is a group of sentences about <b>one topic</b>. The first sentence tells the reader what it is about. The other sentences add details that support it. Before writing, plan: choose a topic and list two or three details.',
      example: 'Look: a good opening is “My favourite place is the park near my home.”' },
    { type: 'sort', title: 'Does it belong?', prompt: 'Topic: “The garden is a peaceful place.” Does this detail fit?',
      groups: ['Fits the topic', 'Does not fit'],
      items: [
        { text: 'Birds sing softly among the trees.', group: 'Fits the topic' },
        { text: 'Butterflies float over the flowers.', group: 'Fits the topic' },
        { text: 'My cousin has a new phone.', group: 'Does not fit' },
        { text: 'A cool breeze moves the leaves.', group: 'Fits the topic' },
        { text: 'Trucks honk loudly on the main road.', group: 'Does not fit' },
        { text: 'I have a maths test on Friday.', group: 'Does not fit' },
        { text: 'Nobody shouts or hurries there.', group: 'Fits the topic' }
      ] },
    { type: 'explain', title: 'Linking words', art: '1️⃣2️⃣3️⃣',
      text: 'Linking words show the <b>order</b> of events. Use <b>First</b> to begin, Next and Then for the middle, and <b>Finally</b> for what happens at the end.',
      example: 'Look: “First, we wake up. Next, we brush our teeth. Finally, we have breakfast.”' },
    { type: 'order', title: 'A day at Lalbagh', prompt: 'Put the sentences in order to make a paragraph.',
      items: [
        'My favourite place is Lalbagh.',
        'First, we walk around the lake.',
        'Next, we see the flowers at the Glass House.',
        'Then, we eat peanuts under a big tree.',
        'Finally, we go home, tired and happy.'
      ] },
    { type: 'explain', title: 'Reread and check', art: '🔍✅',
      text: 'After writing a first draft, <b>reread</b> it. Check that each sentence begins with a capital letter and ends with a full stop or another mark. Look for missing words and spelling mistakes, then fix them.',
      example: 'Look: “we planted a seed” becomes “We planted a seed.”' },
    { type: 'fill', title: 'Writer’s choices', prompt: 'Choose the best answer.',
      items: [
        { text: 'After writing a first draft, I should ___.', options: ['throw it away', 'reread and check it', 'stop at once'], answer: 'reread and check it' },
        { text: 'The correct sentence is: ___', options: ['we planted a seed.', 'We planted a seed.', 'We planted a seed'], answer: 'We planted a seed.', why: 'It begins with a capital letter and ends with a full stop.' },
        { text: 'To show what happens at the end, I use ___.', options: ['First', 'Next', 'Finally'], answer: 'Finally' },
        { text: 'The best opening sentence is: ___', options: ['It is nice.', 'My favourite place is the park near my home.', 'And then we went.'], answer: 'My favourite place is the park near my home.', why: 'It tells the reader clearly what the paragraph is about.' }
      ] }
  ],
  articles: [
    { type: 'explain', title: 'A or an?', art: '🍊🚌',
      text: 'Use <b>a</b> before a word that begins with a consonant sound: a bus, a mango. Use <b>an</b> before a vowel sound: an apple, an orange. Listen to the sound, not the letter: we say a uniform (it starts like “you”) but an hour (the h is silent).' },
    { type: 'sort', title: 'A or an?', prompt: 'Which article goes before this word?',
      groups: ['a', 'an'],
      items: [
        { text: 'orange', group: 'an' }, { text: 'uniform', group: 'a' }, { text: 'hour', group: 'an' },
        { text: 'mango', group: 'a' }, { text: 'elephant', group: 'an' }, { text: 'bus', group: 'a' },
        { text: 'umbrella', group: 'an' }, { text: 'house', group: 'a' }, { text: 'idli', group: 'an' }
      ] },
    { type: 'explain', title: 'The special one', art: '🐕☀️',
      text: '“A” and “an” talk about any one thing. Use <b>the</b> for a particular thing, or one we already know about. We also say the sun and the moon, because there is only one of each.',
      example: 'Look: “I saw a dog. The dog was wagging its tail.”' },
    { type: 'fill', title: 'A, an or the?', prompt: 'Choose the right article.',
      items: [
        { text: 'I saw a dog. ___ dog was wagging its tail.', options: ['A', 'An', 'The'], answer: 'The', why: 'We already know which dog, so we use “the”.' },
        { text: '___ sun rises in the east.', options: ['A', 'An', 'The'], answer: 'The' },
        { text: 'There is ___ hour left before the show.', options: ['a', 'an', 'the'], answer: 'an', why: 'The h in “hour” is silent, so it starts with a vowel sound.' },
        { text: 'She ate ___ orange after lunch.', options: ['a', 'an'], answer: 'an' }
      ] },
    { type: 'explain', title: 'Where and when', art: '📦⏰',
      text: 'Prepositions show <b>where</b> or <b>when</b>. Place: in, on, under, behind, between, next to. Time: <b>at</b> for clock times (at 5 o’clock), on for days and dates (on Monday), in for months, years and seasons (in June).',
      example: 'Look: “The book is on the table. We meet at 5 o’clock on Monday.”' },
    { type: 'tapwords', title: 'Where is it?', prompt: 'Tap every preposition.',
      items: [
        { sentence: 'The book is on the table.', answers: ['on'] },
        { sentence: 'My bag is under the bed.', answers: ['under'] },
        { sentence: 'The ball rolled behind the sofa in the hall.', answers: ['behind', 'in'] }
      ] },
    { type: 'fill', title: 'Pick the preposition', prompt: 'Choose the right preposition.',
      items: [
        { text: 'We go to school ___ Monday.', options: ['in', 'on', 'at'], answer: 'on' },
        { text: 'My birthday is ___ June.', options: ['in', 'on', 'at'], answer: 'in' },
        { text: 'The film starts ___ 5 o’clock.', options: ['in', 'on', 'at'], answer: 'at' },
        { text: 'Rahul sits ___ Priya and Sam, with one friend on each side.', options: ['under', 'between', 'behind'], answer: 'between' }
      ] }
  ],
  joining: [
    { type: 'explain', title: 'How, when, where', art: '🐢⏰🏠',
      text: 'An <b>adverb</b> tells us more about a verb. It can tell <b>how</b> (she sang sweetly), <b>when</b> (we left early, yesterday, today) or where (the dog sat outside, come here).',
      example: 'Look: “The tortoise walked slowly.” Slowly tells how it walked.' },
    { type: 'sort', title: 'How, when or where?', prompt: 'What does this adverb tell us?',
      groups: ['How', 'When', 'Where'],
      items: [
        { text: 'slowly', group: 'How' }, { text: 'yesterday', group: 'When' }, { text: 'outside', group: 'Where' },
        { text: 'sweetly', group: 'How' }, { text: 'today', group: 'When' }, { text: 'here', group: 'Where' },
        { text: 'loudly', group: 'How' }, { text: 'early', group: 'When' }, { text: 'upstairs', group: 'Where' }
      ] },
    { type: 'explain', title: 'Adding -ly', art: '✨🐇',
      text: 'Many adverbs that tell how are made by adding <b>-ly</b> to an adjective: quick → quickly, soft → softly, careful → carefully. If the word ends in y, change the y to i: happy → happily.' },
    { type: 'tapwords', title: 'Spot the adverbs', prompt: 'Tap every adverb.',
      items: [
        { sentence: 'The tortoise walked slowly.', answers: ['slowly'] },
        { sentence: 'Yesterday we played outside.', answers: ['Yesterday', 'outside'] },
        { sentence: 'She sang sweetly and softly.', answers: ['sweetly', 'softly'] }
      ] },
    { type: 'explain', title: 'Joining words', art: '🔗',
      text: 'Joining words, called <b>conjunctions</b>, join two ideas. “And” adds, “but” shows a difference, “or” gives a choice, “because” gives a reason, and “so” shows a result.',
      example: 'Look: “I was hungry, so I ate a banana.” “We stayed indoors because it was raining.”' },
    { type: 'fill', title: 'Choose the joining word', prompt: 'Choose the best joining word.',
      items: [
        { text: 'I was hungry, ___ I ate a banana.', options: ['so', 'because', 'or'], answer: 'so' },
        { text: 'Would you like tea ___ coffee?', options: ['but', 'or', 'so'], answer: 'or' },
        { text: 'We stayed indoors ___ it was raining.', options: ['so', 'and', 'because'], answer: 'because' },
        { text: 'The bag is small, ___ it is heavy.', options: ['but', 'or', 'because'], answer: 'but' }
      ] },
    { type: 'match', title: 'Join the halves', prompt: 'Match the two halves to make one sentence.',
      pairs: [
        ['I was hungry,', 'so I ate a banana.'],
        ['We stayed indoors', 'because it was raining.'],
        ['Would you like tea', 'or coffee?'],
        ['The bag is small,', 'but it is heavy.'],
        ['Ravi plays the drum', 'and Meena sings.']
      ] }
  ]
};
