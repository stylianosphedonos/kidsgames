import { input, match, multi, order, pick } from "../build";
import type { Topic } from "../types";

const market =
  "On Saturday, Eleni and her grandad went to the market in Limassol. They bought lemons, tomatoes and a big watermelon. Grandad carried the watermelon because it was heavy. At home, they ate it under the tree.";

export const englishB: Topic[] = [
  {
    id: "en-b-digraphs",
    grade: "b",
    subject: "language",
    title: "Two letters, one sound",
    skill: "sh, ch, th, ck",
    emoji: "🐑",
    lesson:
      "Sometimes two letters work together to make one sound. S and h make sh, like in sheep. C and h make ch, like in chips.",
    questions: [
      match(
        "Match each picture to its word.",
        [
          ["🦈", "shark"],
          ["🍒", "cherry"],
          ["🦆", "duck"],
          ["🛁", "bath"],
        ],
        "Shark has sh, cherry has ch, duck has ck and bath has th.",
      ),
      pick(
        "Which two letters make the first sound in ship?",
        ["ch", "sh", "th", "ck"],
        1,
        "Ship starts with the sh sound, like a quiet 'shhh'.",
      ),
      pick(
        "Which word ends with ck?",
        ["chop", "then", "sock", "fish"],
        2,
        "S-o-ck. Sock ends with ck.",
      ),
      multi(
        "Which words have th in them?",
        ["three", "bath", "shop", "this", "chin"],
        [0, 1, 3],
        "Three, bath and this all have th. Shop has sh and chin has ch.",
      ),
      order(
        "Build the word chip.",
        ["ch", "i", "p"],
        "ch-i-p. The two letters c and h make one sound.",
        "syllable",
      ),
    ],
  },
  {
    id: "en-b-tricky",
    grade: "b",
    subject: "language",
    title: "Tricky words",
    skill: "Spelling the, said, was, they, have, come",
    emoji: "✏️",
    lesson:
      "Some words do not sound the way they look. We call them tricky words. Said, was, they and come are tricky words, so we learn them by heart.",
    questions: [
      pick(
        "Which is spelled the right way? ___ cat is black.",
        ["Teh", "The", "Thu", "Hte"],
        1,
        "The is spelled t-h-e.",
      ),
      pick(
        "Mum ___ it was time for bed.",
        ["sed", "siad", "said", "sayd"],
        2,
        "Said is a tricky word: s-a-i-d.",
      ),
      pick(
        "I ___ a new bike.",
        ["have", "hav", "haev", "hafe"],
        0,
        "Have ends with a silent e: h-a-v-e.",
      ),
      multi(
        "Which words are spelled correctly?",
        ["they", "was", "cum", "wos", "come"],
        [0, 1, 4],
        "They, was and come are spelled correctly. Cum and wos are wrong.",
      ),
      order(
        "Put the words in order to make a sentence.",
        ["They", "have", "come", "home."],
        "They have come home. Three tricky words in one sentence!",
        "word",
      ),
    ],
  },
  {
    id: "en-b-nouns-verbs",
    grade: "b",
    subject: "language",
    title: "Naming and doing words",
    skill: "Nouns and verbs",
    emoji: "🏷️",
    lesson:
      "A naming word (noun) is a person, animal, place or thing, like girl, dog, beach or ball. A doing word (verb) tells us what happens, like run, eat or swim.",
    questions: [
      multi(
        "Which are naming words (nouns)?",
        ["table", "run", "lemon", "sing", "beach"],
        [0, 2, 4],
        "Table, lemon and beach are things and places. Run and sing are doing words.",
      ),
      pick(
        "Which word is a doing word (verb)?",
        ["sea", "swim", "sand", "shell"],
        1,
        "Swim is something you do. Sea, sand and shell are naming words.",
      ),
      pick(
        "The dog barks. Which word is the doing word?",
        ["The", "dog", "barks"],
        2,
        "Barks tells us what the dog does.",
      ),
      pick(
        "Maria eats an orange. Which of these words is a naming word?",
        ["eats", "orange", "an"],
        1,
        "An orange is a thing, so orange is a naming word.",
      ),
      match(
        "Match each animal to what it does.",
        [
          ["bird", "flies"],
          ["fish", "swims"],
          ["dog", "barks"],
          ["baby", "cries"],
        ],
        "The naming words are on one side and the doing words are on the other.",
      ),
    ],
  },
  {
    id: "en-b-sentences",
    grade: "b",
    subject: "language",
    title: "Proper sentences",
    skill: "Capital letter and full stop",
    emoji: "✅",
    lesson:
      "A sentence starts with a capital letter and ends with a full stop. It makes sense on its own. The sun is hot.",
    questions: [
      pick(
        "Which is a proper sentence?",
        ["the sun is hot.", "The sun is hot.", "The sun is hot", "the sun is hot"],
        1,
        "It starts with a capital T and ends with a full stop.",
      ),
      pick(
        "What goes at the end of a sentence that tells you something?",
        ["a comma", "a capital letter", "a full stop", "nothing"],
        2,
        "A telling sentence ends with a full stop.",
      ),
      pick(
        "my cat is called Tom. Which word needs a capital letter?",
        ["my", "cat", "is", "called"],
        0,
        "My is the first word of the sentence, so it needs a capital M.",
      ),
      multi(
        "Which are proper sentences?",
        ["We play at the beach.", "dad has a car.", "I like halloumi.", "the bus is late", "Grandma bakes bread."],
        [0, 2, 4],
        "These three start with a capital letter and end with a full stop.",
      ),
      order(
        "Put the words in order to make a sentence.",
        ["Nikos", "has", "a", "blue", "kite."],
        "Nikos has a blue kite. It starts with a capital letter and ends with a full stop.",
        "word",
      ),
    ],
  },
  {
    id: "en-b-read",
    grade: "b",
    subject: "language",
    title: "A short text",
    skill: "Find the fact",
    emoji: "🚲",
    lesson:
      "Read the text carefully. Then read the question and look back at the text to find the answer. The answer is always in the text!",
    questions: [
      pick(
        "Who went to the market with Eleni?",
        ["her mum", "her grandad", "her brother", "her friend"],
        1,
        "The text says Eleni and her grandad went to the market.",
        market,
      ),
      pick(
        "When did they go to the market?",
        ["on Monday", "on Sunday", "on Saturday", "at night"],
        2,
        "The first words are 'On Saturday'.",
        market,
      ),
      multi(
        "What did they buy?",
        ["lemons", "tomatoes", "a watermelon", "bread", "apples"],
        [0, 1, 2],
        "They bought lemons, tomatoes and a big watermelon.",
        market,
      ),
      pick(
        "Why did Grandad carry the watermelon?",
        ["It was small.", "Eleni was asleep.", "It was green.", "It was heavy."],
        3,
        "The text says Grandad carried it because it was heavy.",
        market,
      ),
      pick(
        "Where did they eat the watermelon?",
        ["under the tree", "at the market", "in the car", "on the beach"],
        0,
        "At home, they ate it under the tree.",
        market,
      ),
    ],
  },
  {
    id: "en-b-opposites",
    grade: "b",
    subject: "language",
    title: "Opposites",
    skill: "Words that mean the opposite",
    emoji: "↔️",
    lesson:
      "Opposites are words that mean completely different things. Hot and cold are opposites. Big and small are opposites too.",
    questions: [
      match(
        "Match each word to its opposite.",
        [
          ["big", "small"],
          ["hot", "cold"],
          ["up", "down"],
          ["fast", "slow"],
        ],
        "Each pair means completely different things, so they are opposites.",
      ),
      pick(
        "What is the opposite of happy?",
        ["glad", "funny", "sad", "kind"],
        2,
        "Happy and sad are opposites. Glad means nearly the same as happy.",
      ),
      pick(
        "What is the opposite of wet?",
        ["damp", "dry", "cold", "clean"],
        1,
        "Wet and dry are opposites. Damp means a little bit wet.",
      ),
      multi(
        "Which pairs are opposites?",
        ["open – shut", "old – new", "cat – dog", "day – night", "red – blue"],
        [0, 1, 3],
        "Open and shut, old and new, and day and night are opposites. Cat and dog are just two animals.",
      ),
      pick(
        "Andreas is tall. His baby brother is the opposite. He is…",
        ["long", "tall", "big", "short"],
        3,
        "The opposite of tall is short.",
      ),
    ],
  },
  {
    id: "en-b-questions",
    grade: "b",
    subject: "language",
    title: "Questions",
    skill: "Who, what, where, when",
    emoji: "❓",
    lesson:
      "We ask questions to find things out. Who asks about a person, what about a thing, where about a place and when about a time. A question ends with a question mark.",
    questions: [
      match(
        "Match each question to its answer.",
        [
          ["Who is she?", "She is my sister."],
          ["Where is Dad?", "He is in the garden."],
          ["When is lunch?", "At one o'clock."],
          ["What is that?", "It is a kite."],
        ],
        "Who is about a person, where is about a place, when is about a time and what is about a thing.",
      ),
      pick(
        "___ is the park? It is next to the school.",
        ["Who", "Where", "When", "What"],
        1,
        "The answer is a place, so we ask 'Where?'",
      ),
      pick(
        "___ is your birthday? It is in May.",
        ["Who", "Where", "When", "Which"],
        2,
        "The answer is a time, so we ask 'When?'",
      ),
      multi(
        "Which of these are questions?",
        ["Where is my bag?", "I have a bag.", "What is your name?", "My name is Nikos.", "Who is at the door?"],
        [0, 2, 4],
        "Questions ask something and end with a question mark.",
      ),
      pick(
        "What goes at the end of a question?",
        [".", "?", "!", ","],
        1,
        "A question always ends with a question mark (?).",
      ),
    ],
  },
  {
    id: "en-b-days",
    grade: "b",
    subject: "language",
    title: "The days of the week",
    skill: "Names and order of the days",
    emoji: "📆",
    lesson:
      "There are seven days in a week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday. Days of the week always start with a capital letter.",
    questions: [
      order(
        "Put the days in order, starting with Monday.",
        ["Monday", "Tuesday", "Wednesday", "Thursday"],
        "Monday, Tuesday, Wednesday, Thursday. Then comes Friday!",
        "word",
      ),
      pick(
        "Which day comes after Friday?",
        ["Thursday", "Saturday", "Sunday", "Monday"],
        1,
        "After Friday comes Saturday, the start of the weekend.",
      ),
      pick(
        "Which day comes before Wednesday?",
        ["Thursday", "Monday", "Tuesday", "Friday"],
        2,
        "Tuesday comes just before Wednesday.",
      ),
      input(
        "How many days are there in a week?",
        ["7"],
        "There are 7 days in a week, from Monday to Sunday.",
      ),
      multi(
        "Which days are the weekend?",
        ["Saturday", "Monday", "Sunday", "Friday"],
        [0, 2],
        "Saturday and Sunday are the weekend. There is no school!",
      ),
    ],
  },
  {
    id: "en-b-where",
    grade: "b",
    subject: "language",
    title: "Where is it",
    skill: "In, on, under, next to",
    emoji: "📍",
    lesson:
      "Small words tell us where things are. The cat is in the box, on the bed, under the table or next to the door.",
    questions: [
      match(
        "Match each word to what it means.",
        [
          ["in", "inside something"],
          ["on", "on top of something"],
          ["under", "below something"],
          ["next to", "beside something"],
        ],
        "These words tell us where something is.",
      ),
      pick(
        "The fish swim ___ the water.",
        ["on", "in", "next to", "under"],
        1,
        "Fish swim inside the water, so we say in.",
      ),
      pick(
        "The cup is ___ the table, on top of it.",
        ["in", "under", "on", "behind"],
        2,
        "On top of the table means on the table.",
      ),
      pick(
        "Maria sits side by side with Nikos. She sits ___ Nikos.",
        ["under", "in", "on", "next to"],
        3,
        "Side by side means next to.",
      ),
      multi(
        "Which sentences are true?",
        ["The cat is below the chair.", "The dog is beside the door.", "The cat is on the chair.", "The dog is under the door."],
        [0, 1],
        "Under means below, and next to means beside.",
        "The cat is under the chair. The dog is next to the door.",
      ),
    ],
  },
  {
    id: "en-b-plurals",
    grade: "b",
    subject: "language",
    title: "One and more",
    skill: "Adding s and es",
    emoji: "🍎",
    lesson:
      "When there is more than one, we usually add s: one cat, two cats. Words that end in s, x, sh or ch add es: one box, two boxes.",
    questions: [
      pick(
        "One cat, two ___.",
        ["cats", "cates", "caties", "cat"],
        0,
        "We just add s: cats.",
      ),
      pick(
        "One box, two ___.",
        ["boxs", "boxes", "boxies", "box"],
        1,
        "Box ends in x, so we add es: boxes.",
      ),
      multi(
        "Which words add es when there is more than one?",
        ["bus", "dog", "dish", "fox", "pen"],
        [0, 2, 3],
        "Buses, dishes and foxes. Dog and pen just add s.",
      ),
      match(
        "Match one to more than one.",
        [
          ["one hat", "two hats"],
          ["one bus", "two buses"],
          ["one lemon", "three lemons"],
          ["one brush", "two brushes"],
        ],
        "Most words add s. Words ending in s or sh add es.",
      ),
      pick(
        "Which word means more than one?",
        ["shell", "sea", "shells", "sand"],
        2,
        "Shells ends in s, so it means more than one shell.",
      ),
    ],
  },
  {
    id: "en-b-manners",
    grade: "b",
    subject: "language",
    title: "Kind words",
    skill: "Please, thank you, sorry",
    emoji: "🙏",
    lesson:
      "Kind words make people feel good. We say please when we ask, thank you when someone helps us, and sorry when we make a mistake.",
    questions: [
      pick(
        "You want some water. What do you say?",
        ["Water now!", "May I have some water, please?", "Give me water.", "I want water."],
        1,
        "Saying please is the kind way to ask for something.",
      ),
      pick(
        "Grandma gives you a present. You say…",
        ["Sorry!", "Go away!", "Thank you!", "What?"],
        2,
        "We say thank you when someone gives us something.",
      ),
      pick(
        "You bump into Nikos by mistake. You say…",
        ["Sorry!", "Please!", "Hello!", "Yes!"],
        0,
        "When we hurt someone by mistake, we say sorry.",
      ),
      multi(
        "Which are kind words?",
        ["please", "stop it", "thank you", "go away", "sorry"],
        [0, 2, 4],
        "Please, thank you and sorry are kind words.",
      ),
      match(
        "Match each time to the right words.",
        [
          ["You ask for something.", "please"],
          ["Someone helps you.", "thank you"],
          ["You make a mistake.", "sorry"],
          ["You meet a friend.", "hello"],
        ],
        "Using the right kind words at the right time is good manners.",
      ),
    ],
  },
  {
    id: "en-b-feelings",
    grade: "b",
    subject: "language",
    title: "Feelings",
    skill: "Happy, sad, angry, scared",
    emoji: "😊",
    lesson:
      "We all have feelings. Sometimes we feel happy, sometimes sad, angry or scared. It is good to say how we feel.",
    questions: [
      match(
        "Match each face to its feeling.",
        [
          ["😊", "happy"],
          ["😢", "sad"],
          ["😠", "angry"],
          ["😨", "scared"],
        ],
        "Our faces show how we feel.",
      ),
      pick(
        "Andreas lost his favourite toy. He feels…",
        ["happy", "sad", "excited", "proud"],
        1,
        "Losing something you love makes you feel sad.",
      ),
      pick(
        "There is a loud storm at night. Maria hides under her blanket. She feels…",
        ["happy", "bored", "scared", "proud"],
        2,
        "Loud storms can make us feel scared.",
      ),
      pick(
        "Eleni's brother knocks down her sandcastle on purpose. She feels…",
        ["happy", "proud", "calm", "angry"],
        3,
        "When someone spoils our things on purpose, we can feel angry.",
      ),
      multi(
        "Which words are feelings?",
        ["happy", "excited", "table", "angry", "green"],
        [0, 1, 3],
        "Happy, excited and angry are feelings. A table is a thing and green is a colour.",
      ),
    ],
  },
  {
    id: "en-b-pronouns",
    grade: "b",
    subject: "language",
    title: "I, you, we",
    skill: "He, she, they",
    emoji: "👋",
    lesson:
      "Small words like he, she, we and they can take the place of a name. Nikos is happy. He is happy. We say he for a boy, she for a girl and they for more than one.",
    questions: [
      pick(
        "Maria is my friend. ___ is seven.",
        ["He", "She", "They", "We"],
        1,
        "Maria is a girl, so we say she.",
      ),
      pick(
        "Nikos plays football. ___ is fast.",
        ["He", "She", "They", "It"],
        0,
        "Nikos is a boy, so we say he.",
      ),
      pick(
        "Mum and Dad are at work. ___ are busy.",
        ["He", "She", "They", "I"],
        2,
        "Mum and Dad are two people, so we say they.",
      ),
      match(
        "Match each name to the word that can take its place.",
        [
          ["Andreas", "he"],
          ["Eleni", "she"],
          ["Andreas and Eleni", "they"],
          ["my sister and I", "we"],
        ],
        "He for a boy, she for a girl, they for others, and we when it includes me.",
      ),
      multi(
        "Which words can take the place of a name?",
        ["he", "house", "she", "jump", "they"],
        [0, 2, 4],
        "He, she and they can take the place of a name. House is a thing and jump is a doing word.",
      ),
    ],
  },
];
