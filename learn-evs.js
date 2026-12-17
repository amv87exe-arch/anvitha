'use strict';
/* Learning journeys for the EVS line: each lesson id maps to its steps (see learn.js for the player). */
(A.learn = A.learn || {}).evs = {
  'c3-family': [
    { type: 'explain', title: 'Kinds of families', art: '👨‍👩‍👧🏠',
      text: 'A <b>family</b> is a group of people who love, respect and help each other. A <b>small family</b> (also called a nuclear family) has parents and their children. A <b>joint family</b> also has grandparents, uncles, aunts and cousins, all living together in one home.',
      example: 'Look: in every family, everyone shares the work — even children can lay the table for meals, water the plants or fold clothes.' },
    { type: 'sort', title: 'Small or joint?', prompt: 'Each family lives together in one home. Is it a small family or a joint family?',
      groups: ['Small family', 'Joint family'],
      items: [
        { text: 'Mum, Dad and one child', art: '👪', group: 'Small family' },
        { text: 'Grandparents, parents and cousins', art: '👵', group: 'Joint family' },
        { text: 'Parents and two children', group: 'Small family' },
        { text: 'Two brothers, their wives and children', group: 'Joint family' },
        { text: 'A mother and her daughter', group: 'Small family' },
        { text: 'Ajji, Ajja, uncles, aunts and children', group: 'Joint family' }
      ] },
    { type: 'explain', title: 'Who is who?', art: '👵👴🧒',
      text: 'Your mother’s mother and your father’s mother are both your <b>grandmother</b>. Your parents’ brothers are your <b>uncles</b> and their sisters are your <b>aunts</b>. The children of your uncles and aunts are your <b>cousins</b>.',
      example: 'Look: in Kannada, many children call their grandmother Ajji and their grandfather Ajja.',
      fact: 'In Hindi, your mother’s mother is Nani and your father’s mother is Dadi — two different words for grandmother!' },
    { type: 'match', title: 'Match the relatives', prompt: 'Match each person to what you call them.',
      pairs: [
        ['Mother’s mother', 'Grandmother'],
        ['Father’s father', 'Grandfather'],
        ['Father’s brother', 'Uncle'],
        ['Mother’s sister', 'Aunt'],
        ['Uncle’s or aunt’s child', 'Cousin']
      ] },
    { type: 'explain', title: 'Our family tree', art: '🌳👪',
      text: 'A <b>family tree</b> is a chart that shows how the members of a family are related. Grandparents go at the <b>top</b>, their children (parents, uncles and aunts) in the <b>middle</b>, and the grandchildren at the <b>bottom</b>. Lines join parents to their children, like the branches of a tree.',
      example: 'Look: Ajji and Ajja at the top → Appa and his sister in the middle → Anvitha and her cousin at the bottom.' },
    { type: 'order', title: 'Top to bottom', prompt: 'Put the rows of a family tree in order, from the top to the bottom.',
      items: ['Grandparents', 'Parents, uncles and aunts', 'Children and cousins'] },
    { type: 'truefalse', title: 'Family check', items: [
      { text: 'A family tree shows how family members are related.', answer: true, why: 'It is a chart of the family, from grandparents down to children.' },
      { text: 'Your uncle’s child is your sister.', answer: false, why: 'Your uncle’s or aunt’s child is your cousin.' },
      { text: 'Only grown-ups should do work at home.', answer: false, why: 'Everyone can help, like laying the table or watering plants.' },
      { text: 'Grandparents go at the bottom of a family tree.', answer: false, why: 'Grandparents go at the top; the youngest children go at the bottom.' },
      { text: 'Laying the table for meals is a good way to help your family.', answer: true, why: 'Sharing small jobs makes work lighter for everyone.' }
    ] }
  ],
  'c3-neighbourhood': [
    { type: 'explain', title: 'My neighbourhood', art: '🏘️🏫🌳',
      text: 'The area around our home is our <b>neighbourhood</b>. It has houses, shops, a park, a school, a hospital, a market, a bank, a post office, a police station and places of worship. The people who live near us are our <b>neighbours</b>.',
      example: 'Look: when the vegetables at home are finished, you walk to the market to buy fresh tomatoes and beans.' },
    { type: 'fill', title: 'Where would you go?', prompt: 'Choose the right place.',
      items: [
        { text: 'To buy fresh vegetables, we go to the ___.', options: ['market', 'bank', 'police station'], answer: 'market' },
        { text: 'When we are ill, a doctor helps us at the ___.', options: ['hospital', 'post office', 'park'], answer: 'hospital' },
        { text: 'We buy stamps and post letters at the ___.', options: ['post office', 'market', 'school'], answer: 'post office' },
        { text: 'We keep our money safe in a ___.', options: ['bank', 'park', 'hospital'], answer: 'bank' },
        { text: 'Children play on the swings in the ___.', options: ['park', 'bank', 'post office'], answer: 'park' }
      ] },
    { type: 'explain', title: 'Community helpers', art: '👩‍⚕️👮🚒',
      text: '<b>Community helpers</b> do work that helps everyone. A <b>firefighter</b> puts out fires with a hose, a <b>plumber</b> fixes leaking taps and pipes with a wrench, and a <b>postman</b> brings letters and parcels. Doctors, nurses, police officers, farmers, electricians, carpenters and sanitation workers help us too.',
      fact: 'In India you can dial 112 for help in any emergency — police, fire or ambulance.' },
    { type: 'match', title: 'Who does what?', prompt: 'Match each helper to the job they do.',
      pairs: [
        ['Firefighter', 'Puts out fires'],
        ['Plumber', 'Fixes leaking taps and pipes'],
        ['Postman', 'Brings letters and parcels to our homes'],
        ['Sanitation worker', 'Collects garbage and keeps streets clean'],
        ['Carpenter', 'Makes and mends wooden doors and tables']
      ] },
    { type: 'explain', title: 'Good neighbours', art: '🤝😊🏡',
      text: 'Good neighbours <b>greet</b> each other with a smile and <b>help</b> when someone is ill or needs something. They keep the street clean, keep noise low at night and share sweets on festival days. We should also <b>thank</b> the helpers we meet every day.',
      example: 'Look: when the family next door goes on holiday, a good neighbour can water their plants.' },
    { type: 'truefalse', title: 'Happy neighbourhood', items: [
      { text: 'Greeting neighbours and helping them makes a happy neighbourhood.', answer: true, why: 'Kindness makes everyone feel safe and cared for.' },
      { text: 'Throwing garbage on the street is fine if nobody sees.', answer: false, why: 'Garbage goes in the bin so the street stays clean and healthy for all.' },
      { text: 'A plumber puts out fires.', answer: false, why: 'A firefighter puts out fires; a plumber fixes taps and pipes.' },
      { text: 'A farmer grows the rice and vegetables we eat.', answer: true, why: 'Farmers are community helpers too, even if they live far away.' }
    ] }
  ],
  'c3-city': [
    { type: 'explain', title: 'Village, town or city?', art: '🌾🏘️🏙️',
      text: 'A <b>village</b> is a small place with fields, where many people are farmers. A <b>town</b> is bigger, with more shops, schools and offices. A <b>city</b> is very big and busy, with many people, tall buildings, wide roads and lots of services.',
      example: 'Look: Bengaluru is one of India’s biggest cities, with many millions of people.' },
    { type: 'sort', title: 'Village or city?', prompt: 'Would you more likely see this in a village or a big city?',
      groups: ['Village', 'City'],
      items: [
        { text: 'Fields of ragi and paddy', art: '🌾', group: 'Village' },
        { text: 'Namma Metro trains', art: '🚇', group: 'City' },
        { text: 'Tall office buildings', art: '🏢', group: 'City' },
        { text: 'Bullock carts on mud paths', art: '🐂', group: 'Village' },
        { text: 'Cows grazing in the fields', art: '🐄', group: 'Village' },
        { text: 'Huge malls and flyovers', group: 'City' },
        { text: 'A big international airport', art: '✈️', group: 'City' },
        { text: 'A few small shops', group: 'Village' }
      ] },
    { type: 'explain', title: 'Bengaluru, the Garden City', art: '🌳🏙️🌸',
      text: '<b>Bengaluru</b> is the capital of <b>Karnataka</b>. It is called the <b>Garden City</b> because of its many parks, lakes and tree-lined roads. It was founded in 1537 by <b>Kempegowda</b>, a chieftain who built a mud fort here.',
      example: 'Look: Bengaluru’s airport is named Kempegowda International Airport, after the city’s founder.',
      fact: 'Bengaluru is also called the Silicon Valley of India because so many computer and software companies work there.' },
    { type: 'cards', title: 'Famous landmarks', cards: [
      { art: '🏛️', front: 'Vidhana Soudha', back: 'A grand granite building where Karnataka’s laws are made.' },
      { art: '🌺', front: 'Lalbagh', back: 'A big garden famous for its flower shows in a glass house, around Republic Day and Independence Day.' },
      { art: '🌳', front: 'Cubbon Park', back: 'A huge green park in the middle of the city, full of old trees, walkers and joggers.' },
      { art: '🏰', front: 'Bangalore Palace', back: 'A palace that looks like an old English castle, built for the Wadiyar kings of Mysuru.' },
      { art: '🐂', front: 'Bull Temple', back: 'A temple in Basavanagudi with a huge stone Nandi (bull) carved from a single rock.' },
      { art: '👑', front: 'Tipu Sultan’s Summer Palace', back: 'A two-storey palace made mostly of teak wood, where Tipu Sultan stayed in summer.' }
    ] },
    { type: 'explain', title: 'Who runs the city?', art: '💡🚮🛣️',
      text: 'A city needs <b>services</b>: roads, streetlights, drains, parks, water, electricity, garbage collection, hospitals and schools. The <b>city corporation</b> looks after roads, streetlights, drains, parks and garbage collection, using the <b>taxes</b> people pay. Its councillors and mayor are chosen through elections.',
      example: 'Look: when a streetlight on your road stops working, the city corporation sends someone to repair it.',
      fact: 'In 2025 the Greater Bengaluru Authority (GBA) replaced the BBMP. It now looks after the whole city together with its city corporations.' },
    { type: 'truefalse', title: 'Bengaluru quiz', items: [
      { text: 'Bengaluru is the capital of Karnataka.', answer: true, why: 'Bengaluru is Karnataka’s capital and its biggest city.' },
      { text: 'Karnataka’s laws are made in Lalbagh.', answer: false, why: 'Laws are made in Vidhana Soudha; Lalbagh is a garden.' },
      { text: 'The city corporation looks after roads, streetlights and garbage collection.', answer: true, why: 'It uses the taxes people pay to run these services.' },
      { text: 'Bengaluru was founded by Tipu Sultan.', answer: false, why: 'Kempegowda founded Bengaluru in 1537.' },
      { text: 'A good citizen keeps parks clean and does not waste water.', answer: true, why: 'The city is shared by everyone, so we all take care of it.' }
    ] }
  ],
  'c3-transport': [
    { type: 'explain', title: 'Why we need transport', art: '🚌🚢✈️',
      text: '<b>Transport</b> means ways of moving people and goods from one place to another. Buses, autos, cars and trains go on <b>land</b>. Boats, ferries and ships go on <b>water</b>. Aeroplanes and helicopters fly in the <b>air</b>.',
      example: 'Look: mangoes from a farm reach your fruit shop in a truck — that is transport too!' },
    { type: 'sort', title: 'Land, water or air?', prompt: 'Where does it travel?',
      groups: ['Land', 'Water', 'Air'],
      items: [
        { text: 'Auto-rickshaw', art: '🛺', group: 'Land' },
        { text: 'Ship', art: '🚢', group: 'Water' },
        { text: 'Aeroplane', art: '✈️', group: 'Air' },
        { text: 'Namma Metro', art: '🚇', group: 'Land' },
        { text: 'Ferry', art: '⛴️', group: 'Water' },
        { text: 'Helicopter', art: '🚁', group: 'Air' },
        { text: 'Bicycle', art: '🚲', group: 'Land' },
        { text: 'Rowing boat', art: '🚣', group: 'Water' },
        { text: 'Bullock cart', art: '🐂', group: 'Land' }
      ] },
    { type: 'explain', title: 'Then and now', art: '🐂🚲🚇',
      text: 'Long ago, people walked, rode horses or travelled in <b>bullock carts</b>. A <b>bicycle</b> moves using the rider’s own muscle power, so it needs no fuel. Today we have fast buses, trains and the metro. The <b>aeroplane</b> is the fastest way to travel far, like from Italy to India.',
      fact: 'Bengaluru’s metro is called Namma Metro — “namma” means “our” in Kannada.' },
    { type: 'order', title: 'Slow to fast', prompt: 'Put these in order from the slowest to the fastest.',
      items: ['Walking', 'Bicycle', 'Car on a highway', 'Aeroplane'] },
    { type: 'explain', title: 'Travel safe, travel clean', art: '🚦⛑️🌿',
      text: 'Most vehicles burn <b>fuel</b> like petrol or diesel, and their smoke causes <b>pollution</b>. Walking, cycling and taking a bus or the metro keep the air cleaner. Stay <b>safe</b>: cross at the zebra crossing when the walking signal is green, wear a seat belt or a helmet, and never lean out of a moving bus.' },
    { type: 'truefalse', title: 'Transport check', items: [
      { text: 'A ship is a kind of water transport.', answer: true, why: 'Ships carry people and goods across seas.' },
      { text: 'A bicycle needs petrol to move.', answer: false, why: 'A bicycle moves with the rider’s own muscle power.' },
      { text: 'Bengaluru’s metro train is called Namma Metro.', answer: true, why: '“Namma” means “our” in Kannada.' },
      { text: 'The fastest way from Italy to India is by bullock cart.', answer: false, why: 'An aeroplane is fastest; a bullock cart would take months!' },
      { text: 'We should cross the road at a zebra crossing.', answer: true, why: 'Zebra crossings are the safe places for people to cross.' }
    ] }
  ],
  'c3-communication': [
    { type: 'explain', title: 'Sharing messages', art: '💬📮📺',
      text: '<b>Communication</b> means sharing messages, news and ideas. <b>Personal communication</b> is between one person and a few others: letters, postcards, phone calls, emails and video calls. <b>Mass communication</b> reaches millions of people at once: newspapers, radio, television and the internet.',
      example: 'Look: a video call lets you see and talk to your grandparents far away at the same time.' },
    { type: 'sort', title: 'Personal or mass?', prompt: 'Is this personal communication or mass communication?',
      groups: ['Personal', 'Mass'],
      items: [
        { text: 'A letter to a friend', art: '✉️', group: 'Personal' },
        { text: 'Television', art: '📺', group: 'Mass' },
        { text: 'Newspaper', art: '📰', group: 'Mass' },
        { text: 'A video call with Ajji', art: '📱', group: 'Personal' },
        { text: 'Radio', art: '📻', group: 'Mass' },
        { text: 'A phone call to Appa', art: '📞', group: 'Personal' },
        { text: 'A postcard from Mysuru', group: 'Personal' },
        { text: 'A news website', art: '💻', group: 'Mass' }
      ] },
    { type: 'explain', title: 'At the post office', art: '🏤✉️📦',
      text: 'At the <b>post office</b> we buy stamps, post letters and send parcels, and the postman delivers them. Every Indian address ends with a six-digit <b>PIN code</b> (Postal Index Number). It tells the post office exactly which area the letter must go to.',
      example: 'Look: many Bengaluru PIN codes begin with 560, like 560001.',
      fact: 'India has more than one and a half lakh post offices — one of the biggest postal networks in the world!' },
    { type: 'order', title: 'A letter’s journey', prompt: 'Put the journey of a letter in order.',
      items: ['Write the letter and the address', 'Stick a stamp on the envelope', 'Drop it in the post box', 'Letters are sorted by PIN code', 'The postman delivers it'] },
    { type: 'explain', title: 'Long ago and safe today', art: '🕊️🥁💻',
      text: 'Long ago, people sent messages with <b>messengers</b> who ran or rode horses, by beating <b>drums</b>, and even with trained <b>pigeons</b>. Today the internet is fast, but use it <b>safely</b>: only with a grown-up’s permission, never share your name, address or photos with strangers, and tell an adult if something feels wrong.' },
    { type: 'truefalse', title: 'Message check', items: [
      { text: 'An Indian PIN code has six digits.', answer: true, why: 'Six digits help letters reach the right area.' },
      { text: 'Television is a means of personal communication.', answer: false, why: 'Television is mass communication: it reaches millions at once.' },
      { text: 'It’s safe to tell a stranger online where you live.', answer: false, why: 'Never share your address online; use the internet with a grown-up.' },
      { text: 'We can buy stamps at the post office.', answer: true, why: 'The post office sells stamps and sends letters and parcels.' },
      { text: 'Long ago, trained pigeons sometimes carried messages.', answer: true, why: 'Pigeons can find their way home, so they carried notes tied to their legs.' }
    ] }
  ],
  'c3-festivals': [
    { type: 'explain', title: 'Festivals for everyone', art: '🪔🎨🎄',
      text: 'India has people of many religions, so we enjoy many festivals: <b>Diwali</b>, the festival of lights; <b>Holi</b>, the festival of colours; <b>Eid</b>, after the fasting month of Ramzan; <b>Christmas</b>, the birth of Jesus; and <b>Guru Nanak Jayanti</b>. Harvest festivals like Pongal and Onam thank nature for the crops.',
      example: 'Look: friends of different religions share sweets on each other’s festivals. This is called unity in diversity.' },
    { type: 'truefalse', title: 'Festival facts', items: [
      { text: 'Diwali is the festival of lights.', answer: true, why: 'People light diyas and lamps at Diwali.' },
      { text: 'Christmas celebrates the birth of Guru Nanak.', answer: false, why: 'Christmas celebrates the birth of Jesus; Guru Nanak Jayanti is Guru Nanak’s birthday.' },
      { text: 'Holi is the festival of colours.', answer: true, why: 'At Holi people play with coloured powder and water.' },
      { text: 'Onam is a harvest festival of Kerala.', answer: true, why: 'Families make flower rangolis and eat a big feast.' },
      { text: 'Only people of one religion may enjoy a festival.', answer: false, why: 'In India, everyone can share the joy of every festival.' }
    ] },
    { type: 'explain', title: 'Karnataka celebrates', art: '🌿🍬🐘',
      text: '<b>Ugadi</b> is the Kannada New Year. People eat <b>bevu-bella</b>, neem and jaggery, because life has bitter and sweet days. At <b>Sankranti</b> friends share <b>ellu-bella</b>, sesame and jaggery. At <b>Mysuru Dasara</b> the palace glows with thousands of bulbs and decorated elephants walk in the <b>Jamboo Savari</b>.',
      fact: 'Karnataka Rajyotsava on 1 November celebrates the day in 1956 when Kannada-speaking areas came together to form our state.' },
    { type: 'fill', title: 'Sweet and bitter', prompt: 'Choose the right word.',
      items: [
        { text: 'At Ugadi, people eat bevu-bella, made of ___ and jaggery.', options: ['neem', 'rice', 'coconut'], answer: 'neem' },
        { text: 'At Sankranti, friends share ellu-bella, a mix of ___ and jaggery.', options: ['sesame', 'neem', 'mango'], answer: 'sesame' },
        { text: 'The Jamboo Savari elephant procession is part of Mysuru ___.', options: ['Dasara', 'Ugadi', 'Onam'], answer: 'Dasara' },
        { text: 'Karnataka Rajyotsava is celebrated on 1 ___.', options: ['November', 'January', 'August'], answer: 'November' }
      ] },
    { type: 'explain', title: 'National festivals', art: '🇮🇳🎉',
      text: '<b>National festivals</b> are celebrated by all Indians. <b>Republic Day</b> on 26 January marks the day our Constitution began in 1950. <b>Independence Day</b> on 15 August remembers our freedom in 1947. <b>Gandhi Jayanti</b> on 2 October is Mahatma Gandhi’s birthday.',
      fact: 'On Republic Day a grand parade marches along Kartavya Path in New Delhi.' },
    { type: 'match', title: 'Dates to remember', prompt: 'Match each festival to its date.',
      pairs: [
        ['Republic Day', '26 January'],
        ['Independence Day', '15 August'],
        ['Gandhi Jayanti', '2 October'],
        ['Karnataka Rajyotsava', '1 November']
      ] }
  ],
  'c3-directions': [
    { type: 'explain', title: 'Follow the sun', art: '🌅🧍☀️',
      text: 'The four main <b>directions</b> are <b>North, South, East and West</b>. The sun rises in the <b>east</b> and sets in the <b>west</b>. If you face the rising sun in the morning, north is on your left, south is on your right and west is behind you.',
      example: 'Look: at sunrise, stand facing the sun and lift your left arm — it points north!' },
    { type: 'fill', title: 'Where is the sun?', prompt: 'Choose the right direction.',
      items: [
        { text: 'The sun rises in the ___.', options: ['east', 'west', 'north'], answer: 'east' },
        { text: 'The sun sets in the ___.', options: ['west', 'east', 'south'], answer: 'west' },
        { text: 'If you face the rising sun, ___ is behind you.', options: ['west', 'north', 'east'], answer: 'west' },
        { text: 'If you face the rising sun, north is on your ___.', options: ['left', 'right'], answer: 'left' },
        { text: 'The direction opposite to north is ___.', options: ['south', 'east', 'west'], answer: 'south' }
      ] },
    { type: 'explain', title: 'The magic needle', art: '🧭',
      text: 'A <b>compass</b> has a magnetic needle that always points <b>north</b>, so you can find directions even on a cloudy day. Between the four main directions are four in-between directions: <b>North-East (NE)</b>, <b>South-East (SE)</b>, <b>South-West (SW)</b> and <b>North-West (NW)</b>.',
      example: 'Look: to remember N, E, S, W going clockwise, say “Naughty Elephants Squirt Water”.' },
    { type: 'match', title: 'In-between directions', prompt: 'Match each one to its direction.',
      pairs: [
        ['Between North and East', 'North-East (NE)'],
        ['Between South and East', 'South-East (SE)'],
        ['Between South and West', 'South-West (SW)'],
        ['Between North and West', 'North-West (NW)'],
        ['A compass needle points', 'North']
      ] },
    { type: 'explain', title: 'Reading a map', art: '🗺️📍',
      text: 'A <b>map</b> is a drawing of a place as seen from above, like a bird sees it. Maps use small <b>symbols</b> and colours: blue for water and green for trees and parks. The <b>key</b> (or legend) is a box that explains what each symbol means. On most maps, <b>north</b> is at the top.',
      example: 'Look: a photo shows the front of your school, but a map shows its rooms and playground from above.' },
    { type: 'truefalse', title: 'Map detective', items: [
      { text: 'On most maps, north is at the top.', answer: true, why: 'Mapmakers usually put north at the top and add a north arrow.' },
      { text: 'The key tells us what each map symbol means.', answer: true, why: 'The key (legend) explains the symbols and colours.' },
      { text: 'On a map, blue is usually used for roads.', answer: false, why: 'Blue usually shows water, like rivers, lakes and seas.' },
      { text: 'A compass needle always points south.', answer: false, why: 'A compass needle always points north.' }
    ] }
  ],
  'c3-earth': [
    { type: 'explain', title: 'Our home in space', art: '🌍☀️🌙',
      text: 'The <b>Earth</b> is our home. It is one of eight planets that go around the <b>Sun</b>; together they make the <b>solar system</b>. The Earth is <b>round like a ball</b>. A <b>globe</b> is a small model of the Earth that we can spin.',
      example: 'Look: from space, astronauts see the Earth as a big blue, green and white ball.',
      fact: 'The Moon goes around the Earth. It does not make its own light; it shines because it reflects sunlight.' },
    { type: 'truefalse', title: 'Earth or not?', items: [
      { text: 'The Earth is flat like a plate.', answer: false, why: 'The Earth is round like a ball.' },
      { text: 'A globe is a small model of the Earth.', answer: true, why: 'A globe shows the land and water of the Earth on a ball.' },
      { text: 'The Earth goes around the Sun.', answer: true, why: 'The Earth is a planet in the solar system.' },
      { text: 'The Moon makes its own light.', answer: false, why: 'The Moon reflects light from the Sun.' }
    ] },
    { type: 'explain', title: 'Land and water', art: '🌊🏝️🗺️',
      text: 'About <b>three-fourths</b> of the Earth is covered with water, so most of its surface is water. The huge pieces of land are <b>continents</b>: there are <b>seven</b>. The huge bodies of salt water are <b>oceans</b>: there are five.',
      example: 'Look: India is in Asia, Italy is in Europe, and the Indian Ocean lies to the south of India.',
      fact: 'Asia is the biggest continent and the Pacific is the biggest ocean.' },
    { type: 'sort', title: 'Continent or ocean?', prompt: 'Is it a continent or an ocean?',
      groups: ['Continent', 'Ocean'],
      items: [
        { text: 'Asia', group: 'Continent' },
        { text: 'Pacific', group: 'Ocean' },
        { text: 'Africa', group: 'Continent' },
        { text: 'Atlantic', group: 'Ocean' },
        { text: 'Europe', group: 'Continent' },
        { text: 'Indian', group: 'Ocean' },
        { text: 'Australia', group: 'Continent' },
        { text: 'Arctic', group: 'Ocean' },
        { text: 'Antarctica', group: 'Continent' }
      ] },
    { type: 'explain', title: 'Day and night', art: '🌞🌍🌚',
      text: 'The Earth spins like a top on an imaginary line called its <b>axis</b>. One full spin takes about <b>24 hours</b>. The side facing the Sun has <b>day</b>; the side facing away has <b>night</b>. This spinning is called <b>rotation</b>.',
      example: 'Look: when it is lunchtime in Bengaluru, it is still morning in Forlì, because Italy is further west.' },
    { type: 'fill', title: 'Spin the Earth', prompt: 'Choose the right word.',
      items: [
        { text: 'There are ___ continents on Earth.', options: ['seven', 'five', 'ten'], answer: 'seven' },
        { text: 'Most of the Earth’s surface is covered with ___.', options: ['water', 'land', 'sand'], answer: 'water' },
        { text: 'We have day and night because the Earth ___ on its axis.', options: ['spins', 'stops', 'melts'], answer: 'spins' },
        { text: 'The side of the Earth facing the Sun has ___.', options: ['day', 'night'], answer: 'day' },
        { text: 'One full spin of the Earth takes about ___ hours.', options: ['24', '12', '365'], answer: '24' }
      ] }
  ],
  community: [
    { type: 'explain', title: 'What is a community?', art: '🏘️🤝👥',
      text: 'A <b>community</b> is a group of people who live, learn or work together. Your family, your class and your neighbourhood are all communities. No one can do every job alone, so people do <b>different kinds of work</b> and provide useful services for each other.',
      example: 'Look: the farmer grows food, the teacher teaches, the nurse cares for the sick, and the bus driver takes us across the city.' },
    { type: 'match', title: 'Everyone has a job', prompt: 'Match each worker to the service they give.',
      pairs: [
        ['Teacher', 'Helps children learn'],
        ['Librarian', 'Looks after books people can borrow'],
        ['Bus driver', 'Takes people safely across the city'],
        ['Farmer', 'Grows grains, fruit and vegetables'],
        ['Nurse', 'Cares for sick people at a clinic']
      ] },
    { type: 'explain', title: 'Public services', art: '📚🏥🚒',
      text: '<b>Public services</b> are places and workers that help everyone. At a <b>library</b> you can borrow books, read them and return them for others. <b>Clinics</b> and hospitals keep us healthy. The <b>fire service</b> rushes out in fire engines to put out dangerous fires, and the police help keep us safe.',
      fact: 'In India, 101 is the number for the fire service, and 112 works for any emergency.' },
    { type: 'sort', title: 'How do they help?', prompt: 'Does this place or service help with learning, health or safety?',
      groups: ['Learning', 'Health', 'Safety'],
      items: [
        { text: 'School', art: '🏫', group: 'Learning' },
        { text: 'Library', art: '📚', group: 'Learning' },
        { text: 'Museum', art: '🏛️', group: 'Learning' },
        { text: 'Clinic', art: '🩺', group: 'Health' },
        { text: 'Hospital', art: '🏥', group: 'Health' },
        { text: 'Ambulance', art: '🚑', group: 'Health' },
        { text: 'Fire service', art: '🚒', group: 'Safety' },
        { text: 'Police station', art: '👮', group: 'Safety' },
        { text: 'Traffic police', art: '🚦', group: 'Safety' }
      ] },
    { type: 'explain', title: 'Caring and sharing', art: '🗑️🌳🤗',
      text: 'Parks, roads, buses and libraries are <b>shared spaces</b>, so we all care for them: put rubbish in a bin, don’t pluck the flowers and return books on time. When a <b>new neighbour</b> arrives, welcome them with a smile and offer useful information, like where the market or the clinic is.',
      example: 'Look: when Anvitha moves to Bengaluru, a kind neighbour might show her the nearest park and library.' },
    { type: 'truefalse', title: 'Good community member', items: [
      { text: 'Putting rubbish in a bin helps care for a shared park.', answer: true, why: 'A clean park is safe and pleasant for everyone.' },
      { text: 'A library is a place to buy vegetables.', answer: false, why: 'A library is a place to borrow books.' },
      { text: 'Communities need different workers because each gives a useful service.', answer: true, why: 'Together, their jobs meet everyone’s needs.' },
      { text: 'It is kind to ignore a new neighbour.', answer: false, why: 'Welcoming them and sharing useful information helps them settle in.' },
      { text: 'The fire service helps put out dangerous fires.', answer: true, why: 'Firefighters are trained to fight fires and rescue people.' }
    ] }
  ],
  maps: [
    { type: 'explain', title: 'Finding our way', art: '🧭⬆️',
      text: 'We use directions to say where places are: <b>north</b>, <b>south</b>, <b>east</b> and <b>west</b>. They come in opposite pairs: north and south, east and west. A <b>compass</b> needle points towards <b>magnetic north</b>, so we can work out all the other directions from it.',
      example: 'Look: if north is in front of you, south is behind you, east is on your right and west is on your left.',
      fact: 'The Earth acts like a giant magnet. That is why a compass needle swings round to point north.' },
    { type: 'fill', title: 'Which way?', prompt: 'Choose the right word.',
      items: [
        { text: 'The direction opposite to north is ___.', options: ['south', 'east', 'west'], answer: 'south' },
        { text: 'The direction opposite to east is ___.', options: ['west', 'north', 'south'], answer: 'west' },
        { text: 'If north is in front of you, east is on your ___.', options: ['right', 'left'], answer: 'right' },
        { text: 'A ___ needle points towards magnetic north.', options: ['compass', 'clock', 'sewing'], answer: 'compass' }
      ] },
    { type: 'explain', title: 'Parts of a map', art: '🗺️🔑',
      text: 'A good map has a <b>title</b> that tells what place or area it shows, a <b>key</b> that explains the meaning of the map symbols, and a <b>north arrow</b> that shows which way is north. <b>Symbols</b> are small signs, lines or colours that stand for real things like roads, rivers, trees and buildings.',
      example: 'Look: a map called “My route to school” might use a blue line for a stream and a red cross for a clinic.' },
    { type: 'match', title: 'Map parts', prompt: 'Match each part of a map to its job.',
      pairs: [
        ['Title', 'Tells what place or area the map shows'],
        ['Key', 'Explains the meaning of the map symbols'],
        ['North arrow', 'Shows which way is north'],
        ['Symbol', 'A small sign that stands for a real thing'],
        ['Blue wavy line', 'A river or stream']
      ] },
    { type: 'explain', title: 'Follow the route', art: '📍➡️🏫',
      text: 'A <b>route</b> is a way from one place to another. To describe a route we use directions and <b>landmarks</b>, places that are easy to spot. Maps help us choose a short and safe route.',
      example: 'Look: “Leave home, walk north past the park, turn east at the bank, and the school is ahead.”' },
    { type: 'truefalse', title: 'Map check', items: [
      { text: 'A route shows a way from one place to another.', answer: true, why: 'A route is a path you can follow, like home to school.' },
      { text: 'A map title tells what place or area the map shows.', answer: true, why: 'Without a title, you might not know where the map is.' },
      { text: 'West is the direction opposite to north.', answer: false, why: 'South is opposite north; west is opposite east.' },
      { text: 'Landmarks like a park or a bank help us describe a route.', answer: true, why: 'They are easy to spot, so people know where to turn.' },
      { text: 'A map key shows how to open the map.', answer: false, why: 'The key explains the meaning of the map symbols.' }
    ] }
  ],
  landforms: [
    { type: 'explain', title: 'Shapes of the land', art: '⛰️🏞️🌾',
      text: '<b>Mountains</b> are very high, with steep slopes. <b>Hills</b> are lower and rounder. A <b>plain</b> is a large area of mostly flat land. A <b>plateau</b> is high land that is flat on top, like a table. A <b>valley</b> is low land between hills or mountains.',
      fact: 'Bengaluru stands on a plateau about 900 metres above the sea. That is one reason its weather is pleasant.' },
    { type: 'match', title: 'Name the landform', prompt: 'Match each landform to its description.',
      pairs: [
        ['Mountain', 'Very high land with steep slopes'],
        ['Hill', 'Raised land, lower than a mountain'],
        ['Plain', 'Large area of mostly flat land'],
        ['Plateau', 'High land with a flat top, like a table'],
        ['Valley', 'Low land between hills or mountains']
      ] },
    { type: 'explain', title: 'Water bodies', art: '🏞️🌊🏝️',
      text: 'A <b>river</b> is fresh water that flows along a channel, from high land down to the sea. A <b>lake</b> is water with land all around it. A <b>sea</b> is a huge body of salt water. An <b>island</b> is land with water all around it.',
      example: 'Look: the Kaveri is a river that flows across Karnataka, and Bengaluru has many lakes, like Ulsoor Lake.',
      fact: 'A lake and an island are opposites: a lake is water surrounded by land, and an island is land surrounded by water.' },
    { type: 'sort', title: 'Land or water?', prompt: 'Is it a landform or a water body?',
      groups: ['Landform', 'Water body'],
      items: [
        { text: 'Mountain', art: '⛰️', group: 'Landform' },
        { text: 'River', group: 'Water body' },
        { text: 'Plateau', group: 'Landform' },
        { text: 'Lake', group: 'Water body' },
        { text: 'Valley', group: 'Landform' },
        { text: 'Sea', art: '🌊', group: 'Water body' },
        { text: 'Island', art: '🏝️', group: 'Landform' },
        { text: 'Pond', group: 'Water body' },
        { text: 'Plain', group: 'Landform' }
      ] },
    { type: 'explain', title: 'People and places', art: '🏘️🚣🌾',
      text: 'Many villages and cities <b>grow near rivers</b>, because rivers give water for drinking and farming, and boats can travel on them. Flat <b>plains</b> are good for farming and building roads. Life in the hills is cooler, but the roads are steep and winding.',
      example: 'Look: Srirangapatna, near Mysuru, is a town on an island in the Kaveri river.' },
    { type: 'truefalse', title: 'Land and water check', items: [
      { text: 'An island is land with water all around it.', answer: true, why: 'Srirangapatna, for example, has the Kaveri all around it.' },
      { text: 'A plain is very high land with steep sides.', answer: false, why: 'A plain is a large area of mostly flat land.' },
      { text: 'A river usually flows along a channel.', answer: true, why: 'Its water flows along a channel from high land down to the sea.' },
      { text: 'Many settlements grow near rivers.', answer: true, why: 'Rivers can provide water and travel routes.' },
      { text: 'A valley is the highest part of a mountain.', answer: false, why: 'A valley is low land between hills or mountains.' }
    ] }
  ],
  india: [
    { type: 'explain', title: 'Our country, India', art: '🇮🇳🗺️',
      text: '<b>India</b> is a big country in the continent of <b>Asia</b>. It is made up of <b>states</b> and <b>union territories</b> — today there are 28 states and 8 union territories. Each state has its own capital city. <b>New Delhi</b> is the capital of the whole country.',
      example: 'Look: Karnataka’s capital is Bengaluru, Tamil Nadu’s is Chennai and Kerala’s is Thiruvananthapuram.' },
    { type: 'match', title: 'Capitals', prompt: 'Match each place to its capital city.',
      pairs: [
        ['India', 'New Delhi'],
        ['Karnataka', 'Bengaluru'],
        ['Tamil Nadu', 'Chennai'],
        ['Maharashtra', 'Mumbai'],
        ['Kerala', 'Thiruvananthapuram']
      ] },
    { type: 'explain', title: 'Karnataka, our state', art: '🐘☕🌳',
      text: '<b>Karnataka</b> is a state in <b>southern India</b>. Its neighbours are Goa, Maharashtra, Telangana, Andhra Pradesh, Tamil Nadu and Kerala, and the <b>Arabian Sea</b> lies to its west. Most people speak <b>Kannada</b>. Besides big cities like Bengaluru and Mysuru, it has many towns and thousands of villages.',
      fact: 'Karnataka grows more coffee than any other Indian state, especially in Kodagu (Coorg) and Chikkamagaluru.' },
    { type: 'sort', title: 'Country, state or city?', prompt: 'Is it a country, a state or a city?',
      groups: ['Country', 'State', 'City'],
      items: [
        { text: 'India', group: 'Country' },
        { text: 'Karnataka', group: 'State' },
        { text: 'Bengaluru', group: 'City' },
        { text: 'Italy', group: 'Country' },
        { text: 'Kerala', group: 'State' },
        { text: 'Mysuru', group: 'City' },
        { text: 'Tamil Nadu', group: 'State' },
        { text: 'Forlì', group: 'City' },
        { text: 'Chennai', group: 'City' }
      ] },
    { type: 'explain', title: 'Maps help us compare', art: '🗺️🧭✈️',
      text: 'A <b>political map</b> shows countries, states and their <b>boundaries</b> (borders), often in different colours. On a world map, India lies to the <b>east</b> of Italy, so a flight from Italy to Bengaluru heads east. To compare two places, use a map and <b>reliable information</b> about each.',
      example: 'Look: to compare Forlì and Bengaluru, check a map, an atlas or a trusted website for their size, weather and language.' },
    { type: 'truefalse', title: 'India check', items: [
      { text: 'Karnataka is a state in India.', answer: true, why: 'Karnataka is one of India’s 28 states.' },
      { text: 'The capital of Karnataka is Mysuru.', answer: false, why: 'The capital is Bengaluru; Mysuru is another big city.' },
      { text: 'Karnataka is to the east of Italy.', answer: true, why: 'India lies east of Italy on a world map.' },
      { text: 'A political map shows countries, states and their boundaries.', answer: true, why: 'Different colours show where each country or state is.' },
      { text: 'A rumour is the best way to compare two places.', answer: false, why: 'Use a map and reliable information instead.' }
    ] }
  ],
  heritage: [
    { type: 'explain', title: 'Clues from the past', art: '📜🏺📷',
      text: '<b>History</b> is the story of the past. We learn about it from <b>sources</b>: clues such as old <b>photographs</b>, letters, coins, tools, buildings and the stories our elders tell. An object kept from long ago is called a <b>historical artefact</b>.',
      example: 'Look: an old photo of Ajja as a boy shows the clothes, toys and houses of his time.',
      fact: 'At Hampi in Karnataka, the stone ruins of the old Vijayanagara capital are a UNESCO World Heritage Site.' },
    { type: 'match', title: 'What does it tell us?', prompt: 'Match each source to the clue it gives.',
      pairs: [
        ['Old photograph', 'Shows how people looked and dressed'],
        ['Old coin', 'Tells who ruled and how people paid'],
        ['Historic building', 'Shows how people built long ago'],
        ['Story from an elder', 'Tells how daily life used to be'],
        ['Old tool', 'Shows how people worked by hand']
      ] },
    { type: 'explain', title: 'Timelines', art: '📅➡️⏳',
      text: 'A <b>timeline</b> is a line that puts events in <b>time order</b>, from the oldest to the newest. It helps us see what happened first and how life changed. Questions like “How did people travel before cars were common?” help us compare <b>then and now</b>.',
      example: 'Look: Anvitha’s timeline: born in 2018 → moved to Forlì in 2023 → moving to Bengaluru in 2027.' },
    { type: 'order', title: 'Bengaluru timeline', prompt: 'Put these events in time order, oldest first.',
      items: ['Kempegowda founds Bengaluru (1537)', 'Lalbagh garden is started (1760)', 'India becomes independent (1947)', 'Namma Metro starts running (2011)', 'Anvitha is born (2018)'] },
    { type: 'explain', title: 'Caring for heritage', art: '🏛️🛕💃',
      text: '<b>Heritage</b> is what we receive from the past and pass on: old buildings, monuments, songs, dances, festivals, crafts and food. We care for historic buildings because they <b>teach us about the past</b>. Never scribble on monuments, don’t litter, and follow the rules when you visit.',
      fact: 'Channapatna, a town near Bengaluru, is famous for its colourful wooden toys, made by hand for over 200 years.' },
    { type: 'truefalse', title: 'Heritage check', items: [
      { text: 'An old photograph can be a source of information about the past.', answer: true, why: 'It shows how people and places looked long ago.' },
      { text: 'A timeline puts events in time order.', answer: true, why: 'It goes from the oldest event to the newest.' },
      { text: 'It’s fine to scratch your name on an old monument.', answer: false, why: 'It damages the monument that teaches people about the past.' },
      { text: 'Heritage means only old buildings.', answer: false, why: 'Songs, dances, festivals, crafts and food are heritage too.' },
      { text: 'An object kept from long ago can be called a historical artefact.', answer: true, why: 'Artefacts like old coins and pots are clues about the past.' }
    ] }
  ],
  environment: [
    { type: 'explain', title: 'Gifts of nature', art: '💧🌳☀️',
      text: '<b>Natural resources</b> are useful things we get from nature: <b>air</b>, clean <b>water</b>, <b>soil</b>, sunlight, plants, animals and <b>minerals</b> like iron and coal. Some, like sunlight and wind, never run out. Others, like coal and petrol, can run out, so we must use them carefully.',
      example: 'Look: water from the Kaveri river reaches homes in Bengaluru through long pipes.' },
    { type: 'sort', title: 'Natural or man-made?', prompt: 'Is it a natural resource or something people made?',
      groups: ['Natural', 'Man-made'],
      items: [
        { text: 'Air', art: '💨', group: 'Natural' },
        { text: 'Soil', group: 'Natural' },
        { text: 'River water', art: '💧', group: 'Natural' },
        { text: 'Sunlight', art: '☀️', group: 'Natural' },
        { text: 'Mango tree', art: '🌳', group: 'Natural' },
        { text: 'Plastic bottle', group: 'Man-made' },
        { text: 'Car', art: '🚗', group: 'Man-made' },
        { text: 'Brick', art: '🧱', group: 'Man-made' },
        { text: 'Television', art: '📺', group: 'Man-made' }
      ] },
    { type: 'explain', title: 'Reduce, reuse, recycle', art: '♻️🛍️',
      text: '<b>Reduce</b> means use less, like carrying a cloth bag instead of taking plastic bags. <b>Reuse</b> means use an item again when it is safe and suitable, like writing on both sides of paper or using a jar as a pencil holder. <b>Recycle</b> means turning waste, like paper or tins, into new things.' },
    { type: 'fill', title: 'The three Rs', prompt: 'Choose the right word.',
      items: [
        { text: 'Carrying a cloth bag instead of plastic bags helps ___ waste.', options: ['reduce', 'increase'], answer: 'reduce' },
        { text: 'Using an old jam jar as a pencil holder is a way to ___ it.', options: ['reuse', 'recycle', 'waste'], answer: 'reuse' },
        { text: 'Turning old newspapers into new paper is called ___.', options: ['recycling', 'reusing', 'reducing'], answer: 'recycling' },
        { text: 'A responsible way to use paper is to write on ___ sides.', options: ['both', 'one'], answer: 'both' }
      ] },
    { type: 'explain', title: 'Small actions, big help', art: '💡🚰🌍',
      text: '<b>Switch off</b> lights and fans when you leave an empty room, and turn off the tap while brushing your teeth. Never leave litter in a stream or lake: it <b>pollutes</b> the water and harms fish, birds and plants. Separate <b>wet</b> waste, like peels, from <b>dry</b> waste, like paper and plastic.',
      fact: 'Wet waste such as vegetable peels can be turned into compost, a rich food for plants.' },
    { type: 'truefalse', title: 'Earth helper check', items: [
      { text: 'Clean water is a natural resource.', answer: true, why: 'It comes from nature, from rain, rivers and lakes.' },
      { text: 'Reuse means throwing things away quickly.', answer: false, why: 'Reuse means using an item again when it is safe and suitable.' },
      { text: 'Switching off a light when leaving an empty room saves electricity.', answer: true, why: 'No one needs a light in an empty room.' },
      { text: 'Litter in a stream does no harm.', answer: false, why: 'It can pollute the water and harm living things.' }
    ] }
  ],
  regions: [
    { type: 'explain', title: 'Mountains and plains', art: '🏔️🌊🌾',
      text: 'India has six <b>physical divisions</b>: mountains, plains, desert, plateau, coastal plains and islands. In the north are the <b>Himalayas</b>, the highest mountain range in the world. Rivers like the <b>Ganga</b> flow down from them and spread fertile soil to make the flat <b>Northern Plains</b>, where farmers grow wheat and rice.',
      fact: 'Mount Everest, the highest peak in the world, is in the Himalayas, on the border of Nepal and China.' },
    { type: 'fill', title: 'From snow to fields', prompt: 'Choose the right word.',
      items: [
        { text: 'The highest mountain range in the world is the ___.', options: ['Himalayas', 'Western Ghats', 'Alps'], answer: 'Himalayas' },
        { text: 'Rivers like the ___ flow down from the Himalayas.', options: ['Ganga', 'Kaveri'], answer: 'Ganga' },
        { text: 'The flat, fertile land made by these rivers is the Northern ___.', options: ['Plains', 'Desert', 'Islands'], answer: 'Plains' },
        { text: 'India has ___ physical divisions.', options: ['six', 'four', 'ten'], answer: 'six' }
      ] },
    { type: 'explain', title: 'Desert and plateau', art: '🏜️🐪⛰️',
      text: 'The <b>Thar Desert</b>, or Great Indian Desert, is hot, dry and sandy; most of it is in <b>Rajasthan</b>. Camels carry people and goods across the sand. The <b>Deccan Plateau</b> is high, mostly flat land in the south. <b>Bengaluru</b> and most of Karnataka stand on it.',
      fact: 'Rivers of the Deccan Plateau, like the Godavari, Krishna and Kaveri, flow east into the Bay of Bengal.' },
    { type: 'match', title: 'Which division?', prompt: 'Match each division to its description.',
      pairs: [
        ['Himalayas', 'Highest mountains in the world'],
        ['Northern Plains', 'Flat, fertile land made by rivers'],
        ['Thar Desert', 'Hot, dry and sandy; mostly in Rajasthan'],
        ['Deccan Plateau', 'High, flat land where Bengaluru stands']
      ] },
    { type: 'explain', title: 'Coasts and islands', art: '🏖️🏝️⛵',
      text: 'Narrow, flat <b>Coastal Plains</b> run along the sea: the Western Coastal Plains along the <b>Arabian Sea</b> and the Eastern Coastal Plains along the <b>Bay of Bengal</b>. The <b>Andaman and Nicobar Islands</b> lie in the Bay of Bengal, and the <b>Lakshadweep Islands</b> in the Arabian Sea.',
      example: 'Look: Karnataka has the Deccan Plateau, where Bengaluru is, and a coastline on the Arabian Sea, with Mangaluru and Udupi.',
      fact: 'Lakshadweep means “a hundred thousand islands”, but it really has only about 36 small coral islands.' },
    { type: 'sort', title: 'Which sea?', prompt: 'Is it on the Arabian Sea or the Bay of Bengal?',
      groups: ['Arabian Sea', 'Bay of Bengal'],
      items: [
        { text: 'Lakshadweep Islands', art: '🏝️', group: 'Arabian Sea' },
        { text: 'Andaman and Nicobar Islands', art: '🏝️', group: 'Bay of Bengal' },
        { text: 'Mangaluru', group: 'Arabian Sea' },
        { text: 'Mumbai', group: 'Arabian Sea' },
        { text: 'Goa', group: 'Arabian Sea' },
        { text: 'Chennai', group: 'Bay of Bengal' },
        { text: 'Visakhapatnam', group: 'Bay of Bengal' },
        { text: 'Puri', group: 'Bay of Bengal' }
      ] }
  ],
  government: [
    { type: 'explain', title: 'Villages choose leaders', art: '🗳️🌾🏘️',
      text: 'In <b>local self-government</b>, people choose their own leaders to look after their area. In a village, the adult voters form the <b>gram sabha</b>. Every <b>five years</b> they elect a <b>gram panchayat</b>, led by a <b>sarpanch</b> or president. It looks after wells, village roads, streetlights and cleanliness.',
      fact: 'Karnataka has three levels of panchayats: the gram panchayat for villages, the taluk panchayat and the zilla panchayat for the whole district.' },
    { type: 'order', title: 'Small to big', prompt: 'Put the panchayats in order, from the smallest area to the biggest.',
      items: ['Gram panchayat (village)', 'Taluk panchayat (taluk)', 'Zilla panchayat (district)'] },
    { type: 'explain', title: 'Cities choose leaders', art: '🏙️🏛️🗳️',
      text: 'Towns have a <b>municipal council</b>, and big cities have a <b>municipal corporation</b>. People elect <b>councillors</b> (also called corporators), and the head of a corporation is the <b>mayor</b>. In 2025 the <b>Greater Bengaluru Authority (GBA)</b> replaced the BBMP; it works with the city corporations and their councillors and mayors.' },
    { type: 'sort', title: 'Village or city?', prompt: 'Does this belong to village or city government?',
      groups: ['Village', 'City'],
      items: [
        { text: 'Gram panchayat', group: 'Village' },
        { text: 'Mayor', group: 'City' },
        { text: 'Sarpanch', group: 'Village' },
        { text: 'Municipal corporation', group: 'City' },
        { text: 'Gram sabha', group: 'Village' },
        { text: 'Corporator', group: 'City' },
        { text: 'Greater Bengaluru Authority', group: 'City' },
        { text: 'Panchayat member', group: 'Village' }
      ] },
    { type: 'explain', title: 'Work, taxes and duties', art: '🚧💡💰',
      text: 'Local bodies build roads and drains, light the streets, collect garbage, run schools and health centres, and keep <b>records of births and deaths</b>. They get money from <b>taxes</b> paid by citizens. Good citizens help too: pay taxes, throw garbage only in dustbins, save water and electricity, and care for public property.' },
    { type: 'fill', title: 'Who runs it?', prompt: 'Choose the right word.',
      items: [
        { text: 'The local government of a village is called the gram ___.', options: ['panchayat', 'corporation', 'council'], answer: 'panchayat' },
        { text: 'The head of a municipal corporation is the ___.', options: ['mayor', 'sarpanch', 'postman'], answer: 'mayor' },
        { text: 'Members of a panchayat are elected every ___ years.', options: ['five', 'two', 'ten'], answer: 'five' },
        { text: 'A city corporation gets money from ___ paid by citizens.', options: ['taxes', 'gifts', 'tickets'], answer: 'taxes' },
        { text: 'A good citizen throws garbage only in ___.', options: ['dustbins', 'drains', 'parks'], answer: 'dustbins' }
      ] }
  ]
};
