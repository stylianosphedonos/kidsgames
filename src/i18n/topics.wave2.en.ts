import type { TopicCopy } from "./topics.en";

const pencil =
  "In the morning Eleni lost her pencil in the yard. At midday she looked for it under the lemon tree. In the afternoon she found it beside the cat.";

export const wave2EnTopics: Record<string, TopicCopy> = {
  "a-colors": {
    title: "Colours",
    skill: "Red, yellow, blue, green",
    lesson: "Red, yellow, blue and green are colours. A tomato is red, a lemon is yellow, the sea looks blue on a clear day and a leaf is green.",
    questions: [
      {
        prompt: "Match the colour with what has it.",
        why: "A tomato is red, a lemon is yellow, the sea is blue and a leaf is green.",
        pairs: [
          ["red", "tomato"],
          ["yellow", "lemon"],
          ["blue", "the sea"],
          ["green", "a leaf"],
        ],
      },
      { prompt: "What colour is a lemon?", why: "A lemon is yellow.", options: ["blue", "yellow", "black", "green"] },
      { prompt: "What colour does the sea often look on a clear day?", why: "Under a clear sky the sea looks blue.", options: ["red", "blue", "brown", "black"] },
      { prompt: "What colour are most leaves?", why: "Leaves are usually green.", options: ["green", "blue", "white", "purple"] },
      { prompt: "Milk is…", why: "Milk is white.", options: ["black", "white", "green", "blue"] },
    ],
  },
  "b-spot": {
    title: "Where it is",
    skill: "On, under, in, beside",
    lesson: "On means higher up. Under means lower down. In means inside a closed space. Beside means at the side, very near.",
    questions: [
      {
        prompt: "Match the word with the place.",
        why: "Each word says a different place. Beside is not the same as in.",
        pairs: [
          ["on", "higher up"],
          ["under", "lower down"],
          ["in", "inside a closed space"],
          ["beside", "at the side"],
        ],
      },
      { prompt: "The book is ___ the table.", why: "When it rests on the top surface, it is on the table.", options: ["under", "on", "in", "behind a sea"] },
      { prompt: "The cat is ___ the chair.", why: "Under means on the lower side of the chair.", options: ["on", "under", "inside the wood", "beside the sky"] },
      { prompt: "The pencil is ___ the pencil case.", why: "The pencil case closes it inside.", options: ["beside the sun", "above the school", "in", "under the sea"] },
      { prompt: "The bag is ___ the chair, at its side.", why: "At the side and very near: beside.", options: ["beside", "inside its leg", "under the soil", "on the sun"] },
    ],
  },
  "c-months": {
    title: "The months",
    skill: "Twelve months, and school",
    lesson: "A year has 12 months. It starts in January and ends in December. Summer is June, July and August. In Cyprus school opens in September.",
    questions: [
      {
        prompt: "Put the summer months in order.",
        why: "June, July, August. Then comes September.",
        parts: ["June", "July", "August"],
      },
      { prompt: "How many months are in a year?", why: "From January to December there are 12 months.", options: ["7", "10", "12", "30"] },
      { prompt: "After December comes…", why: "The year starts again from January.", options: ["November", "January", "August", "June"] },
      { prompt: "In Cyprus school opens in…", why: "The school year begins in September.", options: ["July", "September", "December", "May"] },
      {
        prompt: "Which two months are winter months?",
        why: "December and January are in winter. July and August are summer.",
        options: ["December", "January", "July", "August"],
      },
    ],
  },
  "d-arc": {
    title: "Beginning, middle, end",
    skill: "The order of a story",
    lesson: "A story has an order. First the beginning, then the middle, and at the end what happened. If we change the order, the story does not hold.",
    questions: [
      { prompt: "What happened first?", why: "The story opens in the morning, when the pencil was lost.", options: ["she found the pencil", "she looked for it", "she lost it", "she sat beside the cat for no reason"], passage: pencil },
      { prompt: "What happened at the end?", why: "In the afternoon she found it. That is the end.", options: ["she lost it", "she looked for it", "she found it", "she left the village"], passage: pencil },
      { prompt: "Which part is the middle?", why: "The middle is the search under the lemon tree.", options: ["the morning loss", "the search at midday", "the find in the afternoon", "another day at school"], passage: pencil },
      {
        prompt: "A story needs…",
        why: "Without a beginning we do not know what started. Without an end we do not know what happened.",
        options: ["only an end, with no beginning", "a beginning, a middle and an end", "only numbers", "one word"],
      },
      {
        prompt: "Put the events in order.",
        why: "First it was lost, then she looked for it, and at the end she found it.",
        parts: ["she lost the pencil", "she looked for it", "she found it"],
      },
    ],
  },
  "e-voice": {
    title: "Who is speaking",
    skill: "I, or someone else",
    lesson: "When the speaker talks about themselves, they use I: I went, I saw, I ate. When they talk about someone else, the person changes: she went, she saw, she ate. A name, such as Anna, shows who that someone is.",
    questions: [
      { prompt: "“Yesterday I went for a swim.” Who went?", why: "I went belongs to the speaker. The person who says the sentence went.", options: ["someone who is not speaking", "the person who says the sentence", "the sea", "nobody"] },
      { prompt: "“Anna read a book.” Who read?", why: "The name shows Anna. It does not say “I read”.", options: ["the speaker, with no name", "Anna", "the book", "the whole class without Anna"] },
      {
        prompt: "Which sentence does the speaker say about themselves?",
        why: "“I ate” belongs to the speaker. “She ate” is someone else.",
        options: ["She ate an apple.", "I ate an apple.", "Anna ate an apple.", "The apple fell."],
      },
      { prompt: "“I saw” is said by…", why: "I saw means the speaker saw something. She saw is for someone else.", options: ["always another person", "the person who is speaking", "only a city", "the verb with no person"] },
      { prompt: "“We played in the yard.” Who played?", why: "We includes the speaker and others.", options: ["only one child who is not speaking", "the group together with the speaker", "nobody", "only the yard"] },
    ],
  },
  "st-job": {
    title: "The job of a text",
    skill: "It informs, invites, asks, requests",
    lesson: "Every text does a job. One informs, one invites people, one asks and one requests that something be done. “The most delicious” does not inform: it tries to make you want it.",
    questions: [
      {
        prompt: "“The trip is on Friday at 8 in the morning, in the yard.” The text…",
        why: "It says when and where. That is information.",
        options: ["informs", "only asks", "gives a command", "sells a toy"],
      },
      {
        prompt: "“Everybody come on the trip!” The text…",
        why: "Come invites the others to join.",
        options: ["states a year in history", "invites", "explains a fraction", "closes a letter"],
      },
      { prompt: "“Will you come with us?” The text…", why: "The question mark and will you come ask for an answer.", options: ["asks", "gives an order", "tells the end of a story", "counts months"] },
      { prompt: "“Bring a hat and water.” The text…", why: "Bring asks for an action. It is a command.", options: ["asks the time", "informs us about a castle", "asks for something to be done", "describes a mountain"] },
      {
        prompt: "“The most delicious halloumi on the island!” This text tries…",
        why: "“The most delicious” is not a check. It is language that wants to draw you in.",
        options: ["to tell you a year", "to make you want it", "to teach you an addition", "to show you a map"],
      },
    ],
  },
  "a-next": {
    title: "What comes next",
    skill: "Patterns that repeat",
    lesson: "A pattern repeats the same rule. Red, blue, red, blue: the next one is red. If we count 1, 2, 3, 4, the next one is 5.",
    questions: [
      { prompt: "🔴🔵🔴🔵 What comes next?", why: "The row is red, blue, and again. After the second blue comes red." },
      { prompt: "⬛🔺⬛🔺 What comes next?", why: "Square, triangle, square, triangle. The next one is a square." },
      { prompt: "⭐⭐🌙⭐⭐🌙 What comes next?", why: "Two stars and a moon. The row starts again with a star." },
      { prompt: "1, 2, 3, 4, … Which number comes next?", why: "We count one by one. After 4 comes 5." },
      {
        prompt: "Which row repeats?",
        why: "Red and blue take turns. The other rows do not have the same rule.",
        options: ["red, blue, red, blue", "red, red, blue, green", "one, two, ten", "only one yellow"],
      },
    ],
  },
  "b-skip": {
    title: "Skip counting",
    skill: "By 2s, by 5s and by 10s",
    lesson: "Skip counting means we add the same number each time. By 2s: 2, 4, 6, 8. By 5s: 5, 10, 15, 20. By 10s: 10, 20, 30, 40.",
    questions: [
      { prompt: "Put the numbers in order, counting by 2s.", why: "Each time we add 2. 2, 4, 6, 8.", parts: ["2", "4", "6", "8"] },
      { prompt: "We count by 5s. After 15 comes…", why: "15 + 5 = 20. 25 comes one step later." },
      { prompt: "Put the numbers in order, counting by 10s.", why: "Each time we add 10.", parts: ["10", "20", "30", "40"] },
      { prompt: "Which row counts by 10s?", why: "From 10 to 20 to 30 we add 10. The other rows jump by 3s, by 2s or by 5s." },
      { prompt: "In the row 5, 10, 15, 20 we add each time…", why: "10 − 5 = 5, and 15 − 10 = 5. The step is 5." },
    ],
  },
  "c-weight": {
    title: "Kilograms and grams",
    skill: "1 kilogram is 1000 grams",
    lesson: "A kilogram measures heavier things. A gram measures lighter ones. 1 kilogram is 1000 grams. Half a kilogram is 500 grams.",
    questions: [
      { prompt: "How many grams are in 1 kilogram?", why: "1 kilogram = 1000 grams." },
      { prompt: "How many grams are in 2 kilograms?", why: "2 × 1000 = 2000 grams." },
      { prompt: "How many grams are in half a kilogram?", why: "Half of 1000 is 500." },
      {
        prompt: "Which is heavier?",
        why: "1 kilogram is 1000 grams. 1000 is more than 200 and more than 20.",
        options: ["200 grams", "1 kilogram", "they are the same", "20 grams"],
      },
      { prompt: "3 kilograms are…", why: "3 × 1000 = 3000 grams.", options: ["30 grams", "300 grams", "3000 grams", "3 grams"] },
    ],
  },
  "d-round": {
    title: "Rounding",
    skill: "To the nearest ten or hundred",
    lesson: "For the ten, look at the units. 0 to 4: we stay. 5 to 9: we go up to the next ten. For the hundred, look at the tens with the same rule. 38 becomes 40. 140 becomes 100.",
    questions: [
      { prompt: "23 to the nearest ten is…", why: "The units are 3, less than 5. We stay at 20." },
      { prompt: "38 to the nearest ten is…", why: "The units are 8. From 5 upward we go up: 40." },
      { prompt: "45 to the nearest ten is…", why: "The units are 5. 5 rounds up, so 50." },
      { prompt: "160 to the nearest hundred is…", why: "The tens are 6. From 5 upward we go up to the next hundred: 200." },
      { prompt: "140 to the nearest hundred is…", why: "The tens are 4, less than 5. We stay at 100." },
    ],
  },
  "e-grid": {
    title: "The grid",
    skill: "Right first, then up",
    lesson: "In a point (2, 5) the first number says the steps to the right and the second says the steps up. (0, 0) is the corner we start from. A larger first number means further right. A larger second number means higher up.",
    questions: [
      {
        prompt: "Further to the right is…",
        why: "The first number of (4, 1) is 4. The first number of (1, 4) is 1. 4 is further right.",
        options: ["(4, 1)", "(1, 4)", "both the same", "neither, because they have no first number"],
      },
      {
        prompt: "Higher up is…",
        why: "Both have 2 to the right. 4 is higher than 1.",
        options: ["(2, 1)", "(2, 4)", "both the same", "neither"],
      },
      { prompt: "3 steps right and 1 up is written…", why: "Right first, then up: (3, 1).", options: ["(1, 3)", "(3, 1)", "(3, 3)", "(0, 1)"] },
      { prompt: "(0, 0) is the corner we start from.", why: "Zero to the right and zero up: we are still at the start.", options: ["True", "False"] },
      { prompt: "In (2, 5) the steps upward are…", why: "The second number says up. It is 5." },
    ],
  },
  "st-corners": {
    title: "Angles of a triangle",
    skill: "Together they make 180 degrees",
    lesson: "The three angles of every triangle make 180° together. If we know two, we subtract their sum from 180 and find the third. In an equilateral triangle all three are equal: 60° each. Two right angles do not fit, because 90 + 90 have already reached 180.",
    questions: [
      { prompt: "Two angles are 50° and 60°. How many degrees is the third?", why: "50 + 60 = 110. 180 − 110 = 70." },
      { prompt: "In an equilateral triangle, how many degrees is each angle?", why: "All three are equal. 180 ÷ 3 = 60." },
      { prompt: "The other two angles are 90° and 30°. The third is…", why: "90 + 30 = 120. 180 − 120 = 60.", options: ["30°", "60°", "90°", "120°"] },
      { prompt: "A triangle can have two right angles.", why: "90 + 90 = 180. Nothing is left for the third angle, so no such triangle exists.", options: ["True", "False"] },
      { prompt: "The angles 70°, 60° and 50° make a triangle.", why: "70 + 60 + 50 = 180. The sum is exactly what a triangle needs.", options: ["True", "False"] },
    ],
  },
  "a-night": {
    title: "Day and night",
    skill: "Sun, sleep, school",
    lesson: "In the day we see the sun and we go to school. At night the sky is dark, the moon is often visible, and we sleep. The day passes from morning to midday, then to afternoon, and then night comes.",
    questions: [
      {
        prompt: "Put the day in order.",
        why: "Morning, midday, afternoon and then night.",
        parts: ["morning", "midday", "afternoon", "night"],
      },
      { prompt: "When do we see the sun?", why: "The sun is visible in the day.", options: ["in the day", "only at midnight", "never", "only inside a cupboard"] },
      { prompt: "When do we usually sleep?", why: "Night is the time for sleep.", options: ["in the morning at school", "at night", "only at midday in the yard", "when we read standing up"] },
      {
        prompt: "We see the moon more easily…",
        why: "The dark sky shows it more clearly. We do not say it exists only then.",
        options: ["at night", "inside the desk", "under the soil", "in a closed book"],
      },
      { prompt: "School happens…", why: "Lessons are in the day, not in the middle of the night.", options: ["in the day", "at midnight", "only when snow falls on the beach", "never"] },
    ],
  },
  "b-made": {
    title: "What it is made of",
    skill: "Wood, glass, cloth, metal",
    lesson: "Wood comes from a tree. Through glass we see the other side, as in a window. Cloth is soft and becomes clothing. Metal is hard, like many spoons.",
    questions: [
      {
        prompt: "Match the object with its material.",
        why: "Each object is made of the material that suits it.",
        pairs: [
          ["a wooden table", "wood"],
          ["a window pane", "glass"],
          ["a shirt", "cloth"],
          ["a metal spoon", "metal"],
        ],
      },
      { prompt: "Which material comes from a tree?", why: "Wood is the material of the trunk.", options: ["glass", "wood", "water", "air"] },
      {
        prompt: "Through which material do we see the yard without opening the window?",
        why: "Glass is transparent. Cloth is not.",
        options: ["cloth", "glass", "bread", "soil"],
      },
      { prompt: "Which material is usually soft and becomes clothing?", why: "A shirt is made of cloth.", options: ["metal", "stone", "cloth", "glass"] },
      {
        prompt: "A window is not made of…",
        why: "A pane is glass. Cloth does not become a pane.",
        options: ["glass", "cloth", "the material that lets the light through", "a pane"],
      },
    ],
  },
  "c-rooms": {
    title: "The house",
    skill: "Yard, shutter, rooms",
    lesson: "Many Cypriot houses have a yard. Shutters keep out the strong sun. We cook in the kitchen and we sleep in the bedroom. The roof covers the house.",
    questions: [
      {
        prompt: "Match the space with its job.",
        why: "Each part of the house has its job.",
        pairs: [
          ["kitchen", "we cook"],
          ["bedroom", "we sleep"],
          ["yard", "we are outside the rooms"],
          ["roof", "it covers the house"],
        ],
      },
      {
        prompt: "What are shutters for on a hot day?",
        why: "Closed, they cut the strong sun before it enters the room.",
        options: ["they keep out the strong sun", "they bring snow inside", "they are the kitchen", "they open the sea"],
      },
      { prompt: "Where do we sleep?", why: "The bedroom is the room for sleep.", options: ["in the kitchen, on the hob", "in the bedroom", "on the roof", "inside the shutter"] },
      { prompt: "The roof…", why: "The roof is the cover on top.", options: ["covers the house", "is the dinner plate", "is a shutter", "is the yard"] },
      {
        prompt: "Which sentence fits many houses in Cyprus?",
        why: "The yard and the shutters are a usual answer to the sun and the heat.",
        options: ["They never have a yard.", "They have a yard and shutters for the sun.", "The kitchen is always in the sea.", "The roof is a window."],
      },
    ],
  },
  "d-dams": {
    title: "Rivers and dams",
    skill: "Winter water for the summer",
    lesson: "Most rivers in Cyprus run in winter and dry up in summer. Dams hold that water. Kouris is the largest, in the Limassol area. Asprokremmos is a large dam for Paphos. The water goes to houses and fields. We do not play on the wall of a dam.",
    questions: [
      {
        prompt: "Match the name with what sets it apart.",
        why: "Two large dams and the two seasons of the water.",
        pairs: [
          ["Kouris", "the largest, near Limassol"],
          ["Asprokremmos", "a large dam for Paphos"],
          ["winter", "the rivers run more"],
          ["summer", "many rivers dry up"],
        ],
      },
      {
        prompt: "Why do we build dams?",
        why: "A dam stores water for when it does not rain.",
        options: ["to hold water", "so the sea dries up", "so the river becomes a road for cars", "so all the rain leaves at once"],
      },
      {
        prompt: "In summer many rivers in Cyprus…",
        why: "Without rain the bed stays dry, or with very little water.",
        options: ["become the sea", "dry up", "run harder than in winter", "fill with snow on the beach"],
      },
      {
        prompt: "The stored water is used…",
        why: "Houses and crops need it in the dry summer.",
        options: ["for houses and fields", "only to paint walls", "to put out the sun", "for nothing"],
      },
      {
        prompt: "On the wall of a dam…",
        why: "The wall is high and the water is deep. It is not a place for play.",
        options: ["we play and run", "we do not play", "it is the school yard", "we set up a little table"],
      },
    ],
  },
  "e-crops": {
    title: "Crops",
    skill: "Olive, carob, citrus, potato",
    lesson: "The olive gives oil and the carob tree gives carob. The carob tree stands the dry summer. Citrus trees, such as the orange, want warmth and water. The potatoes of the Kokkinochoria are a well-known product of the place. In summer the fields need the water the dams have kept.",
    questions: [
      {
        prompt: "Match the plant with what it gives us.",
        why: "Each crop has its fruit.",
        pairs: [
          ["olive tree", "olive oil"],
          ["carob tree", "carob"],
          ["orange tree", "an orange"],
          ["potato plant", "a potato"],
        ],
      },
      {
        prompt: "Which crop is especially tied to the Kokkinochoria?",
        why: "The Kokkinochoria are known for their potatoes.",
        options: ["snow", "the potato", "the dolphin", "the castle"],
      },
      {
        prompt: "The carob tree…",
        why: "It is a tree common in the place, and it gets by with little water.",
        options: ["wants snow every day", "stands the dry summer", "grows only in the sea", "is not a plant of Cyprus"],
      },
      {
        prompt: "In summer, fields that are watered need…",
        why: "Rain is scarce. The stored water keeps the crops going.",
        options: ["water from the dams and from watering", "only salt", "no water, because the heat waters them", "snow from the beach"],
      },
      { prompt: "The olive tree gives us…", why: "Its fruit becomes oil. It is a food that stayed in the place.", options: ["olive oil", "potatoes", "glass", "metal"] },
    ],
  },
  "st-shake": {
    title: "Earthquake",
    skill: "What we do when the ground shakes",
    lesson: "Cyprus is in a region where the ground can shake. It does not happen every day. While it shakes, in class we duck under the desk and hold on. We stay away from the windows and we do not get into a lift. When it stops, we listen to the teacher.",
    questions: [
      {
        prompt: "While the classroom is shaking, the right thing is to…",
        why: "The desk covers you. Holding on keeps you with it for as long as the shaking lasts.",
        options: ["run outside at once", "duck under the desk and hold on", "get into the lift", "stand beside the window"],
      },
      {
        prompt: "During an earthquake we stay away from…",
        why: "Glass can break. Distance from the window protects us.",
        options: ["the windows", "the floor", "our own hands", "the air"],
      },
      {
        prompt: "The lift in an earthquake…",
        why: "It can stop between floors. We use the stairs only when the shaking has stopped and we are told to.",
        options: ["is the safer way", "we do not use it", "is a shelter", "always stops by itself in the yard"],
      },
      {
        prompt: "An earthquake means that…",
        why: "It is a movement of the ground. In Cyprus it can happen, but not every day.",
        options: ["the ground shakes", "the sun goes out", "the sea becomes a mountain every morning", "the school changes its name"],
      },
      {
        prompt: "When the shaking stops…",
        why: "The teacher says whether we stay or leave calmly. We do not leave on our own while it is still shaking.",
        options: ["I run to the lift", "I listen to the teacher", "I stand at the window to look", "I start running around the classroom"],
      },
    ],
  },
  "c-ports": {
    title: "Ships and harbours",
    skill: "The road of the sea",
    lesson: "On an island many things travel by ship. In ancient times copper and other goods left from the harbours. Today the large harbour for goods is Limassol’s. Larnaca has a harbour too.",
    questions: [
      {
        prompt: "Why were ships important for ancient Cyprus?",
        why: "The sea was the road of trade.",
        options: ["because copper and other goods left on them", "because there was no sea", "because the island was in the middle of a desert", "because the harbours were built yesterday"],
      },
      {
        prompt: "The large harbour for goods today is…",
        why: "Limassol has the island’s main commercial harbour.",
        options: ["in the middle of Troodos", "Limassol’s", "in a yard with no water", "on Olympus"],
      },
      {
        prompt: "Larnaca…",
        why: "Larnaca has a harbour. It is not the main goods harbour, but it is a harbour.",
        options: ["has no coast at all", "also has a harbour", "is a mountain with no sea", "is the same harbour as Kouris"],
      },
      {
        prompt: "An island brings and sends many things…",
        why: "There is sea all around, so the ship is the great road.",
        options: ["by ship", "only by a bicycle on the mountain", "with no sea at all", "through a closed book"],
      },
      {
        prompt: "Which sentence is correct?",
        why: "The road of the sea stayed. The ships changed, not the need for a harbour.",
        options: [
          "Cyprus never had harbours.",
          "In the past and today, harbours join the island to other places.",
          "Copper left by aeroplane in ancient times.",
          "Limassol is far from the sea.",
        ],
      },
    ],
  },
  "d-school": {
    title: "School then",
    skill: "Slate, notebook, one room",
    lesson: "In many villages the school was one room. Children wrote on a slate. Today most schools have many rooms and we write in a notebook. What stayed is the reason: to learn to read and to reckon.",
    questions: [
      {
        prompt: "Match the old or the present with its tool.",
        why: "The tools and the building changed. The job of the school stayed.",
        pairs: [
          ["in the past", "a slate"],
          ["today", "a notebook"],
          ["many villages then", "one room"],
          ["a school today", "many rooms"],
        ],
      },
      {
        prompt: "In many villages, in the past, the school was…",
        why: "One room for all the children was a usual sight. It was not so for every school in a town.",
        options: ["a harbour", "one room", "a dam", "a ship"],
      },
      { prompt: "In the past they often wrote on…", why: "A slate held a few words and was wiped clean. The notebook took its place for every day.", options: ["a slate", "a phone screen", "a dam", "a ship"] },
      {
        prompt: "What stayed the same?",
        why: "Reading and reckoning stayed. The tools changed.",
        options: ["that we learn to read", "that we still write on a slate every morning", "that every school is only one room", "that there are no teachers"],
      },
      {
        prompt: "Which sentence is the most accurate?",
        why: "We keep the purpose and we see what changed around it.",
        options: [
          "Schools never existed.",
          "The tools and the buildings changed, and learning stayed.",
          "Today we write nowhere.",
          "A slate is the notebook of a computer.",
        ],
      },
    ],
  },
  "e-coins": {
    title: "Coins",
    skill: "Mouflon, ship, idol",
    lesson: "Cyprus euro coins have one side shared with the other euro countries and one Cypriot side. On the 1, 2 and 5 cent coins is the mouflon. On the 10, 20 and 50 cent coins is the Kyrenia ship. On the 1 and 2 euro coins is the idol of Pomos. Old coins often showed a king or a symbol of the city.",
    questions: [
      {
        prompt: "Match the picture with the coins it appears on.",
        why: "Three Cypriot pictures, three groups of coins.",
        pairs: [
          ["mouflon", "1, 2 and 5 cents"],
          ["the Kyrenia ship", "10, 20 and 50 cents"],
          ["the idol of Pomos", "1 and 2 euros"],
        ],
      },
      {
        prompt: "On which coin does the Kyrenia ship appear?",
        why: "The ship is on the 10, 20 and 50 cent coins. The small cents have the mouflon and the euros have the idol.",
        options: ["on the 2 cents", "on the 20 cents", "on the 1 euro", "on the 5 cents"],
      },
      { prompt: "The idol of Pomos is on the 1 and 2 euro coins.", why: "It is the Cypriot picture on the two large coins.", options: ["True", "False"] },
      {
        prompt: "An ancient coin can tell us…",
        why: "The picture and the letters on it tie the coin to its place and its time.",
        options: ["the weather next week", "which city or which king struck it", "how many kilograms an apple weighs", "tomorrow’s lesson"],
      },
      {
        prompt: "The other side of a Cypriot euro…",
        why: "One face belongs to Cyprus. The other is the shared face of the euro.",
        options: ["is shared with the other euro countries", "always shows only the mouflon", "is blank", "is only a map of Limassol"],
      },
    ],
  },
  "st-century": {
    title: "The century",
    skill: "100 years, 16th, 20th, 21st",
    lesson: "A century has 100 years. The 16th century is the years from 1501 to 1600: within it, in 1567, the Venetian walls were being built. 1960, independence, is in the 20th century. 2004, the European Union, is in the 21st. The smaller the number of the century, the further back it is.",
    questions: [
      { prompt: "How many years are in a century?", why: "A century means 100 years." },
      { prompt: "1567 belongs to the…", why: "It is inside the years of the 16th century, when the Venetian walls were being built.", options: ["15th century", "16th century", "17th century", "20th century"] },
      { prompt: "1960 belongs to the…", why: "Independence is in the 20th century, not in the century of the walls.", options: ["16th century", "19th century", "20th century", "21st century"] },
      { prompt: "2004 belongs to the…", why: "Joining the European Union is in the 21st century.", options: ["20th century", "21st century", "19th century", "16th century"] },
      {
        prompt: "Which century is older?",
        why: "The 16th is before the 20th and the 21st. The walls are older than independence.",
        options: ["the 21st", "the 20th", "the 16th", "all three are the same"],
      },
    ],
  },
};
