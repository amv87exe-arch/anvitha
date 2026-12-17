'use strict';
(() => {
  const { h, pick } = A;
  const SUBJECTS = {
    science: {
      name: 'Science', bullet: 'S', icon: '🔬',
      intro: 'Explore how living things, materials and energy work. Look closely, ask why, then try a small activity together.',
      lessons: [
        {
          id: 'plants', title: 'Plants and their parts', short: 'Plants', icon: '🌱',
          summary: 'Follow a plant from root to leaf and discover what each part does.',
          ideas: [['Roots', 'Hold the plant in the soil and take in water and minerals.'], ['Stem', 'Supports the plant and carries water to its other parts.'], ['Leaves', 'Use sunlight, air and water to make food for the plant.']],
          activity: 'Find a plant at home. Sketch it, label its roots, stem and leaves, then predict what might happen if one part is damaged.',
          questions: [
            { prompt: 'Which plant part usually takes in water from the soil?', options: ['Root', 'Flower', 'Fruit', 'Seed'], answer: 'Root', explain: 'Roots anchor a plant and absorb water and minerals from the soil.' },
            { prompt: 'What carries water through a plant?', options: ['Stem', 'Petal', 'Seed coat', 'Fruit'], answer: 'Stem', explain: 'The stem supports the plant and carries water between its roots and leaves.' },
            { prompt: 'What do most green leaves use to help make food?', options: ['Sunlight, air and water', 'Only soil', 'Only moonlight', 'Sand and stones'], answer: 'Sunlight, air and water', explain: 'Leaves use sunlight, air and water to make food for the plant.' },
            { prompt: 'Which part can grow into a new plant?', options: ['Seed', 'Thorn', 'Bark', 'Root hair'], answer: 'Seed', explain: 'A seed can germinate and grow into a new plant when conditions are suitable.' },
            { prompt: 'Why are flowers useful to many plants?', options: ['They help make seeds', 'They absorb all the water', 'They hold the plant in soil', 'They make the stem woody'], answer: 'They help make seeds', explain: 'Many flowers develop into fruits that contain seeds.' }
          ]
        },
        {
          id: 'animals', title: 'Animals and habitats', short: 'Animals', icon: '🐾',
          summary: 'Match animals to the places they live and notice how body parts help them survive.',
          ideas: [['Habitat', 'A habitat is the natural home of a plant or animal.'], ['Adaptation', 'A body feature or behaviour can help an animal live in its habitat.'], ['Food groups', 'Herbivores eat plants, carnivores eat animals, and omnivores eat both.']],
          activity: 'Choose an animal. Draw its habitat and label one feature that helps it find food, move or stay safe.',
          questions: [
            { prompt: 'Where does a camel find food and water in the desert?', options: ['Across a large area', 'Under thick snow', 'In a coral reef', 'Only inside a cave'], answer: 'Across a large area', explain: 'Camels can travel across dry habitats where food and water are spread out.' },
            { prompt: 'A deer that eats grass and leaves is a…', options: ['Herbivore', 'Carnivore', 'Omnivore', 'Decomposer'], answer: 'Herbivore', explain: 'Herbivores eat plants.' },
            { prompt: 'Which feature helps a duck move through water?', options: ['Webbed feet', 'Horns', 'A thick mane', 'Long front teeth'], answer: 'Webbed feet', explain: 'Webbed feet push against water and help a duck swim.' },
            { prompt: 'A tiger that eats other animals is a…', options: ['Carnivore', 'Herbivore', 'Seed-eater', 'Producer'], answer: 'Carnivore', explain: 'Carnivores eat other animals.' },
            { prompt: 'What is a habitat?', options: ['An animal or plant’s natural home', 'A type of food', 'A body part', 'A weather instrument'], answer: 'An animal or plant’s natural home', explain: 'A habitat provides living things with places to find food, water and shelter.' }
          ]
        },
        {
          id: 'body', title: 'Our body and staying healthy', short: 'Body', icon: '🫀',
          summary: 'Learn how a few important organs help the body work and how everyday habits protect health.',
          ideas: [['Heart', 'Pumps blood around the body.'], ['Lungs', 'Help us breathe in oxygen and breathe out carbon dioxide.'], ['Healthy habits', 'Sleep, movement, clean water and handwashing help keep us well.']],
          activity: 'After a minute of gentle marching, feel your pulse at your wrist. Rest, then compare how it changes.',
          questions: [
            { prompt: 'Which organ pumps blood around the body?', options: ['Heart', 'Lungs', 'Stomach', 'Brain'], answer: 'Heart', explain: 'The heart pumps blood around the body.' },
            { prompt: 'Which organs help us breathe?', options: ['Lungs', 'Kidneys', 'Ears', 'Bones'], answer: 'Lungs', explain: 'The lungs help us breathe in oxygen and breathe out carbon dioxide.' },
            { prompt: 'Where does food begin to be broken into smaller pieces?', options: ['Mouth', 'Elbow', 'Lungs', 'Knee'], answer: 'Mouth', explain: 'Teeth chew food and saliva begins digestion in the mouth.' },
            { prompt: 'When is handwashing especially important?', options: ['Before eating and after using the toilet', 'Only before sleeping', 'Only after reading', 'Never if hands look clean'], answer: 'Before eating and after using the toilet', explain: 'Soap and water help remove germs from our hands.' },
            { prompt: 'What is a good way to care for your body?', options: ['A mix of sleep, movement and nourishing food', 'Skipping water all day', 'Staying still all day', 'Eating only one kind of food'], answer: 'A mix of sleep, movement and nourishing food', explain: 'Healthy routines include rest, activity, clean water and varied food.' }
          ]
        },
        {
          id: 'food', title: 'Food and nutrition', short: 'Food', icon: '🍎',
          summary: 'Notice where food comes from and how a varied meal helps the body grow and stay active.',
          ideas: [['Different jobs', 'Food gives energy, helps growth and supports good health.'], ['Variety', 'A balanced meal includes different kinds of foods, not just one favourite.'], ['Food journey', 'Plants and animals provide food; it is grown, collected and prepared.']],
          activity: 'Plan a colourful lunch. Name one food that gives energy, one that helps growth and one fruit or vegetable.',
          questions: [
            { prompt: 'Which meal is the most varied?', options: ['Rice, dal, vegetables and fruit', 'Only sweets', 'Only bread', 'Only crisps'], answer: 'Rice, dal, vegetables and fruit', explain: 'A varied meal gives the body different nutrients.' },
            { prompt: 'Which food comes from a plant?', options: ['Apple', 'Egg', 'Milk', 'Fish'], answer: 'Apple', explain: 'An apple grows on a plant.' },
            { prompt: 'Why does the body need food?', options: ['For energy, growth and health', 'Only to change eye colour', 'To stop needing sleep', 'To make bones disappear'], answer: 'For energy, growth and health', explain: 'Food provides energy and nutrients needed for growth and health.' },
            { prompt: 'Which choice helps keep drinking water safe?', options: ['Use clean, covered storage', 'Leave it uncovered near rubbish', 'Dip unwashed hands into it', 'Mix it with soil'], answer: 'Use clean, covered storage', explain: 'Clean, covered containers help protect water from dirt and germs.' },
            { prompt: 'Where does honey come from?', options: ['Bees collect nectar from flowers', 'It grows under the soil', 'It is made from stones', 'It comes from a fish'], answer: 'Bees collect nectar from flowers', explain: 'Bees make honey using nectar they collect from flowers.' }
          ]
        },
        {
          id: 'water', title: 'Water, weather and the water cycle', short: 'Water', icon: '💧',
          summary: 'Follow water as it moves between land, water bodies and the air.',
          ideas: [['Evaporation', 'Heat can change liquid water into water vapour.'], ['Condensation', 'Cooling water vapour can form tiny liquid drops in clouds.'], ['Rain', 'When drops grow heavy, water can fall as rain and flow back to rivers and seas.']],
          activity: 'Put a few ice cubes in a clear glass. Watch drops form on the outside and explain where that water came from.',
          questions: [
            { prompt: 'What can the Sun’s heat do to water in a puddle?', options: ['Help it evaporate into water vapour', 'Turn it into soil', 'Make it disappear from Earth', 'Turn it into stone'], answer: 'Help it evaporate into water vapour', explain: 'Evaporation changes liquid water into water vapour.' },
            { prompt: 'What happens when water vapour cools?', options: ['It can condense into tiny drops', 'It becomes sand', 'It turns into sunlight', 'It stops being matter'], answer: 'It can condense into tiny drops', explain: 'Condensation forms tiny water drops, such as those in clouds.' },
            { prompt: 'Where does rainwater often flow?', options: ['Into streams, rivers, lakes or the ground', 'Only into the Sun', 'Into outer space', 'Only onto rooftops'], answer: 'Into streams, rivers, lakes or the ground', explain: 'Rain can flow over land into water bodies or soak into the ground.' },
            { prompt: 'Which action saves water at home?', options: ['Turn off the tap while brushing', 'Leave every tap running', 'Wash one cup under a running hose', 'Pour clean water down the drain for fun'], answer: 'Turn off the tap while brushing', explain: 'Turning off the tap when it is not needed avoids wasting water.' },
            { prompt: 'The repeated movement of water between Earth and the air is called…', options: ['The water cycle', 'The food chain', 'The life cycle', 'The rock cycle'], answer: 'The water cycle', explain: 'Evaporation, condensation and precipitation are parts of the water cycle.' }
          ]
        },
        {
          id: 'materials', title: 'Materials, light and simple forces', short: 'Materials', icon: '🧲',
          summary: 'Compare everyday materials and investigate how pushes, pulls, light and magnets affect objects.',
          ideas: [['Materials', 'Wood, metal, glass and plastic have different useful properties.'], ['Forces', 'A push or pull can start, stop or change an object’s movement.'], ['Light and magnets', 'Light helps us see; magnets attract some materials, such as iron.']],
          activity: 'Sort a few safe household objects by material. Test which can be attracted by a fridge magnet and record what you notice.',
          questions: [
            { prompt: 'Which material is usually transparent?', options: ['Clear glass', 'Wood', 'Cardboard', 'Cloth'], answer: 'Clear glass', explain: 'Clear glass lets most light pass through, so we can see through it.' },
            { prompt: 'What can a push or pull do to a ball?', options: ['Change its movement', 'Change it into water', 'Remove its mass', 'Make it produce its own light'], answer: 'Change its movement', explain: 'A force is a push or a pull that can change movement.' },
            { prompt: 'Which object is most likely to be attracted by a magnet?', options: ['An iron nail', 'A wooden spoon', 'A paper sheet', 'A rubber band'], answer: 'An iron nail', explain: 'Magnets attract iron and some other metals, but not wood, paper or rubber.' },
            { prompt: 'Why do we see a book in a lit room?', options: ['Light reflects from the book into our eyes', 'The book makes all the light', 'Sound travels from the book', 'The book pulls our eyes'], answer: 'Light reflects from the book into our eyes', explain: 'We see objects when light reaches our eyes, often after reflecting from the object.' },
            { prompt: 'Which property makes a raincoat useful?', options: ['Waterproof', 'Soluble', 'Transparent like air', 'Magnetic'], answer: 'Waterproof', explain: 'A waterproof material helps keep rain from passing through.' }
          ]
        }
      ]
    },
    gk: {
      name: 'General Knowledge', bullet: 'G', icon: '🌍',
      intro: 'Build a curious picture of India and the world through maps, nature, culture and everyday discoveries. GK is a changing collection of topics, not a fixed ICSE syllabus.',
      lessons: [
        {
          id: 'india', title: 'India and Karnataka', short: 'India', icon: '🗺️',
          summary: 'Find important places and facts about India and the state Anvitha is moving to.',
          ideas: [['Capital', 'New Delhi is the capital of India.'], ['Karnataka', 'Bengaluru is the capital of Karnataka.'], ['Many languages', 'People across India speak many languages and share a rich variety of traditions.']],
          activity: 'On a map, find India, Karnataka and Bengaluru. Ask a family member to share one place or tradition they love.',
          questions: [
            { prompt: 'What is the capital of India?', options: ['New Delhi', 'Bengaluru', 'Mumbai', 'Chennai'], answer: 'New Delhi', explain: 'New Delhi is the capital of India.' },
            { prompt: 'Which city is the capital of Karnataka?', options: ['Bengaluru', 'Jaipur', 'Kolkata', 'Kochi'], answer: 'Bengaluru', explain: 'Bengaluru is the capital of Karnataka.' },
            { prompt: 'Which is a good way to learn about a new Indian state?', options: ['Look at its map, languages and local traditions', 'Assume every place is the same', 'Learn only its flag colour', 'Ignore its people'], answer: 'Look at its map, languages and local traditions', explain: 'Maps, languages and traditions help us learn about a place and its people.' },
            { prompt: 'India is part of which continent?', options: ['Asia', 'Europe', 'South America', 'Antarctica'], answer: 'Asia', explain: 'India is a country in Asia.' },
            { prompt: 'What is the Indian national flag commonly called?', options: ['The Tricolour', 'The Union Jack', 'The Maple Leaf', 'The Stars and Stripes'], answer: 'The Tricolour', explain: 'The Indian flag has three horizontal colours and is commonly called the Tricolour.' }
          ]
        },
        {
          id: 'world', title: 'Our world', short: 'World', icon: '🌐',
          summary: 'Learn how continents, oceans and countries fit together on our planet.',
          ideas: [['Continents', 'The commonly taught model has seven continents.'], ['Oceans', 'The commonly taught model has five oceans.'], ['Earth', 'Earth is the planet we live on and has land, water and air.']],
          activity: 'Use a globe or map to find Europe, Asia and the Indian Ocean. Trace a possible journey from Italy to India.',
          questions: [
            { prompt: 'How many continents are commonly taught in the seven-continent model?', options: ['Seven', 'Two', 'Five', 'Ten'], answer: 'Seven', explain: 'The seven-continent model names Africa, Antarctica, Asia, Europe, North America, South America and Australia.' },
            { prompt: 'Which ocean lies south of India?', options: ['Indian Ocean', 'Arctic Ocean', 'Atlantic Ocean', 'Southern Ocean'], answer: 'Indian Ocean', explain: 'The Indian Ocean lies south of India.' },
            { prompt: 'Which planet is our home?', options: ['Earth', 'Mars', 'Jupiter', 'Venus'], answer: 'Earth', explain: 'We live on planet Earth.' },
            { prompt: 'Which is the largest ocean?', options: ['Pacific Ocean', 'Indian Ocean', 'Arctic Ocean', 'Atlantic Ocean'], answer: 'Pacific Ocean', explain: 'The Pacific Ocean is the largest ocean on Earth.' },
            { prompt: 'What does a globe show?', options: ['A model of Earth', 'A map of one classroom', 'A weather forecast only', 'A model of the Moon'], answer: 'A model of Earth', explain: 'A globe is a small, round model of Earth.' }
          ]
        },
        {
          id: 'maps', title: 'Maps and directions', short: 'Maps', icon: '🧭',
          summary: 'Read simple maps, use compass directions and describe where places are.',
          ideas: [['Symbols', 'Map symbols stand for real places or features.'], ['Compass rose', 'North, south, east and west are the four main directions.'], ['Key or legend', 'A map key explains what its symbols mean.']],
          activity: 'Draw a simple map from your room to the kitchen. Add a key and use left/right or compass directions to explain the route.',
          questions: [
            { prompt: 'Which direction is opposite to east?', options: ['West', 'North', 'South', 'North-east'], answer: 'West', explain: 'West is opposite to east on a compass.' },
            { prompt: 'What explains the symbols on a map?', options: ['The key or legend', 'The title only', 'The border', 'The page number'], answer: 'The key or legend', explain: 'A map key or legend tells us what its symbols represent.' },
            { prompt: 'A small blue line on a map key might represent a…', options: ['River', 'Mountain peak', 'School bell', 'Road sign only'], answer: 'River', explain: 'Map symbols vary, but a blue line commonly represents a river.' },
            { prompt: 'Which tool helps show directions?', options: ['Compass', 'Thermometer', 'Ruler only', 'Clock'], answer: 'Compass', explain: 'A compass helps us find directions such as north, south, east and west.' },
            { prompt: 'What is a map?', options: ['A drawing that represents a place', 'A type of weather', 'A list of birthdays', 'A musical instrument'], answer: 'A drawing that represents a place', explain: 'Maps show places and features from above using symbols.' }
          ]
        },
        {
          id: 'culture', title: 'People, places and traditions', short: 'Culture', icon: '🏛️',
          summary: 'Discover how people express culture through language, food, music, art and celebrations.',
          ideas: [['Many traditions', 'India has many regional traditions and celebrations.'], ['Heritage', 'Buildings, stories, crafts and monuments can teach us about the past.'], ['Respect', 'Curiosity and respect help us learn from people whose customs differ from ours.']],
          activity: 'Ask a relative about a celebration, song or food from their childhood. Write down what you learned and where it comes from.',
          questions: [
            { prompt: 'Which is an example of cultural heritage?', options: ['A traditional story passed through generations', 'A plastic wrapper on the street', 'A random number', 'A weather forecast'], answer: 'A traditional story passed through generations', explain: 'Stories, art, crafts and monuments can all be part of cultural heritage.' },
            { prompt: 'India has…', options: ['Many languages and regional traditions', 'Only one food eaten everywhere', 'Only one kind of music', 'No regional festivals'], answer: 'Many languages and regional traditions', explain: 'India is diverse, with many languages, foods, arts and celebrations.' },
            { prompt: 'How should we respond when another family celebrates differently?', options: ['Ask kindly and listen with respect', 'Make fun of them', 'Say their way is wrong', 'Refuse to learn'], answer: 'Ask kindly and listen with respect', explain: 'Respectful questions help us understand different traditions.' },
            { prompt: 'What can an old monument help us learn about?', options: ['People and building skills from the past', 'Tomorrow’s weather exactly', 'The taste of every food', 'How to use a phone'], answer: 'People and building skills from the past', explain: 'Monuments can share clues about history, design and the people who built them.' },
            { prompt: 'Which is a respectful way to learn a greeting in another language?', options: ['Ask how to say it and practise politely', 'Shout it at strangers', 'Change the words to tease someone', 'Never listen'], answer: 'Ask how to say it and practise politely', explain: 'Learning a greeting politely shows interest and respect.' }
          ]
        },
        {
          id: 'nature', title: 'Nature detectives', short: 'Nature', icon: '🦋',
          summary: 'Notice patterns in the natural world and think about how living things depend on one another.',
          ideas: [['Observe', 'Look carefully and describe what you can actually see.'], ['Food chains', 'A simple food chain shows how energy passes from one living thing to another.'], ['Care', 'Healthy habitats need clean water, plants and safe places for wildlife.']],
          activity: 'Look out of a window for five minutes. Record two living things, one non-living thing and one way they may be connected.',
          questions: [
            { prompt: 'In grass → grasshopper → frog, what does the arrow show?', options: ['Food or energy moving to the next organism', 'The direction the wind must blow', 'Which animal is largest', 'The age of each organism'], answer: 'Food or energy moving to the next organism', explain: 'In a simple food chain, arrows show the direction energy passes.' },
            { prompt: 'Which is a living thing?', options: ['Butterfly', 'Pebble', 'Glass cup', 'Cloud'], answer: 'Butterfly', explain: 'A butterfly is a living animal.' },
            { prompt: 'What can help protect a local habitat?', options: ['Keep litter out of parks and streams', 'Leave plastic in a pond', 'Break every plant', 'Scare wildlife for fun'], answer: 'Keep litter out of parks and streams', explain: 'Keeping places clean helps plants and animals stay safe.' },
            { prompt: 'Which observation is a fact?', options: ['The leaf feels smooth', 'The leaf is the prettiest ever', 'The tree is definitely lonely', 'The cloud is angry'], answer: 'The leaf feels smooth', explain: 'A fact is something we can observe or check; the other choices are opinions or imagination.' },
            { prompt: 'Why do plants matter to many animals?', options: ['They provide food and shelter', 'They make every animal breathe underwater', 'They stop all rain', 'They turn rocks into toys'], answer: 'They provide food and shelter', explain: 'Plants can provide food, shade and shelter for many living things.' }
          ]
        },
        {
          id: 'inventions', title: 'Inventions and everyday discoveries', short: 'Inventions', icon: '💡',
          summary: 'Connect useful inventions to the problems they help people solve.',
          ideas: [['Observation', 'People notice a need or problem before trying an idea.'], ['Testing', 'A simple test helps us learn whether an idea works.'], ['Improvement', 'Inventors often change a design after learning from a first try.']],
          activity: 'Choose a small everyday problem, such as keeping pencils together. Sketch one solution and explain how you would test it.',
          questions: [
            { prompt: 'What is a useful first step when solving a design problem?', options: ['Understand the problem', 'Choose a random answer', 'Avoid looking at it', 'Copy without thinking'], answer: 'Understand the problem', explain: 'Knowing what needs to be solved helps us design a useful idea.' },
            { prompt: 'Why do inventors test a model?', options: ['To find out what works and what needs changing', 'To make it heavier every time', 'To avoid learning', 'To hide the design'], answer: 'To find out what works and what needs changing', explain: 'Testing gives evidence that can guide improvements.' },
            { prompt: 'Which invention helps people see far-away objects?', options: ['Telescope', 'Toaster', 'Spoon', 'Broom'], answer: 'Telescope', explain: 'A telescope helps us observe distant objects.' },
            { prompt: 'Which tool helps us measure temperature?', options: ['Thermometer', 'Compass', 'Microscope slide', 'Ruler'], answer: 'Thermometer', explain: 'A thermometer measures temperature.' },
            { prompt: 'What should you do after a first design does not work well?', options: ['Use what you learned to improve it', 'Give up on every idea', 'Hide the result', 'Blame the materials without checking'], answer: 'Use what you learned to improve it', explain: 'Testing, learning and making a better version are parts of designing.' }
          ]
        }
      ]
    },
    english: {
      name: 'English', bullet: 'E', icon: '📖',
      intro: 'Read, notice how sentences work, and practise expressing ideas clearly. The school’s English textbook will set the exact reading list and writing formats.',
      lessons: [
        {
          id: 'reading', title: 'Read for meaning', short: 'Reading', icon: '📚',
          summary: 'Use details in a short passage to find answers and make a sensible inference.',
          ideas: [['Read twice', 'First understand the whole idea; then look for details.'], ['Find evidence', 'Point to the words that helped you answer.'], ['Infer', 'Use clues in the text plus what you already know.']],
          activity: 'Read a page from a favourite story. Ask: who is it about, what changed, and which words helped you decide?',
          questions: [
            { prompt: 'Mira carried an umbrella because dark clouds filled the sky. What is the best inference?', options: ['She expected rain', 'She wanted to go swimming', 'It was midnight', 'She lost her shoes'], answer: 'She expected rain', explain: 'Dark clouds and an umbrella are clues that Mira expected rain.' },
            { prompt: 'Which answer is best supported by a passage?', options: ['One that uses a detail from the text', 'One that ignores the text', 'One that is the longest', 'One that guesses without a clue'], answer: 'One that uses a detail from the text', explain: 'A good comprehension answer points to evidence in the passage.' },
            { prompt: 'A character shares her lunch with a friend. Which word best describes her action?', options: ['Generous', 'Careless', 'Sleepy', 'Noisy'], answer: 'Generous', explain: 'Sharing food kindly is a generous action.' },
            { prompt: 'What should you do if a word is unfamiliar?', options: ['Use the sentence clues and reread it', 'Skip the whole page', 'Change every word', 'Stop reading forever'], answer: 'Use the sentence clues and reread it', explain: 'Context and rereading can help you work out a new word.' },
            { prompt: 'A passage says, “The path was slippery after the shower.” What does “shower” mean here?', options: ['A short spell of rain', 'A bathroom', 'A gift', 'A loud song'], answer: 'A short spell of rain', explain: 'The clue “slippery path” shows that shower means a short spell of rain.' }
          ]
        },
        {
          id: 'vocabulary', title: 'Word power', short: 'Words', icon: '🗝️',
          summary: 'Build stronger word choices with meanings, opposites and clues from nearby words.',
          ideas: [['Synonyms', 'Words such as “glad” and “happy” have similar meanings.'], ['Antonyms', 'Words such as “early” and “late” have opposite meanings.'], ['Context', 'Nearby words can help explain an unfamiliar word.']],
          activity: 'Pick a word from today’s reading. Say a similar word, an opposite if it has one, and a sentence that shows its meaning.',
          questions: [
            { prompt: 'Which word is closest in meaning to “enormous”?', options: ['Huge', 'Tiny', 'Quiet', 'Smooth'], answer: 'Huge', explain: 'Enormous and huge both mean very large.' },
            { prompt: 'What is the opposite of “careful”?', options: ['Careless', 'Gentle', 'Neat', 'Thoughtful'], answer: 'Careless', explain: 'Careless means not taking care, the opposite of careful.' },
            { prompt: 'In “The puppy was timid, so it hid behind its mother,” timid means…', options: ['Shy or nervous', 'Very hungry', 'Extremely tall', 'Full of energy'], answer: 'Shy or nervous', explain: 'Hiding behind its mother is a clue that timid means shy or nervous.' },
            { prompt: 'Which pair are synonyms?', options: ['Begin and start', 'Hot and cold', 'Up and down', 'Day and night'], answer: 'Begin and start', explain: 'Begin and start have similar meanings.' },
            { prompt: 'Which word best completes “The glass is ___, so I can see through it”?', options: ['Transparent', 'Rough', 'Heavy', 'Noisy'], answer: 'Transparent', explain: 'Transparent means light can pass through so things can be seen.' }
          ]
        },
        {
          id: 'grammar', title: 'Nouns, pronouns and describing words', short: 'Grammar', icon: '🔎',
          summary: 'Spot naming words, words that replace names, action words and adjectives.',
          ideas: [['Noun', 'Names a person, place, animal or thing.'], ['Pronoun', 'Takes the place of a noun: I, she, they, it.'], ['Verb and adjective', 'A verb tells an action or state; an adjective describes a noun.']],
          activity: 'Write one sentence about a pet or toy. Circle the noun, underline the verb and draw a box around an adjective.',
          questions: [
            { prompt: 'Which word is the noun in “The bird built a nest”?', options: ['Bird', 'Built', 'A', 'Quickly'], answer: 'Bird', explain: 'Bird names an animal, so it is a noun.' },
            { prompt: 'Which pronoun can replace “Ravi and I”?', options: ['We', 'She', 'It', 'He'], answer: 'We', explain: '“Ravi and I” can be replaced by the pronoun “we”.' },
            { prompt: 'Which word is the verb in “The children laughed loudly”?', options: ['Laughed', 'Children', 'The', 'Loudly'], answer: 'Laughed', explain: 'Laughed tells what the children did.' },
            { prompt: 'Which word is the adjective in “a bright star”?', options: ['Bright', 'A', 'Star', 'Is'], answer: 'Bright', explain: 'Bright describes the star.' },
            { prompt: 'Which sentence uses a pronoun?', options: ['They are reading.', 'Books are useful.', 'The red kite flew.', 'A dog barked.'], answer: 'They are reading.', explain: 'They is a pronoun that stands in for people or things.' }
          ]
        },
        {
          id: 'sentences', title: 'Build clear sentences', short: 'Sentences', icon: '🧱',
          summary: 'Put ideas in order and use capital letters and punctuation to help a reader.',
          ideas: [['A sentence', 'Shares a complete idea.'], ['Capital letters', 'Begin a sentence and name people and places.'], ['Punctuation', 'A full stop, question mark or exclamation mark shows how a sentence ends.']],
          activity: 'Write three lines about your day: one statement, one question and one sentence that shows excitement.',
          questions: [
            { prompt: 'Which sentence is punctuated correctly?', options: ['Where is my blue pencil?', 'where is my blue pencil.', 'Where is my blue pencil', 'where is my blue pencil?'], answer: 'Where is my blue pencil?', explain: 'A question begins with a capital letter and ends with a question mark.' },
            { prompt: 'Which word needs a capital letter in “we visited bengaluru”?', options: ['Bengaluru', 'visited', 'we', 'the'], answer: 'Bengaluru', explain: 'Names of particular places begin with capital letters.' },
            { prompt: 'Which mark ends a statement?', options: ['Full stop', 'Question mark', 'Comma only', 'Apostrophe'], answer: 'Full stop', explain: 'A statement usually ends with a full stop.' },
            { prompt: 'Put the words in a sensible order: “the / garden / watered / Anvitha”', options: ['Anvitha watered the garden.', 'Garden the Anvitha watered.', 'Watered Anvitha garden the.', 'The watered garden Anvitha.'], answer: 'Anvitha watered the garden.', explain: 'A clear sentence puts the subject before the action and what it acts on.' },
            { prompt: 'Which sentence shows excitement?', options: ['What a wonderful rainbow!', 'The rainbow is outside.', 'Is the rainbow outside?', 'A rainbow has colours'], answer: 'What a wonderful rainbow!', explain: 'An exclamation mark can show strong feeling or excitement.' }
          ]
        },
        {
          id: 'verbs', title: 'Verbs and time', short: 'Verbs', icon: '⏳',
          summary: 'Use verbs to show actions and whether they happen now, happened before or will happen later.',
          ideas: [['Present', '“I read” tells what happens now or regularly.'], ['Past', '“I read yesterday” tells what happened before.'], ['Future', '“I will read tomorrow” tells what is yet to happen.']],
          activity: 'Tell three things you did yesterday, do today and will do tomorrow. Listen for how the verb changes.',
          questions: [
            { prompt: 'Which sentence is in the past tense?', options: ['We visited the museum.', 'We visit the museum.', 'We will visit the museum.', 'We are visiting the museum tomorrow.'], answer: 'We visited the museum.', explain: 'Visited tells about an action that already happened.' },
            { prompt: 'Choose the verb that agrees: “The puppy ___ in the garden.”', options: ['plays', 'play', 'are play', 'playing yesterday'], answer: 'plays', explain: 'The singular subject puppy goes with plays.' },
            { prompt: 'Which sentence tells about the future?', options: ['I will call you later.', 'I called you yesterday.', 'I call you every day.', 'I am calling now.'], answer: 'I will call you later.', explain: 'Will call tells about an action that is yet to happen.' },
            { prompt: 'Choose the correct word: “The children ___ ready.”', options: ['are', 'is', 'was', 'be'], answer: 'are', explain: 'The plural subject children goes with are.' },
            { prompt: 'Which word is the verb in “Maya carried the basket”?', options: ['Carried', 'Maya', 'The', 'Basket'], answer: 'Carried', explain: 'Carried tells what Maya did.' }
          ]
        },
        {
          id: 'writing', title: 'Plan a short paragraph', short: 'Writing', icon: '✍️',
          summary: 'Group related ideas, use linking words and reread your writing to make it clear.',
          ideas: [['Plan', 'Choose a topic and list two or three details.'], ['Connect', 'Words such as first, next and finally show order.'], ['Check', 'Reread for capitals, full stops and words that may need fixing.']],
          activity: 'Write five sentences about a favourite place: name it, describe it, say what you do there and explain why you like it.',
          questions: [
            { prompt: 'Which is the best opening for a paragraph about a favourite place?', options: ['My favourite place is the park near my home.', 'Because and then.', 'Blue, quickly, under.', 'The last sentence is first.'], answer: 'My favourite place is the park near my home.', explain: 'A topic sentence tells the reader what the paragraph is about.' },
            { prompt: 'Which linking word shows what happens at the end?', options: ['Finally', 'Because', 'Under', 'Although'], answer: 'Finally', explain: 'Finally signals the last step or event in a sequence.' },
            { prompt: 'What should you do after writing a first draft?', options: ['Reread and check it', 'Hide it without reading', 'Remove every full stop', 'Change the topic each line'], answer: 'Reread and check it', explain: 'Rereading helps you find missing words, spelling slips and punctuation.' },
            { prompt: 'Which detail best supports “The garden is a peaceful place”?', options: ['Birds sing softly among the trees.', 'My shoes are in a box.', 'A train ticket costs money.', 'The clock has two hands.'], answer: 'Birds sing softly among the trees.', explain: 'This detail helps explain why the garden feels peaceful.' },
            { prompt: 'Which sentence uses a capital letter and a full stop correctly?', options: ['We planted a seed.', 'we planted a seed.', 'We planted a seed', 'we planted a seed'], answer: 'We planted a seed.', explain: 'A sentence begins with a capital and ends with a full stop.' }
          ]
        }
      ]
    },
    evs: {
      name: 'Social Studies / EVS', bullet: 'EV', icon: '🏘️',
      intro: 'Connect maps, communities, history and care for the environment to places Anvitha knows. Use this as broad Class 4 practice and follow the school book for its exact topics.',
      lessons: [
        {
          id: 'community', title: 'Families and communities', short: 'Community', icon: '🏘️',
          summary: 'See how people, services and shared spaces help a community work.',
          ideas: [['Community', 'People live, learn and work together in many different communities.'], ['Public services', 'Schools, clinics, libraries and fire services help people.'], ['Shared responsibility', 'People can care for shared spaces and help one another.']],
          activity: 'Draw a simple neighbourhood map. Add two helpful places and explain who uses them.',
          questions: [
            { prompt: 'Which place helps people borrow books?', options: ['Library', 'Bakery', 'Garage', 'Playground'], answer: 'Library', explain: 'A library lends books and provides a place to read and learn.' },
            { prompt: 'Who helps put out a dangerous fire?', options: ['Fire service', 'Librarian', 'Bus driver', 'Shopkeeper'], answer: 'Fire service', explain: 'Firefighters respond to fires and help keep people safe.' },
            { prompt: 'Which action cares for a shared park?', options: ['Put rubbish in a bin', 'Break a bench', 'Pull up every plant', 'Leave litter on the path'], answer: 'Put rubbish in a bin', explain: 'Using bins helps keep shared spaces clean for everyone.' },
            { prompt: 'Why do communities need different kinds of workers?', options: ['People provide different useful services', 'Everyone has the same job', 'Only one person can help', 'Jobs do not help anyone'], answer: 'People provide different useful services', explain: 'Communities rely on people with different skills and jobs.' },
            { prompt: 'Which is a kind way to help a new neighbour?', options: ['Welcome them and offer useful information', 'Hide all the signs', 'Make fun of their language', 'Block the path'], answer: 'Welcome them and offer useful information', explain: 'A friendly welcome can help someone feel included and find their way.' }
          ]
        },
        {
          id: 'maps', title: 'Maps and directions', short: 'Maps', icon: '🗺️',
          summary: 'Use a map key, compass directions and simple routes to understand places.',
          ideas: [['Direction', 'North, south, east and west help describe where places are.'], ['Map key', 'Symbols show features such as roads, rivers and buildings.'], ['Route', 'A route is a path from one place to another.']],
          activity: 'Draw a map of one room or your route to a nearby safe place. Add a title, key and north arrow.',
          questions: [
            { prompt: 'Which direction is opposite to north?', options: ['South', 'East', 'West', 'North-east'], answer: 'South', explain: 'South is opposite to north.' },
            { prompt: 'What does a map key explain?', options: ['The meaning of map symbols', 'The map’s price', 'How old the paper is', 'The weather next week'], answer: 'The meaning of map symbols', explain: 'A map key or legend explains the symbols used on the map.' },
            { prompt: 'What does a route show?', options: ['A way from one place to another', 'A list of foods', 'A type of cloud', 'A story character'], answer: 'A way from one place to another', explain: 'A route is a path between places.' },
            { prompt: 'Which tool points towards magnetic north?', options: ['Compass', 'Thermometer', 'Measuring cup', 'Calendar'], answer: 'Compass', explain: 'A magnetic compass needle points approximately north.' },
            { prompt: 'Why should a map have a title?', options: ['It tells what place or area the map shows', 'It measures rainfall', 'It changes the directions', 'It replaces every symbol'], answer: 'It tells what place or area the map shows', explain: 'A title tells the reader what the map is about.' }
          ]
        },
        {
          id: 'landforms', title: 'Land and water around us', short: 'Land & water', icon: '🏞️',
          summary: 'Recognise common landforms and water bodies and compare how people use them.',
          ideas: [['Landforms', 'Hills, plains, plateaus and mountains are different shapes of land.'], ['Water bodies', 'Rivers, lakes and seas are natural water features.'], ['People and place', 'Land and water can affect travel, homes and work.']],
          activity: 'Look at a map of Karnataka. Find a river or hill area and discuss how people, plants and animals might use it.',
          questions: [
            { prompt: 'Which is a large area of mostly flat land?', options: ['Plain', 'Island', 'Valley', 'Waterfall'], answer: 'Plain', explain: 'A plain is a broad area of fairly flat land.' },
            { prompt: 'What is land with water all around it called?', options: ['Island', 'Desert', 'Plateau', 'Plain'], answer: 'Island', explain: 'An island is an area of land surrounded by water.' },
            { prompt: 'Which water body usually flows along a channel?', options: ['River', 'Hill', 'Desert', 'Mountain'], answer: 'River', explain: 'A river is flowing water that travels through a channel.' },
            { prompt: 'What is a valley?', options: ['Low land between hills or mountains', 'A flat roof', 'A deep ocean animal', 'A kind of compass'], answer: 'Low land between hills or mountains', explain: 'A valley is low land between higher areas.' },
            { prompt: 'Why do many settlements grow near rivers?', options: ['Rivers can provide water and travel routes', 'Rivers make all land flat', 'Rivers stop people needing food', 'Rivers are always safe to drink without treatment'], answer: 'Rivers can provide water and travel routes', explain: 'Rivers have supported water use, farming and travel, though water must be made safe to drink.' }
          ]
        },
        {
          id: 'india', title: 'India and our state', short: 'India', icon: '🗺️',
          summary: 'Locate India and Karnataka and learn how states are organised and connected.',
          ideas: [['Country and state', 'India is a country made up of states and union territories.'], ['Karnataka', 'Karnataka is a state in southern India; Bengaluru is its capital.'], ['Local place', 'A state contains many towns, villages and cities with their own local features.']],
          activity: 'Label India, Karnataka and Bengaluru on a blank map. Add one other city or state Anvitha would like to visit.',
          questions: [
            { prompt: 'Karnataka is a…', options: ['State in India', 'Country in Europe', 'Continent', 'Ocean'], answer: 'State in India', explain: 'Karnataka is one of the states in India.' },
            { prompt: 'What is the capital of Karnataka?', options: ['Bengaluru', 'Bhopal', 'Lucknow', 'Dispur'], answer: 'Bengaluru', explain: 'Bengaluru is Karnataka’s capital city.' },
            { prompt: 'Which direction is Karnataka from Italy?', options: ['East', 'West', 'North-west', 'South-west'], answer: 'East', explain: 'India, including Karnataka, is east of Italy.' },
            { prompt: 'What can a political map show?', options: ['Countries, states and their boundaries', 'Only rainfall', 'Only animal tracks', 'The exact height of every tree'], answer: 'Countries, states and their boundaries', explain: 'Political maps show areas such as countries and state boundaries.' },
            { prompt: 'What is a useful way to compare two places?', options: ['Use a map and reliable information about each', 'Guess from their names', 'Assume they are identical', 'Compare only their colours'], answer: 'Use a map and reliable information about each', explain: 'Maps and reliable facts help us compare places fairly.' }
          ]
        },
        {
          id: 'heritage', title: 'The past and our heritage', short: 'Heritage', icon: '🏺',
          summary: 'Use objects, buildings, stories and timelines to learn how life changes over time.',
          ideas: [['Sources', 'Photographs, objects, buildings and stories can give clues about the past.'], ['Timeline', 'A timeline puts events in time order.'], ['Heritage', 'People care for important places and traditions so others can learn from them.']],
          activity: 'Ask an elder about one change in daily life since they were young. Draw a then-and-now picture or make a two-event timeline.',
          questions: [
            { prompt: 'Which could be a source of information about the past?', options: ['An old photograph', 'A random guess', 'A future plan', 'A blank page'], answer: 'An old photograph', explain: 'Photographs can show people, places and objects from an earlier time.' },
            { prompt: 'What does a timeline help us do?', options: ['Put events in time order', 'Measure a river’s depth', 'Find north', 'Sort food by taste'], answer: 'Put events in time order', explain: 'A timeline places events in the order they happened.' },
            { prompt: 'Why should a historic building be cared for?', options: ['It can teach people about the past', 'It changes the weather', 'It makes every road shorter', 'It replaces all homes'], answer: 'It can teach people about the past', explain: 'Historic buildings can hold clues about design, people and life in the past.' },
            { prompt: 'Which question helps compare life then and now?', options: ['How did people travel before cars were common?', 'What colour is my cup?', 'How many pencils are here?', 'What is today’s temperature?'], answer: 'How did people travel before cars were common?', explain: 'It asks how something changed over time.' },
            { prompt: 'An object kept from long ago can be called a…', options: ['Historical artefact', 'Weather forecast', 'Compass point', 'Food chain'], answer: 'Historical artefact', explain: 'An artefact is an object made or used by people in the past.' }
          ]
        },
        {
          id: 'environment', title: 'Resources and caring for our environment', short: 'Environment', icon: '♻️',
          summary: 'Notice natural resources and practise small ways to reduce waste and protect shared spaces.',
          ideas: [['Resources', 'Water, soil, air, plants and minerals are natural resources.'], ['Reduce and reuse', 'Using less and reusing safe items can reduce waste.'], ['Shared care', 'Small actions at home and school can help keep places clean.']],
          activity: 'Keep a one-day tally of paper or plastic packaging. Choose one safe change your family could try next week.',
          questions: [
            { prompt: 'Which is a natural resource?', options: ['Clean water', 'A plastic toy', 'A notebook cover', 'A glass marble'], answer: 'Clean water', explain: 'Water occurs in nature and is a resource people and other living things need.' },
            { prompt: 'What does “reuse” mean?', options: ['Use an item again when it is safe and suitable', 'Throw every item away immediately', 'Use more packaging', 'Waste clean water'], answer: 'Use an item again when it is safe and suitable', explain: 'Reusing an item gives it another use and can reduce waste.' },
            { prompt: 'Which action helps save electricity?', options: ['Switch off a light when leaving an empty room', 'Leave every light on all day', 'Open the fridge for fun', 'Keep unused devices running'], answer: 'Switch off a light when leaving an empty room', explain: 'Switching off unneeded lights saves electricity.' },
            { prompt: 'Why should litter not be left in a stream?', options: ['It can pollute water and harm living things', 'It makes the water cleaner', 'It feeds every fish safely', 'It turns the stream into a road'], answer: 'It can pollute water and harm living things', explain: 'Litter can pollute habitats and injure wildlife.' },
            { prompt: 'Which is a responsible way to use paper?', options: ['Use both sides when possible', 'Throw away clean pages', 'Tear up new books', 'Leave paper in the rain'], answer: 'Use both sides when possible', explain: 'Using both sides can reduce how much paper is needed.' }
          ]
        }
      ]
    }
  };

  /* extra ICSE Class 4 chapters, added after the first six of each line */
  const EXTRA4 = {
    science: [
      {
        id: 'matter', title: 'Matter: solids, liquids and gases', short: 'Matter', icon: '🧊',
        summary: 'Discover that everything around us is matter, and that matter can change from one state to another.',
        covers: 'Matter takes up space and has mass, the three states of matter (solid, liquid, gas) and their properties (shape and volume), particles in each state at a simple level, changes of state (melting, freezing, evaporation, condensation), effect of heating and cooling, soluble and insoluble substances.',
        tip: 'Use the kitchen as a lab: watch ice melt, water boil into steam and drops form on a cold glass, and name each change together.',
        ideas: [
          ['Three states', 'A solid keeps its shape (like a stone), a liquid takes the shape of its container (like milk), and a gas spreads out to fill any space (like air).'],
          ['Melting and freezing', 'Heating ice turns it into water (melting), and cooling water in the freezer turns it back into ice (freezing).'],
          ['Evaporation and condensation', 'Heating water turns it into water vapour (evaporation), and cooling the vapour turns it back into water drops (condensation).']
        ],
        activity: 'Put one ice cube in the sun and one in the shade and time how long each takes to melt; then take a cold glass of water from the fridge and look for drops forming on the outside.',
        questions: [
          { prompt: 'Which of these is a gas?', options: ['Stone', 'Milk', 'Oxygen', 'Wood'], answer: 'Oxygen', explain: 'Oxygen is a gas in the air that spreads out to fill any space.' },
          { prompt: 'What is the change from solid ice to liquid water called?', options: ['Freezing', 'Melting', 'Condensation', 'Boiling'], answer: 'Melting', explain: 'When a solid is heated and becomes a liquid, it melts.' },
          { prompt: 'Which state of matter has a fixed shape?', options: ['Solid', 'Liquid', 'Gas', 'All of them'], answer: 'Solid', explain: 'Solids keep their own shape; liquids and gases take the shape of their container.' },
          { prompt: 'Water drops form on the outside of a cold glass because water vapour in the air…', options: ['leaks through the glass', 'is poured by someone', 'turns into ice', 'condenses on the cold surface'], answer: 'condenses on the cold surface', explain: 'Water vapour cools down when it touches the cold glass and turns into tiny drops of water.' },
          { prompt: 'Which of these dissolves in water?', options: ['Sand', 'Stones', 'Sugar', 'Sawdust'], answer: 'Sugar', explain: 'Sugar mixes completely into water and seems to disappear, so it is soluble.' }
        ]
      },
      {
        id: 'teeth', title: 'Teeth and digestion', short: 'Teeth', icon: '🦷',
        summary: 'Learn about your teeth, how to care for them, and the journey food takes through the body.',
        covers: 'Milk teeth (20) and permanent teeth (32), four kinds of teeth (incisors, canines, premolars, molars) and their work, parts of a tooth (crown, root, enamel) at a simple level, tooth decay and dental care, digestion and the digestive organs (mouth, food pipe, stomach, small intestine, large intestine), saliva and chewing food well.',
        tip: 'Brush together for two minutes every morning and night, and use a mirror to help her find her incisors, canines and molars.',
        ideas: [
          ['Two sets of teeth', 'Children have 20 milk teeth that start falling out at about six years of age, and adults have 32 permanent teeth.'],
          ['Four kinds of teeth', 'Incisors cut, canines tear, and premolars and molars grind and crush food.'],
          ['The food journey', 'Food is chewed in the mouth, goes down the food pipe to the stomach, is digested in the stomach and small intestine, and waste leaves through the large intestine.']
        ],
        activity: 'Chew a small piece of plain roti for a minute before swallowing and notice it starting to taste a little sweet — saliva is already beginning to digest it.',
        questions: [
          { prompt: 'How many milk teeth does a child have?', options: ['32', '20', '28', '10'], answer: '20', explain: 'Children have 20 milk teeth, which are later replaced by permanent teeth.' },
          { prompt: 'Which teeth do we use to cut food, like biting into an apple?', options: ['Molars', 'Canines', 'Incisors', 'Premolars'], answer: 'Incisors', explain: 'Incisors are the flat, sharp front teeth used for cutting.' },
          { prompt: 'Which of these causes tooth decay?', options: ['Drinking water', 'Eating carrots', 'Brushing twice a day', 'Eating many sweets and not brushing'], answer: 'Eating many sweets and not brushing', explain: 'Germs feed on sugar left on teeth and make acids that make holes in them.' },
          { prompt: 'Which tube carries food from the mouth to the stomach?', options: ['Food pipe', 'Windpipe', 'Blood vessel', 'Nose'], answer: 'Food pipe', explain: 'The food pipe pushes swallowed food down to the stomach; the windpipe carries air.' },
          { prompt: 'How many permanent teeth does an adult usually have?', options: ['20', '24', '32', '40'], answer: '32', explain: 'A full set of adult teeth has 32 permanent teeth, including wisdom teeth.' }
        ]
      }
    ],
    gk: [
      {
        id: 'space', title: 'Our solar system and space', short: 'Space', icon: '🚀',
        summary: 'Travel through the solar system and learn how India explores space with ISRO.',
        covers: 'The Sun as a star, the eight planets in order, Earth’s Moon, ISRO (Indian Space Research Organisation, headquartered in Bengaluru), Chandrayaan-3 landing near the Moon’s south pole in 2023, Rakesh Sharma as the first Indian in space (1984)',
        tip: 'Use fruits of different sizes to build a model solar system on the floor. Share the memory trick “My Very Easy Method Just Speeds Up Naming” to remember the planets in order.',
        ideas: [
          ['The Sun and planets', 'The Sun is a star, and eight planets go around it: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.'],
          ['Our Moon', 'The Moon goes around the Earth and shines by reflecting sunlight; it has no light of its own.'],
          ['India in space', 'ISRO, based in Bengaluru, landed Chandrayaan-3 near the Moon’s south pole on 23 August 2023, and Rakesh Sharma became the first Indian in space in 1984.']
        ],
        activity: 'Look at the Moon every night for a week and draw its shape each time to see how it seems to change.',
        questions: [
          { prompt: 'What is the Sun?', options: ['a planet', 'a star', 'a moon', 'a comet'], answer: 'a star', explain: 'The Sun is a star, a huge ball of hot, glowing gas.' },
          { prompt: 'How many planets are there in our solar system?', options: ['seven', 'nine', 'eight', 'ten'], answer: 'eight', explain: 'There are eight planets, from Mercury to Neptune.' },
          { prompt: 'Which is the largest planet in our solar system?', options: ['Jupiter', 'Earth', 'Mars', 'Mercury'], answer: 'Jupiter', explain: 'Jupiter is the biggest planet in our solar system.' },
          { prompt: 'Who was the first Indian to travel into space?', options: ['Kalpana Chawla', 'Sunita Williams', 'Vikram Sarabhai', 'Rakesh Sharma'], answer: 'Rakesh Sharma', explain: 'Rakesh Sharma went to space in 1984, the first Indian to do so.' },
          { prompt: 'In 2023, India’s Chandrayaan-3 landed near which part of the Moon?', options: ['its north pole', 'its south pole', 'its equator', 'its far side'], answer: 'its south pole', explain: 'Chandrayaan-3 made India the first country to land near the Moon’s south pole.' }
        ]
      },
      {
        id: 'famous', title: 'Famous Indians and their achievements', short: 'Famous', icon: '🏅',
        summary: 'Meet great Indians whose discoveries, ideas and courage changed the world.',
        covers: 'C. V. Raman and the Raman Effect (Nobel Prize in Physics, 1930; National Science Day, 28 February), A. P. J. Abdul Kalam (“Missile Man of India”, 11th President), Sir M. Visvesvaraya (engineer from Karnataka, Engineer’s Day on 15 September), Kalpana Chawla (first woman of Indian origin in space), Mahatma Gandhi (truth, non-violence and the freedom struggle; Gandhi Jayanti on 2 October)',
        tip: 'Pick one person a day, read a short story about their childhood, and ask what quality helped them succeed. Link them to special days like Engineer’s Day (15 September) and National Science Day (28 February).',
        ideas: [
          ['Scientists', 'C. V. Raman won the Nobel Prize in Physics in 1930 for discovering how light scatters (the Raman Effect), and Dr A. P. J. Abdul Kalam helped build India’s rockets and missiles before becoming President.'],
          ['A great engineer from Karnataka', 'Sir M. Visvesvaraya built dams and planned cities, including the Krishna Raja Sagara dam near Mysuru, and India celebrates Engineer’s Day on his birthday, 15 September.'],
          ['Courage and peace', 'Kalpana Chawla flew to space as an astronaut, and Mahatma Gandhi led India’s freedom struggle using truth and non-violence.']
        ],
        activity: 'Make a “Hall of Fame” wall: draw each person, write one achievement under the picture and add the special day linked to them.',
        questions: [
          { prompt: 'Which Indian scientist won the Nobel Prize in Physics in 1930?', options: ['A. P. J. Abdul Kalam', 'Homi Bhabha', 'C. V. Raman', 'Vikram Sarabhai'], answer: 'C. V. Raman', explain: 'C. V. Raman won the 1930 Nobel Prize in Physics for the Raman Effect.' },
          { prompt: 'Engineer’s Day in India is celebrated on 15 September, the birthday of which great engineer?', options: ['Sir M. Visvesvaraya', 'C. V. Raman', 'Satish Dhawan', 'Jagadish Chandra Bose'], answer: 'Sir M. Visvesvaraya', explain: 'Engineer’s Day honours Sir M. Visvesvaraya, the engineer from Karnataka, on his birthday.' },
          { prompt: 'Who is known as the “Missile Man of India” and later became President?', options: ['Jawaharlal Nehru', 'Rajendra Prasad', 'Mahatma Gandhi', 'A. P. J. Abdul Kalam'], answer: 'A. P. J. Abdul Kalam', explain: 'Dr A. P. J. Abdul Kalam worked on India’s missiles and became India’s 11th President.' },
          { prompt: 'Mahatma Gandhi led India’s freedom struggle using…', options: ['weapons and war', 'truth and non-violence', 'magic tricks', 'sports and games'], answer: 'truth and non-violence', explain: 'Gandhiji believed in truth and non-violence (ahimsa).' },
          { prompt: 'Kalpana Chawla is famous for being…', options: ['a famous cricket player', 'the writer of our national anthem', 'the first woman of Indian origin to go to space', 'the first woman Prime Minister of India'], answer: 'the first woman of Indian origin to go to space', explain: 'Kalpana Chawla flew into space in 1997 as an astronaut.' }
        ]
      }
    ],
    english: [
      {
        id: 'articles', title: 'Articles and prepositions', short: 'Articles', icon: '📍',
        summary: 'Use a, an and the correctly, and small words like in, on, under and at to show place and time.',
        covers: 'Indefinite articles a and an (consonant and vowel sounds), definite article the, prepositions of place (in, on, under, behind, between, next to), prepositions of time (at, on, in), using articles and prepositions in sentences',
        tip: 'Hide a toy and describe where it is using prepositions; then let her hide it and tell you. For a and an, say the word aloud: if it starts with a vowel sound, use “an”.',
        ideas: [
          ['A or an', 'Use “a” before a consonant sound (a bus, a uniform) and “an” before a vowel sound (an apple, an hour).'],
          ['The', 'Use “the” for something particular or already known: “I saw a dog. The dog was wagging its tail.”'],
          ['Place and time', 'Prepositions show where or when: the book is on the table; we meet at 5 o’clock, on Monday, in April.']
        ],
        activity: 'Draw your bedroom and write five sentences about it using prepositions, such as “My bag is under the bed.”',
        questions: [
          { prompt: 'Which phrase uses the correct article?', options: ['a orange', 'an orange', 'an banana', 'a apple'], answer: 'an orange', explain: '“Orange” begins with a vowel sound, so it takes “an”.' },
          { prompt: '“We go to school ___ Monday.” Choose the correct preposition.', options: ['in', 'at', 'on', 'under'], answer: 'on', explain: 'We use “on” with days of the week.' },
          { prompt: '“There is ___ hour left before the show.” Which word fits?', options: ['an', 'a', 'two', 'many'], answer: 'an', explain: 'The h in “hour” is silent, so it starts with a vowel sound and takes “an”.' },
          { prompt: '“My birthday is ___ June.” Choose the correct preposition.', options: ['on', 'at', 'by', 'in'], answer: 'in', explain: 'We use “in” with months, such as in June.' },
          { prompt: '“Rahul sits ___ Priya and Sam, with one friend on each side.” Choose the correct preposition.', options: ['under', 'between', 'above', 'inside'], answer: 'between', explain: '“Between” means in the middle of two people or things.' }
        ]
      },
      {
        id: 'joining', title: 'Adverbs and joining words', short: 'Joining', icon: '🔗',
        summary: 'Tell how actions happen with adverbs, and join ideas with and, but, or, because and so.',
        covers: 'Adverbs of manner, time and place (slowly, today, here), forming adverbs with -ly, conjunctions and, but, or, because, so, joining two short sentences into one',
        tip: 'Act out verbs in different ways (walk slowly, quickly, sadly) and name the adverb. Then give her two short sentences and ask her to join them with the best joining word.',
        ideas: [
          ['Adverbs tell how, when, where', 'An adverb tells more about a verb: she sang sweetly (how), we left early (when), the dog sat outside (where).'],
          ['Adding -ly', 'Many adverbs are made by adding -ly to an adjective: quick → quickly, soft → softly.'],
          ['Joining words', '“And” adds, “but” shows a difference, “or” gives a choice, “because” gives a reason, and “so” shows a result.']
        ],
        activity: 'Write short sentences on paper strips, then pick a conjunction card (and, but, or, because, so) and join two strips into one sentence.',
        questions: [
          { prompt: 'Find the adverb: “The tortoise walked slowly.”', options: ['tortoise', 'walked', 'slowly', 'The'], answer: 'slowly', explain: '“Slowly” tells us how the tortoise walked.' },
          { prompt: '“I was hungry, ___ I ate a banana.” Choose the best joining word.', options: ['so', 'but', 'or', 'because'], answer: 'so', explain: 'Eating a banana is the result of being hungry, so we use “so”.' },
          { prompt: '“Would you like tea ___ coffee?” Choose the best joining word.', options: ['because', 'so', 'but', 'or'], answer: 'or', explain: '“Or” is used when there is a choice.' },
          { prompt: '“We stayed indoors ___ it was raining.” Choose the best joining word.', options: ['but', 'because', 'or', 'so'], answer: 'because', explain: 'The rain is the reason we stayed in, so we use “because”.' },
          { prompt: 'Which word is an adverb that tells us when?', options: ['happy', 'table', 'yesterday', 'under'], answer: 'yesterday', explain: '“Yesterday” tells when something happened.' }
        ]
      }
    ],
    evs: [
      {
        id: 'regions', title: 'Physical divisions of India', short: 'Regions', icon: '🏔️',
        summary: 'Travel across India’s mountains, plains, desert, plateau, coasts and islands.',
        covers: 'The six physical divisions of India: the Himalayas (Northern Mountains), the Northern Plains, the Thar (Great Indian) Desert, the Deccan (Southern) Plateau, the Coastal Plains (Western and Eastern) and the Islands (Andaman and Nicobar, Lakshadweep); main features, rivers, climate and life of people in each; Karnataka on the Deccan Plateau with a coastline on the Arabian Sea.',
        tip: 'Trace each region on a physical map of India with her finger, then find Karnataka on the plateau and its coast near Mangaluru.',
        ideas: [
          ['Mountains and plains', 'The Himalayas in the north are the highest mountain range in the world, and rivers from them, like the Ganga, make the flat, fertile Northern Plains.'],
          ['Desert and plateau', 'The Thar Desert in Rajasthan is hot, dry and sandy, while the Deccan Plateau is high, mostly flat land in the south where Bengaluru stands.'],
          ['Coasts and islands', 'Narrow coastal plains run along the Arabian Sea and the Bay of Bengal; the Andaman and Nicobar Islands lie in the Bay of Bengal and Lakshadweep in the Arabian Sea.']
        ],
        activity: 'Make a clay or salt-dough relief map of India showing high mountains in the north, flat plains, a sandy desert, the raised plateau and blue seas around the coast.',
        questions: [
          { prompt: 'Which is the highest mountain range in the world, found in the north of India?', options: ['Western Ghats', 'Nilgiris', 'Vindhyas', 'Himalayas'], answer: 'Himalayas', explain: 'The Himalayas have the highest peaks on Earth, including Mount Everest.' },
          { prompt: 'In which state is most of the Thar Desert?', options: ['Kerala', 'Karnataka', 'Rajasthan', 'Assam'], answer: 'Rajasthan', explain: 'The Thar Desert covers a large part of western Rajasthan.' },
          { prompt: 'Bengaluru stands on which physical division of India?', options: ['Deccan Plateau', 'Northern Plains', 'Thar Desert', 'Himalayas'], answer: 'Deccan Plateau', explain: 'Bengaluru is on the high Deccan Plateau, which is why its weather is pleasant for most of the year.' },
          { prompt: 'Which group of Indian islands lies in the Arabian Sea?', options: ['Andaman Islands', 'Nicobar Islands', 'Lakshadweep Islands', 'The Himalayas'], answer: 'Lakshadweep Islands', explain: 'Lakshadweep is off the west coast in the Arabian Sea; the Andaman and Nicobar Islands are in the Bay of Bengal.' },
          { prompt: 'The flat, fertile land made by rivers like the Ganga is called the…', options: ['Thar Desert', 'Northern Plains', 'Deccan Plateau', 'Island Region'], answer: 'Northern Plains', explain: 'Rivers from the Himalayas bring rich soil that forms the Northern Plains, great for farming.' }
        ]
      },
      {
        id: 'government', title: 'Local self-government', short: 'Local govt', icon: '🏛️',
        summary: 'Find out who looks after our villages and cities, and how we can help them.',
        covers: 'Meaning of local self-government, rural bodies (gram sabha, gram panchayat led by a sarpanch or president, taluk panchayat, zilla panchayat), urban bodies (municipal council and municipal corporation with a mayor and councillors/corporators), Bengaluru’s city corporation (long known as BBMP, now being reorganised under the Greater Bengaluru Authority), elections every five years, functions (roads, drains, streetlights, cleanliness, schools, health centres, birth and death records), taxes, duties of citizens.',
        tip: 'Point out the work of the local government on your street — garbage trucks, streetlights, park gates — and talk about who pays for it.',
        ideas: [
          ['Villages', 'In a village, people elect a gram panchayat, led by a sarpanch or president, to look after wells, roads, streetlights and cleanliness.'],
          ['Cities', 'Big cities like Bengaluru have a municipal corporation, with elected councillors and a mayor, to run roads, drains, parks, streetlights and garbage collection.'],
          ['Our duties', 'We help by paying taxes, not littering, saving water and electricity, and taking care of public property.']
        ],
        activity: 'Take a short walk and make a “neighbourhood report card”: note things that work well and things to improve, then decide who should fix each one.',
        questions: [
          { prompt: 'The local government of a village is called the…', options: ['Gram panchayat', 'Parliament', 'Supreme Court', 'Railway board'], answer: 'Gram panchayat', explain: 'The gram panchayat is elected by the villagers to look after their village.' },
          { prompt: 'Who is the head of a municipal corporation?', options: ['Prime Minister', 'Sarpanch', 'Mayor', 'Principal'], answer: 'Mayor', explain: 'A mayor heads a city’s municipal corporation; a sarpanch heads a village panchayat.' },
          { prompt: 'How often are members of a panchayat elected?', options: ['Every year', 'Every five years', 'Every month', 'Every fifty years'], answer: 'Every five years', explain: 'Panchayat and municipal elections are held once every five years.' },
          { prompt: 'Which of these helps a city corporation get money for its work?', options: ['Selling toys', 'Running the post office', 'Holding festivals', 'Taxes paid by citizens'], answer: 'Taxes paid by citizens', explain: 'People pay taxes, such as property tax, which help pay for roads, parks and streetlights.' },
          { prompt: 'Which is a duty of every good citizen?', options: ['Breaking park benches', 'Throwing garbage only in dustbins', 'Wasting water', 'Writing on public walls'], answer: 'Throwing garbage only in dustbins', explain: 'Keeping public places clean helps the whole community stay healthy.' }
        ]
      }
    ]
  };
  Object.keys(EXTRA4).forEach(k => SUBJECTS[k].lessons.push(...EXTRA4[k]));

  const keys = Object.keys(SUBJECTS);
  const stationKey = (subject, id) => `${subject}-${id}`;
  const C3 = A.subjects3 || {};
  /* Class 3 lessons live in subjects3.js (ids start with c3-); Class 4 lessons are above */
  const lessonsOf = (subject, g) => (g === 3 && C3[subject] ? C3[subject].lessons : SUBJECTS[subject].lessons);
  const gradeOfLesson = id => (String(id).startsWith('c3-') ? 3 : 4);
  const findLesson = (subject, id) => [...lessonsOf(subject, 3), ...lessonsOf(subject, 4)].find(item => item.id === id);
  const introOf = (subject, g) => (g === 3 && C3[subject] ? C3[subject].intro : SUBJECTS[subject].intro);
  const stations = (subject, g) => lessonsOf(subject, g || A.grade(subject)).map(lesson => ({
    key: stationKey(subject, lesson.id),
    id: lesson.id,
    title: lesson.title,
    short: lesson.short,
    icon: lesson.icon,
    href: `#/${subject}/${lesson.id}`,
    quiz: `#/${subject}/quiz/${lesson.id}`,
    lesson
  }));
  const percent = st => Math.round(st.filter(s => A.status(s.key) === 'done').length / st.length * 100);
  const badge = key => A.stopBadge(key);
  const subjectCard = (subject, link) => {
    const data = SUBJECTS[subject], st = stations(subject);
    const next = st.find(s => A.status(s.key) !== 'done') || st[st.length - 1];
    return h('article', { class: `board ${subject}` },
      h('header', {}, h('span', { class: 'linebullet sm', 'aria-hidden': 'true' }, data.bullet), h('b', {}, `${data.name} · Class ${A.grade(subject)}`), h('small', {}, `${st.filter(s => A.status(s.key) === 'done').length} of ${st.length} lit`)),
      h('div', { class: 'meter' }, h('i', { style: `width:${percent(st)}%` })),
      h('p', { class: 'nextname' }, h('small', {}, 'Next stop'), h('strong', {}, next.title)),
      h('div', { class: 'row' }, h('a', { class: 'btn sm', href: next.href }, 'Learn'), h('a', { class: 'btn alt sm', href: next.quiz }, 'Quiz ▶'), h('a', { class: 'link', href: link || `#/${subject}` }, 'Whole line →')));
  };

  const LOCAL = { science: 'ವಿಜ್ಞಾನ · विज्ञान', gk: 'ಸಾಮಾನ್ಯ ಜ್ಞಾನ · सामान्य ज्ञान', english: 'ಇಂಗ್ಲಿಷ್ · अंग्रेज़ी', evs: 'ಪರಿಸರ · पर्यावरण' };
  const hub = (root, subject) => {
    const data = SUBJECTS[subject], g = A.grade(subject), st = stations(subject), ids = st.map(s => s.key);
    const next = st.find(s => A.status(s.key) !== 'done') || st[st.length - 1];
    root.append(
      A.lineHead(subject, data.bullet, `${data.name} line`, LOCAL[subject], introOf(subject, g), ids),
      A.gradeSwitch(subject, g === 4
        ? 'Class 4 matches her Bengaluru class from June 2027. The Class 3 stations stay lit for revision.'
        : 'Class 3 builds the base before April. Switch to Class 4 once most of these stations are lit.'),
      h('div', { class: 'split' },
        h('ol', { class: 'strip' }, st.map(s => h('li', { class: 'stop ' + A.status(s.key) + (s === next ? ' here' : '') },
          h('a', { href: s.href },
            h('span', { class: 'dot', 'aria-hidden': 'true' }),
            h('span', { class: 'sname' }, h('b', {}, `${s.icon} ${s.title}`), h('small', {}, s.lesson.summary)),
            s === next ? h('span', { class: 'herechip' }, 'You are here') : null,
            badge(s.key))))),
        h('aside', { class: 'side' },
          h('div', { class: 'panel nextcard' }, h('small', {}, 'Next stop'), h('h2', {}, `${next.icon} ${next.title}`), h('p', {}, next.lesson.summary),
            h('div', { class: 'row' }, h('a', { class: 'btn', href: next.href },             'Learn →'), h('a', { class: 'btn alt', href: next.quiz }, 'Quiz'))),
                      h('div', { class: 'panel' }, h('h3', {}, '🧭 How a station works'),
            h('p', { class: 'sub' }, 'Read the short lesson together, try the activity, then ride the five-question quiz. Four right out of five lights the station.')),
          h('div', { class: 'panel' }, h('h3', {}, '🎯 All quizzes'),
            h('div', { class: 'pagelinks' }, st.map(s => h('a', { href: s.quiz }, `${s.icon} ${s.short || s.title}`)))),
          h('p', { class: 'note' }, subject === 'gk'
            ? 'GK is a flexible set of age-appropriate themes, not a fixed ICSE syllabus.             Use the school’s own book or current class topics when available.'
                        : `Stations follow ICSE (CISCE) Class ${g} themes for ${data.name}. The Bengaluru school’s own textbook and teacher decide the exact order.`))));
  };

  const lessonPage = (root, subject, lesson) => {
    const data = SUBJECTS[subject], lg = gradeOfLesson(lesson.id), st = stations(subject, lg), ix = st.findIndex(s => s.id === lesson.id);
    const prev = st[ix - 1], next = st[ix + 1], key = stationKey(subject, lesson.id);
    root.append(
      h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' }, h('a', { href: `#/${subject}` }, `${data.name} line`), h('span', {}, '›'), h('span', { class: 'gtag' }, `Class ${lg}`), h('span', {}, lesson.title)),
      h('header', { class: 'stationhead' },
        h('span', { class: 'sicon', 'aria-hidden': 'true' }, lesson.icon),
        h('div', {}, h('h1', {}, lesson.title), h('p', { class: 'sub' }, lesson.summary)),
        badge(key)),
      h('div', { class: 'split station' },
        h('div', { class: 'learn' }, (A.learnJourney && A.learnJourney(subject, lesson)) || [
          h('section', { class: 'panel subject-ideas' },
            h('h2', {}, 'Let’s learn'),
            h('div', { class: 'idea-list' }, lesson.ideas.map(([title, text]) => h('article', {}, h('h3', {}, title), h('p', {}, text))))),
          h('section', { class: 'panel subject-activity' },
            h('h2', {}, 'Try it together'),
            h('p', {}, lesson.activity))]),
        h('aside', { class: 'side' },
          h('div', { class: 'panel practice' }, h('h3', {}, '🎯 Ride the quiz'), h('p', { class: 'sub' }, 'Five questions. Get at least four right to light this station.'),
            h('a', { class: 'btn big', href: `#/${subject}/quiz/${lesson.id}` },             'Start ▶'), A.resetBtn(key, lesson.title)),
          h('div', { class: 'panel hops' },
                        prev ? h('a', { href: prev.href }, h('small', {}, '← Previous'), h('b', {}, prev.title)) : h('span'),
            next ? h('a', { href: next.href }, h('small', {}, 'Next →'), h('b', {}, next.title)) : h('a', { href: `#/${subject}` }, h('small', {}, 'Line complete'), h('b', {}, 'Back to the line'))))));
  };

  keys.forEach(subject => {
    A.routes[subject] = (root, parts) => {
      const data = SUBJECTS[subject];
      document.body.dataset.line = subject;
      if (parts[0] === 'quiz') {
        const lesson = findLesson(subject, parts[1]) || lessonsOf(subject, A.grade(subject))[0];
        A.runQuiz(root, {
          title: `${lesson.icon} ${data.name} · ${lesson.title}`,
          key: stationKey(subject, lesson.id),
          count: lesson.questions.length,
          gen: () => pick(lesson.questions),
          onExit: () => { location.hash = `#/${subject}/${lesson.id}`; }
        });
        return;
      }
      const lesson = findLesson(subject, parts[0]);
      if (parts[0] === 'sprint' && A.subjectGames) A.subjectGames.sprint(root, subject, data.name);
      else if (lesson) lessonPage(root, subject, lesson);
      else hub(root, subject);
    };
  });

  /* daily tickets only ask about stations she has reached on her class: visited ones plus the next stop (two lessons minimum) */
  const reached = subject => {
    const st = stations(subject), next = st.findIndex(s => A.status(s.key) === 'new');
    return st.slice(0, Math.max(2, next < 0 ? st.length : next + 1));
  };
  A.subjectDailyGen = subject => { const pool = reached(subject).flatMap(s => s.lesson.questions); return () => pick(pool); };
  A.subjectQuestions = subject => stations(subject).flatMap(s => s.lesson.questions);

  A.subjects4 = SUBJECTS;
  A.subjectKeys4 = keys;
  A.subjectStations4 = stations;
  A.subjectCard4 = subjectCard;
})();
