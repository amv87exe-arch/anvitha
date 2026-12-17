'use strict';
/* Learning journeys for the Science line: each lesson id maps to its steps (see learn.js for the player). */
(A.learn = A.learn || {}).science = {
  'c3-living': [
    { type: 'explain', title: 'Alive or not?', art: '🌱🐕🪨',
      text: 'Everything around us is either <b>living</b> or <b>non-living</b>. Living things breathe, need food and water, grow, move, feel and react, and make more of their own kind. One day, they also die.',
      example: 'Look: a puppy grows into a big dog, but a toy dog stays the same size forever.',
      fact: 'Plants breathe too! They take in air through tiny holes in their leaves.' },
    { type: 'cards', title: 'Signs of life', cards: [
      { art: '🌬️', front: 'Breathe', back: 'Living things take in air. You breathe through your nose; a fish breathes in water using its gills.' },
      { art: '🍚', front: 'Eat and drink', back: 'Living things need food and water. Animals eat food; green plants make their own food in their leaves.' },
      { art: '📏', front: 'Grow', back: 'A baby grows into a child and then a grown-up. A tiny seed grows into a big mango tree.' },
      { art: '🐜', front: 'Move', back: 'Animals walk, swim, fly or crawl. Plants move slowly: their leaves turn towards the light.' },
      { art: '🥚', front: 'Reproduce', back: 'Living things make more of their own kind. Hens lay eggs, cats have kittens and plants make seeds.' },
      { art: '👀', front: 'Respond', back: 'Living things react. You pull your hand away from a hot pan; a touch-me-not plant folds its leaves when touched.' }
    ] },
    { type: 'explain', title: 'Moving is not enough', art: '🚗🪑✏️',
      text: 'A car can move, but only when someone drives it. It does not <b>grow</b>, eat or breathe, and it cannot make baby cars! So a car is <b>non-living</b>. A chair, a pencil and a stone are non-living too.',
      example: 'Look: a ceiling fan spins round and round, but it never gets bigger or has baby fans.' },
    { type: 'sort', title: 'Living or non-living?', prompt: 'Is it living or non-living? Tap the right box.',
      groups: ['Living', 'Non-living'],
      items: [
        { text: 'Mango tree', art: '🌳', group: 'Living' },
        { text: 'Sparrow', art: '🐦', group: 'Living' },
        { text: 'Ant', art: '🐜', group: 'Living' },
        { text: 'Mushroom', art: '🍄', group: 'Living' },
        { text: 'Rock', art: '🪨', group: 'Non-living' },
        { text: 'Car', art: '🚗', group: 'Non-living' },
        { text: 'Pencil', art: '✏️', group: 'Non-living' },
        { text: 'Cloud', art: '☁️', group: 'Non-living' }
      ] },
    { type: 'explain', title: 'Natural or man-made?', art: '🪨🏭🪑',
      text: 'Non-living things are of two kinds. <b>Natural</b> things are made by nature, like rocks, sand, water and air. <b>Man-made</b> things are made by people, at home or in factories, like chairs, cars, plates and pencils. Being made in a factory is never a sign of life!',
      example: 'Look: a pebble from the Kaveri riverbank is natural; the steel tumbler you drink from is man-made.' },
    { type: 'sort', title: 'Made by nature or people?', prompt: 'These are all non-living. Who made each one?',
      groups: ['Natural', 'Man-made'],
      items: [
        { text: 'Rock', art: '🪨', group: 'Natural' },
        { text: 'Sand', art: '🏖️', group: 'Natural' },
        { text: 'River water', art: '🌊', group: 'Natural' },
        { text: 'Air', art: '🌬️', group: 'Natural' },
        { text: 'Plastic bottle', art: '🧴', group: 'Man-made' },
        { text: 'Chair', art: '🪑', group: 'Man-made' },
        { text: 'Auto-rickshaw', art: '🛺', group: 'Man-made' },
        { text: 'Notebook', art: '📒', group: 'Man-made' }
      ] },
    { type: 'truefalse', title: 'True or false?', items: [
      { text: 'A car is a living thing because it can move.', answer: false, why: 'A car moves, but it does not grow, eat, breathe or reproduce.' },
      { text: 'A mango tree is a living thing.', answer: true, why: 'It grows, needs water and air, and makes seeds in its mangoes.' },
      { text: 'When living things make more of their own kind, we say they reproduce.', answer: true, why: 'Reproduce means to make young ones, eggs or seeds.' },
      { text: 'A rock is a natural non-living thing.', answer: true, why: 'Nature made the rock, and it never grows, eats or breathes.' },
      { text: 'A toy made in a factory is a living thing.', answer: false, why: 'Things made in factories are man-made and non-living.' }
    ] }
  ],
  'c3-plantkinds': [
    { type: 'explain', title: 'Big plants, small plants', art: '🌳🌺🌿',
      text: 'We sort plants by their size and stem. <b>Trees</b> are tall and strong, with one thick, woody stem called a trunk, like neem and mango. <b>Shrubs</b> are shorter and bushy, with many hard stems, like hibiscus and rose. <b>Herbs</b> are small plants with soft, green stems, like mint, coriander and grass.',
      fact: 'The banyan is India’s national tree. Its branches send down roots that grow into new trunks!' },
    { type: 'sort', title: 'Tree, shrub or herb?', prompt: 'Which kind of plant is it?',
      groups: ['Tree', 'Shrub', 'Herb'],
      items: [
        { text: 'Neem', art: '🌳', group: 'Tree' },
        { text: 'Mango', art: '🥭', group: 'Tree' },
        { text: 'Coconut palm', art: '🌴', group: 'Tree' },
        { text: 'Hibiscus', art: '🌺', group: 'Shrub' },
        { text: 'Rose', art: '🌹', group: 'Shrub' },
        { text: 'Henna (mehndi)', art: '🌿', group: 'Shrub' },
        { text: 'Coriander', art: '🌱', group: 'Herb' },
        { text: 'Mint (pudina)', art: '🌿', group: 'Herb' },
        { text: 'Methi', art: '🌱', group: 'Herb' }
      ] },
    { type: 'explain', title: 'Climbers and creepers', art: '🍇🎃🍉',
      text: 'Some plants have <b>weak stems</b> that cannot stand up by themselves. <b>Climbers</b> hold on to a wall, stick or tree and climb up, like the money plant, grapevine and bitter gourd. <b>Creepers</b> spread along the ground, like the pumpkin and watermelon.',
      example: 'Look: a grapevine wraps thin, curly threads called tendrils around a support to climb.' },
    { type: 'match', title: 'Which kind of plant?', prompt: 'Match each plant to what it is.', pairs: [
      ['Neem', 'A tall tree with a thick, woody trunk'],
      ['Hibiscus', 'A bushy shrub with many hard stems'],
      ['Coriander', 'A small herb with a soft, green stem'],
      ['Money plant', 'A climber that holds on to a support'],
      ['Watermelon', 'A creeper that spreads along the ground']
    ] },
    { type: 'explain', title: 'Plants help us', art: '🍎👕🪵',
      text: 'A plant has a root, stem, leaves, flowers, fruits and seeds, and we use many of these parts. Plants give us food (rice, dal, fruits), <b>wood</b> for furniture, <b>cotton</b> for clothes, rubber for tyres and erasers, and medicines from neem and tulsi. So we must water them and never pluck leaves just for fun.',
      fact: 'Rubber comes from a milky juice that oozes out of the rubber tree. Kerala grows lots of it!' },
    { type: 'fill', title: 'What do plants give us?', prompt: 'Choose the word that fits.', items: [
      { text: 'The fluffy fibre of the cotton plant is spun into thread to make ___.', options: ['clothes', 'tyres', 'tables'], answer: 'clothes' },
      { text: 'Tables and doors are often made of ___ from trees.', options: ['rubber', 'wood', 'cotton'], answer: 'wood' },
      { text: 'Bicycle tyres and erasers are made of ___.', options: ['rubber', 'cotton', 'neem'], answer: 'rubber' },
      { text: 'Neem leaves are used to make ___.', options: ['clothes', 'medicine', 'tyres'], answer: 'medicine' },
      { text: 'A mango is the ___ of the mango tree.', options: ['root', 'stem', 'fruit'], answer: 'fruit', why: 'The fruit holds the seed inside it.' }
    ] },
    { type: 'truefalse', title: 'Plant puzzlers', items: [
      { text: 'A watermelon plant climbs up walls.', answer: false, why: 'A watermelon is a creeper: its weak stem spreads along the ground.' },
      { text: 'Hibiscus is a shrub.', answer: true, why: 'It is bushy and has many hard stems, not one tall trunk.' },
      { text: 'Herbs have thick, woody trunks.', answer: false, why: 'Herbs are small, with soft, green stems; trees have trunks.' },
      { text: 'Watering plants and not plucking leaves for fun helps take care of them.', answer: true, why: 'Plants are living things and need care to grow well.' }
    ] }
  ],
  'c3-animalfood': [
    { type: 'explain', title: 'What’s for dinner?', art: '🐄🐅🐻',
      text: 'Animals eat different foods. <b>Herbivores</b> eat only plants, like cows, goats, elephants and rabbits. <b>Carnivores</b> eat other animals, like tigers, lions and eagles. <b>Omnivores</b> eat both plants and animals, like bears and crows.',
      example: 'Look: a bear eats berries and honey, but it also catches fish.',
      fact: 'Herbivores have flat teeth to grind grass; carnivores have sharp, pointed teeth to tear meat.' },
    { type: 'sort', title: 'Plants, meat or both?', prompt: 'What does each animal eat?',
      groups: ['Herbivore', 'Carnivore', 'Omnivore'],
      items: [
        { text: 'Cow', art: '🐄', group: 'Herbivore' },
        { text: 'Rabbit', art: '🐇', group: 'Herbivore' },
        { text: 'Elephant', art: '🐘', group: 'Herbivore' },
        { text: 'Tiger', art: '🐅', group: 'Carnivore' },
        { text: 'Lion', art: '🦁', group: 'Carnivore' },
        { text: 'Eagle', art: '🦅', group: 'Carnivore' },
        { text: 'Bear', art: '🐻', group: 'Omnivore' },
        { text: 'Crow', art: '🐦‍⬛', group: 'Omnivore' }
      ] },
    { type: 'explain', title: 'Pets, farm and wild', art: '🐈🐐🐆',
      text: '<b>Pet</b> animals live with us at home and we care for them, like a dog, cat or goldfish. <b>Farm</b> (domestic) animals are kept by people for milk, eggs, wool or work, like the cow, goat and hen. <b>Wild</b> animals live on their own in forests and grasslands, like the leopard, tiger and deer.',
      fact: 'Leopards live in the forests of Bannerghatta, just outside Bengaluru!' },
    { type: 'sort', title: 'Pet, farm or wild?', prompt: 'Where does this animal belong?',
      groups: ['Pet', 'Farm', 'Wild'],
      items: [
        { text: 'Cat', art: '🐈', group: 'Pet' },
        { text: 'Goldfish', art: '🐠', group: 'Pet' },
        { text: 'Cow', art: '🐄', group: 'Farm' },
        { text: 'Hen', art: '🐔', group: 'Farm' },
        { text: 'Goat', art: '🐐', group: 'Farm' },
        { text: 'Leopard', art: '🐆', group: 'Wild' },
        { text: 'Tiger', art: '🐅', group: 'Wild' },
        { text: 'Deer', art: '🦌', group: 'Wild' }
      ] },
    { type: 'explain', title: 'Home, sweet home', art: '🏠🐝🕸️',
      text: 'Animals need homes too. People make a <b>kennel</b> for a dog, a stable for a horse and a cowshed for cows. A rabbit digs a <b>burrow</b> under the ground, a lion rests in a den, bees build a hive and a spider spins a web. Most animals live on land, fish live in water, and frogs live on both.',
      example: 'Look: a frog swims in a pond in the monsoon, then hops out to sit on a wet stone.' },
    { type: 'match', title: 'Who lives where?', prompt: 'Match each animal to its home.', pairs: [
      ['Rabbit', 'Burrow: a hole dug under the ground'],
      ['Horse', 'Stable'],
      ['Lion', 'Den: a cave or sheltered hollow'],
      ['Bees', 'Hive'],
      ['Dog', 'Kennel']
    ] },
    { type: 'truefalse', title: 'Animal check', items: [
      { text: 'A tiger is a carnivore.', answer: true, why: 'Tigers hunt and eat other animals, like deer.' },
      { text: 'A cow eats meat.', answer: false, why: 'A cow is a herbivore: it eats grass, hay and leaves.' },
      { text: 'A bear eats both plants and animals.', answer: true, why: 'That makes the bear an omnivore.' },
      { text: 'A leopard makes a good pet.', answer: false, why: 'A leopard is a wild animal; it lives in forests, not in homes.' },
      { text: 'A frog can live on land and in water.', answer: true, why: 'Frogs swim in ponds and also hop about on land.' }
    ] }
  ],
  'c3-birds': [
    { type: 'explain', title: 'Built to fly', art: '🐦🪶',
      text: 'A bird’s body is covered with <b>feathers</b>. Feathers keep it warm and, with its two wings, help it fly. Birds have light, <b>hollow bones</b>, so they are not too heavy to lift into the air. Every bird has a beak instead of teeth, and the shape of the beak tells you what it eats.',
      fact: 'Birds have no teeth at all! They pick, crack, tear or sip their food with their beaks.' },
    { type: 'cards', title: 'A beak for every meal', cards: [
      { art: '🦜', front: 'Parrot', back: 'Its strong, curved beak cracks hard nuts and seeds, and bites into fruits.' },
      { art: '🦅', front: 'Eagle', back: 'Its sharp, hooked beak tears meat into pieces.' },
      { art: '🌺', front: 'Sunbird', back: 'Its long, thin, curved beak reaches deep into flowers to sip sweet nectar.' },
      { art: '🪵', front: 'Woodpecker', back: 'Its strong, pointed beak drills holes in tree bark to find insects.' },
      { art: '🦆', front: 'Duck', back: 'Its flat, wide beak strains tiny food out of water and mud.' }
    ] },
    { type: 'explain', title: 'Feet that fit', art: '🦆🦅🐦',
      text: 'Bird feet are different too. Ducks have <b>webbed feet</b>: skin joins their toes like a paddle, for swimming. Sparrows have feet that grip twigs for perching. Woodpeckers have two toes in front and two behind, for climbing tree trunks. Eagles catch prey with sharp, curved claws called <b>talons</b>. Herons have long legs for wading in shallow water.' },
    { type: 'match', title: 'Whose feet?', prompt: 'Match each bird to its feet.', pairs: [
      ['Duck', 'Webbed feet for swimming'],
      ['Sparrow', 'Feet that grip branches for perching'],
      ['Woodpecker', 'Two toes front, two back, for climbing'],
      ['Eagle', 'Sharp talons for catching prey'],
      ['Heron', 'Long legs for wading in water']
    ] },
    { type: 'explain', title: 'Clever nests', art: '🪺🥚🌿',
      text: 'Birds build <b>nests</b> to lay their eggs and keep their babies safe. The tailorbird <b>stitches</b> leaves together with plant fibre or spider silk. The weaver bird weaves long strips of grass into a hanging nest. Crows use twigs, and a woodpecker pecks a hole in a tree.',
      fact: 'The koel builds no nest at all: it sneaks its eggs into a crow’s nest!' },
    { type: 'fill', title: 'Finish the bird facts', prompt: 'Choose the word that fits.', items: [
      { text: 'The tailorbird ___ leaves together to make its nest.', options: ['stitches', 'eats', 'paints'], answer: 'stitches' },
      { text: 'An eagle uses its hooked beak to ___ meat.', options: ['sip', 'tear', 'strain'], answer: 'tear' },
      { text: 'A duck swims with its ___ feet.', options: ['webbed', 'perching', 'climbing'], answer: 'webbed' },
      { text: 'A bird’s body is covered with ___.', options: ['fur', 'scales', 'feathers'], answer: 'feathers' }
    ] },
    { type: 'truefalse', title: 'Bird buddies', items: [
      { text: 'Birds build nests to lay eggs and keep their babies safe.', answer: true, why: 'A nest is a safe, cosy cradle for eggs and chicks.' },
      { text: 'Birds have heavy, solid bones.', answer: false, why: 'Their bones are light and hollow, which helps them fly.' },
      { text: 'A bowl of water on the balcony helps birds on hot days.', answer: true, why: 'Birds need water to drink and bathe, especially in summer.' },
      { text: 'It is fine to touch a nest with eggs in it.', answer: false, why: 'The parent birds may get scared and leave the nest. Just watch quietly.' }
    ] }
  ],
  'c3-senses': [
    { type: 'explain', title: 'Five super senses', art: '👀👂👃',
      text: 'We have <b>five sense organs</b>. We see with our eyes (sight), hear with our ears (hearing), smell with our nose (smell), taste with our tongue (taste) and feel with our skin (touch). Skin tells us if something is hot or cold, soft or rough.',
      example: 'Look: at a dosa stall you see the dosa, hear it sizzle, smell it, taste it and feel it is hot!',
      fact: 'Your skin is the biggest organ of your body: it covers you from head to toe.' },
    { type: 'match', title: 'Which organ, which sense?', prompt: 'Match each sense organ to its sense.', pairs: [
      ['Eyes 👀', 'Sight: seeing colours and shapes'],
      ['Ears 👂', 'Hearing: sounds and music'],
      ['Nose 👃', 'Smell: jasmine flowers or hot sambar'],
      ['Tongue 👅', 'Taste: sweet, salty, sour and bitter'],
      ['Skin ✋', 'Touch: hot, cold, soft and rough']
    ] },
    { type: 'explain', title: 'The brain is the boss', art: '🧠🦴💪',
      text: 'Your sense organs send messages to your <b>brain</b>, inside your head. The brain works out what is happening and tells your body what to do. Inside you, <b>bones</b> join to make a skeleton that gives your body its shape. <b>Muscles</b> pull on the bones so you can walk, write and jump.',
      fact: 'A grown-up has 206 bones. A newborn baby has even more, and some join together as it grows!' },
    { type: 'fill', title: 'Boss, bones and muscles', prompt: 'Choose the word that fits.', items: [
      { text: 'The ___ gets messages from all the sense organs.', options: ['brain', 'stomach', 'knee'], answer: 'brain' },
      { text: 'Bones join together to make a ___.', options: ['muscle', 'skeleton', 'tongue'], answer: 'skeleton' },
      { text: '___ pull on bones to help us move.', options: ['Muscles', 'Teeth', 'Hairs'], answer: 'Muscles' },
      { text: 'We have ___ sense organs.', options: ['three', 'five', 'ten'], answer: 'five' }
    ] },
    { type: 'explain', title: 'Look after your senses', art: '📖💡🧼',
      text: 'Read in <b>good light</b> and don’t sit too close to a screen. Never put pins or pencils in your ears or nose. Wash your face and hands every day. Some people cannot see; they read <b>Braille</b>, raised dots felt with their fingers. Some people cannot hear; they talk using <b>sign language</b>, made with the hands.' },
    { type: 'sort', title: 'Good habit or bad habit?', prompt: 'Is this good or bad for your senses?',
      groups: ['Good habit', 'Bad habit'],
      items: [
        { text: 'Reading in good light', art: '💡', group: 'Good habit' },
        { text: 'Washing your face every day', art: '🧼', group: 'Good habit' },
        { text: 'Wearing a cap in hot sun', art: '🧢', group: 'Good habit' },
        { text: 'Cleaning your tongue', art: '👅', group: 'Good habit' },
        { text: 'Putting a pencil in your ear', art: '✏️', group: 'Bad habit' },
        { text: 'Watching TV very close up', art: '📺', group: 'Bad habit' },
        { text: 'Rubbing eyes with dirty hands', art: '🤚', group: 'Bad habit' },
        { text: 'Very loud music in earphones', art: '🎧', group: 'Bad habit' }
      ] },
    { type: 'truefalse', title: 'Sense check', items: [
      { text: 'We smell with our nose.', answer: true, why: 'The nose is the sense organ for smell.' },
      { text: 'We feel hot and cold with our ears.', answer: false, why: 'We feel hot, cold, soft and rough with our skin.' },
      { text: 'Braille helps people who cannot see to read with their fingers.', answer: true, why: 'Braille letters are made of raised dots that you can feel.' },
      { text: 'Sign language uses hand signs to talk.', answer: true, why: 'It helps people who cannot hear to share ideas.' }
    ] }
  ],
  'c3-foodhealth': [
    { type: 'explain', title: 'Where food comes from', art: '🌾🥛🍌',
      text: 'We need food to grow, to stay strong and to have energy to play. Some food comes from <b>plants</b>: rice, ragi, dal, fruits and vegetables. Some comes from <b>animals</b>: milk, eggs, honey and fish. Paneer and curd are made from milk, so they come from animals too.',
      fact: 'Ragi is a tiny grain that grows well in Karnataka. Ragi mudde is a favourite meal there!' },
    { type: 'sort', title: 'Plant or animal?', prompt: 'Where does this food come from?',
      groups: ['From plants', 'From animals'],
      items: [
        { text: 'Rice', art: '🍚', group: 'From plants' },
        { text: 'Ragi', art: '🌾', group: 'From plants' },
        { text: 'Dal', art: '🫘', group: 'From plants' },
        { text: 'Banana', art: '🍌', group: 'From plants' },
        { text: 'Milk', art: '🥛', group: 'From animals' },
        { text: 'Egg', art: '🥚', group: 'From animals' },
        { text: 'Honey', art: '🍯', group: 'From animals' },
        { text: 'Fish', art: '🐟', group: 'From animals' },
        { text: 'Paneer', art: '🧀', group: 'From animals' }
      ] },
    { type: 'explain', title: 'Three jobs of food', art: '⚡💪🛡️',
      text: '<b>Energy-giving</b> foods like rice, ragi, chapati and potatoes help us run and play. <b>Body-building</b> foods like dal, eggs, fish and paneer help us grow. <b>Protective</b> foods, fruits and green vegetables, help keep us from falling sick. A balanced diet has all three, plus clean water.' },
    { type: 'sort', title: 'Which job does it do?', prompt: 'Put each food in its group.',
      groups: ['Energy-giving', 'Body-building', 'Protective'],
      items: [
        { text: 'Rice', art: '🍚', group: 'Energy-giving' },
        { text: 'Chapati', art: '🫓', group: 'Energy-giving' },
        { text: 'Potato', art: '🥔', group: 'Energy-giving' },
        { text: 'Dal', art: '🫘', group: 'Body-building' },
        { text: 'Egg', art: '🥚', group: 'Body-building' },
        { text: 'Paneer', art: '🧀', group: 'Body-building' },
        { text: 'Spinach', art: '🥬', group: 'Protective' },
        { text: 'Orange', art: '🍊', group: 'Protective' },
        { text: 'Carrot', art: '🥕', group: 'Protective' }
      ] },
    { type: 'explain', title: 'Raw or cooked?', art: '🥕🍳🔥',
      text: 'Some foods, like fruits, cucumber and carrots, can be eaten <b>raw</b>. Others are <b>cooked</b> to make them soft, tasty and safe. We can cook by boiling in water, steaming, frying in oil, roasting on a hot tava or fire, and baking in an oven.',
      example: 'Look: after cooking, Amma puts a lid on the pot so flies and dust stay away.' },
    { type: 'match', title: 'How is it cooked?', prompt: 'Match each food to the way it is usually cooked.', pairs: [
      ['Idli', 'Steamed over boiling water'],
      ['Rice', 'Boiled in water'],
      ['Puri', 'Fried in hot oil'],
      ['Chapati', 'Roasted on a hot tava'],
      ['Cake', 'Baked in an oven']
    ] },
    { type: 'truefalse', title: 'Healthy habits', items: [
      { text: 'We should wash our hands with soap before eating.', answer: true, why: 'Soap washes away germs that could make us sick.' },
      { text: 'Cooked food can be left open on the table.', answer: false, why: 'We cover cooked food to keep flies and dust away.' },
      { text: 'Brushing our teeth twice a day is a healthy habit.', answer: true, why: 'Brushing in the morning and at night keeps teeth clean.' },
      { text: 'Eating only chips and sweets keeps us healthy.', answer: false, why: 'We need a balanced diet with all three kinds of food.' },
      { text: 'Fruits should be washed before we eat them.', answer: true, why: 'Washing removes dirt, dust and germs from the skin of the fruit.' }
    ] }
  ],
  'c3-airwater': [
    { type: 'explain', title: 'Air is everywhere', art: '🎈🌬️',
      text: 'Air is all around us. We cannot see it, but we can <b>feel</b> it when the fan is on. Air also <b>takes up space</b>: when we blow into a balloon, air fills it and it gets bigger. We need air to breathe, all the time.',
      example: 'Look: a football and bicycle tyres are hard because they are filled with air.' },
    { type: 'fill', title: 'Air puzzles', prompt: 'Choose the word that fits.', items: [
      { text: 'A balloon gets bigger when we blow into it because air takes up ___.', options: ['space', 'colour', 'water'], answer: 'space' },
      { text: 'We cannot ___ air, but we can feel it.', options: ['see', 'breathe', 'need'], answer: 'see' },
      { text: 'Bicycle tyres are filled with ___.', options: ['water', 'air', 'sand'], answer: 'air' },
      { text: 'All living things need air to ___.', options: ['breathe', 'sleep', 'shine'], answer: 'breathe' }
    ] },
    { type: 'explain', title: 'Wind at work', art: '🪁💨',
      text: 'Moving air is called <b>wind</b>. A gentle wind is a breeze; a very strong wind is a storm. Wind is useful: it dries wet clothes, flies kites, pushes sailing boats and turns <b>windmills</b> that make electricity.',
      fact: 'Karnataka has big wind farms, with tall windmills turning in the wind to make electricity.' },
    { type: 'match', title: 'Air and wind helpers', prompt: 'Match each thing to how air or wind helps.', pairs: [
      ['Kite', 'Flies high when the wind blows'],
      ['Windmill', 'Turns in the wind to make electricity'],
      ['Wet clothes', 'Dry faster in a breeze'],
      ['Sailing boat', 'Is pushed along by the wind'],
      ['Our lungs', 'Breathe in air to keep us alive']
    ] },
    { type: 'explain', title: 'Precious water', art: '🌧️🏞️💧',
      text: '<b>Rain</b> fills rivers, lakes, ponds and wells. Sea water is too salty to drink. Bengaluru gets much of its drinking water from the <b>Kaveri</b> river, far away, so we must not waste a drop. Dirty water can make us sick, so we drink clean water that is boiled or filtered.',
      fact: 'Kaveri water travels about 100 km to reach Bengaluru, and must be pumped uphill to the city!' },
    { type: 'sort', title: 'Save it or waste it?', prompt: 'Does this save water or waste it?',
      groups: ['Saves water', 'Wastes water'],
      items: [
        { text: 'Closing the tap while brushing', art: '🪥', group: 'Saves water' },
        { text: 'Bathing with a bucket', art: '🪣', group: 'Saves water' },
        { text: 'Watering plants with rice-water', art: '🪴', group: 'Saves water' },
        { text: 'Fixing a leaking pipe', art: '🔧', group: 'Saves water' },
        { text: 'Leaving a tap dripping', art: '🚰', group: 'Wastes water' },
        { text: 'Washing a car with a hosepipe', art: '🚗', group: 'Wastes water' },
        { text: 'Letting the tank overflow', art: '💦', group: 'Wastes water' }
      ] },
    { type: 'truefalse', title: 'Air and water check', items: [
      { text: 'A well is a source of water.', answer: true, why: 'Wells collect water from under the ground.' },
      { text: 'We can drink sea water straight away.', answer: false, why: 'Sea water is very salty and not safe to drink.' },
      { text: 'Air does not take up any space.', answer: false, why: 'Air fills a balloon and makes it bigger, so it takes up space.' },
      { text: 'Moving air is called wind.', answer: true, why: 'Wind is air on the move, from a soft breeze to a strong storm.' }
    ] }
  ],
  'c3-safety': [
    { type: 'explain', title: 'Safe on the road', art: '🚦🚸',
      text: 'Traffic lights keep us safe. <b>Red</b> means stop, yellow means get ready, and <b>green</b> means go. Walk on the footpath and cross only at a <b>zebra crossing</b>, when the walking signal is green. First look right, then left, then right again. In a car wear a seat belt; on a scooter wear a helmet.',
      fact: 'In India vehicles drive on the left, so the nearest traffic comes from your right. That’s why we look right first!' },
    { type: 'order', title: 'Crossing the road', prompt: 'Put the steps for crossing a road in order.', items: [
      'Go to the zebra crossing',
      'Wait for the green walking signal',
      'Look right',
      'Look left',
      'Look right again',
      'Walk straight across, without running'
    ] },
    { type: 'explain', title: 'Safe at home', art: '🔌🔥💊',
      text: 'Home can have hidden dangers. Never touch switches with <b>wet hands</b>. Keep away from a hot stove and never play with matches or the gas knob. Knives and scissors are sharp, so use them only with a grown-up. Take <b>medicines</b> only when a grown-up gives them to you.' },
    { type: 'sort', title: 'Safe or unsafe?', prompt: 'Is this safe or unsafe?',
      groups: ['Safe', 'Unsafe'],
      items: [
        { text: 'Keeping away from a hot stove', art: '🍳', group: 'Safe' },
        { text: 'Drying hands before using a switch', art: '🔌', group: 'Safe' },
        { text: 'Wearing a helmet on a scooter', art: '⛑️', group: 'Safe' },
        { text: 'Walking on the footpath', art: '🚶', group: 'Safe' },
        { text: 'Playing with matches', art: '🔥', group: 'Unsafe' },
        { text: 'Eating tablets you found', art: '💊', group: 'Unsafe' },
        { text: 'Running across a busy road', art: '🚗', group: 'Unsafe' },
        { text: 'Pushing friends on the stairs', art: '🪜', group: 'Unsafe' }
      ] },
    { type: 'explain', title: 'First aid', art: '🩹🧊🚑',
      text: '<b>First aid</b> is the help we give straight after a small accident. For a small cut, wash it with clean water and cover it with a plaster. For a small burn, hold it under <b>cool running water</b> for several minutes. For a nosebleed, sit, lean forward and pinch the soft part of the nose. Always tell a grown-up. In an emergency, call <b>112</b>.',
      example: 'Look: a family first-aid box has cotton, bandages, plasters and antiseptic cream.' },
    { type: 'match', title: 'What should you do?', prompt: 'Match each problem to the right help.', pairs: [
      ['Small cut', 'Wash with clean water, then cover it'],
      ['Small burn', 'Hold it under cool running water'],
      ['Nosebleed', 'Sit, lean forward and pinch the nose'],
      ['A big emergency', 'Call 112 for help'],
      ['Red traffic light', 'Vehicles must stop']
    ] },
    { type: 'truefalse', title: 'Safety check', items: [
      { text: 'We should cross the road at the zebra crossing.', answer: true, why: 'Drivers expect people to cross there, so it is the safest place.' },
      { text: 'It is fine to touch a switch with wet hands.', answer: false, why: 'Water lets electricity pass, so you could get a shock.' },
      { text: 'Butter or toothpaste is the best thing for a burn.', answer: false, why: 'Cool running water is best; tell a grown-up straight away.' },
      { text: '112 is the number to call for help in an emergency in India.', answer: true, why: 'It reaches police, fire and ambulance help.' }
    ] }
  ],
  plants: [
    { type: 'explain', title: 'Roots and stem', art: '🌱🌿',
      text: 'A plant has many parts, and each has a job. The <b>roots</b> grow down into the soil. They hold the plant firmly and take in water and minerals. The <b>stem</b> holds the plant up and carries water from the roots to the leaves, flowers and fruits, like a straw.',
      example: 'Look: a strong wind shakes a coconut palm, but its roots hold it tight in the ground.',
      fact: 'A potato is not a root! It is a fat stem that grows under the ground. Carrots and radishes are roots.' },
    { type: 'fill', title: 'Root or stem?', prompt: 'Choose the word that fits.', items: [
      { text: 'The ___ take in water and minerals from the soil.', options: ['roots', 'flowers', 'fruits'], answer: 'roots' },
      { text: 'The ___ carries water up through the plant.', options: ['seed', 'stem', 'flower'], answer: 'stem' },
      { text: 'Roots hold the plant firmly in the ___.', options: ['air', 'soil', 'sky'], answer: 'soil' },
      { text: 'The stem holds the plant ___.', options: ['up', 'down', 'underwater'], answer: 'up' }
    ] },
    { type: 'explain', title: 'Leaves: food factories', art: '🍃☀️💧',
      text: 'Green <b>leaves</b> are the plant’s kitchen. They use <b>sunlight</b>, air and water to make food for the whole plant. Their green colour helps them catch sunlight. While making food, leaves give out oxygen, the gas we breathe in.',
      fact: 'Without green plants making food, almost no animal on Earth would have anything to eat!' },
    { type: 'truefalse', title: 'Leafy questions', items: [
      { text: 'Leaves use sunlight, air and water to make food.', answer: true, why: 'That is how green plants make their own food.' },
      { text: 'A plant kept in a dark cupboard for weeks will stay healthy.', answer: false, why: 'Without sunlight, its leaves cannot make food.' },
      { text: 'Leaves give out oxygen while they make food.', answer: true, why: 'This oxygen goes into the air, and we breathe it in.' },
      { text: 'Roots are the part that makes food for the plant.', answer: false, why: 'Roots take in water; green leaves make the food.' }
    ] },
    { type: 'explain', title: 'Flowers, fruits and seeds', art: '🌼🥭🌱',
      text: 'Many plants grow <b>flowers</b>. Flowers help the plant make <b>seeds</b>. Often the flower turns into a fruit, with seeds inside it to protect them. When a seed lands in soil and gets water, it can grow into a new plant, and the whole story starts again.',
      example: 'Look: small mango flowers appear on the tree, then turn into green mangoes with a big seed inside.' },
    { type: 'order', title: 'From seed to seed', prompt: 'Put the life of a plant in order.', items: [
      'A seed lies in moist soil',
      'The seed sprouts a tiny root and shoot',
      'The young plant grows a stem and leaves',
      'The plant grows flowers',
      'Flowers become fruits with seeds inside'
    ] },
    { type: 'match', title: 'Every part has a job', prompt: 'Match each part to its job.', pairs: [
      ['Root', 'Holds the plant and takes in water'],
      ['Stem', 'Holds the plant up and carries water'],
      ['Leaf', 'Makes food using sunlight, air and water'],
      ['Flower', 'Helps the plant make seeds'],
      ['Seed', 'Can grow into a new plant']
    ] }
  ],
  animals: [
    { type: 'explain', title: 'Home, sweet habitat', art: '🌳🏜️🌊',
      text: 'A <b>habitat</b> is the natural home of a plant or animal. It gives the animal food, water and shelter. Forests, deserts, grasslands, ponds, rivers, seas and icy lands are all habitats. Each animal lives where it can find what it needs.',
      example: 'Look: a frog’s habitat is a pond, where it finds insects to eat and water to keep its skin wet.' },
    { type: 'match', title: 'Who lives where?', prompt: 'Match each animal to its habitat.', pairs: [
      ['Camel', 'Hot, sandy desert'],
      ['Polar bear', 'Icy, snowy Arctic'],
      ['Dolphin', 'The salty sea'],
      ['Tiger', 'Thick forest'],
      ['Frog', 'Pond, with water and land']
    ] },
    { type: 'explain', title: 'Built for their home', art: '🐫🦆🐟',
      text: 'Animals have body parts and habits that help them live in their habitat. We call this <b>adaptation</b>. A camel has wide, padded feet for soft sand and a hump that stores fat. Food and water are far apart in the desert, so a camel walks <b>across a large area</b> to find them. A duck has <b>webbed feet</b> for swimming, and a fish breathes with gills.',
      fact: 'A camel’s hump stores fat, not water! The fat gives it energy when food is hard to find.' },
    { type: 'fill', title: 'Helpful body parts', prompt: 'Choose the word that fits.', items: [
      { text: 'A camel’s hump stores ___.', options: ['water', 'fat', 'sand'], answer: 'fat' },
      { text: 'A duck moves through water using its ___ feet.', options: ['webbed', 'padded', 'hooked'], answer: 'webbed' },
      { text: 'A fish breathes under water using its ___.', options: ['gills', 'lungs', 'fins'], answer: 'gills' },
      { text: 'Thick fur keeps a polar bear ___ on the ice.', options: ['warm', 'wet', 'hungry'], answer: 'warm' }
    ] },
    { type: 'explain', title: 'Plant-eaters and meat-eaters', art: '🦌🐅🐻',
      text: 'Animals in a habitat need food. <b>Herbivores</b>, like deer, goats and elephants, eat plants. <b>Carnivores</b>, like tigers and eagles, eat other animals. <b>Omnivores</b>, like bears and crows, eat both.',
      example: 'Look: in a forest, a deer nibbles grass and leaves, while a tiger hides nearby, hunting the deer.' },
    { type: 'tapwords', title: 'Spot the herbivores', prompt: 'Tap every animal that eats only plants.', items: [
      { sentence: 'The deer, the tiger and the goat came to the river.', answers: ['deer', 'goat'] },
      { sentence: 'An elephant and a rabbit hid when the lion roared.', answers: ['elephant', 'rabbit'] },
      { sentence: 'A cow watched an eagle catch a snake.', answers: ['cow'] }
    ] },
    { type: 'truefalse', title: 'Habitat check', items: [
      { text: 'A habitat is the natural home of an animal or plant.', answer: true, why: 'It gives the animal or plant what it needs to live.' },
      { text: 'A deer that eats grass and leaves is a carnivore.', answer: false, why: 'It eats only plants, so it is a herbivore.' },
      { text: 'A camel walks across a large area of desert to find food and water.', answer: true, why: 'Food and water are far apart in the desert.' },
      { text: 'A tiger that eats other animals is a carnivore.', answer: true, why: 'Carnivores eat other animals.' }
    ] }
  ],
  body: [
    { type: 'explain', title: 'Heart and lungs', art: '❤️🫁',
      text: 'Your <b>heart</b> is a strong muscle in your chest, about the size of your fist. It pumps blood all around your body, day and night. You have two <b>lungs</b> in your chest. When you breathe in, they take in <b>oxygen</b> from the air; when you breathe out, they push out carbon dioxide.',
      example: 'Look: after running in Cubbon Park, your heart beats faster and you breathe harder.',
      fact: 'You can feel your heart pumping as a pulse on the inside of your wrist.' },
    { type: 'fill', title: 'Pump and puff', prompt: 'Choose the word that fits.', items: [
      { text: 'The ___ pumps blood around the body.', options: ['heart', 'lungs', 'stomach'], answer: 'heart' },
      { text: 'We breathe with our ___.', options: ['heart', 'lungs', 'brain'], answer: 'lungs' },
      { text: 'When we breathe in, the lungs take in ___.', options: ['oxygen', 'blood', 'food'], answer: 'oxygen' },
      { text: 'When we run, our heart beats ___.', options: ['faster', 'slower', 'not at all'], answer: 'faster' }
    ] },
    { type: 'explain', title: 'More busy organs', art: '👄🧠',
      text: 'Food begins its journey in the <b>mouth</b>. Teeth break it into smaller pieces and saliva makes it soft. Then the <b>stomach</b> churns it to break it down more. The <b>brain</b>, inside your skull, is the boss: it controls your thinking, moving and feeling.' },
    { type: 'match', title: 'Who does what?', prompt: 'Match each organ to its job.', pairs: [
      ['Heart', 'Pumps blood around the body'],
      ['Lungs', 'Take in oxygen and give out carbon dioxide'],
      ['Mouth', 'Breaks food into small pieces'],
      ['Stomach', 'Churns food to break it down'],
      ['Brain', 'Controls thinking and moving']
    ] },
    { type: 'explain', title: 'Keeping well', art: '😴🏃🧼',
      text: 'A healthy body needs a <b>mix</b> of good habits. Sleep about 9 to 12 hours every night. Move and play for at least an hour a day. Eat nourishing food and drink clean water. <b>Wash your hands</b> with soap, especially before eating and after using the toilet.',
      fact: 'Scrub your hands for about 20 seconds — as long as singing “Happy Birthday” twice.' },
    { type: 'sort', title: 'Healthy or not?', prompt: 'Does this habit help your body?',
      groups: ['Helps my body', 'Does not help'],
      items: [
        { text: 'Washing hands before eating', art: '🧼', group: 'Helps my body' },
        { text: 'Going to bed on time', art: '😴', group: 'Helps my body' },
        { text: 'Cycling or skipping every day', art: '🚲', group: 'Helps my body' },
        { text: 'Drinking clean water', art: '💧', group: 'Helps my body' },
        { text: 'Watching screens till midnight', art: '📱', group: 'Does not help' },
        { text: 'Skipping handwashing after toilet', art: '🚽', group: 'Does not help' },
        { text: 'Eating only sweets and chips', art: '🍬', group: 'Does not help' },
        { text: 'Sitting still all day', art: '🛋️', group: 'Does not help' }
      ] },
    { type: 'truefalse', title: 'Body check', items: [
      { text: 'The heart pumps blood around the body.', answer: true, why: 'It works all the time, even while you sleep.' },
      { text: 'Food starts to be broken into small pieces in the stomach.', answer: false, why: 'It starts in the mouth, where teeth chew it.' },
      { text: 'Sleep, movement and nourishing food together keep us well.', answer: true, why: 'The body needs a mix of good habits, not just one.' }
    ] }
  ],
  food: [
    { type: 'explain', title: 'Food has jobs to do', art: '🍚🫘🥕',
      text: 'Our body needs food for three things: <b>energy</b>, <b>growth</b> and <b>health</b>. Rice, ragi and chapati give energy to run and play. Dal, eggs, milk and paneer help us grow strong. Fruits and vegetables protect us and help us stay well. Water helps every part of the body work.' },
    { type: 'match', title: 'Food and its job', prompt: 'Match each food group to its job.', pairs: [
      ['Rice, ragi and chapati', 'Give energy to run and play'],
      ['Dal, eggs and paneer', 'Help the body grow and repair'],
      ['Fruits and vegetables', 'Protect us and keep us healthy'],
      ['Clean water', 'Helps every part of the body work']
    ] },
    { type: 'explain', title: 'Many colours on the plate', art: '🍛🥗🍎',
      text: 'One favourite food can’t do every job. A <b>balanced</b> meal has many kinds of food together. A South Indian thali, with rice, dal, sambar, a vegetable, curd and a fruit, is a great example of a <b>varied</b> meal.',
      example: 'Look: a lunch of only chips gives some energy, but nothing to help you grow or stay healthy.' },
    { type: 'truefalse', title: 'Is it balanced?', items: [
      { text: 'Rice, dal, vegetables and fruit make a varied meal.', answer: true, why: 'It has foods for energy, growth and health.' },
      { text: 'A lunch of only chips is a balanced meal.', answer: false, why: 'Chips give some energy but do not help us grow or stay healthy.' },
      { text: 'Our body needs food for energy, growth and health.', answer: true, why: 'These are the three main jobs of food.' },
      { text: 'Eating the same one food every day is best.', answer: false, why: 'Different foods do different jobs, so we need variety.' }
    ] },
    { type: 'explain', title: 'Field to plate', art: '🌾🚜🍽️',
      text: 'Food comes from <b>plants</b> and <b>animals</b>. Apples, rice and dal come from plants. Milk, eggs and fish come from animals. Even honey comes from animals: <b>bees</b> collect nectar from flowers and turn it into honey in their hive. Food is grown, collected, carried to shops and cooked. Keep drinking water in a clean, covered container.' },
    { type: 'order', title: 'The rice journey', prompt: 'Put the journey of rice in order.', items: [
      'The farmer plants rice seedlings in a wet field',
      'Rice plants grow tall and turn golden',
      'The farmer cuts the plants and separates the grains',
      'The rice is cleaned, packed and sent to shops',
      'We buy the rice and cook it at home'
    ] },
    { type: 'fill', title: 'Where does it come from?', prompt: 'Choose the word that fits.', items: [
      { text: 'Honey is made by ___ from the nectar of flowers.', options: ['bees', 'cows', 'ants'], answer: 'bees' },
      { text: 'An apple comes from a ___.', options: ['plant', 'hen', 'cow'], answer: 'plant' },
      { text: 'Paneer is made from ___.', options: ['rice', 'milk', 'eggs'], answer: 'milk' },
      { text: 'Drinking water should be kept in a clean, ___ container.', options: ['open', 'covered', 'dusty'], answer: 'covered' }
    ] }
  ],
  water: [
    { type: 'explain', title: 'Where did the puddle go?', art: '☀️💧',
      text: 'After the rain, puddles slowly disappear. The Sun’s heat turns the liquid water into an invisible gas called <b>water vapour</b>, which rises into the air. This change is called <b>evaporation</b>. Heat makes water evaporate faster.',
      example: 'Look: wet clothes on a sunny balcony dry quickly; on a cloudy day they take much longer.' },
    { type: 'fill', title: 'Heat and water', prompt: 'Choose the word that fits.', items: [
      { text: 'The Sun’s heat helps puddle water ___.', options: ['evaporate', 'freeze', 'grow'], answer: 'evaporate' },
      { text: 'When water evaporates, it becomes water ___.', options: ['vapour', 'ice', 'sand'], answer: 'vapour' },
      { text: 'Water vapour is a gas that we cannot ___.', options: ['see', 'breathe', 'have'], answer: 'see' },
      { text: 'Wet clothes dry fastest on a ___ day.', options: ['sunny', 'cold', 'rainy'], answer: 'sunny' }
    ] },
    { type: 'explain', title: 'Making clouds', art: '☁️🥶💧',
      text: 'High up in the sky, the air is cold. When water vapour <b>cools</b>, it turns back into tiny drops of liquid water. This is called <b>condensation</b>. Millions of tiny drops together make a cloud. Condensation also happens near the ground, on anything cold.',
      example: 'Look: drops form on the outside of a cold glass, and dew sits on the grass in the early morning.' },
    { type: 'sort', title: 'Heating or cooling?', prompt: 'Is this evaporation or condensation?',
      groups: ['Evaporation', 'Condensation'],
      items: [
        { text: 'A puddle drying in the sun', art: '☀️', group: 'Evaporation' },
        { text: 'Wet clothes drying on a line', art: '👕', group: 'Evaporation' },
        { text: 'Salt left as seawater dries', art: '🧂', group: 'Evaporation' },
        { text: 'Water in a dish slowly vanishing', art: '🥣', group: 'Evaporation' },
        { text: 'Drops on a cold glass', art: '🥤', group: 'Condensation' },
        { text: 'Mist on the bathroom mirror', art: '🪞', group: 'Condensation' },
        { text: 'Clouds forming high up', art: '☁️', group: 'Condensation' },
        { text: 'Dew on grass at dawn', art: '🌱', group: 'Condensation' }
      ] },
    { type: 'explain', title: 'Round and round', art: '🌧️🏞️🔁',
      text: 'Tiny drops in a cloud join and grow bigger. When they get too heavy, they fall as <b>rain</b>. Rainwater flows into streams, rivers, lakes and the sea, or soaks into the ground. Then the Sun heats it again! This never-ending journey is called the <b>water cycle</b>. So save water: turn off the tap while brushing.',
      fact: 'In India most of the rain falls during the monsoon months, which fill the Kaveri and the lakes of Bengaluru.' },
    { type: 'order', title: 'The water cycle', prompt: 'Put the steps of the water cycle in order.', items: [
      'The Sun heats water in seas, rivers and lakes',
      'Water evaporates and rises as water vapour',
      'Water vapour cools and condenses into clouds',
      'Drops grow heavy and fall as rain',
      'Rainwater flows back to rivers and the sea'
    ] },
    { type: 'truefalse', title: 'Water cycle check', items: [
      { text: 'The repeated movement of water between Earth and the air is called the water cycle.', answer: true, why: 'Water goes up as vapour and comes down as rain, again and again.' },
      { text: 'When water vapour cools, it can condense into tiny drops.', answer: true, why: 'That is how clouds and dew form.' },
      { text: 'Rainwater can only fall into the sea.', answer: false, why: 'It also flows into streams, rivers and lakes, or soaks into the ground.' },
      { text: 'Leaving the tap running while brushing saves water.', answer: false, why: 'Turning the tap off while brushing saves water.' }
    ] }
  ],
  materials: [
    { type: 'explain', title: 'What is it made of?', art: '🪵🥄🪟',
      text: 'Things are made of different <b>materials</b>, like wood, metal, glass, plastic, rubber and cloth. Each material has useful <b>properties</b>. Wood is strong; metal is hard and lets heat through; clear glass lets us see through it; plastic can be light and <b>waterproof</b>; rubber bends and bounces.',
      example: 'Look: a raincoat is made of waterproof material, so the monsoon rain cannot soak you.' },
    { type: 'match', title: 'The right material', prompt: 'Match each object to the property that makes it useful.', pairs: [
      ['Raincoat', 'Waterproof: keeps rain out'],
      ['Window pane', 'Transparent: lets light through'],
      ['Cooking pot', 'Metal: strong and lets heat through'],
      ['Ball', 'Rubber: bendy and bouncy'],
      ['Wooden chair', 'Wood: strong and hard']
    ] },
    { type: 'explain', title: 'Light helps us see', art: '💡📕👀',
      text: 'We see a book because light <b>reflects</b> (bounces) off it and enters our eyes. That is why we can’t see in a dark room. <b>Transparent</b> things, like clear glass and clean water, let light pass right through. Translucent things, like butter paper, let a little through. <b>Opaque</b> things, like wood and a book, block light and make shadows.' },
    { type: 'sort', title: 'How much light gets through?', prompt: 'Is it transparent, translucent or opaque?',
      groups: ['Transparent', 'Translucent', 'Opaque'],
      items: [
        { text: 'Clear window glass', art: '🪟', group: 'Transparent' },
        { text: 'Clean water', art: '💧', group: 'Transparent' },
        { text: 'Clear plastic box', art: '📦', group: 'Transparent' },
        { text: 'Butter paper', art: '📃', group: 'Translucent' },
        { text: 'Frosted bathroom glass', art: '🚿', group: 'Translucent' },
        { text: 'Wooden door', art: '🚪', group: 'Opaque' },
        { text: 'Book', art: '📕', group: 'Opaque' },
        { text: 'Brick wall', art: '🧱', group: 'Opaque' }
      ] },
    { type: 'explain', title: 'Pushes, pulls and magnets', art: '⚽🧲🚪',
      text: 'A <b>force</b> is a push or a pull. It can start a ball moving, stop it, make it go faster or slower, or change its direction. A <b>magnet</b> pulls (attracts) iron and some kinds of steel, like an iron nail or a paper clip. It does not attract wood, plastic, paper, glass or rubber.',
      example: 'Look: you push a swing to start it, and you pull open a drawer.' },
    { type: 'sort', title: 'Will the magnet pull it?', prompt: 'Will a fridge magnet attract it?',
      groups: ['Attracted', 'Not attracted'],
      items: [
        { text: 'Iron nail', art: '🔩', group: 'Attracted' },
        { text: 'Steel paper clip', art: '📎', group: 'Attracted' },
        { text: 'Iron key ring', art: '🔑', group: 'Attracted' },
        { text: 'Wooden pencil', art: '✏️', group: 'Not attracted' },
        { text: 'Plastic ruler', art: '📏', group: 'Not attracted' },
        { text: 'Rubber eraser', art: '🧽', group: 'Not attracted' },
        { text: 'Glass marble', art: '🔮', group: 'Not attracted' },
        { text: 'Paper', art: '📄', group: 'Not attracted' }
      ] },
    { type: 'truefalse', title: 'Force and light check', items: [
      { text: 'A push or pull can change how a ball moves.', answer: true, why: 'Forces can start, stop, speed up, slow down or turn a moving ball.' },
      { text: 'Opening a drawer is a pull.', answer: true, why: 'You move the drawer towards you, so it is a pull.' },
      { text: 'Clear glass is opaque.', answer: false, why: 'Clear glass is transparent: we can see right through it.' },
      { text: 'We can see a book in a lit room because light reflects from it into our eyes.', answer: true, why: 'Without light bouncing off it, we could not see it.' }
    ] }
  ],
  matter: [
    { type: 'explain', title: 'Everything is matter', art: '🪨🥛🎈',
      text: 'Anything that takes up space and has mass (weight) is <b>matter</b>: you, a stone, milk, even air! Matter comes in three states. A <b>solid</b> keeps its own shape, like a stone. A <b>liquid</b> flows and takes the shape of its container, like milk. A gas spreads out to fill any space, like the air in a balloon.',
      fact: 'Matter is made of tiny particles, far too small to see. They are packed tightly in solids, looser in liquids, and far apart in gases.' },
    { type: 'sort', title: 'Solid, liquid or gas?', prompt: 'Which state of matter is it?',
      groups: ['Solid', 'Liquid', 'Gas'],
      items: [
        { text: 'Stone', art: '🪨', group: 'Solid' },
        { text: 'Ice cube', art: '🧊', group: 'Solid' },
        { text: 'Pencil', art: '✏️', group: 'Solid' },
        { text: 'Milk', art: '🥛', group: 'Liquid' },
        { text: 'Water', art: '💧', group: 'Liquid' },
        { text: 'Honey', art: '🍯', group: 'Liquid' },
        { text: 'Oxygen', art: '🫧', group: 'Gas' },
        { text: 'Air in a balloon', art: '🎈', group: 'Gas' },
        { text: 'Water vapour', art: '♨️', group: 'Gas' }
      ] },
    { type: 'explain', title: 'Changing states', art: '🧊🔥💧',
      text: 'Heating and cooling can change matter from one state to another. Heating ice turns it into water: <b>melting</b>. Cooling water in the freezer turns it into ice: <b>freezing</b>. Heating water turns it into water vapour: evaporation. Cooling vapour turns it back into drops: <b>condensation</b>.',
      example: 'Look: drops form on a cold glass because water vapour in the air condenses on the cold surface.' },
    { type: 'fill', title: 'Name the change', prompt: 'Choose the word that fits.', items: [
      { text: 'Solid ice turning into liquid water is called ___.', options: ['melting', 'freezing', 'condensation'], answer: 'melting' },
      { text: 'Water turning into ice in the freezer is called ___.', options: ['melting', 'freezing', 'evaporation'], answer: 'freezing' },
      { text: 'Wet clothes dry because the water ___.', options: ['freezes', 'evaporates', 'melts'], answer: 'evaporates' },
      { text: 'Drops form on a cold glass because water vapour ___.', options: ['melts', 'condenses', 'freezes'], answer: 'condenses' }
    ] },
    { type: 'explain', title: 'Does it dissolve?', art: '🥄🍬🏖️',
      text: 'Stir a spoon of sugar into water and it seems to vanish, but the water tastes sweet! Sugar has <b>dissolved</b>; it is <b>soluble</b> in water. Salt dissolves too. Sand and chalk powder do not dissolve; they sink to the bottom. Oil floats on top. These are <b>insoluble</b> in water.',
      example: 'Look: nimbu pani is water with dissolved sugar and salt, plus lemon juice.' },
    { type: 'sort', title: 'Dissolves or not?', prompt: 'Does it dissolve in water?',
      groups: ['Dissolves', 'Does not dissolve'],
      items: [
        { text: 'Sugar', art: '🍬', group: 'Dissolves' },
        { text: 'Salt', art: '🧂', group: 'Dissolves' },
        { text: 'Jaggery', art: '🟫', group: 'Dissolves' },
        { text: 'Sand', art: '🏖️', group: 'Does not dissolve' },
        { text: 'Chalk powder', art: '🖍️', group: 'Does not dissolve' },
        { text: 'Cooking oil', art: '🫗', group: 'Does not dissolve' },
        { text: 'Small pebbles', art: '🪨', group: 'Does not dissolve' }
      ] },
    { type: 'truefalse', title: 'Matter check', items: [
      { text: 'A solid has a fixed shape.', answer: true, why: 'Its particles are packed tightly, so it keeps its shape.' },
      { text: 'A liquid keeps the same shape in any container.', answer: false, why: 'A liquid flows and takes the shape of its container.' },
      { text: 'Oxygen is a gas.', answer: true, why: 'Oxygen is a gas in the air that we breathe in.' },
      { text: 'The particles in a gas are packed tightly together.', answer: false, why: 'Gas particles are far apart, so a gas spreads out to fill any space.' }
    ] }
  ],
  teeth: [
    { type: 'explain', title: 'Two sets, four kinds', art: '🦷🍎👧',
      text: 'Children have <b>20 milk teeth</b>. From about six years old they fall out, and permanent teeth grow in. Most grown-ups have <b>32</b> permanent teeth. Teeth have different jobs: <b>incisors</b> at the front cut and bite, pointed canines tear, and premolars and molars at the back crush and grind food.',
      example: 'Look: you bite into an apple with your incisors, then chew it with your molars.',
      fact: 'The last four permanent teeth, called wisdom teeth, often appear only when people are grown-ups.' },
    { type: 'match', title: 'Teeth at work', prompt: 'Match each one to the right description.', pairs: [
      ['Incisors', 'Front teeth that cut and bite'],
      ['Canines', 'Pointed teeth that tear food'],
      ['Molars', 'Big back teeth that grind food'],
      ['Milk teeth', 'A child has 20 of these'],
      ['Permanent teeth', 'A grown-up usually has 32 of these']
    ] },
    { type: 'explain', title: 'Fighting tooth decay', art: '🪥🍭🦠',
      text: 'The part of a tooth we see is the crown; the root hides in the gum. The crown is covered with <b>enamel</b>, the hardest thing in your body. When we eat many sweets and don’t brush, germs make acid that eats holes in teeth. This is <b>tooth decay</b>. Brush twice a day, rinse after eating and visit the dentist.' },
    { type: 'sort', title: 'Tooth friend or foe?', prompt: 'Is this good or bad for your teeth?',
      groups: ['Good for teeth', 'Bad for teeth'],
      items: [
        { text: 'Brushing twice a day', art: '🪥', group: 'Good for teeth' },
        { text: 'Rinsing after meals', art: '💧', group: 'Good for teeth' },
        { text: 'Visiting the dentist', art: '🦷', group: 'Good for teeth' },
        { text: 'Crunching a carrot', art: '🥕', group: 'Good for teeth' },
        { text: 'Many sweets, no brushing', art: '🍭', group: 'Bad for teeth' },
        { text: 'Opening bottles with teeth', art: '🍾', group: 'Bad for teeth' },
        { text: 'Sticky toffee before bed', art: '🍬', group: 'Bad for teeth' }
      ] },
    { type: 'explain', title: 'The food journey', art: '👄🍲⬇️',
      text: 'Digestion starts in the <b>mouth</b>: teeth chew and saliva wets the food. The <b>food pipe</b> carries it down to the stomach, which churns it into a soft paste. In the <b>small intestine</b>, goodness from the food passes into the blood. The large intestine takes back water, and the waste leaves the body.',
      fact: 'Your small intestine is a very long tube, neatly coiled up so that it fits inside your tummy!' },
    { type: 'order', title: 'Follow the food', prompt: 'Put the parts in the order food passes through them.', items: [
      'Mouth',
      'Food pipe',
      'Stomach',
      'Small intestine',
      'Large intestine'
    ] },
    { type: 'fill', title: 'Teeth and tummy review', prompt: 'Choose the word that fits.', items: [
      { text: 'The ___ carries food from the mouth to the stomach.', options: ['food pipe', 'windpipe', 'heart'], answer: 'food pipe' },
      { text: 'Chewing food well and mixing it with ___ makes it soft.', options: ['saliva', 'sand', 'air'], answer: 'saliva' },
      { text: 'Eating many sweets and not brushing causes tooth ___.', options: ['decay', 'growth', 'enamel'], answer: 'decay' },
      { text: 'The hard, white covering of a tooth is called ___.', options: ['enamel', 'root', 'gum'], answer: 'enamel' }
    ] }
  ]
};
