import type { TopicCopy } from "./topics.en";

const yard =
  "In the village yard, under the olive tree, sat the grandmother. It smelled of bread from the oven. Two cats were asleep in the shade, and a bicycle could be heard from the road.";

export const waveEnTopics: Record<string, TopicCopy> = {
  "a-family": {
    title: "The family",
    skill: "Who is who",
    lesson: "Mum and dad are the parents. Mum’s mum is the grandmother. Dad’s dad is the grandfather. Mum’s brother is the uncle.",
    questions: [
      {
        prompt: "Match the person with who they are.",
        why: "Mum and mother are the same person. Grandmother is mum’s mum, and grandfather is dad’s dad.",
        pairs: [
          ["mum", "the mother"],
          ["dad", "the father"],
          ["grandmother", "mum’s mum"],
          ["grandfather", "dad’s dad"],
        ],
      },
      { prompt: "Mum’s mum is…", why: "Mum’s mum is called grandmother.", options: ["an aunt", "a grandmother", "a cousin", "a friend"] },
      { prompt: "Mum’s brother is…", why: "Mum’s brother is the uncle. The grandfather is her dad.", options: ["the grandfather", "the uncle", "a son", "a pupil"] },
      { prompt: "Which word means many children?", why: "One child, many children.", options: ["child", "children", "mum", "house"] },
      {
        prompt: "My sister is…",
        why: "Your parents have you and your sister. She is their daughter.",
        options: ["the daughter of my parents", "my grandmother", "the teacher of the class", "the neighbour"],
      },
    ],
  },
  "b-week": {
    title: "The days",
    skill: "The order of the week",
    lesson: "A week has 7 days. It starts on Monday and reaches Sunday. Saturday and Sunday are the weekend. After Sunday, Monday starts again.",
    questions: [
      {
        prompt: "Put the first four days in order.",
        why: "Monday, Tuesday, Wednesday, Thursday. Then comes Friday.",
        parts: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      },
      { prompt: "After Thursday comes…", why: "The order is Thursday and then Friday.", options: ["Wednesday", "Thursday", "Friday", "Monday"] },
      { prompt: "How many days are in a week?", why: "Monday to Sunday: 7 days.", options: ["5", "6", "7", "10"] },
      {
        prompt: "Which two days are the weekend?",
        why: "The weekend is Saturday and Sunday. Wednesday and Monday are school days.",
        options: ["Saturday", "Sunday", "Wednesday", "Monday"],
      },
      { prompt: "After Sunday comes…", why: "The week starts again from Monday.", options: ["Monday", "Friday", "Wednesday", "Tuesday"] },
    ],
  },
  "c-orders": {
    title: "Commands",
    skill: "When we ask for something to be done",
    lesson: "A command asks someone to do something now: “Close the door.” It is not a question, so it does not end with ?. It can end with a full stop or an exclamation mark.",
    questions: [
      {
        prompt: "Which sentence is a command?",
        why: "“Close” asks for something to be done now. The question, the calm sentence and “tomorrow” are not commands.",
        options: ["Where is the bag?", "Close the door.", "The cat is asleep.", "I will go tomorrow."],
      },
      {
        prompt: "A command asks someone…",
        why: "A command looks at the action we want done now.",
        options: ["to do something now", "to say what happened last year", "to name an island", "only to solve an addition"],
      },
      {
        prompt: "Which sentence is NOT a command?",
        why: "“The sun is shining” says what is happening. It does not ask someone to do something.",
        options: ["Bring water.", "Wash your hands.", "The sun is shining.", "Sit down."],
      },
      {
        prompt: "A command does not end with…",
        why: "The question mark belongs to a question. A command does not ask.",
        options: ["a full stop", "a question mark", "a word", "a name"],
      },
      { prompt: "“Stop!” is a command.", why: "“Stop” asks someone to stop now. The exclamation mark shows how immediate it is.", options: ["True", "False"] },
    ],
  },
  "d-describe": {
    title: "Describing",
    skill: "What I see, hear and smell",
    lesson: "A description shows a place with details. It says what we see, hear and smell. “It is nice” on its own describes nothing.",
    questions: [
      { prompt: "What did the yard smell of?", why: "The text says it smelled of bread from the oven.", options: ["the sea", "bread", "rain", "petrol"], passage: yard },
      { prompt: "Where was the grandmother sitting?", why: "She was sitting in the yard, under the olive tree.", options: ["in the sea", "under the olive tree", "on a bus", "at school"], passage: yard },
      {
        prompt: "Which sentence describes?",
        why: "The sentence with the cats and the shade shows something. The others have no picture in them.",
        options: ["It is nice.", "Two cats were asleep in the shade of the olive tree.", "I like it.", "The end."],
      },
      {
        prompt: "A description rests on…",
        why: "The senses give the details. “Nice” without a detail is not enough.",
        options: ["only the word nice", "what we see, hear or smell", "a times-table number", "only the writer’s name"],
      },
      {
        prompt: "Which detail is NOT in the text?",
        why: "The text has cats, a bicycle and bread. It does not mention a ship.",
        options: ["two cats", "a bicycle on the road", "a ship in the harbour", "bread from the oven"],
        passage: yard,
      },
    ],
  },
  "e-because": {
    title: "Cause and effect",
    skill: "Why and so",
    lesson: "The cause is the reason. The effect is what happened because of it. “Because” brings the cause. “So” brings the effect.",
    questions: [
      {
        prompt: "The almond trees blossomed, ___ spring had come.",
        why: "Spring is the reason they blossomed. Because brings the reason.",
        options: ["so", "or", "because", "but"],
      },
      {
        prompt: "It rained, ___ the yard got wet.",
        why: "The wet yard is the effect. So brings it.",
        options: ["because", "so", "or", "whether"],
      },
      {
        prompt: "“He stayed home because he was ill.” What is the cause?",
        why: "Because points to the reason: he was ill. Staying home is the effect.",
        options: ["that he stayed home", "that he was ill", "the comma", "the word home"],
      },
      {
        prompt: "“A strong wind blew, so they closed the windows.” What is the effect?",
        why: "The wind is the cause. Closing the windows is what happened.",
        options: ["that the wind blew", "that they closed the windows", "the island", "the word strong"],
      },
      {
        prompt: "Which two words join a cause with an effect?",
        why: "Because and so do this job. Above and blue do not join sentences.",
        options: ["because", "so", "above", "blue"],
      },
    ],
  },
  "st-letter": {
    title: "A letter",
    skill: "Greeting, news, closing, name",
    lesson: "A letter has an order. First the greeting, such as “Dear grandmother”. Then the news. Then the closing, such as “Love”, and at the end the name of the person writing.",
    questions: [
      {
        prompt: "Put the parts of the letter in order.",
        why: "First who we greet, then the news, then the closing, and at the end the name.",
        parts: ["Dear grandmother,", "Today we went to the sea.", "Love,", "Anna"],
      },
      { prompt: "The greeting goes…", why: "We open the letter with the person we are greeting.", options: ["at the start", "after the name", "in the middle of a number", "never"] },
      {
        prompt: "The name of the person writing goes…",
        why: "We finish with the closing and sign with the name.",
        options: ["before the greeting", "in the place of the greeting", "above the name of the country", "at the end"],
      },
      { prompt: "“Love” in a letter is…", why: "It is the way we say goodbye, before the name.", options: ["the greeting at the start", "the closing", "the address", "the date"] },
      {
        prompt: "Which one is a greeting?",
        why: "“Dear dad” speaks to someone. The other sentences are a fact, a sum or a command.",
        options: ["Dear dad,", "Limassol is a city.", "2 + 2 = 4", "Turn off the light."],
      },
    ],
  },
  "a-doubles": {
    title: "Doubles",
    skill: "The number twice",
    lesson: "A double is the same number twice. Double 3 is 3 + 3, which is 6. Double 5 is 10.",
    questions: [
      { prompt: "3 + 3 = ?", why: "Two times 3 makes 6." },
      { prompt: "4 + 4 = ?", why: "Two times 4 makes 8." },
      { prompt: "What is double 2?", why: "2 + 2 = 4." },
      { prompt: "What is double 5?", why: "5 + 5 = 10. Two fives make 10." },
      { prompt: "1 + 1 = ?", why: "Two times 1 makes 2." },
    ],
  },
  "b-even": {
    title: "Even and odd",
    skill: "Pairs, and one left over",
    lesson: "An even number splits into pairs with nobody left over. It ends in 0, 2, 4, 6 or 8. An odd number ends in 1, 3, 5, 7 or 9.",
    questions: [
      { prompt: "Which number is even?", why: "4 ends in 4, so it is even. The others end in 3, 5 and 7." },
      { prompt: "Which number is odd?", why: "9 ends in 9. 2, 8 and 10 are even." },
      { prompt: "Which final digit shows an even number?", why: "6 is one of 0, 2, 4, 6 and 8." },
      { prompt: "The number 15 is odd.", why: "15 ends in 5. Numbers that end in 5 are odd.", options: ["True", "False"] },
      { prompt: "Which two numbers are even?", why: "2 and 8 end in an even digit. 7 and 5 are odd.", options: ["2", "7", "8", "5"] },
    ],
  },
  "c-length": {
    title: "Metres and centimetres",
    skill: "1 metre is 100 centimetres",
    lesson: "A metre measures longer lengths. A centimetre measures shorter ones. 1 metre is 100 centimetres. Half a metre is 50 centimetres.",
    questions: [
      { prompt: "How many centimetres are in 1 metre?", why: "1 metre = 100 centimetres." },
      { prompt: "How many centimetres are in 2 metres?", why: "2 × 100 = 200 centimetres." },
      { prompt: "How many centimetres are in half a metre?", why: "Half of 100 is 50." },
      {
        prompt: "Which length is longer?",
        why: "1 metre is 100 centimetres. 100 is more than 40 and more than 4.",
        options: ["40 centimetres", "1 metre", "they are the same", "4 centimetres"],
      },
      { prompt: "3 metres are…", why: "3 × 100 = 300 centimetres.", options: ["30 centimetres", "100 centimetres", "300 centimetres", "3 centimetres"] },
    ],
  },
  "d-mirror": {
    title: "Symmetry",
    skill: "One side the mirror of the other",
    lesson: "A shape has a line of symmetry when it folds exactly onto itself. A square and a circle have such lines. A triangle with three different sides does not.",
    questions: [
      {
        prompt: "Which shape folds exactly down the middle?",
        why: "A square has equal sides and folds exactly. A scribble does not.",
        options: ["a random scribble", "the square", "a torn paper with no shape", "an open line"],
      },
      { prompt: "A circle has many lines of symmetry.", why: "Every straight line through the centre of a circle is a line of symmetry.", options: ["True", "False"] },
      {
        prompt: "The two wings of a butterfly often match like a mirror.",
        why: "The line down the middle of the body separates two sides that match.",
        options: ["True", "False"],
      },
      {
        prompt: "A capital A, cut vertically down the middle, has two parts that match.",
        why: "The vertical line down the middle of A is a line of symmetry.",
        options: ["True", "False"],
      },
      {
        prompt: "Which shape has no line of symmetry?",
        why: "When all three sides are different, no fold brings the shape onto itself.",
        options: ["the circle", "the square", "a triangle with three different sides", "a capital A"],
      },
    ],
  },
  "e-steps": {
    title: "Order of operations",
    skill: "Brackets first, then × and ÷",
    lesson: "First whatever is inside the brackets. Then multiplication and division. Last, addition and subtraction, from left to right. 2 + 3 × 4 makes 14, not 20.",
    questions: [
      { prompt: "What is 2 + 3 × 4?", why: "First 3 × 4 = 12. Then 2 + 12 = 14." },
      { prompt: "10 − 2 × 3 = ?", why: "First 2 × 3 = 6. Then 10 − 6 = 4. We do not do 10 − 2 first." },
      { prompt: "What is 20 ÷ 4 + 1?", why: "First 20 ÷ 4 = 5. Then 5 + 1 = 6." },
      { prompt: "(2 + 3) × 4 = ?", why: "The brackets come first: 2 + 3 = 5. Then 5 × 4 = 20." },
      { prompt: "8 − 3 + 2 = ?", why: "Addition and subtraction go from the left: 8 − 3 = 5, and 5 + 2 = 7." },
    ],
  },
  "st-chance": {
    title: "Chance",
    skill: "Certain, likely, unlikely, impossible",
    lesson: "Certain always happens. Impossible never happens. Likely can happen, and unlikely happens rarely. An ordinary die has only the faces 1 to 6, so 7 is impossible.",
    questions: [
      {
        prompt: "On an ordinary die, rolling a 7 is…",
        why: "The faces are 1, 2, 3, 4, 5 and 6. 7 is not there, so it cannot come up.",
        options: ["certain", "likely", "unlikely", "impossible"],
      },
      {
        prompt: "From a bag that has only red balls, the ball you draw is red. This is…",
        why: "There is no other ball. Red will come out every time.",
        options: ["certain", "unlikely", "impossible", "half"],
      },
      {
        prompt: "On a fair coin, the two sides have the same chance.",
        why: "Fair means neither side is favoured. The chance is the same.",
        options: ["True", "False"],
      },
      {
        prompt: "A bag has 8 green balls and 1 yellow ball. Which colour is more likely?",
        why: "There are more green balls, so we have more chances of drawing green.",
        options: ["green", "yellow", "both the same", "neither colour"],
      },
      {
        prompt: "Rain at midday in August in Cyprus is usually…",
        why: "In August rain is rare, not impossible. Rare means unlikely, not that it never happens.",
        options: ["certain every day", "unlikely", "impossible, because it has never rained", "the only thing that happens in August"],
      },
    ],
  },
  "a-senses": {
    title: "The senses",
    skill: "Eyes, ears, nose, tongue, hands",
    lesson: "We have five senses. With our eyes we see, with our ears we hear, with our nose we smell, with our tongue we taste and with our hands we touch.",
    questions: [
      {
        prompt: "Match the body part with what it does.",
        why: "Each sense has its part. Eyes do not hear and ears do not see.",
        pairs: [
          ["eyes", "we see"],
          ["ears", "we hear"],
          ["nose", "we smell"],
          ["hands", "we touch"],
        ],
      },
      { prompt: "What do we taste with?", why: "The tongue is the sense of taste.", options: ["our ears", "our tongue", "our hair", "our knees"] },
      { prompt: "Ears are for…", why: "With our ears we hear sounds.", options: ["seeing colours", "hearing", "smelling bread", "counting to 10"] },
      { prompt: "How many senses did we learn?", why: "Sight, hearing, smell, taste and touch: five.", options: ["2", "3", "5", "10"] },
      { prompt: "What do we see light with?", why: "We catch light with our eyes.", options: ["our eyes", "our ears", "our nose", "our tongue"] },
    ],
  },
  "b-food": {
    title: "Food",
    skill: "Fruit, vegetable, cheese, water",
    lesson: "An apple is a fruit and a tomato is a vegetable. Halloumi is a cheese from Cyprus. Water is the drink of every day. We eat fruit and vegetables often.",
    questions: [
      {
        prompt: "Match the food with its kind.",
        why: "Each food belongs to its kind. Halloumi is not a fruit and water is not cheese.",
        pairs: [
          ["apple", "fruit"],
          ["tomato", "vegetable"],
          ["halloumi", "cheese"],
          ["water", "a drink"],
        ],
      },
      { prompt: "Halloumi is…", why: "It is cheese. People make it in Cyprus.", options: ["a fruit", "cheese", "a drink", "a vegetable"] },
      {
        prompt: "Which drink fits every day?",
        why: "Water is the usual drink. A sweet fizzy drink is not for every hour.",
        options: ["water", "only a sweet fizzy drink", "nothing", "juice made of colour"],
      },
      { prompt: "Which of these is a fruit?", why: "An apple is a fruit. Bread, halloumi and water are not.", options: ["bread", "an apple", "halloumi", "water"] },
      {
        prompt: "Which two are fruit?",
        why: "The apple and the banana are fruit. Halloumi is cheese and bread is not a fruit.",
        options: ["apple", "banana", "halloumi", "bread"],
      },
    ],
  },
  "c-water": {
    title: "The water cycle",
    skill: "Sea, cloud, rain",
    lesson: "The sun heats the sea and the water rises as vapour. High up it becomes a cloud. Then rain falls and the water returns to the land and the sea. In summer in Cyprus this cycle brings little rain.",
    questions: [
      {
        prompt: "Put the steps in order, from the sun to the rain.",
        why: "First the heat, then the vapour, then the cloud and at the end the rain.",
        parts: ["The sun heats the water", "The water rises", "It becomes a cloud", "Rain falls"],
      },
      {
        prompt: "What does the sun do in this cycle?",
        why: "The sun’s heat lifts the water as vapour.",
        options: ["it cools the sea", "it heats the water", "it makes the salt on the plate", "it puts the clouds out forever"],
      },
      {
        prompt: "Where does rain fall from?",
        why: "A cloud is water that has gathered up high. Rain falls from there.",
        options: ["from the cloud", "from the root of a tree", "from a closed bottle", "from the moon"],
      },
      {
        prompt: "In summer in Cyprus the cycle brings…",
        why: "Summer is dry. Most of the rain comes in the other seasons.",
        options: ["rain every midday", "little rain", "snow on the beach", "a new sea"],
      },
      {
        prompt: "Rainwater…",
        why: "That is why we call it a cycle: the water moves and comes back.",
        options: ["vanishes and is never water again", "returns to the land and the sea", "stays a cloud forever", "becomes stone"],
      },
    ],
  },
  "d-chain": {
    title: "Who eats what",
    skill: "From the sun to the plate",
    lesson: "The carob tree takes light from the sun and makes its food. A goat eats plants. People take food from the goat, such as milk. Without plants, the goat has nothing to eat.",
    questions: [
      {
        prompt: "Put the chain in order, from the light to the person.",
        why: "Light feeds the plant, the plant feeds the goat, and the goat gives food to the person.",
        parts: ["sun", "carob tree", "goat", "person"],
      },
      { prompt: "The carob tree gets its energy from…", why: "Plants need light to make their food.", options: ["the sun", "milk", "a car", "the dark"] },
      {
        prompt: "If the plants disappear, the goat…",
        why: "A goat eats plants. Without them it has no food.",
        options: ["has more food", "has less food", "needs no food at all", "becomes a plant"],
      },
      { prompt: "A carob tree is…", why: "It is a tree. A tree is a plant.", options: ["an animal", "a plant", "a stone", "a cloud"] },
      {
        prompt: "Where does this chain start?",
        why: "Without light the plant does not make food, and the chain does not start.",
        options: ["from the light of the sun", "from an empty plate", "from the dark", "from a machine"],
      },
    ],
  },
  "e-sky": {
    title: "Day, year, moon",
    skill: "The Earth turns",
    lesson: "The Earth turns around itself once a day, and so we have day and night. It goes around the sun once a year. The moon has no light of its own: it is lit by the sun. The stars are distant suns.",
    questions: [
      {
        prompt: "Why do we have day and night?",
        why: "One side of the Earth faces the sun and has day. The other has night. Then they change.",
        options: ["because the sun goes out at night", "because the Earth turns around itself", "because the moon covers the sun every night", "because Cyprus leaves the Earth"],
      },
      {
        prompt: "One full trip of the Earth around the sun is…",
        why: "The journey around the sun takes one year.",
        options: ["one hour", "one day", "one year", "one minute"],
      },
      {
        prompt: "The moon shines because…",
        why: "The light belongs to the sun. The moon sends it back towards us.",
        options: ["it burns like the sun", "it reflects the sun’s light", "it is a lamp of the city", "it is closer than the clouds only in the daytime"],
      },
      { prompt: "The stars are distant suns.", why: "Each star is a sun that burns, like our own sun, much farther away.", options: ["True", "False"] },
      {
        prompt: "The Earth’s turn around itself takes about…",
        why: "One such turn is the day and the night together, about 24 hours.",
        options: ["one minute", "one hour", "one day", "one year"],
      },
    ],
  },
  "st-sea": {
    title: "The Mediterranean",
    skill: "The island and its neighbours",
    lesson: "Cyprus is an island in the eastern Mediterranean. It has sea around it. Turkey is to the north, Egypt to the south, Greece to the west and Syria to the east. The Atlantic is a different ocean.",
    questions: [
      {
        prompt: "Which sea is Cyprus in?",
        why: "Cyprus is an island in the eastern Mediterranean.",
        options: ["the Mediterranean", "the Atlantic", "a lake in Troodos", "no sea"],
      },
      {
        prompt: "Match the neighbour with the direction from Cyprus.",
        why: "North, south, west and east. Greece is to the west, not joined to the island.",
        pairs: [
          ["Turkey", "north"],
          ["Egypt", "south"],
          ["Greece", "west"],
          ["Syria", "east"],
        ],
      },
      { prompt: "An island means that around it there is…", why: "The sea closes the island on every side.", options: ["only desert", "sea", "a second island stuck to it", "a wall"] },
      {
        prompt: "For Cyprus, the Atlantic is…",
        why: "The island’s sea is the Mediterranean. The Atlantic is beyond it.",
        options: ["the sea that closes around it", "a different ocean", "a lake in Nicosia", "the river of Troodos"],
      },
      {
        prompt: "Greece, like Cyprus, is bordered by…",
        why: "Both places are in the Mediterranean. Greece lies to the west of Cyprus.",
        options: ["only the Atlantic", "the Mediterranean", "a lake with no outlet", "no sea at all"],
      },
    ],
  },
  "c-oldgames": {
    title: "Old games",
    skill: "What they played, and what stayed",
    lesson: "Before telephones, children played with what they had. Astragaloi were small bones. A hoop was a ring they rolled. Hide and seek is still played.",
    questions: [
      {
        prompt: "Match the game with how it was played.",
        why: "Each game had its object or its movement.",
        pairs: [
          ["knucklebones", "with small bones"],
          ["a hoop", "they rolled a ring"],
          ["hide and seek", "they hid and looked"],
          ["skipping", "they jumped a rope"],
        ],
      },
      {
        prompt: "Which of these do we still play often?",
        why: "Hide and seek stayed. It does not need a screen.",
        options: ["hide and seek", "only knucklebones at the desk", "a game that vanished completely", "nothing from long ago"],
      },
      {
        prompt: "Children played before telephones existed.",
        why: "Play is older than the telephone. The objects changed, not the need to play.",
        options: ["True", "False"],
      },
      { prompt: "Knucklebones were…", why: "They threw the small bones and counted how they landed.", options: ["an oil lamp", "a game with small bones", "a castle", "a coin"] },
      {
        prompt: "Which sentence is the most accurate?",
        why: "The history of play keeps what still serves us and leaves behind what changed.",
        options: [
          "No old game is played today.",
          "Some games stayed and some changed.",
          "Children started playing only when the telephone arrived.",
          "The hoop was a book.",
        ],
      },
    ],
  },
  "d-castles": {
    title: "Castles",
    skill: "Kolossi, Limassol, Kyrenia",
    lesson: "Castles protected a place and a harbour. Kolossi castle is near Limassol. Limassol castle is inside the old town. Kyrenia castle stands in its harbour. Today we visit them.",
    questions: [
      {
        prompt: "Match the castle with its place.",
        why: "Three castles, three places. Kolossi is not inside the old town of Limassol.",
        pairs: [
          ["Kolossi", "near Limassol"],
          ["Limassol", "in the old town"],
          ["Kyrenia", "in Kyrenia harbour"],
        ],
      },
      {
        prompt: "Why were castles built?",
        why: "The high wall and their position guarded people, a road or a harbour.",
        options: ["to protect the place", "to be schools", "only to hold rainwater", "to be a fruit market"],
      },
      {
        prompt: "What do we do at castles today?",
        why: "They are places of history. We go to see what remains.",
        options: ["we visit them", "we use them as new schools", "we pull them down every year", "we light them like oil lamps"],
      },
      { prompt: "Kolossi castle is…", why: "It is in the countryside, near Limassol, not inside the old town.", options: ["near Limassol", "in the middle of the sea", "in Athens", "on a ship"] },
      {
        prompt: "Which sentence is correct?",
        why: "The stone and the position set them apart from a new building. Kyrenia castle is in the harbour.",
        options: [
          "The castles were built yesterday.",
          "They are old stone buildings that protected the place.",
          "Kyrenia castle is on a mountain with no sea.",
          "No castle has a harbour near it.",
        ],
      },
    ],
  },
  "e-walls": {
    title: "The walls of Nicosia",
    skill: "Venetian, eleven bastions, three gates",
    lesson: "The walls around old Nicosia were built by the Venetians in the 16th century. They are star-shaped and have eleven bastions. Three gates pass through them: Famagusta, Paphos and Kyrenia.",
    questions: [
      { prompt: "Who built these walls?", why: "They are the Venetian walls of Nicosia.", options: ["the Venetians", "the pupils of a school", "the fishermen of one day", "nobody, they grew by themselves"] },
      { prompt: "How many bastions do they have?", why: "There are eleven bastions. There are three gates, and we do not mix the gates up with the bastions.", options: ["3", "7", "11", "24"] },
      {
        prompt: "Which are the three gates?",
        why: "Three gates: Famagusta, Paphos and Kyrenia. The walls have eleven bastions, not eleven gates.",
        options: ["Famagusta, Paphos and Kyrenia", "Limassol, Larnaca and Troodos", "Athens, Rome and Paris", "only one, with no name"],
      },
      {
        prompt: "What shape are the walls from above?",
        why: "The bastions jut outward and give the shape of a star.",
        options: ["a star", "a perfect circle with no corners", "a square school", "a straight line"],
      },
      { prompt: "The Venetian walls were built in the 16th century.", why: "They belong to the 16th century, not to the city that later spread outside them.", options: ["True", "False"] },
    ],
  },
  "st-sites": {
    title: "Places we visit",
    skill: "Choirokoitia, mosaics, wall paintings",
    lesson: "Choirokoitia is a Neolithic village of round stone houses, older than the ancient kingdoms. In Paphos, Roman mosaics survive, pictures made of small stones. In Troodos, churches keep wall paintings, pictures on the wall.",
    questions: [
      {
        prompt: "Match the place with what sets it apart.",
        why: "Three places, three different traces. They are not all from the same time.",
        pairs: [
          ["Choirokoitia", "round stone houses"],
          ["Paphos", "Roman mosaics"],
          ["Troodos", "churches with wall paintings"],
        ],
      },
      {
        prompt: "Choirokoitia is…",
        why: "People lived there in round houses long before the city-kingdoms.",
        options: ["newer than 1960", "older than the ancient kingdoms", "a Venetian castle", "a gate of Nicosia"],
      },
      { prompt: "A mosaic is…", why: "Small stones, one beside another, make the picture.", options: ["a picture made of small stones", "a song", "a coin", "a cloud"] },
      { prompt: "A wall painting is…", why: "A wall painting is a picture on the wall.", options: ["a picture on a wall", "a kind of ship", "a map of the sea", "a metal"] },
      {
        prompt: "Where are these places?",
        why: "Choirokoitia, Paphos and Troodos are places on the island. We can visit them.",
        options: ["in Cyprus", "only in Athens", "on another island, far from the Mediterranean", "on the moon"],
      },
    ],
  },
};
