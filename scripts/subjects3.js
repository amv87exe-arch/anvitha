'use strict';
/* Class 3 lessons for the four extra lines, following ICSE (CISCE) Class 3 themes.
   Ids start with c3- so their station keys never clash with the Class 4 lessons in subjects4.js. */
(() => {
  A.subjects3 = {
    science: {
      intro: 'Class 3 Science looks closely at living things, plants, animals and birds, our own body and food, and the air, water and safety rules around us. Each stop is a short, hands-on lesson with a quick check at the end.',
      lessons: [
        {
          id: 'c3-living', title: 'Living and non-living things', short: 'Living', icon: '🐞',
          summary: 'Learn how to tell living things from non-living things.',
          covers: 'Features of living things (breathe, eat, grow, move, reproduce, respond, die), non-living things, natural and man-made things, examples from home and school.',
          tip: 'Walk around the house or a park and sort what you see into two lists: living and non-living. For each thing ask, “Does it grow? Does it breathe? Does it need food?”',
          ideas: [
            ['Living things grow', 'Plants, animals and people are born small and get bigger over time.'],
            ['Living things need food, air and water', 'They breathe, take in food and water, and can make more of their own kind.'],
            ['Non-living things do not grow', 'A chair, a stone or a pencil does not eat, breathe, grow or have young ones.']
          ],
          activity: 'Put a few moong or rajma seeds on wet cotton in a bowl and keep a pebble beside them. Check every day for a week: which one changes and grows?',
          questions: [
            { prompt: 'Which of these is a living thing?', options: ['Stone', 'Mango tree', 'Bicycle', 'Pencil'], answer: 'Mango tree', explain: 'A mango tree grows, needs water and air, and makes new plants from its seeds.' },
            { prompt: 'Which of these is NOT a sign of a living thing?', options: ['Growing', 'Breathing', 'Needing food', 'Being made in a factory'], answer: 'Being made in a factory', explain: 'Things made in factories are man-made and non-living; living things are born, not built.' },
            { prompt: 'A car can move, but it is non-living because it…', options: ['has four wheels', 'does not grow, eat or breathe', 'is very big', 'is shiny'], answer: 'does not grow, eat or breathe', explain: 'Moving alone is not enough — a car never grows, eats or breathes like living things do.' },
            { prompt: 'What do living things do to make more of their own kind?', options: ['Reproduce', 'Rust', 'Melt', 'Break'], answer: 'Reproduce', explain: 'Living things reproduce — plants make seeds and animals have babies or lay eggs.' },
            { prompt: 'Which of these is a natural non-living thing?', options: ['Dog', 'Rose plant', 'Rock', 'Plastic bottle'], answer: 'Rock', explain: 'A rock is found in nature but does not grow or breathe; a plastic bottle is non-living but man-made.' }
          ]
        },
        {
          id: 'c3-plantkinds', title: 'Kinds of plants and their uses', short: 'Plants', icon: '🌳',
          summary: 'Meet trees, shrubs, herbs, climbers and creepers, and find out how plants help us.',
          covers: 'Trees, shrubs, herbs, climbers and creepers, parts of a plant (root, stem, leaf, flower, fruit, seed), plants that give us food, wood, cotton, rubber and medicine, caring for plants.',
          tip: 'On a walk in Cubbon Park or your street, find one tree, one shrub, one herb and one climber, and let her feel how thick or soft each stem is.',
          ideas: [
            ['Trees and shrubs', 'Trees are tall with one thick, woody trunk; shrubs are shorter and bushy, with many hard stems.'],
            ['Herbs', 'Herbs are small plants with soft, green stems, like mint, coriander and grass.'],
            ['Climbers and creepers', 'Climbers like the money plant and grapevine climb up a support; creepers like the pumpkin and watermelon spread along the ground.']
          ],
          activity: 'Sow a few coriander or methi seeds in a small pot on the balcony, water them daily, and keep a little drawing diary of how they change.',
          questions: [
            { prompt: 'Which of these plants is a tree?', options: ['Mint', 'Rose', 'Neem', 'Pumpkin'], answer: 'Neem', explain: 'A neem plant grows tall with one thick, woody trunk, so it is a tree.' },
            { prompt: 'A small plant with a soft, green stem, like coriander, is called a…', options: ['Shrub', 'Herb', 'Tree', 'Climber'], answer: 'Herb', explain: 'Herbs are small plants with soft, green stems.' },
            { prompt: 'Which plant has a weak stem and spreads along the ground?', options: ['Watermelon', 'Mango', 'Hibiscus', 'Coconut'], answer: 'Watermelon', explain: 'A watermelon plant is a creeper — its weak stem spreads along the ground.' },
            { prompt: 'Which of these is a shrub?', options: ['Banyan', 'Grass', 'Money plant', 'Hibiscus'], answer: 'Hibiscus', explain: 'A hibiscus is bushy and of medium height with many hard stems, so it is a shrub.' },
            { prompt: 'We use the fluffy fibre from the cotton plant to make…', options: ['Glass', 'Steel spoons', 'Clothes', 'Plastic toys'], answer: 'Clothes', explain: 'Cotton fibre is spun into thread and woven into cloth for clothes.' }
          ]
        },
        {
          id: 'c3-animalfood', title: 'Animals: food and homes', short: 'Animals', icon: '🐘',
          summary: 'Find out what different animals eat and where they live.',
          covers: 'Herbivores, carnivores and omnivores, pet, domestic (farm) and wild animals, animal homes (kennel, stable, cowshed, burrow, den, hive, web, nest), animals living on land, in water and on both.',
          tip: 'Make two sets of picture cards — animals and their foods or homes — and play a matching game at the table.',
          ideas: [
            ['Herbivores', 'Animals like cows, goats, elephants and rabbits eat only plants.'],
            ['Carnivores and omnivores', 'Carnivores like lions and tigers eat other animals; omnivores like bears and crows eat both plants and animals.'],
            ['Animal homes', 'A dog lives in a kennel, a horse in a stable, a rabbit in a burrow, a lion in a den and bees in a hive.']
          ],
          activity: 'Put a small bowl of water and a few grains on the balcony and watch which birds and insects visit; note down what each one eats.',
          questions: [
            { prompt: 'An animal that eats only plants is called a…', options: ['Carnivore', 'Omnivore', 'Herbivore', 'Hunter'], answer: 'Herbivore', explain: 'Herbivores, like cows and goats, eat only plants.' },
            { prompt: 'Which of these animals is a carnivore?', options: ['Tiger', 'Cow', 'Goat', 'Deer'], answer: 'Tiger', explain: 'A tiger hunts and eats other animals, so it is a carnivore.' },
            { prompt: 'Where does a rabbit live?', options: ['Stable', 'Burrow', 'Hive', 'Kennel'], answer: 'Burrow', explain: 'Rabbits dig burrows, which are holes under the ground.' },
            { prompt: 'Which animal is an omnivore that eats both plants and animals?', options: ['Lion', 'Horse', 'Cow', 'Bear'], answer: 'Bear', explain: 'Bears eat fruits, roots and honey as well as fish and insects.' },
            { prompt: 'Which of these is a wild animal?', options: ['Cat', 'Hen', 'Leopard', 'Buffalo'], answer: 'Leopard', explain: 'Leopards live in forests, such as Bandipur and Nagarhole in Karnataka, not with people.' }
          ]
        },
        {
          id: 'c3-birds', title: 'Birds: beaks, feet and nests', short: 'Birds', icon: '🐦',
          summary: 'Discover how birds’ beaks, feet and nests suit the way they live.',
          covers: 'Body of a bird (feathers, wings, light hollow bones), beaks for different foods (cracking, tearing, sipping, drilling, straining), feet and claws for perching, climbing, swimming, wading and catching prey, different kinds of nests, caring for birds.',
          tip: 'Spot birds from the window — crows, mynas, pigeons, kites — and talk about the shape of each bird’s beak and feet and what it might eat.',
          ideas: [
            ['Beaks', 'A parrot’s strong curved beak cracks nuts, an eagle’s hooked beak tears meat, and a sunbird’s long thin beak sips nectar from flowers.'],
            ['Feet', 'Ducks have webbed feet for swimming, sparrows have feet for perching, woodpeckers have feet for climbing, and eagles have sharp claws called talons.'],
            ['Nests', 'Birds build nests to lay eggs and keep their babies safe; the tailorbird stitches leaves together and the weaver bird weaves grass.']
          ],
          activity: 'Make a simple bird bath with a shallow bowl of water on the balcony and watch which birds visit early in the morning.',
          questions: [
            { prompt: 'Which bird has webbed feet to help it swim?', options: ['Sparrow', 'Duck', 'Eagle', 'Parrot'], answer: 'Duck', explain: 'The skin between a duck’s toes works like a paddle in water.' },
            { prompt: 'An eagle uses its hooked beak to…', options: ['Sip nectar from flowers', 'Crack hard seeds', 'Tear meat', 'Drill holes in wood'], answer: 'Tear meat', explain: 'An eagle eats other animals, and its sharp hooked beak tears the meat.' },
            { prompt: 'Which bird stitches leaves together to make its nest?', options: ['Pigeon', 'Crow', 'Tailorbird', 'Kingfisher'], answer: 'Tailorbird', explain: 'The tailorbird uses its beak like a needle to stitch leaves into a cup-shaped nest.' },
            { prompt: 'Why do birds build nests?', options: ['To store toys', 'To lay eggs and keep their babies safe', 'To keep food cold', 'To play games'], answer: 'To lay eggs and keep their babies safe', explain: 'A nest is a safe place for eggs to hatch and for baby birds to grow.' },
            { prompt: 'What covers a bird’s body and helps it fly?', options: ['Scales', 'Fur', 'Shell', 'Feathers'], answer: 'Feathers', explain: 'Only birds have feathers, which keep them warm and help them fly.' }
          ]
        },
        {
          id: 'c3-senses', title: 'Our body and sense organs', short: 'Senses', icon: '👀',
          summary: 'Get to know your five sense organs and how to look after them.',
          covers: 'Main parts of the body, the five sense organs (eyes, ears, nose, tongue, skin) and senses (sight, hearing, smell, taste, touch), the brain, care of sense organs, introduction to bones and muscles, helping differently abled people (Braille, sign language).',
          tip: 'Play a blindfold game: let her identify a few fruits by smell, touch and taste, then talk about which sense she used each time.',
          ideas: [
            ['Five sense organs', 'We see with our eyes, hear with our ears, smell with our nose, taste with our tongue and feel with our skin.'],
            ['The brain is the boss', 'The sense organs send messages to the brain, and the brain tells us what is happening around us.'],
            ['Caring for our senses', 'Read in good light, never put sharp things in your ears, and wash your hands and face every day.']
          ],
          activity: 'Make a “mystery bag” with a spoon, a cotton ball, a leaf and a key; she must guess each object by touch alone.',
          questions: [
            { prompt: 'Which sense organ helps us smell?', options: ['Ears', 'Nose', 'Tongue', 'Skin'], answer: 'Nose', explain: 'Our nose picks up smells, like the smell of fresh dosa or flowers.' },
            { prompt: 'We feel hot, cold, soft and rough things with our…', options: ['Eyes', 'Ears', 'Hair', 'Skin'], answer: 'Skin', explain: 'Skin is the sense organ of touch and covers our whole body.' },
            { prompt: 'Which is a good habit for our eyes?', options: ['Reading in dim light', 'Rubbing them with dirty hands', 'Reading in good light', 'Sitting very close to the TV'], answer: 'Reading in good light', explain: 'Good light means our eyes do not have to strain to see.' },
            { prompt: 'How many sense organs do we have?', options: ['Three', 'Five', 'Seven', 'Ten'], answer: 'Five', explain: 'Eyes, ears, nose, tongue and skin make five sense organs.' },
            { prompt: 'Braille is a way of reading with the fingers that helps people who…', options: ['cannot walk', 'are very tall', 'cannot see', 'speak many languages'], answer: 'cannot see', explain: 'Braille uses raised dots that people who cannot see read by touch.' }
          ]
        },
        {
          id: 'c3-foodhealth', title: 'Food, cooking and healthy habits', short: 'Food', icon: '🥗',
          summary: 'Learn where food comes from, how it is cooked and which habits keep us healthy and clean.',
          covers: 'Need for food, food from plants and animals, balanced diet (energy-giving, body-building and protective foods), raw and cooked food, ways of cooking (boiling, steaming, frying, roasting, baking), healthy eating, personal hygiene and cleanliness.',
          tip: 'At mealtimes, ask which item on the plate came from a plant and which from an animal, and how each one was cooked.',
          ideas: [
            ['Food from plants and animals', 'Rice, ragi, dal, fruits and vegetables come from plants; milk, eggs, honey and fish come from animals.'],
            ['Ways of cooking', 'Idlis are steamed, rice is boiled, puris are fried, chapatis are roasted and cakes are baked.'],
            ['Healthy habits', 'Wash your hands before eating, brush twice a day, drink clean water, play outdoors and sleep on time.']
          ],
          activity: 'After washing hands and fruit, make a simple fruit chaat together (the grown-up does the cutting) and talk about why we wash fruits before eating.',
          questions: [
            { prompt: 'How are idlis usually cooked?', options: ['Fried', 'Baked', 'Steamed', 'Roasted'], answer: 'Steamed', explain: 'Idli batter is cooked in the steam from boiling water.' },
            { prompt: 'Which of these foods comes from an animal?', options: ['Rice', 'Milk', 'Banana', 'Ragi'], answer: 'Milk', explain: 'We get milk from cows, buffaloes and goats.' },
            { prompt: 'Which of these is a healthy habit?', options: ['Eating with unwashed hands', 'Skipping breakfast every day', 'Eating lots of chips', 'Washing hands before eating'], answer: 'Washing hands before eating', explain: 'Washing hands removes germs so they do not get into our food.' },
            { prompt: 'Fruits and green vegetables that help keep us from falling sick are called…', options: ['Protective foods', 'Junk foods', 'Fried foods', 'Sweet foods'], answer: 'Protective foods', explain: 'They have vitamins and minerals that protect our body from illness.' },
            { prompt: 'Why should we cover cooked food?', options: ['To make it taste sweet', 'To keep flies and dust away', 'To make it grow bigger', 'To change its colour'], answer: 'To keep flies and dust away', explain: 'Flies and dust carry germs that can make us sick.' }
          ]
        },
        {
          id: 'c3-airwater', title: 'Air and water around us', short: 'Air & water', icon: '💧',
          summary: 'Discover that air is all around us and why water is so precious.',
          covers: 'Air is everywhere and takes up space, moving air (wind), uses of air and wind (breathing, kites, windmills, drying clothes), sources of water (rain, rivers, lakes, wells, sea), uses of water, clean and dirty water, ways to save water.',
          tip: 'Turn off the tap together while brushing teeth and count how many mugs of water your family saves in a week.',
          ideas: [
            ['Air is everywhere', 'We cannot see air, but we can feel it when the fan is on and see it filling up a balloon.'],
            ['Wind', 'Moving air is called wind; it dries clothes, flies kites and turns windmills.'],
            ['Water is precious', 'Rain fills rivers, lakes and wells; Bengaluru gets much of its water from the Kaveri (Cauvery) river far away, so we must not waste it.']
          ],
          activity: 'Push an empty glass upside down, straight into a bucket of water. Water does not fill it — the air inside takes up space!',
          questions: [
            { prompt: 'Moving air is called…', options: ['Steam', 'Smoke', 'Water', 'Wind'], answer: 'Wind', explain: 'When air moves from one place to another, we call it wind.' },
            { prompt: 'Which of these is a source of water?', options: ['A kite', 'A well', 'A windmill', 'A balloon'], answer: 'A well', explain: 'A well is dug deep into the ground to reach water.' },
            { prompt: 'Which river gives Bengaluru much of its drinking water?', options: ['Ganga', 'Yamuna', 'Kaveri', 'Brahmaputra'], answer: 'Kaveri', explain: 'Water from the Kaveri river is pumped to Bengaluru through big pipes.' },
            { prompt: 'What is a good way to save water?', options: ['Leaving the tap running while brushing', 'Closing the tap while brushing', 'Washing the car with a hose every day', 'Throwing away clean water'], answer: 'Closing the tap while brushing', explain: 'A running tap wastes many litres of clean water every minute.' },
            { prompt: 'A balloon gets bigger when we blow into it because…', options: ['water goes inside', 'light fills it', 'it gets hot', 'air takes up space'], answer: 'air takes up space', explain: 'The air we blow in needs room, so it pushes the balloon outwards.' }
          ]
        },
        {
          id: 'c3-safety', title: 'Safety and first aid', short: 'Safety', icon: '🚦',
          summary: 'Learn simple rules to stay safe at home, on the road and at school, and some basic first aid.',
          covers: 'Safety at home (electricity, fire, gas stove, sharp objects, medicines), road safety (traffic lights, zebra crossing, footpath, seat belts and helmets), safety at school and play, first aid for small cuts, burns and nosebleeds, the first-aid box, emergency number 112.',
          tip: 'Practise crossing a quiet road together and let her say each step aloud; also show her where the first-aid box is kept at home.',
          ideas: [
            ['Road safety', 'Cross at a zebra crossing when the signal shows green for walkers, after looking right, then left, then right again.'],
            ['Safety at home', 'Never touch switches with wet hands, play with matches, or take medicines without a grown-up.'],
            ['First aid', 'Wash a small cut with clean water and cover it; hold a small burn under cool running water for a few minutes.']
          ],
          activity: 'Pack a family first-aid box together (cotton, bandages, plasters, antiseptic cream) and stick the emergency number 112 on the fridge.',
          questions: [
            { prompt: 'When the traffic light is red, vehicles must…', options: ['Go fast', 'Stop', 'Honk and go', 'Turn around'], answer: 'Stop', explain: 'Red means stop, so that people and other vehicles can cross safely.' },
            { prompt: 'Where should we cross a road?', options: ['Anywhere we like', 'Between parked cars', 'At the zebra crossing', 'At a bend in the road'], answer: 'At the zebra crossing', explain: 'Drivers expect people at a zebra crossing and slow down there.' },
            { prompt: 'What should you do first for a small burn on your finger?', options: ['Put butter on it', 'Rub it hard', 'Cover it with toothpaste', 'Hold it under cool running water'], answer: 'Hold it under cool running water', explain: 'Cool water takes away the heat and eases the pain; butter and toothpaste can make it worse.' },
            { prompt: 'Which is a safe habit at home?', options: ['Touching switches with wet hands', 'Playing with matches', 'Keeping away from a hot stove', 'Taking medicines by yourself'], answer: 'Keeping away from a hot stove', explain: 'A hot stove can cause burns, so children should stay away from it.' },
            { prompt: 'Which number can you call in India for help in an emergency?', options: ['112', '123', '555', '789'], answer: '112', explain: '112 is India’s emergency helpline for police, fire and ambulance.' }
          ]
        }
      ]
    },
    gk: {
      intro: 'Class 3 General Knowledge is a flexible enrichment set, not a fixed ICSE syllabus, because schools pick their own GK books. These lessons explore India’s symbols, nature, helpers and Karnataka, her new home state.',
      lessons: [
        {
          id: 'c3-symbols', title: 'National symbols of India', short: 'Symbols', icon: '🦚',
          summary: 'Meet the special symbols that stand for India, from the tiger to the lotus.',
          covers: 'National flag (Tiranga) and its colours, Ashoka Chakra with 24 spokes, State Emblem (Lion Capital of Ashoka, “Satyameva Jayate”), national anthem Jana Gana Mana by Rabindranath Tagore, national animal tiger, bird peacock, flower lotus, fruit mango, tree banyan, river Ganga',
          tip: 'Draw the flag together and count the 24 spokes of the Ashoka Chakra. Use picture cards to match each symbol with its name.',
          ideas: [
            ['Our flag', 'The Tiranga has saffron at the top, white in the middle and green at the bottom, with a navy-blue Ashoka Chakra of 24 spokes.'],
            ['Anthem and emblem', 'Our national anthem is Jana Gana Mana, written by Rabindranath Tagore, and our emblem shows lions with the words “Satyameva Jayate” (Truth alone triumphs).'],
            ['Nature symbols', 'The tiger is the national animal, the peacock the bird, the lotus the flower, the mango the fruit, the banyan the tree and the Ganga the river.']
          ],
          activity: 'Make a “Symbols of India” poster with drawings of the flag, tiger, peacock, lotus, mango and banyan tree.',
          questions: [
            { prompt: 'What is the national animal of India?', options: ['lion', 'elephant', 'tiger', 'leopard'], answer: 'tiger', explain: 'The tiger is India’s national animal.' },
            { prompt: 'What is the national bird of India?', options: ['peacock', 'parrot', 'sparrow', 'eagle'], answer: 'peacock', explain: 'The colourful peacock is India’s national bird.' },
            { prompt: 'How many spokes are there in the Ashoka Chakra on our flag?', options: ['12', '20', '30', '24'], answer: '24', explain: 'The navy-blue Ashoka Chakra has 24 spokes.' },
            { prompt: 'Who wrote our national anthem, Jana Gana Mana?', options: ['Mahatma Gandhi', 'Rabindranath Tagore', 'Jawaharlal Nehru', 'Bankim Chandra Chatterjee'], answer: 'Rabindranath Tagore', explain: 'Rabindranath Tagore wrote Jana Gana Mana; Bankim Chandra Chatterjee wrote the national song, Vande Mataram.' },
            { prompt: 'Which is the national tree of India?', options: ['neem', 'coconut', 'banyan', 'peepal'], answer: 'banyan', explain: 'The banyan tree, with its spreading branches and hanging roots, is India’s national tree.' }
          ]
        },
        {
          id: 'c3-animals', title: 'The animal world', short: 'Animals', icon: '🐘',
          summary: 'Discover baby animals, the sounds animals make and the homes they live in.',
          covers: 'Young ones of animals (calf, puppy, kitten, cub, foal, chick), animal sounds (roar, bark, neigh, trumpet, hoot), animal homes (den, nest, stable, kennel, burrow, hive), wild and domestic animals',
          tip: 'Visit a park or zoo, or watch a nature video, and name each animal’s home and sound. Bannerghatta Biological Park near Bengaluru is a great real-life outing.',
          ideas: [
            ['Young ones', 'A baby cow is a calf, a baby dog is a puppy, a baby horse is a foal and a baby lion is a cub.'],
            ['Animal sounds', 'Lions roar, dogs bark, horses neigh, elephants trumpet and owls hoot.'],
            ['Animal homes', 'A lion lives in a den, a bird in a nest, a horse in a stable, a bee in a hive and a rabbit in a burrow.']
          ],
          activity: 'Play “Who am I?”: give three clues such as “I live in a hive, I buzz and I make honey” and let her guess the animal.',
          questions: [
            { prompt: 'What is the young one of a horse called?', options: ['calf', 'foal', 'kid', 'cub'], answer: 'foal', explain: 'A baby horse is called a foal.' },
            { prompt: 'Which sound does an elephant make?', options: ['trumpet', 'neigh', 'bray', 'hiss'], answer: 'trumpet', explain: 'Elephants trumpet; horses neigh, donkeys bray and snakes hiss.' },
            { prompt: 'Where does a bee live?', options: ['den', 'stable', 'burrow', 'hive'], answer: 'hive', explain: 'Bees live together in a hive.' },
            { prompt: 'What is a baby cat called?', options: ['puppy', 'lamb', 'kitten', 'chick'], answer: 'kitten', explain: 'A young cat is called a kitten.' },
            { prompt: 'Which of these is a domestic (pet or farm) animal?', options: ['tiger', 'cow', 'wolf', 'crocodile'], answer: 'cow', explain: 'Cows are kept by people on farms, so they are domestic animals.' }
          ]
        },
        {
          id: 'c3-body', title: 'Fun facts about our body', short: 'Body', icon: '🫀',
          summary: 'Find out amazing facts about bones, the heart, the brain and our five senses.',
          covers: 'Main body parts and their jobs, five sense organs, heart, lungs, brain, bones and the skeleton, milk teeth and permanent teeth, healthy habits',
          tip: 'Let her feel her heartbeat after jumping for one minute, and count her teeth in a mirror. Link each fact to a healthy habit like brushing or sleeping well.',
          ideas: [
            ['Five senses', 'We see with our eyes, hear with our ears, smell with our nose, taste with our tongue and feel with our skin.'],
            ['Busy organs', 'The heart pumps blood, the lungs help us breathe, and the brain controls everything we do.'],
            ['Bones and teeth', 'A grown-up has 206 bones, and children have 20 milk teeth that are slowly replaced by 32 permanent teeth.']
          ],
          activity: 'Do jumping jacks for a minute, then place a hand on your chest and feel how fast your heart beats. Talk about why it speeds up.',
          questions: [
            { prompt: 'Which organ pumps blood around our body?', options: ['brain', 'lungs', 'heart', 'stomach'], answer: 'heart', explain: 'The heart is a strong muscle that pumps blood all day and night.' },
            { prompt: 'How many bones does an adult human have?', options: ['206', '100', '52', '300'], answer: '206', explain: 'A grown-up skeleton has 206 bones; a baby has more bones that slowly join together.' },
            { prompt: 'Which sense organ helps us smell?', options: ['eyes', 'ears', 'tongue', 'nose'], answer: 'nose', explain: 'We smell with our nose.' },
            { prompt: 'Which organs help us breathe?', options: ['heart', 'lungs', 'kidneys', 'liver'], answer: 'lungs', explain: 'Our lungs take in air when we breathe in and push it out when we breathe out.' },
            { prompt: 'Which is the largest organ of the human body?', options: ['skin', 'heart', 'brain', 'liver'], answer: 'skin', explain: 'The skin covers our whole body, making it the largest organ.' }
          ]
        },
        {
          id: 'c3-plants', title: 'Plants, fruits and vegetables', short: 'Plants', icon: '🌱',
          summary: 'Learn the parts of a plant and the fruits and vegetables we eat.',
          covers: 'Parts of a plant (root, stem, leaf, flower, fruit, seed), what plants need (sunlight, water, air, soil), fruits and vegetables, plant parts we eat, trees, shrubs, herbs and climbers',
          tip: 'At the market, ask which part of the plant each vegetable is: carrot is a root, spinach is a leaf and peas are seeds. Grow a bean on wet cotton on the windowsill.',
          ideas: [
            ['Parts of a plant', 'Roots hold the plant and take in water, the stem carries water up, and leaves make food using sunlight.'],
            ['What plants need', 'Plants need sunlight, water, air and soil to grow well.'],
            ['Parts we eat', 'We eat roots (carrot, radish), leaves (spinach, cabbage), seeds (peas, rice) and fruits (mango, banana).']
          ],
          activity: 'Put a few moong or bean seeds on wet cotton in a bowl, keep it near a window, and draw how they grow each day.',
          questions: [
            { prompt: 'Which part of the plant makes food using sunlight?', options: ['root', 'leaf', 'flower', 'seed'], answer: 'leaf', explain: 'Green leaves use sunlight, air and water to make food for the plant.' },
            { prompt: 'Which part of the plant holds it firmly in the soil?', options: ['stem', 'fruit', 'leaf', 'root'], answer: 'root', explain: 'Roots grow into the soil and hold the plant in place.' },
            { prompt: 'Which of these is a root that we eat?', options: ['carrot', 'spinach', 'peas', 'cauliflower'], answer: 'carrot', explain: 'A carrot is the root of the carrot plant.' },
            { prompt: 'What do plants need to make their food?', options: ['only darkness', 'sand and stones', 'sunlight, water and air', 'salt and sugar'], answer: 'sunlight, water and air', explain: 'Leaves use sunlight, water and air to make food.' },
            { prompt: 'Which of these is a leafy vegetable?', options: ['potato', 'spinach', 'tomato', 'onion'], answer: 'spinach', explain: 'We eat the leaves of the spinach plant.' }
          ]
        },
        {
          id: 'c3-helpers', title: 'People who help us', short: 'Helpers', icon: '🧑‍🚒',
          summary: 'Meet community helpers and the tools they use to keep us safe and healthy.',
          covers: 'Community helpers (doctor, nurse, teacher, police officer, firefighter, farmer, postman, carpenter, tailor, cobbler, plumber, electrician), their workplaces and tools, emergency number 112 in India',
          tip: 'Point out helpers on your daily trips: the bus conductor, the security guard, the vegetable seller. Teach her to dial 112 in an emergency and to say her address clearly.',
          ideas: [
            ['Helpers and their work', 'A doctor treats sick people, a farmer grows food and a firefighter puts out fires.'],
            ['Tools of the trade', 'A doctor uses a stethoscope, a carpenter uses a saw and a hammer, and a tailor uses a needle and a measuring tape.'],
            ['Emergency help', 'In India, you can dial 112 for police, fire or ambulance help in an emergency.']
          ],
          activity: 'Play “Guess the helper”: one person names some tools, like scissors and a comb, and the other names the helper (a barber).',
          questions: [
            { prompt: 'Who uses a stethoscope?', options: ['carpenter', 'doctor', 'tailor', 'plumber'], answer: 'doctor', explain: 'A doctor uses a stethoscope to listen to our heartbeat.' },
            { prompt: 'Who makes furniture from wood?', options: ['cobbler', 'barber', 'carpenter', 'postman'], answer: 'carpenter', explain: 'A carpenter works with wood to make tables, chairs and doors.' },
            { prompt: 'Who repairs shoes?', options: ['cobbler', 'tailor', 'electrician', 'farmer'], answer: 'cobbler', explain: 'A cobbler mends shoes and sandals.' },
            { prompt: 'Which number can you dial in India for emergency help?', options: ['121', '911', '999', '112'], answer: '112', explain: '112 is India’s single emergency number for police, fire and ambulance.' },
            { prompt: 'Who delivers letters and parcels?', options: ['pilot', 'postman', 'potter', 'painter'], answer: 'postman', explain: 'The postman brings letters and parcels to our homes.' }
          ]
        },
        {
          id: 'c3-sports', title: 'Sports and games', short: 'Sports', icon: '🏏',
          summary: 'Explore popular sports, the equipment they use and Indian games like kabaddi.',
          covers: 'Indoor and outdoor games, sports equipment (bat, racket, shuttlecock, hockey stick), team sizes, cricket, hockey, kabaddi, kho-kho, chess, badminton, the Olympic Games and the five Olympic rings',
          tip: 'Watch a few minutes of a cricket or kabaddi match together and name the equipment you see. Try a simple game of kho-kho or hopscotch with friends.',
          ideas: [
            ['Games and their equipment', 'Cricket uses a bat and ball, badminton uses a racket and shuttlecock, and hockey uses a stick and ball.'],
            ['Indian favourites', 'Kabaddi and kho-kho are traditional Indian games, and chess grew from an ancient Indian game called chaturanga.'],
            ['The Olympic rings', 'The Olympic flag has five joined rings in blue, yellow, black, green and red, showing the world’s continents coming together in friendship.']
          ],
          activity: 'Make a sports scrapbook: draw or paste one piece of equipment for each sport and write the sport’s name under it.',
          questions: [
            { prompt: 'How many players does a cricket team have on the field?', options: ['9', '11', '7', '15'], answer: '11', explain: 'Each cricket team plays with 11 players.' },
            { prompt: 'Which game is played with a racket and a shuttlecock?', options: ['tennis', 'squash', 'table tennis', 'badminton'], answer: 'badminton', explain: 'Badminton players hit a feathered shuttlecock with a racket.' },
            { prompt: 'How many rings are there on the Olympic flag?', options: ['five', 'four', 'six', 'seven'], answer: 'five', explain: 'The Olympic flag has five joined rings.' },
            { prompt: 'In which Indian game does a raider enter the other team’s half and try to tag players while saying the game’s name again and again?', options: ['kho-kho', 'kabaddi', 'hockey', 'polo'], answer: 'kabaddi', explain: 'In kabaddi, the raider keeps chanting “kabaddi” while trying to tag opponents.' },
            { prompt: 'Which sport is played with a curved stick and a small hard ball?', options: ['cricket', 'football', 'hockey', 'basketball'], answer: 'hockey', explain: 'Hockey players use a stick with a curved end to hit the ball.' }
          ]
        },
        {
          id: 'c3-transport', title: 'On the move: transport', short: 'Transport', icon: '🚌',
          summary: 'Find out how people travel on land, on water and in the air, and how to stay safe on roads.',
          covers: 'Land transport (bus, car, train, auto-rickshaw, metro), water transport (boat, ship, ferry), air transport (aeroplane, helicopter), traffic lights, zebra crossing, road safety rules, Namma Metro in Bengaluru',
          tip: 'On your next ride, ask her to name the type of transport and spot the traffic lights. Practise crossing at a zebra crossing: stop, look right, look left, then look right again.',
          ideas: [
            ['Land, water and air', 'Buses, trains and auto-rickshaws move on land; boats and ships on water; aeroplanes and helicopters in the air.'],
            ['Traffic lights', 'Red means stop, yellow (amber) means get ready, and green means go.'],
            ['Road safety', 'Cross the road at a zebra crossing, hold an adult’s hand, and wear a helmet on a two-wheeler.']
          ],
          activity: 'Make a traffic light from a paper plate with red, yellow and green circles and play “stop and go” in the corridor.',
          questions: [
            { prompt: 'What does a red traffic light mean?', options: ['go', 'get ready', 'stop', 'turn left'], answer: 'stop', explain: 'Red means all vehicles must stop.' },
            { prompt: 'Which of these travels on water?', options: ['ship', 'train', 'helicopter', 'metro'], answer: 'ship', explain: 'Ships sail on seas and rivers.' },
            { prompt: 'Which of these is a form of air transport?', options: ['bus', 'ferry', 'auto-rickshaw', 'aeroplane'], answer: 'aeroplane', explain: 'An aeroplane flies through the air.' },
            { prompt: 'Where is the safest place to cross the road?', options: ['anywhere we like', 'at a zebra crossing', 'on a sharp bend', 'between parked cars'], answer: 'at a zebra crossing', explain: 'A zebra crossing is marked for people to cross safely.' },
            { prompt: 'What is the name of the metro rail in Bengaluru?', options: ['Delhi Metro', 'Mumbai Local', 'Namma Metro', 'Kolkata Tram'], answer: 'Namma Metro', explain: 'Bengaluru’s metro is called Namma Metro, which means “Our Metro” in Kannada.' }
          ]
        },
        {
          id: 'c3-karnataka', title: 'Our new home: Karnataka', short: 'Karnataka', icon: '🏰',
          summary: 'Explore Karnataka, the state where Bengaluru is, with its palaces, waterfalls and coffee hills.',
          covers: 'Karnataka state, capital Bengaluru, language Kannada, Mysuru Palace and Dasara, Jog Falls, River Kaveri, Hampi (UNESCO World Heritage Site), Kodagu (Coorg) coffee, state animal Indian elephant, Karnataka Rajyotsava on 1 November',
          tip: 'Look at a map of Karnataka together and mark Bengaluru, Mysuru, Hampi, Jog Falls and Coorg. Learn a few Kannada words like “Namaskara” (hello) and “Dhanyavadagalu” (thank you).',
          ideas: [
            ['Capital and language', 'Bengaluru is the capital of Karnataka, and Kannada is the main language spoken there. The state celebrates Karnataka Rajyotsava on 1 November.'],
            ['Famous places', 'Mysuru Palace glows with lights during Dasara, Jog Falls on the Sharavathi river is one of India’s highest waterfalls, and Hampi has ruins of the great Vijayanagara Empire.'],
            ['Nature and coffee', 'The River Kaveri begins at Talakaveri in Kodagu (Coorg), whose green hills grow lots of coffee. The state animal is the Indian elephant.']
          ],
          activity: 'Plan an imaginary road trip from Bengaluru to Mysuru, Coorg and Hampi, and draw one thing you would see at each stop.',
          questions: [
            { prompt: 'What is the capital of Karnataka?', options: ['Mysuru', 'Bengaluru', 'Mangaluru', 'Hubballi'], answer: 'Bengaluru', explain: 'Bengaluru is the capital city of Karnataka.' },
            { prompt: 'Which language is mainly spoken in Karnataka?', options: ['Tamil', 'Telugu', 'Kannada', 'Malayalam'], answer: 'Kannada', explain: 'Kannada is the official language of Karnataka.' },
            { prompt: 'What is the state animal of Karnataka?', options: ['Indian elephant', 'tiger', 'peacock', 'lion'], answer: 'Indian elephant', explain: 'The Indian elephant is Karnataka’s state animal.' },
            { prompt: 'Which famous waterfall is in Karnataka?', options: ['Niagara Falls', 'Dudhsagar Falls', 'Athirappilly Falls', 'Jog Falls'], answer: 'Jog Falls', explain: 'Jog Falls is in Karnataka; Dudhsagar is in Goa and Athirappilly is in Kerala.' },
            { prompt: 'Which important river begins in Kodagu and flows through Karnataka?', options: ['Ganga', 'Yamuna', 'Kaveri', 'Brahmaputra'], answer: 'Kaveri', explain: 'The Kaveri starts at Talakaveri in Kodagu and flows across Karnataka.' }
          ]
        }
      ]
    },
    english: {
      intro: 'Class 3 English builds strong basics: putting words in order, naming and describing things, and reading short stories with care. Each lesson is short, playful and easy to practise at home.',
      lessons: [
        {
          id: 'c3-alphabet', title: 'ABC order and the dictionary', short: 'ABC order', icon: '🔤',
          summary: 'Put words in ABC order and find them quickly in a dictionary.',
          covers: 'Alphabetical order by first and second letter, vowels and consonants, guide words, finding meanings and spellings in a dictionary',
          tip: 'Give her five word cards and ask her to line them up in ABC order. When two words start with the same letter, show her how to look at the next letter.',
          ideas: [
            ['First letter first', 'Words are arranged by their first letter, so “apple” comes before “banana”.'],
            ['Look at the next letter', 'If the first letters match, check the second: “cat” comes before “cup” because a comes before u.'],
            ['Guide words help', 'The two words at the top of a dictionary page show the first and last words on that page.']
          ],
          activity: 'Pick six fruits from the kitchen, write their names on paper slips and arrange them in alphabetical order. Then look up one of them in a dictionary.',
          questions: [
            { prompt: 'Which word comes first in alphabetical order?', options: ['mango', 'grape', 'banana', 'orange'], answer: 'banana', explain: 'B comes before g, m and o in the alphabet.' },
            { prompt: 'Which set of words is in correct alphabetical order?', options: ['cat, dog, egg, fish', 'dog, cat, fish, egg', 'egg, fish, cat, dog', 'fish, egg, dog, cat'], answer: 'cat, dog, egg, fish', explain: 'The first letters c, d, e and f follow the order of the alphabet.' },
            { prompt: 'Which of these words comes first in alphabetical order?', options: ['bed', 'ball', 'bun', 'bat'], answer: 'ball', explain: 'All start with b; “ba” comes before “be” and “bu”, and in “ball” the third letter l comes before the t in “bat”.' },
            { prompt: 'What is a dictionary used for?', options: ['To draw maps', 'To add numbers', 'To tell the time', 'To find meanings and spellings of words'], answer: 'To find meanings and spellings of words', explain: 'A dictionary lists words in ABC order with their meanings and spellings.' },
            { prompt: 'How many vowels are there in the English alphabet?', options: ['Five', 'Three', 'Seven', 'Ten'], answer: 'Five', explain: 'The five vowels are a, e, i, o and u.' }
          ]
        },
        {
          id: 'c3-nouns', title: 'Naming words: nouns', short: 'Nouns', icon: '🏷️',
          summary: 'Nouns are naming words for people, places, animals and things.',
          covers: 'Nouns as naming words, nouns for people, places, animals and things, common nouns, proper nouns, capital letters for proper nouns',
          tip: 'Play “I spy a noun” around the house. Then ask whether each one is a special name (a proper noun) that needs a capital letter.',
          ideas: [
            ['Naming words', 'A noun names a person, place, animal or thing, like teacher, park, dog or pencil.'],
            ['Common nouns', 'A common noun is a general name, such as city, river or girl.'],
            ['Proper nouns', 'A proper noun is a special name and always starts with a capital letter, such as Bengaluru, Kaveri or Anvitha.']
          ],
          activity: 'Make a two-column chart: common nouns on one side and matching proper nouns on the other, like city – Bengaluru and river – Kaveri.',
          questions: [
            { prompt: 'Which word is a noun?', options: ['run', 'happy', 'table', 'quickly'], answer: 'table', explain: 'A table is a thing, so “table” is a naming word.' },
            { prompt: 'Which word is a proper noun?', options: ['Mysuru', 'city', 'school', 'river'], answer: 'Mysuru', explain: 'Mysuru is the special name of a city, so it is a proper noun.' },
            { prompt: 'Which sentence uses capital letters correctly?', options: ['we went to delhi in may.', 'We went to delhi in May.', 'we went to Delhi in May.', 'We went to Delhi in May.'], answer: 'We went to Delhi in May.', explain: 'A sentence starts with a capital letter, and proper nouns like Delhi and May also need capitals.' },
            { prompt: 'Find the noun in this sentence: “The parrot is green.”', options: ['is', 'parrot', 'green', 'The'], answer: 'parrot', explain: 'A parrot is a bird, so “parrot” is the naming word.' },
            { prompt: 'Which word is a common noun?', options: ['Ganga', 'India', 'teacher', 'Monday'], answer: 'teacher', explain: '“Teacher” is a general name for any person who teaches, so it is a common noun.' }
          ]
        },
        {
          id: 'c3-number', title: 'One and many: singular and plural', short: 'Plurals', icon: '🍎',
          summary: 'Learn how one becomes many: book to books, box to boxes, baby to babies.',
          covers: 'Singular and plural nouns, adding -s, adding -es after s, sh, ch, x and o, changing y to -ies, irregular plurals like child–children, man–men, tooth–teeth, mouse–mice',
          tip: 'Hold up one spoon, then several, and say the singular and plural together. Keep a small list of “odd ones” such as child–children on the fridge.',
          ideas: [
            ['Add -s', 'Most nouns just add -s: one pen, two pens.'],
            ['Add -es or -ies', 'Words ending in s, sh, ch or x add -es (box → boxes), and a consonant + y changes to -ies (baby → babies).'],
            ['Special plurals', 'Some words change completely: child → children, man → men, tooth → teeth, mouse → mice.']
          ],
          activity: 'Go on a plural hunt in the kitchen: count things and write sentences like “I see three cups and two dishes.”',
          questions: [
            { prompt: 'What is the plural of “box”?', options: ['boxs', 'boxies', 'boxes', 'boxen'], answer: 'boxes', explain: 'Words ending in x add -es, so box becomes boxes.' },
            { prompt: 'What is the plural of “baby”?', options: ['babys', 'babies', 'babyes', 'babis'], answer: 'babies', explain: 'When a word ends in a consonant and y, change y to i and add -es: babies.' },
            { prompt: 'What is the plural of “child”?', options: ['children', 'childs', 'childes', 'childies'], answer: 'children', explain: '“Child” is a special word; its plural is “children”.' },
            { prompt: 'Which word is singular?', options: ['mice', 'feet', 'men', 'bench'], answer: 'bench', explain: '“Bench” means just one; mice, feet and men all mean many.' },
            { prompt: 'Choose the correct sentence.', options: ['I have two brushes.', 'I have two brushs.', 'I have two brush.', 'I have two brushies.'], answer: 'I have two brushes.', explain: 'Words ending in sh add -es, so brush becomes brushes.' }
          ]
        },
        {
          id: 'c3-gender', title: 'Masculine and feminine: gender', short: 'Gender', icon: '👑',
          summary: 'Match masculine and feminine pairs like king and queen or lion and lioness.',
          covers: 'Masculine and feminine gender, common pairs (king–queen, father–mother, uncle–aunt), adding -ess (lion–lioness, prince–princess), animal pairs (cock–hen, horse–mare), common and neuter gender words',
          tip: 'Say a word and let her say its partner, then swap roles. Point out words that can be either, like “teacher” or “friend”, and things like “chair” that are neither.',
          ideas: [
            ['Masculine and feminine', 'Masculine words name males (king, boy) and feminine words name females (queen, girl).'],
            ['Adding -ess', 'Some feminine words add -ess: lion → lioness, prince → princess, host → hostess.'],
            ['Either or neither', 'Words like “child” and “doctor” can mean either a male or a female (common gender), and things like “book” are neither (neuter gender).']
          ],
          activity: 'Make memory cards with pairs such as king–queen, uncle–aunt and cock–hen, turn them face down and play a matching game.',
          questions: [
            { prompt: 'What is the feminine of “king”?', options: ['princess', 'queen', 'duchess', 'lady'], answer: 'queen', explain: 'The feminine word that pairs with king is queen.' },
            { prompt: 'What is the feminine of “lion”?', options: ['lionness', 'tigress', 'lioness', 'lionet'], answer: 'lioness', explain: 'We add -ess to lion to get lioness.' },
            { prompt: 'What is the masculine of “mother”?', options: ['father', 'uncle', 'brother', 'son'], answer: 'father', explain: 'Father and mother are a masculine–feminine pair.' },
            { prompt: 'Which pair is correct?', options: ['uncle – niece', 'horse – hen', 'nephew – aunt', 'cock – hen'], answer: 'cock – hen', explain: 'A cock is a male chicken and a hen is a female chicken.' },
            { prompt: 'Which word can be used for both a boy and a girl?', options: ['prince', 'friend', 'actress', 'nephew'], answer: 'friend', explain: 'A friend can be a boy or a girl, so “friend” is common gender.' }
          ]
        },
        {
          id: 'c3-pronouns', title: 'Words that replace nouns: pronouns', short: 'Pronouns', icon: '👉',
          summary: 'Use small words like he, she, it and they so we don’t keep repeating names.',
          covers: 'Personal pronouns I, you, he, she, it, we, they, using pronouns in place of nouns, matching pronouns to people and things, writing “I” as a capital letter',
          tip: 'Read a sentence that repeats a name, such as “Riya ate Riya’s lunch”, and ask her to fix it with a pronoun. Remind her that “I” is always a capital letter.',
          ideas: [
            ['Pronouns replace nouns', 'Instead of “Ravi is tall. Ravi plays cricket.”, say “Ravi is tall. He plays cricket.”'],
            ['He, she, it', 'Use “he” for a boy or man, “she” for a girl or woman, and “it” for a thing.'],
            ['We and they', 'Use “we” when you include yourself, and “they” for other people or things.']
          ],
          activity: 'Look at family photos and describe them using pronouns: “She is my grandmother. They are at the beach.”',
          questions: [
            { prompt: 'Which pronoun can replace “Meera”?', options: ['he', 'it', 'she', 'they'], answer: 'she', explain: 'Meera is a girl, so we use “she”.' },
            { prompt: '“The kite is flying high. ___ is red.” Which pronoun fits?', options: ['It', 'She', 'We', 'They'], answer: 'It', explain: 'A kite is a thing, so we use “it”.' },
            { prompt: '“Arjun and Sam are friends. ___ play together.” Which pronoun fits?', options: ['He', 'It', 'I', 'They'], answer: 'They', explain: 'Arjun and Sam are two people, so we use “they”.' },
            { prompt: 'Which word is a pronoun?', options: ['garden', 'we', 'jump', 'tall'], answer: 'we', explain: '“We” takes the place of names, so it is a pronoun.' },
            { prompt: '“My brother and I went to the zoo. ___ saw a giraffe.” Which pronoun fits?', options: ['They', 'He', 'We', 'It'], answer: 'We', explain: 'The speaker is included, so “my brother and I” becomes “we”.' }
          ]
        },
        {
          id: 'c3-verbs', title: 'Doing words: verbs', short: 'Verbs', icon: '🏃',
          summary: 'Verbs are action words, and is, am, are, has and have help us talk about now.',
          covers: 'Verbs as action words, being verbs is/am/are, has/have, matching the verb with the subject, simple present tense sentences',
          tip: 'Play “action charades”: she acts out a verb and you guess it. Then practise “I am, you are, he is” as a quick chant.',
          ideas: [
            ['Action words', 'A verb tells what someone does: run, eat, sing, write.'],
            ['Is, am, are', 'Use “am” with I, “is” with one person or thing, and “are” with you and many: I am happy, she is tall, they are kind.'],
            ['Has and have', 'Use “has” with he, she, it or one name, and “have” with I, you, we and they: She has a cat; we have a dog.']
          ],
          activity: 'Write five sentences about your family using is, am, are, has and have, such as “Grandpa has a garden.”',
          questions: [
            { prompt: 'Which word is an action word?', options: ['blue', 'swim', 'chair', 'soft'], answer: 'swim', explain: 'Swimming is something we do, so “swim” is a verb.' },
            { prompt: '“I ___ eight years old.” Choose the correct word.', options: ['is', 'are', 'am', 'be'], answer: 'am', explain: 'We always use “am” with “I”.' },
            { prompt: '“The children ___ playing in the park.” Choose the correct word.', options: ['are', 'is', 'am', 'has'], answer: 'are', explain: '“Children” means many, so we use “are”.' },
            { prompt: '“Neha ___ a red bicycle.” Choose the correct word.', options: ['have', 'are', 'am', 'has'], answer: 'has', explain: 'Neha is one person, so we use “has”.' },
            { prompt: 'Find the verb: “The baby laughs loudly.”', options: ['baby', 'laughs', 'loudly', 'The'], answer: 'laughs', explain: '“Laughs” tells us what the baby does.' }
          ]
        },
        {
          id: 'c3-adjectives', title: 'Describing words: adjectives', short: 'Adjectives', icon: '🎨',
          summary: 'Adjectives tell us more about nouns: their colour, size, shape and number.',
          covers: 'Adjectives as describing words, adjectives of colour, size, shape, number and quality, opposites (big–small, hot–cold, tall–short), using adjectives before nouns',
          tip: 'Put a fruit in a bag and ask her to describe it with three adjectives before guessing. Then play “say the opposite” with words like hot, tall and happy.',
          ideas: [
            ['Colour and size', 'Adjectives can tell colour and size: a yellow mango, a huge elephant.'],
            ['Shape and number', 'They can tell shape and number too: a round plate, three kittens.'],
            ['Opposites', 'Many adjectives have opposites: big–small, hot–cold, fast–slow, happy–sad.']
          ],
          activity: 'Choose a toy and make a “Wanted” poster that describes it with at least five adjectives.',
          questions: [
            { prompt: 'Find the adjective: “She has a round ball.”', options: ['She', 'round', 'has', 'ball'], answer: 'round', explain: '“Round” describes the shape of the ball.' },
            { prompt: 'Which adjective tells about number?', options: ['five', 'green', 'tall', 'soft'], answer: 'five', explain: '“Five” tells how many.' },
            { prompt: 'What is the opposite of “hot”?', options: ['warm', 'sunny', 'cold', 'wet'], answer: 'cold', explain: 'Hot and cold are opposites.' },
            { prompt: 'Which word describes size?', options: ['red', 'square', 'sweet', 'tiny'], answer: 'tiny', explain: '“Tiny” tells us how big or small something is.' },
            { prompt: 'Choose the best describing word: “The ___ elephant lifted the heavy log.”', options: ['quickly', 'strong', 'run', 'under'], answer: 'strong', explain: '“Strong” is an adjective that describes the elephant.' }
          ]
        },
        {
          id: 'c3-reading', title: 'Reading a short story', short: 'Reading', icon: '📖',
          summary: 'Read short stories carefully and answer questions about who, what, where and why.',
          covers: 'Reading comprehension of short unseen passages, finding facts in the text, sequencing events, word meanings from context, simple inference, answering in full sentences',
          tip: 'Read the passage aloud together first, then let her reread it alone. Ask her to point to the line where she found each answer.',
          ideas: [
            ['Read twice', 'Read once to enjoy the story and once more to find the details.'],
            ['Who, what, where', 'Look for the people, the events and the place: “Tara (who) found a puppy (what) in the park (where).”'],
            ['Clues for meaning', 'If a word is new, the words around it can help: “The soup was so hot that it scalded her tongue” shows that scalded means burnt.']
          ],
          activity: 'Read a short story together and ask her to retell it in three sentences: one for the beginning, one for the middle and one for the end.',
          questions: [
            { prompt: 'Read: “Kavya planted a tiny seed in a pot. Every morning she watered it. After two weeks, a green shoot peeped out of the soil.” What did Kavya plant?', options: ['a tree', 'a seed', 'a flower', 'a mango'], answer: 'a seed', explain: 'The first sentence says she planted a tiny seed in a pot.' },
            { prompt: 'Read: “On Sunday, Rohan and his grandfather went to Cubbon Park. They fed the pigeons and sat under a big tree. Before going home, they bought hot peanuts.” Where did Rohan go?', options: ['to the beach', 'to school', 'to Cubbon Park', 'to the market'], answer: 'to Cubbon Park', explain: 'The passage says they went to Cubbon Park on Sunday.' },
            { prompt: 'Read: “Mia’s kite got stuck on a tall branch. Her brother fetched a long stick and gently pulled it down. Mia smiled and thanked him.” How did Mia feel at the end?', options: ['happy', 'angry', 'scared', 'sleepy'], answer: 'happy', explain: 'She smiled and thanked her brother, which shows she was happy.' },
            { prompt: 'Read: “The little squirrel gathered nuts all autumn. When winter came, it had plenty to eat while snow fell outside.” Why did the squirrel gather nuts?', options: ['to throw at birds', 'to build a house', 'to play a game', 'to have food in winter'], answer: 'to have food in winter', explain: 'The passage says it had plenty to eat when winter came.' },
            { prompt: 'Read: “The baker woke at dawn, before the sun was up, to bake fresh bread.” What does “dawn” mean?', options: ['late at night', 'early morning', 'noon', 'evening'], answer: 'early morning', explain: 'The clue “before the sun was up” tells us dawn is early morning.' }
          ]
        }
      ]
    },
    evs: {
      intro: 'Class 3 Social Studies starts at home with family and neighbours, explores Bengaluru, transport, communication and festivals, and then opens out to maps and our Earth.',
      lessons: [
        {
          id: 'c3-family', title: 'My family and family tree', short: 'Family', icon: '👪',
          summary: 'Learn about different kinds of families and how to draw a family tree.',
          covers: 'Members of a family, small (nuclear) and joint families, relationships (grandparents, uncles, aunts, cousins), the family tree, sharing work at home, values such as love, respect and helping each other.',
          tip: 'Draw a family tree together with photos, and use the names she calls each relative — such as Nani, Dadi, Ajji or Nonna — next to the proper English words.',
          ideas: [
            ['Kinds of families', 'A small family has parents and children; a joint family also has grandparents, uncles, aunts and cousins living together.'],
            ['Family tree', 'A family tree is a chart that shows how the members of a family are related, from grandparents down to children.'],
            ['Sharing work', 'Everyone in a family helps — laying the table, watering plants or folding clothes.']
          ],
          activity: 'Make a family tree poster: grandparents at the top, parents in the middle and children at the bottom, with a photo or drawing for each person.',
          questions: [
            { prompt: 'A family where grandparents, parents, uncles, aunts and cousins live together is a…', options: ['Small family', 'Joint family', 'School family', 'Neighbour family'], answer: 'Joint family', explain: 'In a joint family, many relatives live together in one home.' },
            { prompt: 'Your mother’s mother is your…', options: ['Aunt', 'Sister', 'Grandmother', 'Cousin'], answer: 'Grandmother', explain: 'Your parents’ mothers are your grandmothers.' },
            { prompt: 'A chart that shows how family members are related is called a…', options: ['Map', 'Time table', 'Bar graph', 'Family tree'], answer: 'Family tree', explain: 'A family tree branches out like a tree to show each relative.' },
            { prompt: 'Your uncle’s or aunt’s child is your…', options: ['Cousin', 'Grandfather', 'Teacher', 'Neighbour'], answer: 'Cousin', explain: 'The children of your uncles and aunts are your cousins.' },
            { prompt: 'How can you help your family at home?', options: ['By leaving toys everywhere', 'By laying the table for meals', 'By wasting food', 'By shouting'], answer: 'By laying the table for meals', explain: 'Sharing small jobs makes work easier for everyone at home.' }
          ]
        },
        {
          id: 'c3-neighbourhood', title: 'Our neighbourhood and community helpers', short: 'Neighbours', icon: '🏘️',
          summary: 'Explore the places in a neighbourhood and the community helpers who keep it running.',
          covers: 'Meaning of neighbourhood, places in a neighbourhood (school, park, hospital, market, post office, police station, bank, places of worship), good neighbours, community helpers (doctor, nurse, police officer, firefighter, postman, farmer, electrician, plumber, carpenter, sanitation worker) and their tools.',
          tip: 'Walk around your new Bengaluru neighbourhood and mark the park, shops, pharmacy and bus stop on a hand-drawn map.',
          ideas: [
            ['Neighbourhood', 'The area around our home, with houses, shops, parks and schools, is our neighbourhood.'],
            ['Community helpers', 'Doctors, police officers, firefighters, postmen, plumbers and sanitation workers help everyone in the community.'],
            ['Good neighbours', 'Greeting neighbours, keeping the area clean and helping when someone needs it make a happy neighbourhood.']
          ],
          activity: 'Make thank-you cards for helpers you meet every day — the security guard, the vegetable seller or the garbage collector — and give them together.',
          questions: [
            { prompt: 'Who puts out fires?', options: ['Postman', 'Firefighter', 'Tailor', 'Barber'], answer: 'Firefighter', explain: 'Firefighters use water hoses and fire engines to put out fires.' },
            { prompt: 'Who fixes leaking taps and pipes?', options: ['Carpenter', 'Cobbler', 'Plumber', 'Farmer'], answer: 'Plumber', explain: 'A plumber repairs water pipes and taps.' },
            { prompt: 'Where would you go to buy fresh vegetables?', options: ['Police station', 'Post office', 'Fire station', 'Market'], answer: 'Market', explain: 'Fruits and vegetables are sold at a market or by a vegetable seller.' },
            { prompt: 'Who brings letters and parcels to our homes?', options: ['Postman', 'Pilot', 'Doctor', 'Chef'], answer: 'Postman', explain: 'The postman collects mail from the post office and delivers it to homes.' },
            { prompt: 'Which is a way to be a good neighbour?', options: ['Throwing garbage on the road', 'Playing loud music at night', 'Greeting neighbours and helping them', 'Breaking their flower pots'], answer: 'Greeting neighbours and helping them', explain: 'Being friendly and helpful makes the neighbourhood a happy place.' }
          ]
        },
        {
          id: 'c3-city', title: 'Our city Bengaluru', short: 'Bengaluru', icon: '🏙️',
          summary: 'Get to know Bengaluru, the capital of Karnataka — its landmarks and the services that keep it running.',
          covers: 'Village, town and city, Bengaluru as the capital of Karnataka, its founding by Kempegowda, landmarks (Vidhana Soudha, Lalbagh, Cubbon Park, Bangalore Palace, Bull Temple, Tipu Sultan’s Summer Palace), city services (roads, streetlights, water, electricity, garbage collection, hospitals, schools), the city corporation at a simple level, being a good citizen.',
          tip: 'After you arrive, visit one landmark a month — Lalbagh, Cubbon Park or Bangalore Palace — and let her keep a small scrapbook with tickets and photos.',
          ideas: [
            ['Capital city', 'Bengaluru is the capital of Karnataka and is called the Garden City because of its many parks and trees.'],
            ['Famous landmarks', 'Vidhana Soudha is where Karnataka’s laws are made, Lalbagh has a famous glass house, and Cubbon Park is a big green park in the middle of the city.'],
            ['City services', 'The city corporation looks after roads, drains, streetlights, parks and garbage collection, using the taxes that people pay.']
          ],
          activity: 'Draw a picture postcard of a Bengaluru landmark and write three facts about it on the back.',
          questions: [
            { prompt: 'Bengaluru is the capital of which state?', options: ['Kerala', 'Karnataka', 'Tamil Nadu', 'Goa'], answer: 'Karnataka', explain: 'Bengaluru is the capital city of Karnataka.' },
            { prompt: 'Bengaluru is often called the…', options: ['Pink City', 'Desert City', 'Garden City', 'Snow City'], answer: 'Garden City', explain: 'Its many parks, gardens and tree-lined roads gave Bengaluru this name.' },
            { prompt: 'In which building in Bengaluru are Karnataka’s laws made?', options: ['Lalbagh Glass House', 'Bangalore Palace', 'Chinnaswamy Stadium', 'Vidhana Soudha'], answer: 'Vidhana Soudha', explain: 'Vidhana Soudha is the home of Karnataka’s legislature, where laws are made.' },
            { prompt: 'Which Bengaluru garden is famous for its flower shows in a glass house?', options: ['Lalbagh', 'Taj Mahal', 'India Gate', 'Gateway of India'], answer: 'Lalbagh', explain: 'Lalbagh holds flower shows in its glass house around Republic Day and Independence Day.' },
            { prompt: 'Who looks after roads, streetlights and garbage collection in a city?', options: ['The school principal', 'The city corporation', 'The shopkeeper', 'The bus driver'], answer: 'The city corporation', explain: 'The city corporation is the local government that runs these services.' }
          ]
        },
        {
          id: 'c3-transport', title: 'Means of transport', short: 'Transport', icon: '🚌',
          summary: 'Find out how people and goods travel by land, water and air.',
          covers: 'Need for transport, land transport (bullock cart, bicycle, auto-rickshaw, bus, car, train, metro), water transport (boat, ferry, ship), air transport (aeroplane, helicopter), transport long ago and today, fuel and pollution, travelling safely.',
          tip: 'Every time you travel, ask whether it is land, water or air transport, and whether it runs on fuel, electricity or muscle power.',
          ideas: [
            ['Land transport', 'Buses, cars, autos, trains and Bengaluru’s Namma Metro carry people over land.'],
            ['Water transport', 'Boats, ferries and ships carry people and goods across rivers and seas.'],
            ['Air transport', 'Aeroplanes are the fastest way to travel long distances, like flying from Italy to Bengaluru.']
          ],
          activity: 'Sort toy vehicles or pictures cut from old magazines into three boxes labelled Land, Water and Air.',
          questions: [
            { prompt: 'Which of these is water transport?', options: ['Bus', 'Ship', 'Train', 'Auto-rickshaw'], answer: 'Ship', explain: 'Ships sail on the sea and carry people and goods.' },
            { prompt: 'What is the fastest way to travel from Italy to India?', options: ['By bullock cart', 'By bicycle', 'By aeroplane', 'On foot'], answer: 'By aeroplane', explain: 'Aeroplanes fly very fast and can cross the distance in a few hours.' },
            { prompt: 'What is Bengaluru’s metro train called?', options: ['Delhi Metro', 'Toy Train', 'Local Train', 'Namma Metro'], answer: 'Namma Metro', explain: '“Namma” means “our” in Kannada, so Namma Metro means “our metro”.' },
            { prompt: 'Which vehicle moves using the rider’s own muscle power?', options: ['Bicycle', 'Truck', 'Aeroplane', 'Ship'], answer: 'Bicycle', explain: 'A bicycle moves when the rider pushes the pedals — no fuel needed.' },
            { prompt: 'Long ago, before buses and cars, many people in villages travelled by…', options: ['Rocket', 'Bullock cart', 'Metro', 'Aeroplane'], answer: 'Bullock cart', explain: 'Bullock carts pulled by oxen were a common way to travel in villages.' }
          ]
        },
        {
          id: 'c3-communication', title: 'Means of communication', short: 'Messages', icon: '📮',
          summary: 'Learn how people share messages — from letters and the post office to phones and the internet.',
          covers: 'Meaning of communication, personal communication (letter, postcard, telephone, mobile phone, email, video call), mass communication (newspaper, radio, television, internet), the post office and the PIN code, old ways of sending messages (messengers, drums, pigeons), using the internet safely.',
          tip: 'Help her write and post a real postcard to a friend or grandparent, with the full address and PIN code.',
          ideas: [
            ['Personal communication', 'Letters, phone calls, emails and video calls let us talk to one person or a few people.'],
            ['Mass communication', 'Newspapers, radio, television and the internet share news with millions of people at once.'],
            ['The post office', 'The post office delivers letters and parcels; the six-digit PIN code in the address helps them reach the right place.']
          ],
          activity: 'Make a paper-cup telephone with a long string and talk to each other from two ends of a room.',
          questions: [
            { prompt: 'How many digits does an Indian PIN code have?', options: ['Four', 'Five', 'Six', 'Eight'], answer: 'Six', explain: 'Every Indian PIN code has six digits, such as 560001 for central Bengaluru.' },
            { prompt: 'Which is a means of mass communication?', options: ['Television', 'A letter to a friend', 'A whisper', 'A postcard'], answer: 'Television', explain: 'Television shares news and shows with millions of people at the same time.' },
            { prompt: 'Which lets you see and talk to grandparents far away at the same time?', options: ['A newspaper', 'A postcard', 'A poster', 'A video call'], answer: 'A video call', explain: 'A video call sends both pictures and sound instantly over the internet.' },
            { prompt: 'Where can we buy stamps and post letters?', options: ['Bakery', 'Post office', 'Hospital', 'Petrol pump'], answer: 'Post office', explain: 'The post office sells stamps and sends our letters and parcels.' },
            { prompt: 'Which is a safe rule for using the internet?', options: ['Share your home address with strangers', 'Talk to anyone who messages you', 'Use it only with a grown-up’s permission', 'Tell everyone your password'], answer: 'Use it only with a grown-up’s permission', explain: 'A grown-up can help keep you safe from strangers and harmful websites.' }
          ]
        },
        {
          id: 'c3-festivals', title: 'Festivals of India', short: 'Festivals', icon: '🪔',
          summary: 'Celebrate the festivals of India and Karnataka, and our national festivals.',
          covers: 'Religious and harvest festivals (Diwali, Eid, Christmas, Holi, Guru Nanak Jayanti, Pongal/Sankranti, Onam), Karnataka festivals (Ugadi, Makara Sankranti, Mysuru Dasara, Karnataka Rajyotsava on 1 November), national festivals (Republic Day on 26 January, Independence Day on 15 August, Gandhi Jayanti on 2 October), unity in diversity.',
          tip: 'Keep a festival calendar on the fridge, mark the Indian and Karnataka festivals of the year, and talk about how each one is celebrated.',
          ideas: [
            ['National festivals', 'All over India we celebrate Republic Day on 26 January, Independence Day on 15 August and Gandhi Jayanti on 2 October.'],
            ['Karnataka festivals', 'Ugadi is the Kannada New Year, when people eat bevu-bella (neem and jaggery); at Sankranti friends share ellu-bella, a sweet mix of sesame and jaggery.'],
            ['Mysuru Dasara', 'During Mysuru Dasara the palace glows with thousands of bulbs and decorated elephants walk in the grand Jamboo Savari procession.']
          ],
          activity: 'Make a small rangoli at the doorstep with coloured powder or rice flour on the next festival day.',
          questions: [
            { prompt: 'On which day do we celebrate Republic Day?', options: ['15 August', '2 October', '26 January', '14 November'], answer: '26 January', explain: 'India’s Constitution came into force on 26 January 1950, so we celebrate Republic Day then.' },
            { prompt: 'At Ugadi, people eat bevu-bella. What is it made of?', options: ['Rice and curd', 'Chocolate and nuts', 'Neem and jaggery', 'Bread and butter'], answer: 'Neem and jaggery', explain: 'Bitter neem and sweet jaggery remind us that life has both sad and happy moments.' },
            { prompt: 'Which festival is famous for the Jamboo Savari elephant procession?', options: ['Holi', 'Christmas', 'Onam', 'Mysuru Dasara'], answer: 'Mysuru Dasara', explain: 'On the last day of Mysuru Dasara, decorated elephants lead the Jamboo Savari through the city.' },
            { prompt: 'Gandhi Jayanti, the birthday of Mahatma Gandhi, is celebrated on…', options: ['2 October', '14 November', '25 December', '26 January'], answer: '2 October', explain: 'Mahatma Gandhi was born on 2 October 1869.' },
            { prompt: 'Karnataka Rajyotsava, the birthday of Karnataka state, is celebrated on…', options: ['15 August', '1 November', '5 September', '1 May'], answer: '1 November', explain: 'The state was formed on 1 November 1956, and the day is celebrated with the red-and-yellow Kannada flag.' }
          ]
        },
        {
          id: 'c3-directions', title: 'Directions and simple maps', short: 'Directions', icon: '🧭',
          summary: 'Learn the four main directions and how to read a simple map.',
          covers: 'Four main directions (North, South, East, West), finding directions using the sun (sunrise in the east, sunset in the west), the compass, in-between directions (NE, NW, SE, SW), maps and pictures, map symbols and colours, the key (legend), sketch maps of home and school.',
          tip: 'In the morning, stand on the balcony facing the rising sun and name the direction in front of her, behind her, on her left and on her right.',
          ideas: [
            ['Four directions', 'The four main directions are North, South, East and West.'],
            ['Using the sun', 'The sun rises in the east and sets in the west; if you face the rising sun, north is on your left.'],
            ['Map symbols', 'Maps use small signs and colours, explained in a key, to show things like rivers, roads, trees and schools.']
          ],
          activity: 'Draw a map of her bedroom or your home as seen from above, using simple symbols and a key, and mark N, S, E and W.',
          questions: [
            { prompt: 'The sun rises in the…', options: ['West', 'North', 'East', 'South'], answer: 'East', explain: 'Every morning the sun rises in the east.' },
            { prompt: 'If you face the rising sun, which direction is behind you?', options: ['West', 'East', 'North', 'South'], answer: 'West', explain: 'The rising sun is in the east, and west is the opposite direction.' },
            { prompt: 'A tool with a needle that always points north is a…', options: ['Clock', 'Compass', 'Ruler', 'Thermometer'], answer: 'Compass', explain: 'A compass needle is a small magnet that turns to point north.' },
            { prompt: 'The box on a map that explains what each symbol means is called the…', options: ['Title', 'Border', 'Key', 'Page number'], answer: 'Key', explain: 'The key (or legend) tells us what each sign and colour on the map stands for.' },
            { prompt: 'On most maps, which direction is at the top?', options: ['South', 'East', 'West', 'North'], answer: 'North', explain: 'Maps are usually drawn with north at the top.' }
          ]
        },
        {
          id: 'c3-earth', title: 'Our Earth', short: 'Earth', icon: '🌍',
          summary: 'Discover the shape of our Earth, its land and water, and why we have day and night.',
          covers: 'Earth as our home in the solar system, shape of the Earth, the globe as a model, land and water (about three-fourths water), names of the continents and oceans, rotation of the Earth causing day and night, the sun and the moon.',
          tip: 'Use a torch and an orange (or a globe) in a dark room to show how the spinning Earth gets day and night.',
          ideas: [
            ['Shape and globe', 'The Earth is round like a ball, and a globe is a small model of it.'],
            ['Land and water', 'About three-fourths of the Earth is covered with water; the big pieces of land are continents and the big bodies of water are oceans.'],
            ['Day and night', 'The Earth spins like a top once in about 24 hours; the side facing the sun has day and the other side has night.']
          ],
          activity: 'Stick a small sticker for Bengaluru and one for Italy on an orange, shine a torch on it, and slowly turn it to see which place has day and which has night.',
          questions: [
            { prompt: 'What is the shape of the Earth?', options: ['Flat like a plate', 'Round like a ball', 'Square like a box', 'Long like a stick'], answer: 'Round like a ball', explain: 'Photos from space show that the Earth is round like a ball.' },
            { prompt: 'A small model of the Earth is called a…', options: ['Globe', 'Map', 'Compass', 'Telescope'], answer: 'Globe', explain: 'A globe is round like the Earth and shows its land and water.' },
            { prompt: 'Most of the Earth’s surface is covered with…', options: ['Sand', 'Ice', 'Forests', 'Water'], answer: 'Water', explain: 'Oceans and seas cover about three-fourths of the Earth.' },
            { prompt: 'Why do we have day and night?', options: ['The sun goes around the Earth every hour', 'The moon hides the sun', 'The Earth spins on its axis', 'Clouds cover the sky'], answer: 'The Earth spins on its axis', explain: 'As the Earth spins, each place turns towards the sun (day) and then away from it (night).' },
            { prompt: 'How many continents are there on Earth?', options: ['Seven', 'Five', 'Nine', 'Three'], answer: 'Seven', explain: 'The seven continents are Asia, Africa, North America, South America, Antarctica, Europe and Australia.' }
          ]
        }
      ]
    }
  };
})();
