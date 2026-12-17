'use strict';
/* Learning journeys for the GK line: each lesson id maps to its steps (see learn.js for the player). */
(A.learn = A.learn || {}).gk = {
  'c3-symbols': [
    { type: 'explain', title: 'Our flag, the Tiranga', art: '🇮🇳',
      text: 'India’s national flag is called the <b>Tiranga</b>, which means “three colours”. Saffron is at the top, white is in the middle and green is at the bottom. In the centre is a navy-blue wheel called the <b>Ashoka Chakra</b>. It has <b>24 spokes</b>.',
      example: 'Look: on Independence Day, 15 August, people hoist the Tiranga at schools, offices and homes.',
      fact: 'Saffron stands for courage and strength, white for peace and truth, and green for growth and our green land.' },
    { type: 'truefalse', title: 'Flag check', items: [
      { text: 'The green band is at the top of our flag.', answer: false, why: 'Saffron is at the top, white in the middle and green at the bottom.' },
      { text: 'The Ashoka Chakra has 24 spokes.', answer: true, why: 'Count them on a flag: there are exactly 24 spokes.' },
      { text: 'The chakra in the middle of the flag is navy blue.', answer: true, why: 'The wheel is printed in navy blue on the white band.' },
      { text: 'Our flag has four coloured stripes.', answer: false, why: 'It has three stripes: saffron, white and green. That is why it is called the Tiranga.' }
    ] },
    { type: 'explain', title: 'Anthem and emblem', art: '🎵🦁📜',
      text: 'Our national anthem is <b>Jana Gana Mana</b>, written by <b>Rabindranath Tagore</b>. We stand still and straight while it is sung. Our State Emblem shows the <b>lions</b> of Emperor Ashoka, with the words “Satyameva Jayate”, which mean “Truth alone triumphs”.',
      example: 'Look: you can find the lion emblem printed on Indian rupee notes and coins.',
      fact: 'Rabindranath Tagore won the Nobel Prize in Literature in 1913. He was the first Asian to win a Nobel Prize.' },
    { type: 'fill', title: 'Anthem and emblem gaps', prompt: 'Choose the word that completes each sentence.', items: [
      { text: 'Our national anthem is ___.', options: ['Jana Gana Mana', 'Vande Mataram', 'Happy Birthday'], answer: 'Jana Gana Mana', why: 'Vande Mataram is our national song; Jana Gana Mana is the anthem.' },
      { text: 'Jana Gana Mana was written by ___.', options: ['Mahatma Gandhi', 'Rabindranath Tagore', 'C. V. Raman'], answer: 'Rabindranath Tagore' },
      { text: '“Satyameva Jayate” means “___ alone triumphs”.', options: ['Truth', 'Money', 'Strength'], answer: 'Truth' },
      { text: 'Our State Emblem shows ___ standing back to back.', options: ['tigers', 'lions', 'elephants'], answer: 'lions' }
    ] },
    { type: 'explain', title: 'Symbols from nature', art: '🐅🦚🥭🌳',
      text: 'India also has symbols from nature. The <b>tiger</b> is our national animal and the <b>peacock</b> is our national bird. The lotus is our flower, the mango our fruit, the <b>banyan</b> our tree and the Ganga our river.',
      fact: 'The Ganga was named India’s national river in 2008.' },
    { type: 'cards', title: 'Flip the nature symbols', cards: [
      { art: '🐅', front: 'Tiger', back: 'National animal. The strong, striped tiger stands for power and grace.' },
      { art: '🦚', front: 'Peacock', back: 'National bird. The male spreads a fan of shiny blue-green feathers when he dances.' },
      { art: '🌸', front: 'Lotus', back: 'National flower. It grows in muddy ponds but blooms clean and beautiful.' },
      { art: '🥭', front: 'Mango', back: 'National fruit. Juicy and sweet, it is called the “king of fruits”.' },
      { art: '🌳', front: 'Banyan', back: 'National tree. Its branches drop roots to the ground, which grow into new trunks.' },
      { art: '🌊', front: 'Ganga', back: 'National river. It begins in the Himalayas and flows into the Bay of Bengal.' }
    ] },
    { type: 'match', title: 'Which symbol is it?', prompt: 'Match each national symbol to its name.', pairs: [
      ['National animal', 'Tiger'],
      ['National bird', 'Peacock'],
      ['National tree', 'Banyan'],
      ['National flower', 'Lotus'],
      ['National anthem', 'Jana Gana Mana by Rabindranath Tagore']
    ] }
  ],
  'c3-animals': [
    { type: 'explain', title: 'Baby animals', art: '🐄🐶🐱🐴',
      text: 'Baby animals have special names. A baby cow is a <b>calf</b>, a baby dog is a puppy and a baby cat is a <b>kitten</b>. A baby horse is a <b>foal</b>, a baby lion is a cub and a baby hen is a chick.',
      example: 'Look: a goat’s baby is a kid and a sheep’s baby is a lamb.',
      fact: 'A baby elephant is called a calf, just like a baby cow!' },
    { type: 'match', title: 'Find the baby', prompt: 'Match each animal to its young one.', pairs: [
      ['Horse', 'Foal'],
      ['Cat', 'Kitten'],
      ['Lion', 'Cub'],
      ['Hen', 'Chick'],
      ['Cow', 'Calf']
    ] },
    { type: 'explain', title: 'Animal sounds', art: '🦁🐘🦉🐝',
      text: 'Every animal has its own voice. Lions <b>roar</b>, dogs bark and horses <b>neigh</b>. Elephants <b>trumpet</b> through their long trunks, owls hoot at night and bees buzz.',
      example: 'Look: cows moo, cats mew, donkeys bray and snakes hiss.',
      fact: 'Elephants also “talk” with deep rumbles that are too low for our ears to hear.' },
    { type: 'fill', title: 'What sound is it?', prompt: 'Pick the right sound for each animal.', items: [
      { text: 'An elephant ___.', options: ['trumpets', 'barks', 'hoots'], answer: 'trumpets' },
      { text: 'A horse ___.', options: ['roars', 'neighs', 'buzzes'], answer: 'neighs' },
      { text: 'An owl ___ at night.', options: ['moos', 'brays', 'hoots'], answer: 'hoots' },
      { text: 'A lion ___ loudly in the forest.', options: ['roars', 'mews', 'neighs'], answer: 'roars' }
    ] },
    { type: 'explain', title: 'Animal homes', art: '🐝🐰🐦🐴',
      text: 'Animals live in homes that suit them. A lion rests in a <b>den</b> and a bird in a nest. A horse lives in a stable and a pet dog in a kennel. A rabbit digs a <b>burrow</b> under the ground, and bees live together in a <b>hive</b>.',
      fact: 'Honeybees build their hive from wax that they make inside their own bodies.' },
    { type: 'match', title: 'Who lives here?', prompt: 'Match each animal to its home.', pairs: [
      ['Bee', 'Hive'],
      ['Rabbit', 'Burrow'],
      ['Horse', 'Stable'],
      ['Dog', 'Kennel'],
      ['Lion', 'Den']
    ] },
    { type: 'sort', title: 'Wild or domestic?', prompt: 'Domestic animals live with people. Wild animals live on their own in nature. Sort them!', groups: ['Domestic', 'Wild'], items: [
      { text: 'Cow', art: '🐄', group: 'Domestic' },
      { text: 'Lion', art: '🦁', group: 'Wild' },
      { text: 'Dog', art: '🐕', group: 'Domestic' },
      { text: 'Tiger', art: '🐅', group: 'Wild' },
      { text: 'Goat', art: '🐐', group: 'Domestic' },
      { text: 'Deer', art: '🦌', group: 'Wild' },
      { text: 'Hen', art: '🐔', group: 'Domestic' },
      { text: 'Bear', art: '🐻', group: 'Wild' }
    ] }
  ],
  'c3-body': [
    { type: 'explain', title: 'Your five senses', art: '👀👂👃👅',
      text: 'We learn about the world with five <b>sense organs</b>. We see with our eyes, hear with our ears and smell with our <b>nose</b>. We taste with our tongue, and we feel hot, cold, soft and rough with our <b>skin</b>.',
      fact: 'Your skin is the largest organ of your body. It covers you from head to toe!' },
    { type: 'match', title: 'Which sense organ?', prompt: 'Which sense organ do you use for each one?', pairs: [
      ['Smell hot sambar', 'Nose'],
      ['Hear the school bell', 'Ears'],
      ['See a rainbow', 'Eyes'],
      ['Taste a sweet jalebi', 'Tongue'],
      ['Feel soft cotton', 'Skin']
    ] },
    { type: 'explain', title: 'Busy organs inside', art: '❤️🫁🧠',
      text: 'Inside you, organs work all day and night. The <b>heart</b> pumps blood all around your body. Your two <b>lungs</b> fill with air when you breathe in. The <b>brain</b> is the boss: it helps you think, remember and move.',
      example: 'Look: make a fist. Your heart is about that size!',
      fact: 'Your heart keeps beating even while you are fast asleep.' },
    { type: 'cards', title: 'Meet your organs', cards: [
      { art: '❤️', front: 'Heart', back: 'A strong muscle that pumps blood to every part of the body, all day and all night.' },
      { art: '🫁', front: 'Lungs', back: 'Two spongy organs in your chest. They take in fresh air when you breathe in.' },
      { art: '🧠', front: 'Brain', back: 'The control centre inside your skull. It helps you think, feel, remember and move.' },
      { art: '🍲', front: 'Stomach', back: 'A bag-like organ that churns and breaks down the food you eat.' },
      { art: '✋', front: 'Skin', back: 'The largest organ. It covers and protects your body and lets you feel touch.' }
    ] },
    { type: 'explain', title: 'Bones and teeth', art: '🦴🦷😁',
      text: 'Your bones join to make a frame called the <b>skeleton</b>. It holds you up and guards soft parts: the skull protects the brain, and the ribs protect the heart and lungs. A grown-up has <b>206 bones</b>. Children have <b>20 milk teeth</b>, which are slowly replaced by 32 permanent teeth.',
      example: 'Look: brushing twice a day, drinking water, sleeping well and playing outside keep your body healthy.',
      fact: 'The smallest bone in your body is deep inside your ear. It is smaller than a grain of rice!' },
    { type: 'truefalse', title: 'Body facts', items: [
      { text: 'A grown-up has 206 bones.', answer: true, why: 'An adult skeleton has 206 bones.' },
      { text: 'We breathe with our stomach.', answer: false, why: 'We breathe with our lungs. The stomach breaks down food.' },
      { text: 'The skull protects the brain.', answer: true, why: 'The skull is a hard bony case around the brain.' },
      { text: 'Children have 32 milk teeth.', answer: false, why: 'Children have 20 milk teeth. Grown-ups have 32 permanent teeth.' },
      { text: 'Brushing twice a day keeps teeth healthy.', answer: true, why: 'Brushing removes bits of food and germs that cause tooth decay.' }
    ] }
  ],
  'c3-plants': [
    { type: 'explain', title: 'Parts of a plant', art: '🌱🌿🌻',
      text: 'Each part of a plant has a job. The <b>root</b> holds the plant firmly in the soil and drinks up water. The stem carries water up. The <b>leaves</b> make food using <b>sunlight, water and air</b>. Flowers turn into fruits, and fruits hold seeds.',
      example: 'Look: a plant kept in a dark cupboard turns pale and weak, because its leaves get no sunlight.',
      fact: 'While making food, leaves give out oxygen, the gas we need to breathe. Thank you, trees!' },
    { type: 'match', title: 'Whose job is it?', prompt: 'Match each plant part to its job.', pairs: [
      ['Root', 'Holds the plant in the soil and takes in water'],
      ['Stem', 'Carries water up and holds the plant upright'],
      ['Leaf', 'Makes food for the plant using sunlight'],
      ['Flower', 'Turns into a fruit'],
      ['Seed', 'Grows into a new plant']
    ] },
    { type: 'explain', title: 'Plant parts we eat', art: '🥕🥬🌽🥭',
      text: 'We eat many different parts of plants. <b>Carrot</b>, radish and beetroot are roots. <b>Spinach</b>, cabbage and methi are leaves, so we call them leafy vegetables. Peas, rice and wheat are seeds, and mango and banana are fruits.',
      example: 'Look: a potato is not a root. It is a swollen stem that grows under the ground.',
      fact: 'When you eat cauliflower, you are eating a bunch of tiny flower buds!' },
    { type: 'sort', title: 'Which part do we eat?', prompt: 'Is it a root, a leaf or a seed?', groups: ['Root', 'Leaf', 'Seed'], items: [
      { text: 'Carrot', art: '🥕', group: 'Root' },
      { text: 'Spinach', art: '🥬', group: 'Leaf' },
      { text: 'Peas', group: 'Seed' },
      { text: 'Radish', group: 'Root' },
      { text: 'Cabbage', art: '🥬', group: 'Leaf' },
      { text: 'Rice', art: '🍚', group: 'Seed' },
      { text: 'Beetroot', group: 'Root' },
      { text: 'Methi', art: '🌿', group: 'Leaf' },
      { text: 'Wheat', art: '🌾', group: 'Seed' }
    ] },
    { type: 'explain', title: 'Big and small plants', art: '🌳🌹🌿🍇',
      text: 'Plants come in different kinds. <b>Trees</b> are tall with one thick, woody trunk. <b>Shrubs</b> are smaller, with many woody stems. Herbs are small plants with soft green stems. <b>Climbers</b> have weak stems and climb up a support.' },
    { type: 'cards', title: 'Kinds of plants', cards: [
      { art: '🌳', front: 'Tree', back: 'Big and tall with one thick, woody trunk, like the mango, neem and coconut trees.' },
      { art: '🌹', front: 'Shrub', back: 'Smaller than a tree, with many woody stems near the ground, like the rose and hibiscus.' },
      { art: '🌿', front: 'Herb', back: 'A small plant with a soft, green stem, like mint and coriander.' },
      { art: '🍇', front: 'Climber', back: 'A plant with a weak stem that climbs up a support, like the money plant and grapevine.' }
    ] },
    { type: 'fill', title: 'Plant puzzle', prompt: 'Choose the word that fits.', items: [
      { text: 'Leaves make food using sunlight, water and ___.', options: ['air', 'sugar', 'sand'], answer: 'air' },
      { text: 'Mint and coriander are ___.', options: ['trees', 'herbs', 'climbers'], answer: 'herbs' },
      { text: 'A grapevine is a ___ that needs a support.', options: ['climber', 'tree', 'shrub'], answer: 'climber' },
      { text: 'Spinach is a ___ vegetable.', options: ['root', 'leafy', 'seed'], answer: 'leafy' }
    ] }
  ],
  'c3-helpers': [
    { type: 'explain', title: 'Helpers all around', art: '🩺👮🚒🌾',
      text: 'Many people work to keep us safe, healthy and happy. They are called <b>community helpers</b>. A doctor and a nurse care for sick people, a teacher helps us learn and a <b>farmer</b> grows our food. A <b>firefighter</b> puts out fires, and a police officer keeps us safe.',
      example: 'Look: when a kitchen tap keeps dripping, we call a plumber to fix it.' },
    { type: 'cards', title: 'Meet more helpers', cards: [
      { art: '👞', front: 'Cobbler', back: 'Repairs and polishes shoes, sandals and bags.' },
      { art: '📮', front: 'Postman', back: 'Delivers letters and parcels to our homes. Works from the post office.' },
      { art: '🪚', front: 'Carpenter', back: 'Makes and mends furniture like tables, chairs and doors from wood.' },
      { art: '🔧', front: 'Plumber', back: 'Fixes taps, pipes and leaks so that water flows properly.' },
      { art: '💡', front: 'Electrician', back: 'Fixes wires, switches, lights and fans so electricity works safely.' },
      { art: '🧵', front: 'Tailor', back: 'Stitches clothes using a needle, thread and a sewing machine.' }
    ] },
    { type: 'explain', title: 'Tools and workplaces', art: '🩺🔨📏',
      text: 'Every helper uses special tools. A doctor listens to your heartbeat with a <b>stethoscope</b>. A carpenter uses a saw and a hammer, and a tailor uses a needle and a measuring tape. Helpers have workplaces too: a doctor works in a <b>hospital</b> and a firefighter at a fire station.',
      example: 'Look: a barber uses scissors and a comb, and works in a salon.' },
    { type: 'match', title: 'Whose tools?', prompt: 'Match the tools to the helper who uses them.', pairs: [
      ['Stethoscope', 'Doctor'],
      ['Saw and hammer', 'Carpenter'],
      ['Needle and measuring tape', 'Tailor'],
      ['Wrench and pipes', 'Plumber'],
      ['Scissors and comb', 'Barber']
    ] },
    { type: 'explain', title: 'Dial 112', art: '📞🚑🚓🚒',
      text: 'In an emergency, such as a fire, an accident or someone badly hurt, dial <b>112</b> in India. This one number brings police, fire or ambulance help. Stay calm, and say your name, your address and what happened.',
      fact: '112 is also the emergency number in Italy and the rest of Europe, so it works in Forlì too!' },
    { type: 'truefalse', title: 'Helper quiz', items: [
      { text: 'A cobbler repairs shoes.', answer: true, why: 'Cobblers mend and polish shoes and sandals.' },
      { text: 'A postman makes furniture.', answer: false, why: 'A postman delivers letters and parcels. A carpenter makes furniture.' },
      { text: 'In India, you can dial 112 for emergency help.', answer: true, why: '112 connects you to police, fire and ambulance services.' },
      { text: 'A firefighter works in a post office.', answer: false, why: 'Firefighters work at a fire station.' },
      { text: 'A doctor uses a stethoscope.', answer: true, why: 'A stethoscope helps the doctor hear your heart and lungs.' }
    ] }
  ],
  'c3-sports': [
    { type: 'explain', title: 'Games and their gear', art: '🏏🏸🏑⚽',
      text: 'Every sport needs its own equipment. Cricket uses a <b>bat</b> and a ball. Badminton uses a <b>racket</b> and a feathery <b>shuttlecock</b>. Hockey uses a curved stick and a small hard ball, and football needs a ball and two goals.',
      fact: 'A cricket team has 11 players on the field. Hockey and football teams also have 11 players each.' },
    { type: 'match', title: 'Sport and equipment', prompt: 'Match each sport to what you need to play it.', pairs: [
      ['Cricket', 'Bat, ball and stumps'],
      ['Badminton', 'Racket and shuttlecock'],
      ['Hockey', 'Curved stick and small hard ball'],
      ['Chess', 'Board with 64 squares and pieces'],
      ['Football', 'Ball and two goalposts']
    ] },
    { type: 'explain', title: 'Indian favourites', art: '🤼🏃♟️',
      text: '<b>Kabaddi</b> and <b>kho-kho</b> are games that began in India. In kabaddi, a raider enters the other team’s half, tries to tag players and keeps saying “kabaddi, kabaddi” in one breath. In kho-kho, chasers take turns by tapping a sitting teammate and calling “kho!”. <b>Chess</b> grew from an old Indian game, chaturanga.',
      fact: 'A kabaddi team has 7 players on the court, and a kho-kho team has 9 players on the field.' },
    { type: 'sort', title: 'Indoor or outdoor?', prompt: 'Indoor games are played inside a room. Outdoor games need open ground. Sort them!', groups: ['Indoor', 'Outdoor'], items: [
      { text: 'Chess', art: '♟️', group: 'Indoor' },
      { text: 'Cricket', art: '🏏', group: 'Outdoor' },
      { text: 'Carrom', group: 'Indoor' },
      { text: 'Football', art: '⚽', group: 'Outdoor' },
      { text: 'Table tennis', art: '🏓', group: 'Indoor' },
      { text: 'Hockey', art: '🏑', group: 'Outdoor' },
      { text: 'Ludo', art: '🎲', group: 'Indoor' },
      { text: 'Kite flying', art: '🪁', group: 'Outdoor' }
    ] },
    { type: 'explain', title: 'The Olympic rings', art: '🏅🥇',
      text: 'The <b>Olympic Games</b> are the world’s biggest sports festival, held every four years. The Olympic flag shows <b>five rings</b> joined together, coloured blue, yellow, black, green and red. They stand for the continents of the world coming together in friendship.',
      fact: 'Neeraj Chopra won a gold medal in javelin throw for India at the Tokyo 2020 Olympics.' },
    { type: 'truefalse', title: 'Sports true or false', items: [
      { text: 'A cricket team has 11 players on the field.', answer: true, why: 'Each cricket team has 11 players on the field.' },
      { text: 'Badminton is played with a bat and a ball.', answer: false, why: 'Badminton is played with a racket and a shuttlecock.' },
      { text: 'The Olympic flag has five rings.', answer: true, why: 'Five joined rings: blue, yellow, black, green and red.' },
      { text: 'Kabaddi began in Italy.', answer: false, why: 'Kabaddi is a traditional Indian game.' },
      { text: 'Hockey is played with a curved stick and a small hard ball.', answer: true, why: 'Players hit the ball with the flat side of a curved stick.' }
    ] }
  ],
  'c3-transport': [
    { type: 'explain', title: 'Land, water and air', art: '🚌🚢✈️',
      text: 'People and goods travel in three ways. On <b>land</b> we use buses, cars, trains, auto-rickshaws and the metro. On <b>water</b> we use boats, ships and ferries. In the <b>air</b> we fly in aeroplanes and helicopters.',
      example: 'Look: in Bengaluru many people hop into an auto-rickshaw, while in Forlì lots of people ride bicycles.' },
    { type: 'sort', title: 'Land, water or air?', prompt: 'Where does each one travel?', groups: ['Land', 'Water', 'Air'], items: [
      { text: 'Bus', art: '🚌', group: 'Land' },
      { text: 'Ship', art: '🚢', group: 'Water' },
      { text: 'Aeroplane', art: '✈️', group: 'Air' },
      { text: 'Auto-rickshaw', art: '🛺', group: 'Land' },
      { text: 'Boat', art: '⛵', group: 'Water' },
      { text: 'Helicopter', art: '🚁', group: 'Air' },
      { text: 'Train', art: '🚆', group: 'Land' },
      { text: 'Ferry', art: '⛴️', group: 'Water' },
      { text: 'Hot-air balloon', art: '🎈', group: 'Air' }
    ] },
    { type: 'explain', title: 'Traffic lights', art: '🚦🛑',
      text: 'Traffic lights keep roads safe. <b>Red</b> means stop. <b>Yellow</b> (amber) means get ready, because the light is about to change. <b>Green</b> means go, but only after checking that the way is clear.',
      fact: 'In India, vehicles drive on the left side of the road. In Italy they drive on the right!' },
    { type: 'fill', title: 'Stop, ready, go', prompt: 'Choose the right word.', items: [
      { text: 'At a red light, vehicles must ___.', options: ['stop', 'go', 'race'], answer: 'stop' },
      { text: 'A yellow light means get ___.', options: ['lost', 'ready', 'down'], answer: 'ready' },
      { text: 'A ___ light means vehicles may go.', options: ['red', 'green', 'blue'], answer: 'green' }
    ] },
    { type: 'explain', title: 'Safe roads and Namma Metro', art: '🦓🚸🚇',
      text: 'Always cross the road at a <b>zebra crossing</b>, the black-and-white stripes painted on the road. Hold an adult’s hand, and wear a helmet on a scooter and a seat belt in a car. In Bengaluru, <b>Namma Metro</b> trains carry people quickly above and below the busy roads.',
      fact: '“Namma” means “our” in Kannada, so Namma Metro means “Our Metro”.' },
    { type: 'order', title: 'Cross the road safely', prompt: 'Put the steps for crossing the road in order.', items: [
      'Walk to the zebra crossing',
      'Stop at the edge of the road',
      'Look right, then left, then right again',
      'Wait until no vehicles are coming',
      'Walk straight across without running'
    ] },
    { type: 'truefalse', title: 'On the move', items: [
      { text: 'Namma Metro is the metro rail of Bengaluru.', answer: true, why: 'Namma Metro runs in Bengaluru.' },
      { text: 'A ship travels in the air.', answer: false, why: 'A ship travels on water. Aeroplanes and helicopters fly in the air.' },
      { text: 'A zebra crossing is the safest place to cross the road.', answer: true, why: 'Drivers expect people to cross there and should stop for them.' },
      { text: 'You do not need a helmet on a two-wheeler.', answer: false, why: 'A helmet protects your head, so always wear one on a scooter or motorbike.' }
    ] }
  ],
  'c3-karnataka': [
    { type: 'explain', title: 'Hello, Karnataka!', art: '🗺️🐘☕',
      text: 'Karnataka is a state in the south of India, and its capital is <b>Bengaluru</b>. Most people there speak <b>Kannada</b>. Every year on 1 November, the state celebrates <b>Karnataka Rajyotsava</b>, its formation day, with red-and-yellow flags, songs and dances.',
      example: 'Look: Bengaluru is called the “Garden City” because of its parks, like Lalbagh and Cubbon Park.',
      fact: 'In Kannada, “Namaskara” means hello and “Dhanyavadagalu” means thank you.' },
    { type: 'fill', title: 'Karnataka basics', prompt: 'Complete each sentence about Karnataka.', items: [
      { text: 'The capital of Karnataka is ___.', options: ['Mysuru', 'Bengaluru', 'Chennai'], answer: 'Bengaluru' },
      { text: 'Most people in Karnataka speak ___.', options: ['Kannada', 'Italian', 'Bengali'], answer: 'Kannada' },
      { text: 'Karnataka Rajyotsava is celebrated on 1 ___.', options: ['January', 'August', 'November'], answer: 'November' }
    ] },
    { type: 'explain', title: 'Famous places', art: '🏰💦🛕',
      text: '<b>Mysuru Palace</b> sparkles with thousands of lights during the Dasara festival, when decorated elephants walk in a grand parade. <b>Jog Falls</b>, on the Sharavathi river, is one of India’s highest waterfalls. <b>Hampi</b> has the stone ruins of the great Vijayanagara Empire and is a UNESCO World Heritage Site.' },
    { type: 'cards', title: 'Karnataka landmarks', cards: [
      { art: '🏰', front: 'Mysuru Palace', back: 'A grand royal palace in Mysuru that glows with thousands of bulbs during Dasara.' },
      { art: '💦', front: 'Jog Falls', back: 'Water from the Sharavathi river plunges down a high rocky cliff. It roars in the monsoon!' },
      { art: '🛕', front: 'Hampi', back: 'Ruins of the Vijayanagara Empire’s capital, with temples and a famous stone chariot.' },
      { art: '☕', front: 'Kodagu (Coorg)', back: 'Misty green hills full of coffee estates. The River Kaveri begins here, at Talakaveri.' },
      { art: '🌺', front: 'Lalbagh', back: 'A huge botanical garden in Bengaluru with a glass house and famous flower shows.' }
    ] },
    { type: 'explain', title: 'River, coffee and elephants', art: '🌊☕🐘',
      text: 'The <b>Kaveri</b> river begins at Talakaveri in Kodagu (Coorg) and flows across Karnataka into Tamil Nadu. Kodagu’s cool hills grow lots of <b>coffee</b>; Karnataka grows more coffee than any other Indian state. The state animal is the <b>Indian elephant</b>.',
      fact: 'Karnataka’s state tree is the sandalwood tree, famous for its sweet-smelling wood.' },
    { type: 'truefalse', title: 'Karnataka true or false', items: [
      { text: 'The River Kaveri begins in Kodagu.', answer: true, why: 'It starts at Talakaveri in the hills of Kodagu (Coorg).' },
      { text: 'The state animal of Karnataka is the tiger.', answer: false, why: 'Karnataka’s state animal is the Indian elephant. The tiger is India’s national animal.' },
      { text: 'Jog Falls is in Karnataka.', answer: true, why: 'Jog Falls is on the Sharavathi river in Karnataka.' },
      { text: 'Hampi is a new shopping mall.', answer: false, why: 'Hampi has ancient ruins of the Vijayanagara Empire.' },
      { text: 'Karnataka Rajyotsava is on 1 November.', answer: true, why: 'The state celebrates its formation day every 1 November.' }
    ] }
  ],
  india: [
    { type: 'explain', title: 'Our country, India', art: '🇮🇳🌏',
      text: 'India is a large country in the continent of <b>Asia</b>. Its capital is <b>New Delhi</b>, where the Parliament and the President’s house are. India has 28 states and 8 union territories. Our flag is called the <b>Tricolour</b>, or Tiranga.',
      fact: 'The Himalayas, the highest mountains in the world, lie along India’s northern border.' },
    { type: 'truefalse', title: 'India facts', items: [
      { text: 'India is part of the continent of Asia.', answer: true, why: 'India is in South Asia.' },
      { text: 'Mumbai is the capital of India.', answer: false, why: 'New Delhi is the capital. Mumbai is the capital of Maharashtra.' },
      { text: 'Our national flag is called the Tricolour.', answer: true, why: 'It has three colours: saffron, white and green.' },
      { text: 'India has only one state.', answer: false, why: 'India has 28 states and 8 union territories.' }
    ] },
    { type: 'explain', title: 'Karnataka on the map', art: '🗺️📍',
      text: 'Karnataka is in the south-west of India, with the <b>Arabian Sea</b> along its western coast. Its neighbours are Goa, Maharashtra, Telangana, Andhra Pradesh, Tamil Nadu and Kerala. Its capital, <b>Bengaluru</b>, is a big, busy city on a high plateau.',
      example: 'Look: every state has a capital city where its government works, just as New Delhi is India’s capital.' },
    { type: 'match', title: 'States and capitals', prompt: 'Match each state to its capital city.', pairs: [
      ['Karnataka', 'Bengaluru'],
      ['Tamil Nadu', 'Chennai'],
      ['Kerala', 'Thiruvananthapuram'],
      ['Maharashtra', 'Mumbai'],
      ['West Bengal', 'Kolkata']
    ] },
    { type: 'explain', title: 'Many languages, one India', art: '🗣️🎉🍛',
      text: 'People in India speak many languages, such as Kannada, Hindi, Tamil, Telugu, Malayalam, Bengali and Marathi. Each state has its own food, clothes, music and festivals. To learn about a new state, look at its <b>map</b>, its <b>languages</b> and its local <b>traditions</b>.',
      fact: 'The Constitution of India lists 22 main languages, and hundreds more are spoken across the country.' },
    { type: 'fill', title: 'Languages of India', prompt: 'Choose the right answer.', items: [
      { text: 'Kannada is the main language of ___.', options: ['Karnataka', 'Punjab', 'Gujarat'], answer: 'Karnataka' },
      { text: 'Malayalam is spoken mainly in ___.', options: ['Assam', 'Kerala', 'Bihar'], answer: 'Kerala' },
      { text: 'Tamil is the main language of ___.', options: ['Tamil Nadu', 'Goa', 'Odisha'], answer: 'Tamil Nadu' },
      { text: 'To learn about a new state, look at its map, ___ and traditions.', options: ['languages', 'car parks', 'shoe shops'], answer: 'languages' }
    ] }
  ],
  world: [
    { type: 'explain', title: 'Our planet Earth', art: '🌍🌊⛰️',
      text: 'We live on planet <b>Earth</b>. It has land, water and a blanket of air around it. More than two-thirds of Earth’s surface is covered with water. A <b>globe</b> is a round model of Earth that shows the land and oceans in their real shapes.',
      fact: 'From space, Earth looks blue because of its oceans, so it is called the “Blue Planet”.' },
    { type: 'truefalse', title: 'Earth check', items: [
      { text: 'Earth is the planet we live on.', answer: true, why: 'Earth is our home planet.' },
      { text: 'A globe is a model of Earth.', answer: true, why: 'A globe is round, just like Earth.' },
      { text: 'Most of Earth is covered with land.', answer: false, why: 'Most of Earth’s surface is covered with water.' },
      { text: 'Earth has air around it.', answer: true, why: 'A layer of air surrounds Earth, and we breathe it.' }
    ] },
    { type: 'explain', title: 'Seven continents', art: '🌏🐧🦘',
      text: 'The huge pieces of land on Earth are called <b>continents</b>. Most people learn seven: Asia, Africa, North America, South America, Antarctica, Europe and Australia. <b>Asia</b> is the largest, and India is in it. Italy is in <b>Europe</b>.',
      fact: 'Antarctica is the coldest continent. It is covered in thick ice, and penguins live on its shores.' },
    { type: 'match', title: 'Which continent?', prompt: 'Match each country to its continent.', pairs: [
      ['India', 'Asia'],
      ['Italy', 'Europe'],
      ['Egypt', 'Africa'],
      ['Brazil', 'South America'],
      ['Canada', 'North America']
    ] },
    { type: 'explain', title: 'Five oceans', art: '🌊🐋',
      text: 'The huge bodies of salty water are called <b>oceans</b>. There are five: the Pacific, Atlantic, Indian, Southern and Arctic Oceans. The <b>Pacific</b> is the largest and deepest. The <b>Indian Ocean</b> lies south of India.',
      example: 'Look: Italy is in Europe and India is in Asia. Ships from Italy can sail through the Suez Canal and on into the Indian Ocean.',
      fact: 'The Arctic Ocean is the smallest ocean, and much of it stays frozen all year.' },
    { type: 'order', title: 'Biggest to smallest ocean', prompt: 'Put the oceans in order, from the largest to the smallest.', items: [
      'Pacific Ocean',
      'Atlantic Ocean',
      'Indian Ocean',
      'Southern Ocean',
      'Arctic Ocean'
    ] }
  ],
  maps: [
    { type: 'explain', title: 'What is a map?', art: '🗺️📍',
      text: 'A <b>map</b> is a drawing that represents a place, as if seen from above. Maps use small pictures, lines and colours called <b>symbols</b>. A box called the <b>key</b> or legend explains what each symbol means.',
      example: 'Look: in a map key, a blue line usually means a river and a green patch means a park or forest.',
      fact: 'Some of the oldest maps were scratched onto clay tablets thousands of years ago.' },
    { type: 'match', title: 'Read the key', prompt: 'These symbols are often used on maps. Match each one to its meaning.', pairs: [
      ['Blue line', 'River'],
      ['Blue patch', 'Lake or sea'],
      ['Green patch', 'Park or forest'],
      ['Line with small cross bars', 'Railway line'],
      ['Black dot', 'Town or city']
    ] },
    { type: 'explain', title: 'Four main directions', art: '🧭🌅',
      text: 'There are four main <b>directions</b>: north, south, east and west. The sun rises in the east and sets in the west. A <b>compass</b> has a magnetic needle that points north, so it helps us find all the other directions.',
      example: 'Look: stand with your right arm pointing to the sunrise. You are facing north, your left arm points west and south is behind you.' },
    { type: 'fill', title: 'Direction detective', prompt: 'Choose the right word.', items: [
      { text: 'The opposite of east is ___.', options: ['north', 'west', 'south'], answer: 'west' },
      { text: 'The opposite of north is ___.', options: ['south', 'east', 'west'], answer: 'south' },
      { text: 'The sun rises in the ___.', options: ['west', 'east', 'north'], answer: 'east' },
      { text: 'A ___ helps us find directions.', options: ['compass', 'spoon', 'clock'], answer: 'compass' }
    ] },
    { type: 'explain', title: 'The compass rose', art: '🧭↗️',
      text: 'Between the main directions are four more: north-east, north-west, south-east and south-west. On most maps, north is at the top, south at the bottom, east on the right and west on the left. A star-shaped drawing showing the directions is called a <b>compass rose</b>.' },
    { type: 'truefalse', title: 'Map master', items: [
      { text: 'On most maps, north is at the top.', answer: true, why: 'Most maps are drawn with north at the top.' },
      { text: 'West is on the right side of a map.', answer: false, why: 'West is on the left; east is on the right.' },
      { text: 'A map key explains what the symbols mean.', answer: true, why: 'The key, or legend, tells you what each symbol stands for.' },
      { text: 'North-east is between north and east.', answer: true, why: 'Its name joins the two directions it lies between.' },
      { text: 'A map is a photo of your face.', answer: false, why: 'A map is a drawing that represents a place, seen from above.' }
    ] }
  ],
  culture: [
    { type: 'explain', title: 'What is culture?', art: '🎶🍛🎨',
      text: '<b>Culture</b> is the way a group of people live: their language, food, clothes, music, art, stories and celebrations. India has many languages and regional traditions, so each state feels a little different. This colourful variety makes India special.',
      example: 'Look: in Karnataka families enjoy ragi mudde and bisi bele bath, while in Forlì people love piadina.' },
    { type: 'match', title: 'Festivals of India', prompt: 'Match each festival to where or how it is celebrated.', pairs: [
      ['Ugadi', 'New Year festival in Karnataka'],
      ['Onam', 'Harvest festival of Kerala'],
      ['Pongal', 'Harvest festival of Tamil Nadu'],
      ['Bihu', 'Festival of Assam'],
      ['Durga Puja', 'Grand festival of West Bengal']
    ] },
    { type: 'explain', title: 'Treasures from the past', art: '🏛️📜🪀',
      text: '<b>Heritage</b> is what we receive from the people who lived before us. It can be a monument like Hampi, a craft like wooden toys, or a <b>traditional story</b> passed from grandparents to grandchildren. Old monuments teach us about people and their building skills long ago.',
      fact: 'Channapatna, near Bengaluru, is called the “toy town” for its bright, lacquered wooden toys.' },
    { type: 'cards', title: 'Famous monuments', cards: [
      { art: '🕌', front: 'Taj Mahal', back: 'A white marble tomb in Agra, built by Emperor Shah Jahan in memory of his wife Mumtaz Mahal.' },
      { art: '🛕', front: 'Hampi', back: 'Stone temples and ruins of the Vijayanagara Empire, in Karnataka.' },
      { art: '🗼', front: 'Qutub Minar', back: 'A very tall tower of red sandstone in Delhi, begun more than 800 years ago.' },
      { art: '🏛️', front: 'Gol Gumbaz', back: 'A giant dome in Vijayapura, Karnataka. A whisper in its gallery can be heard on the other side!' },
      { art: '🌉', front: 'Gateway of India', back: 'A huge stone arch beside the sea in Mumbai.' }
    ] },
    { type: 'explain', title: 'Learning with respect', art: '🤝🙏😊',
      text: 'Families celebrate in different ways, and that is wonderful. When something is new to you, <b>ask kindly</b> and <b>listen</b> carefully. To learn a greeting in another language, ask how to say it and practise it politely. We never laugh at someone’s food, clothes or customs.',
      fact: 'Hello is “Namaskara” in Kannada, “Vanakkam” in Tamil and “Ciao” in Italian.' },
    { type: 'sort', title: 'Respectful or not?', prompt: 'Is this a respectful way to learn about other people’s customs?', groups: ['Respectful', 'Not respectful'], items: [
      { text: 'Ask kindly about a festival', group: 'Respectful' },
      { text: 'Laugh at someone’s clothes', group: 'Not respectful' },
      { text: 'Listen when a friend explains', group: 'Respectful' },
      { text: 'Say your way is the only way', group: 'Not respectful' },
      { text: 'Practise a new greeting politely', group: 'Respectful' },
      { text: 'Make fun of new food', group: 'Not respectful' },
      { text: 'Try a new dish with a smile', group: 'Respectful' },
      { text: 'Interrupt while someone talks', group: 'Not respectful' }
    ] }
  ],
  nature: [
    { type: 'explain', title: 'Be a nature detective', art: '🔍🐞🍃',
      text: 'A nature detective looks closely and notes what is really there. A <b>fact</b> is something anyone can check, like “the leaf feels smooth”. An <b>opinion</b> is what someone thinks or feels, like “this is the prettiest leaf”. Good detectives write down facts.',
      example: 'Look: “The butterfly has orange wings” is a fact. “Butterflies are the best insects” is an opinion.' },
    { type: 'sort', title: 'Fact or opinion?', prompt: 'Can anyone check it (fact), or is it what someone feels (opinion)?', groups: ['Fact', 'Opinion'], items: [
      { text: 'The leaf feels smooth', group: 'Fact' },
      { text: 'Roses are the loveliest flowers', group: 'Opinion' },
      { text: 'The ant is carrying a crumb', group: 'Fact' },
      { text: 'Crows are boring birds', group: 'Opinion' },
      { text: 'There are three ladybirds', group: 'Fact' },
      { text: 'Rain is the best weather', group: 'Opinion' },
      { text: 'The sky is cloudy today', group: 'Fact' },
      { text: 'Snails are cute', group: 'Opinion' }
    ] },
    { type: 'explain', title: 'Food chains', art: '🌾🦗🐸🐍',
      text: 'Living things, like plants, insects and frogs, need food for energy. A <b>food chain</b> shows who eats whom. In grass → grasshopper → frog, the grasshopper eats grass and the frog eats the grasshopper. Each <b>arrow</b> shows food and energy moving to the next living thing.',
      fact: 'Almost every food chain starts with a green plant, because plants make their own food using sunlight.' },
    { type: 'order', title: 'Build a food chain', prompt: 'Put this food chain in order, starting with the plant.', items: [
      'Grass',
      'Grasshopper',
      'Frog',
      'Snake',
      'Eagle'
    ] },
    { type: 'explain', title: 'Caring for habitats', art: '🌳🐿️💧',
      text: 'A <b>habitat</b> is the home where a plant or animal lives, like a pond, a forest or a garden. Plants give many animals <b>food and shelter</b>: birds nest in trees and caterpillars munch leaves. Habitats need clean water, plants and safe spaces, so keep litter out of parks and streams.',
      example: 'Look: in Cubbon Park, squirrels, birds and insects all live among the big, shady trees.' },
    { type: 'truefalse', title: 'Nature true or false', items: [
      { text: 'A butterfly is a living thing.', answer: true, why: 'A butterfly eats, breathes, grows and lays eggs.' },
      { text: 'Plants give many animals food and shelter.', answer: true, why: 'Animals eat leaves, fruits and seeds, and many live in trees.' },
      { text: 'Throwing litter in a stream is fine for fish.', answer: false, why: 'Litter makes water dirty and can hurt or trap fish and birds.' },
      { text: 'In a food chain, the arrow shows food and energy moving on.', answer: true, why: 'The arrow points to the living thing that gets the energy.' },
      { text: 'A stone is a living thing.', answer: false, why: 'A stone does not eat, breathe or grow, so it is non-living.' }
    ] }
  ],
  inventions: [
    { type: 'explain', title: 'How inventions begin', art: '💡🔧📝',
      text: 'An <b>invention</b> is a new thing or idea that solves a problem. Inventors first notice a need and try to <b>understand the problem</b> well. Then they think of ideas, build a model and test it.',
      example: 'Look: round pencils kept rolling off desks, so pencils were made with six flat sides.' },
    { type: 'order', title: 'The inventor’s steps', prompt: 'Put the steps of inventing in order.', items: [
      'Notice and understand a problem',
      'Think of ideas',
      'Build a model',
      'Test the model',
      'Improve it and test again'
    ] },
    { type: 'explain', title: 'Test and improve', art: '🧪🔁',
      text: 'A first try rarely works perfectly. Inventors <b>test</b> a model to find out what works and what needs changing. Then they use what they learned to <b>improve</b> it. Mistakes are useful clues, not reasons to give up!',
      fact: 'Thomas Edison’s team tested thousands of materials before making a long-lasting electric light bulb.' },
    { type: 'truefalse', title: 'Think like an inventor', items: [
      { text: 'If a design does not work, you should give up.', answer: false, why: 'Inventors use what they learned to improve the design.' },
      { text: 'Testing shows what works and what needs changing.', answer: true, why: 'That is exactly why inventors test their models.' },
      { text: 'A useful first step is to understand the problem.', answer: true, why: 'You must know the problem well before you can solve it.' },
      { text: 'Good inventors never change their designs.', answer: false, why: 'Most inventions are changed and improved many times.' }
    ] },
    { type: 'explain', title: 'Inventions that changed the world', art: '🔭🌡️📞✈️',
      text: 'A <b>telescope</b> helps us see far-away objects like the Moon and planets. A <b>thermometer</b> measures temperature, for example when you have a fever. The telephone lets us talk across long distances, and the aeroplane lets us fly.',
      fact: 'Two famous inventors were Italian: Alessandro Volta made the first electric battery, and Guglielmo Marconi, from Bologna, pioneered radio.' },
    { type: 'match', title: 'Inventor and invention', prompt: 'Match each inventor to the invention they are famous for.', pairs: [
      ['Alexander Graham Bell', 'Telephone'],
      ['The Wright brothers', 'First powered aeroplane flight'],
      ['Galileo Galilei', 'Studied the night sky with a telescope'],
      ['Alessandro Volta', 'Electric battery'],
      ['Guglielmo Marconi', 'Radio messages without wires']
    ] },
    { type: 'order', title: 'Inventions timeline', prompt: 'Put these inventions in order, from the oldest to the newest.', items: [
      'Wheel (thousands of years ago)',
      'Printing press (about 1440)',
      'Telephone (1876)',
      'First aeroplane flight (1903)',
      'Mobile phone (1973)'
    ] }
  ],
  space: [
    { type: 'explain', title: 'Our star, the Sun', art: '☀️🪐🌍',
      text: 'The Sun is a <b>star</b>, a giant ball of hot, glowing gas. It gives us light and heat. <b>Eight planets</b> travel around it. In order from the Sun they are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.',
      example: 'Look: remember the order with “My Very Excited Monkey Jumped Swiftly Under Neem-trees”.',
      fact: 'Sunlight takes about 8 minutes to travel from the Sun to Earth.' },
    { type: 'order', title: 'Planets from the Sun', prompt: 'Put the first six planets in order, starting nearest the Sun.', items: [
      'Mercury',
      'Venus',
      'Earth',
      'Mars',
      'Jupiter',
      'Saturn'
    ] },
    { type: 'explain', title: 'Planet record-breakers', art: '🪐🔴🔵',
      text: 'Each planet is special. Mercury is the closest to the Sun and the smallest. Venus is the hottest. Mars is the red planet. <b>Jupiter</b> is the largest planet of all, Saturn has bright rings, and Uranus and Neptune are icy giants far away. Pluto is now called a <b>dwarf planet</b>.' },
    { type: 'cards', title: 'Planet cards', cards: [
      { art: '🏃', front: 'Mercury', back: 'Closest to the Sun and the smallest planet. It zooms round the Sun in just 88 days.' },
      { art: '🔥', front: 'Venus', back: 'The hottest planet, wrapped in thick clouds. It shines brightly in the morning or evening sky.' },
      { art: '🔴', front: 'Mars', back: 'The “Red Planet”, coloured by rusty red dust. India’s Mangalyaan reached it in 2014.' },
      { art: '🌀', front: 'Jupiter', back: 'The largest planet. More than 1,000 Earths could fit inside it!' },
      { art: '🪐', front: 'Saturn', back: 'Famous for its wide, bright rings made of pieces of ice and rock.' },
      { art: '🔵', front: 'Neptune', back: 'The farthest planet from the Sun: a cold, windy, blue world.' }
    ] },
    { type: 'explain', title: 'The Moon and India in space', art: '🌙🚀🇮🇳',
      text: 'The Moon travels around Earth. It has no light of its own; it shines by reflecting sunlight. India’s space agency, <b>ISRO</b>, is based in Bengaluru. In 1984 <b>Rakesh Sharma</b> became the first Indian in space, and on 23 August 2023 <b>Chandrayaan-3</b> landed near the Moon’s south pole.',
      fact: 'India was the first country to land a spacecraft near the Moon’s south pole.' },
    { type: 'match', title: 'Space heroes', prompt: 'Match each name to what it is famous for.', pairs: [
      ['Rakesh Sharma', 'First Indian in space, in 1984'],
      ['Chandrayaan-3', 'Landed near the Moon’s south pole in 2023'],
      ['ISRO', 'India’s space agency, based in Bengaluru'],
      ['Aryabhata', 'India’s first satellite, launched in 1975'],
      ['Neil Armstrong', 'First person to walk on the Moon, in 1969']
    ] },
    { type: 'truefalse', title: 'Space true or false', items: [
      { text: 'The Sun is a star.', answer: true, why: 'The Sun is the star closest to Earth.' },
      { text: 'There are nine planets in our solar system.', answer: false, why: 'There are eight planets. Pluto is a dwarf planet.' },
      { text: 'The Moon makes its own light.', answer: false, why: 'The Moon reflects light from the Sun.' },
      { text: 'Jupiter is the largest planet.', answer: true, why: 'Jupiter is bigger than all the other planets put together.' },
      { text: 'Chandrayaan-3 landed near the Moon’s south pole.', answer: true, why: 'It landed there on 23 August 2023.' }
    ] }
  ],
  famous: [
    { type: 'explain', title: 'Two great scientists', art: '🔬🌈🚀',
      text: '<b>C. V. Raman</b> discovered how light scatters when it passes through things like water. This is the Raman Effect, and it won him the Nobel Prize in Physics in 1930. <b>Dr A. P. J. Abdul Kalam</b> helped build India’s rockets and missiles, so he is called the “Missile Man of India”. Later he became India’s 11th President.',
      example: 'Look: on a ship journey in 1921, Raman wondered why the Mediterranean Sea looked so deep blue. That question led to his discovery.',
      fact: 'India celebrates National Science Day on 28 February, the day Raman announced his discovery in 1928.' },
    { type: 'fill', title: 'Scientist gaps', prompt: 'Choose the right answer.', items: [
      { text: 'C. V. Raman won the Nobel Prize in Physics in ___.', options: ['1930', '1984', '2023'], answer: '1930' },
      { text: 'National Science Day is celebrated on 28 ___.', options: ['February', 'August', 'November'], answer: 'February' },
      { text: 'Dr Kalam is called the “___ Man of India”.', options: ['Missile', 'Iron', 'Rocket'], answer: 'Missile' },
      { text: 'Dr Kalam became India’s 11th ___.', options: ['President', 'Prime Minister', 'cricket captain'], answer: 'President' }
    ] },
    { type: 'explain', title: 'An engineer from Karnataka', art: '🏗️💧',
      text: '<b>Sir M. Visvesvaraya</b> was a brilliant engineer, born in Karnataka in 1861. He planned the <b>Krishna Raja Sagara</b> (KRS) dam on the Kaveri near Mysuru, which stores water for farms and towns. India celebrates <b>Engineer’s Day</b> on his birthday, 15 September.',
      example: 'Look: the Brindavan Gardens, with their musical fountains, lie just below the KRS dam.' },
    { type: 'cards', title: 'Hall of Fame cards', cards: [
      { art: '🌈', front: 'C. V. Raman', back: 'Born in Tamil Nadu in 1888. He later founded the Raman Research Institute in Bengaluru.' },
      { art: '🚀', front: 'A. P. J. Abdul Kalam', back: 'Born in Rameswaram, Tamil Nadu. He loved teaching children and wrote the book “Wings of Fire”.' },
      { art: '🏗️', front: 'Sir M. Visvesvaraya', back: 'Born in Muddenahalli, Karnataka. He received the Bharat Ratna, India’s highest award, in 1955.' },
      { art: '👩‍🚀', front: 'Kalpana Chawla', back: 'Born in Karnal, Haryana. She studied aeroplane engineering and became a NASA astronaut.' },
      { art: '🕊️', front: 'Mahatma Gandhi', back: 'Born in Porbandar, Gujarat, in 1869. He is called the “Father of the Nation”.' }
    ] },
    { type: 'explain', title: 'Courage and peace', art: '👩‍🚀🕊️',
      text: '<b>Kalpana Chawla</b> became the first woman of Indian origin to go to space, flying on the Space Shuttle Columbia in 1997. <b>Mahatma Gandhi</b> led India’s freedom struggle using <b>truth and non-violence</b>, not weapons. We remember him on Gandhi Jayanti, 2 October.',
      fact: '2 October is also the International Day of Non-Violence, marked around the world.' },
    { type: 'match', title: 'Who did what?', prompt: 'Match each famous Indian to their achievement.', pairs: [
      ['C. V. Raman', 'Nobel Prize in Physics, 1930'],
      ['A. P. J. Abdul Kalam', 'Missile Man of India and 11th President'],
      ['Sir M. Visvesvaraya', 'Great engineer; Engineer’s Day is 15 September'],
      ['Kalpana Chawla', 'First woman of Indian origin in space'],
      ['Mahatma Gandhi', 'Led the freedom struggle with truth and non-violence']
    ] },
    { type: 'order', title: 'Hall of Fame timeline', prompt: 'Put these events in order, from the earliest to the latest.', items: [
      'Visvesvaraya is born (1861)',
      'Gandhi is born (1869)',
      'Raman wins the Nobel Prize (1930)',
      'Kalpana Chawla flies to space (1997)',
      'Kalam becomes President (2002)'
    ] }
  ]
};
