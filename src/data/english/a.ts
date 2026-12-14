import { input, match, multi, order, pick } from "../build";
import type { Topic } from "../types";

export const englishA: Topic[] = [
  {
    id: "en-a-letters",
    grade: "a",
    subject: "language",
    title: "Letters",
    skill: "Capital and small letters",
    emoji: "🔤",
    lesson:
      "Every letter has a capital and a small shape. A big A and a small a are the same letter. We use capitals at the start of names, like Anna.",
    questions: [
      match(
        "Match each capital letter to its small letter.",
        [
          ["A", "a"],
          ["B", "b"],
          ["D", "d"],
          ["E", "e"],
        ],
        "Each capital letter has a small partner. They make the same sound.",
      ),
      pick(
        "Which is the small letter for M?",
        ["n", "m", "w", "u"],
        1,
        "Small m has two humps, just like big M has two peaks.",
      ),
      pick(
        "Which is the capital letter for r?",
        ["P", "B", "R", "K"],
        2,
        "Small r grows up into capital R.",
      ),
      multi(
        "Which of these are capital letters?",
        ["T", "e", "H", "k", "L"],
        [0, 2, 4],
        "T, H and L are capital letters. Small e and small k are not.",
      ),
      pick(
        "Which pair is the same letter?",
        ["G and g", "G and q", "P and b", "D and b"],
        0,
        "G and g are the same letter. One is a capital and one is small.",
      ),
    ],
  },
  {
    id: "en-a-sounds",
    grade: "a",
    subject: "language",
    title: "First sounds",
    skill: "Which letter a word starts with",
    emoji: "🔈",
    lesson:
      "Say a word slowly and listen to the very first sound. 'Sun' starts with a sss sound, so it starts with the letter s.",
    questions: [
      pick(
        "Which letter does 🍎 apple start with?",
        ["a", "e", "p", "l"],
        0,
        "Apple starts with the sound a, so the first letter is a.",
      ),
      pick(
        "Which letter does 🐟 fish start with?",
        ["s", "f", "h", "v"],
        1,
        "Fish starts with a fff sound. That is the letter f.",
      ),
      match(
        "Match each picture to its first letter.",
        [
          ["🐝", "b"],
          ["☀️", "s"],
          ["🐮", "c"],
          ["🥚", "e"],
        ],
        "Bee starts with b, sun with s, cow with c and egg with e.",
      ),
      multi(
        "Which words start with m?",
        ["Mum", "moon", "nose", "milk", "sun"],
        [0, 1, 3],
        "Mum, moon and milk all start with a mmm sound. Nose starts with n.",
      ),
      pick(
        "Which word starts with the same sound as 🐍 snake?",
        ["cake", "sock", "nut", "rain"],
        1,
        "Snake and sock both start with s.",
      ),
    ],
  },
  {
    id: "en-a-cvc",
    grade: "a",
    subject: "language",
    title: "Sound it out",
    skill: "Three-letter words",
    emoji: "🐱",
    lesson:
      "Many short words have three sounds. Say each sound, then blend them together: c-a-t makes cat!",
    questions: [
      order(
        "Build the word for 🐱.",
        ["c", "a", "t"],
        "c-a-t. Blend the sounds and you get cat.",
        "syllable",
      ),
      order(
        "Build the word for 🐷.",
        ["p", "i", "g"],
        "p-i-g. Blend the sounds and you get pig.",
        "syllable",
      ),
      pick(
        "Sound it out: b-e-d. Which word is it?",
        ["bad", "bed", "bud", "red"],
        1,
        "b-e-d blends together to make bed.",
      ),
      pick(
        "Which picture goes with the word 'hen'?",
        ["🐶", "🐟", "🐔", "🐸"],
        2,
        "A hen is a mother chicken. h-e-n, hen!",
      ),
      multi(
        "Which of these are real words?",
        ["map", "fox", "zib", "pen", "tup"],
        [0, 1, 3],
        "Map, fox and pen are real words. Zib and tup are made-up words.",
      ),
    ],
  },
  {
    id: "en-a-rhymes",
    grade: "a",
    subject: "language",
    title: "Rhymes",
    skill: "Words that sound the same at the end",
    emoji: "🎵",
    lesson:
      "Words rhyme when they sound the same at the end. Cat and hat rhyme. Sun and run rhyme too!",
    questions: [
      pick(
        "Which word rhymes with cat?",
        ["hat", "cup", "dog", "cot"],
        0,
        "Cat and hat both end with -at.",
      ),
      pick(
        "Which word rhymes with sun?",
        ["sit", "sea", "run", "sand"],
        2,
        "Sun and run both end with -un.",
      ),
      match(
        "Match the words that rhyme.",
        [
          ["pig", "wig"],
          ["bed", "red"],
          ["log", "frog"],
          ["cake", "lake"],
        ],
        "Rhyming words have the same sound at the end, like pig and wig.",
      ),
      multi(
        "Which words rhyme with pen?",
        ["ten", "hen", "pan", "men", "pin"],
        [0, 1, 3],
        "Ten, hen and men end with -en, just like pen.",
      ),
      pick(
        "Which pair of words rhymes?",
        ["bee and bat", "sun and sea", "bee and tree", "dog and duck"],
        2,
        "Bee and tree both end with the same ee sound.",
      ),
    ],
  },
  {
    id: "en-a-words",
    grade: "a",
    subject: "language",
    title: "First words",
    skill: "Pictures and words",
    emoji: "🍎",
    lesson:
      "Every picture has a word. Look at the picture, say what it is, then find the word that says it.",
    questions: [
      match(
        "Match each picture to its word.",
        [
          ["🍎", "apple"],
          ["🐶", "dog"],
          ["🏠", "house"],
          ["⚽", "ball"],
        ],
        "Say the name of each picture, then find the word.",
      ),
      pick(
        "What is this? 🍋",
        ["melon", "lemon", "orange", "lion"],
        1,
        "It is a lemon. Cyprus has lots of lemon trees!",
      ),
      pick(
        "Which picture shows a book?",
        ["📖", "🖊️", "🎒", "✏️"],
        0,
        "📖 is a book. We open it to read.",
      ),
      pick(
        "What is this? 🌳",
        ["three", "flower", "grass", "tree"],
        3,
        "It is a tree. Be careful: 'three' is a number!",
      ),
      multi(
        "Which of these words are animals?",
        ["cat", "cup", "horse", "duck", "bed"],
        [0, 2, 3],
        "A cat, a horse and a duck are animals. A cup and a bed are things.",
      ),
    ],
  },
  {
    id: "en-a-colours",
    grade: "a",
    subject: "language",
    title: "Colours",
    skill: "Colour words",
    emoji: "🎨",
    lesson:
      "Colours are all around us. A banana is yellow and grass is green. What is your favourite colour?",
    questions: [
      match(
        "Match each picture to its colour.",
        [
          ["🍌", "yellow"],
          ["🍓", "red"],
          ["🐸", "green"],
          ["🍊", "orange"],
        ],
        "A banana is yellow, a strawberry is red, a frog is green and an orange is orange.",
      ),
      pick(
        "What colour is the sky on a sunny day?",
        ["green", "blue", "pink", "brown"],
        1,
        "On a sunny day the sky is blue.",
      ),
      pick(
        "Red and yellow paint mixed together make…",
        ["purple", "green", "orange", "black"],
        2,
        "Red and yellow make orange, like the colour of an orange.",
      ),
      multi(
        "Which things are often green?",
        ["grass", "a leaf", "the sun", "a frog", "snow"],
        [0, 1, 3],
        "Grass, leaves and frogs are green. The sun is yellow and snow is white.",
      ),
      pick(
        "Which word is a colour?",
        ["puppy", "pencil", "purple", "pepper"],
        2,
        "Purple is a colour. The others are a puppy, a pencil and a pepper.",
      ),
    ],
  },
  {
    id: "en-a-family",
    grade: "a",
    subject: "language",
    title: "My family",
    skill: "Family words",
    emoji: "👨‍👩‍👧",
    lesson:
      "Our family are the people who love and look after us. Mum, Dad, brother, sister, Grandma and Grandad are family words.",
    questions: [
      match(
        "Match each picture to the family word.",
        [
          ["👩", "Mum"],
          ["👨", "Dad"],
          ["👵", "Grandma"],
          ["👴", "Grandad"],
        ],
        "Grandma and Grandad are older, so they have grey hair in the pictures.",
      ),
      pick(
        "Your mum's mum is your…",
        ["sister", "grandma", "aunt", "cousin"],
        1,
        "Your mum's mum is your grandma.",
      ),
      pick(
        "Nikos is a boy. His sister is Maria. Nikos is Maria's…",
        ["brother", "sister", "dad", "grandad"],
        0,
        "Nikos is a boy in the same family, so he is Maria's brother.",
      ),
      multi(
        "Which words are people in a family?",
        ["sister", "brother", "table", "baby", "garden"],
        [0, 1, 3],
        "A sister, a brother and a baby are people. A table and a garden are not.",
      ),
      order(
        "Put the words in order to make a sentence.",
        ["I", "love", "my", "family."],
        "I love my family. It starts with a capital I and ends with a full stop.",
        "word",
      ),
    ],
  },
  {
    id: "en-a-actions",
    grade: "a",
    subject: "language",
    title: "Doing words",
    skill: "Run, jump, eat, sleep",
    emoji: "🏃",
    lesson:
      "Some words tell us what someone is doing. Run, jump, eat and sleep are doing words. Can you jump?",
    questions: [
      match(
        "Match each picture to its doing word.",
        [
          ["🏃", "run"],
          ["😴", "sleep"],
          ["🍽️", "eat"],
          ["🏊", "swim"],
        ],
        "Look at what each picture is doing, then find the word.",
      ),
      pick(
        "A frog can ___ high.",
        ["sleep", "jump", "read", "cook"],
        1,
        "Frogs have strong legs, so they can jump high.",
      ),
      pick(
        "At night I go to bed and ___.",
        ["swim", "kick", "sleep", "climb"],
        2,
        "We go to bed to sleep.",
      ),
      multi(
        "Which of these are doing words?",
        ["run", "hop", "bag", "sing", "hat"],
        [0, 1, 3],
        "You can run, hop and sing. A bag and a hat are things.",
      ),
      order(
        "Put the words in order to make a sentence.",
        ["I", "can", "run", "fast."],
        "I can run fast. 'Run' is the doing word.",
        "word",
      ),
    ],
  },
  {
    id: "en-a-read",
    grade: "a",
    subject: "language",
    title: "I can read",
    skill: "Short sentences",
    emoji: "📖",
    lesson:
      "Read slowly, one word at a time. Then read the whole sentence again. Ask yourself: who is it about and what happens?",
    questions: [
      pick(
        "What colour is the ball?",
        ["blue", "red", "green", "yellow"],
        1,
        "The story says Maria has a red ball.",
        "Maria has a red ball. She takes it to the beach. Her dog runs after the ball.",
      ),
      pick(
        "Where does Maria go?",
        ["to school", "to the shop", "to the beach", "to bed"],
        2,
        "She takes the ball to the beach.",
        "Maria has a red ball. She takes it to the beach. Her dog runs after the ball.",
      ),
      pick(
        "Who runs after the ball?",
        ["the dog", "Maria", "the cat", "Mum"],
        0,
        "The story says her dog runs after the ball.",
        "Maria has a red ball. She takes it to the beach. Her dog runs after the ball.",
      ),
      order(
        "Put the words in order to make a sentence.",
        ["The", "sun", "is", "hot."],
        "The sun is hot. It starts with a capital letter and ends with a full stop.",
        "word",
      ),
      multi(
        "Which pets does Andreas have?",
        ["a cat", "a fish", "a dog", "a bird"],
        [0, 1],
        "Andreas has a cat and a fish. There is no dog or bird.",
        "Andreas has a cat and a fish.",
      ),
    ],
  },
  {
    id: "en-a-count",
    grade: "a",
    subject: "language",
    title: "How many words",
    skill: "Counting words in a sentence",
    emoji: "✋",
    lesson:
      "A sentence is made of words. There is a space between each word. Point to each word and count: I – like – cats has 3 words.",
    questions: [
      input(
        "How many words are in this sentence? I like dogs.",
        ["3"],
        "I – like – dogs. That is 3 words.",
      ),
      input(
        "How many words are in this sentence? The dog is big.",
        ["4"],
        "The – dog – is – big. That is 4 words.",
      ),
      input(
        "How many words are in this sentence? Eleni can see the sea.",
        ["5"],
        "Eleni – can – see – the – sea. That is 5 words.",
      ),
      order(
        "Put the words in order to make a sentence.",
        ["I", "have", "a", "pet."],
        "I have a pet. That sentence has 4 words.",
        "word",
      ),
      multi(
        "Which sentences have 3 words?",
        ["I like milk.", "Dad is tall.", "I swim.", "We can play here."],
        [0, 1],
        "'I like milk.' and 'Dad is tall.' have 3 words. 'I swim.' has 2 and the last one has 4.",
      ),
    ],
  },
  {
    id: "en-a-last",
    grade: "a",
    subject: "language",
    title: "The last sound",
    skill: "Which letter a word ends with",
    emoji: "🔚",
    lesson:
      "Say a word slowly and listen to the very end. 'Cat' ends with a t sound, so the last letter is t.",
    questions: [
      pick(
        "Which letter does 🐱 cat end with?",
        ["c", "a", "t", "k"],
        2,
        "c-a-t. The last sound is t.",
      ),
      pick(
        "What is the last sound in bus?",
        ["b", "s", "u", "z"],
        1,
        "b-u-s. The last sound is s.",
      ),
      match(
        "Match each word to its last letter.",
        [
          ["dog", "g"],
          ["sun", "n"],
          ["cup", "p"],
          ["bed", "d"],
        ],
        "Say each word slowly and listen to the end.",
      ),
      multi(
        "Which words end with t?",
        ["hat", "pot", "pin", "net", "mud"],
        [0, 1, 3],
        "Hat, pot and net end with t. Pin ends with n and mud ends with d.",
      ),
      pick(
        "Which word ends with the same sound as map?",
        ["man", "cap", "mat", "pan"],
        1,
        "Map and cap both end with p.",
      ),
    ],
  },
  {
    id: "en-a-names",
    grade: "a",
    subject: "language",
    title: "Names",
    skill: "Capital letters for names",
    emoji: "📛",
    lesson:
      "Names of people, pets and places start with a capital letter. We write Eleni, not eleni, and Limassol, not limassol.",
    questions: [
      pick(
        "Which name is written the right way?",
        ["eleni", "Eleni", "eLENI", "elenI"],
        1,
        "A name starts with a capital letter: Eleni.",
      ),
      multi(
        "Which words should start with a capital letter?",
        ["limassol", "andreas", "apple", "maria", "table"],
        [0, 1, 3],
        "Limassol is a place, and Andreas and Maria are people, so they need capitals.",
      ),
      pick(
        "Which sentence is written the right way?",
        ["I live in limassol.", "i live in limassol.", "I live in Limassol.", "I live In limassol."],
        2,
        "The sentence starts with a capital I, and the place name Limassol has a capital L.",
      ),
      match(
        "Match each name to what it is.",
        [
          ["Nikos", "a boy"],
          ["Maria", "a girl"],
          ["Paphos", "a town"],
          ["Rex", "a dog"],
        ],
        "People, towns and pets all have names, and every name starts with a capital letter.",
      ),
      pick(
        "Why does Andreas start with a capital letter?",
        ["It is a long word.", "It is a name.", "It is a doing word.", "It is a colour."],
        1,
        "Andreas is a name, and names always start with a capital letter.",
      ),
    ],
  },
  {
    id: "en-a-and",
    grade: "a",
    subject: "language",
    title: "And",
    skill: "Joining two things",
    emoji: "🤝",
    lesson:
      "The word 'and' joins two things together. I have a cat. I have a dog. We can say: I have a cat and a dog.",
    questions: [
      pick(
        "I have a cat ___ a dog.",
        ["the", "and", "is", "on"],
        1,
        "'And' joins the cat and the dog together.",
      ),
      order(
        "Put the words in order to make a sentence.",
        ["Mum", "and", "Dad", "are", "here."],
        "Mum and Dad are here. 'And' joins Mum and Dad.",
        "word",
      ),
      pick(
        "Which sentence uses the word 'and'?",
        ["I like milk.", "I like juice.", "I like milk and juice.", "Milk is white."],
        2,
        "'I like milk and juice.' joins milk and juice with 'and'.",
      ),
      multi(
        "Eleni has a 🍎 and a 🍌. What does she have?",
        ["an apple", "a banana", "a lemon", "a pear"],
        [0, 1],
        "🍎 is an apple and 🍌 is a banana. 'And' tells us she has both.",
      ),
      pick(
        "Nikos can run. Nikos can jump. Nikos can run ___ jump.",
        ["a", "of", "and", "to"],
        2,
        "'And' joins two sentences into one: Nikos can run and jump.",
      ),
    ],
  },
];
