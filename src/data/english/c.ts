import { match, multi, order, pick } from "../build";
import type { Topic } from "../types";

const trip =
  "On Friday, Class 3 went on a school trip to the Troodos mountains. The bus left school at eight o'clock. It was cold in the mountains, so everyone wore a jacket. Andreas saw a tall pine tree and a little squirrel. At lunchtime, the children ate sandwiches next to a small river. Eleni was very tired, so she slept on the bus on the way home.";

const kittenNews =
  "KITTEN SAVED FROM TREE\nOn Saturday morning, a small kitten got stuck at the top of a tall tree in a park in Limassol. A girl called Maria, aged nine, heard it crying. She ran to get help. A firefighter climbed a ladder and brought the kitten down safely. Now the kitten lives with Maria's family. They have called it Lucky.";

const playNotice =
  "Dear Class 3,\nOur class play is on Thursday at six o'clock in the school hall.\nPlease bring a white T-shirt to school on Monday for practice.\nFamilies are welcome to come and watch!\nFrom Mrs Georgiou";

const beachText =
  "Every summer, Nikos goes to the beach with his family. He swims in the sea, builds sandcastles and looks for shells. In the evening, they eat ice cream by the water.";

const gardenText =
  "Grandma has a small garden. She grows tomatoes, cucumbers and beans. Every morning, she waters the plants. In July, she picks the tomatoes and makes a salad.";

const petText =
  "Class 3 has a hamster called Sunny. He lives in a cage in the corner of the classroom. Each day, a different child gives him food and fresh water. At the weekend, Sunny goes home with one of the children.";

export const englishC: Topic[] = [
  {
    id: "en-c-read",
    grade: "c",
    subject: "language",
    title: "Understand the text",
    skill: "Read a passage and answer",
    emoji: "🚌",
    lesson:
      "Read the whole text slowly. Then read the question and look back at the text to find the answer. Sometimes the text tells you why something happened, so look for the word 'so' or 'because'.",
    questions: [
      pick(
        "Where did Class 3 go on their trip?",
        ["to the beach", "to the Troodos mountains", "to a museum", "to Limassol"],
        1,
        "The text says they went on a school trip to the Troodos mountains.",
        trip,
      ),
      pick(
        "What time did the bus leave school?",
        ["at seven o'clock", "at nine o'clock", "at eight o'clock", "at lunchtime"],
        2,
        "The bus left school at eight o'clock.",
        trip,
      ),
      pick(
        "Why did everyone wear a jacket?",
        ["It was raining.", "It was cold in the mountains.", "The teacher said so.", "It was night."],
        1,
        "The text says it was cold in the mountains, so everyone wore a jacket.",
        trip,
      ),
      multi(
        "What did Andreas see?",
        ["a pine tree", "a squirrel", "a fox", "a river fish", "a bird's nest"],
        [0, 1],
        "Andreas saw a tall pine tree and a little squirrel.",
        trip,
      ),
      pick(
        "Why did Eleni sleep on the bus?",
        ["She was very tired.", "She was ill.", "She was bored.", "The bus was dark."],
        0,
        "Eleni was very tired, so she slept on the way home.",
        trip,
      ),
    ],
  },
  {
    id: "en-c-vowels",
    grade: "c",
    subject: "language",
    title: "Long vowel sounds",
    skill: "ai/ay, ee/ea, oa/ow, igh",
    emoji: "🐝",
    lesson:
      "Some letters team up to make a long vowel sound. Ai and ay say 'ay' like in rain and play. Ee and ea say 'ee' like in bee and sea. Oa and ow say 'oh' like in boat and snow, and igh says 'eye' like in night.",
    questions: [
      match(
        "Match each word to the letters that make its long sound.",
        [
          ["rain", "ai"],
          ["tree", "ee"],
          ["coat", "oa"],
          ["light", "igh"],
        ],
        "Rain has ai, tree has ee, coat has oa and light has igh.",
      ),
      pick(
        "Which word has the same long sound as play?",
        ["pen", "tail", "top", "cup"],
        1,
        "Play and tail both have the long 'ay' sound.",
      ),
      multi(
        "Which words have the long 'ee' sound?",
        ["sheep", "bed", "leaf", "sea", "sit"],
        [0, 2, 3],
        "Sheep, leaf and sea all say 'ee'. Bed and sit have short sounds.",
      ),
      pick(
        "Which letters are missing? It is dark at n___t.",
        ["ai", "oa", "igh", "ee"],
        2,
        "Night is spelled n-igh-t. The letters igh say 'eye'.",
      ),
      order(
        "Build the word boat.",
        ["b", "oa", "t"],
        "b-oa-t. The letters o and a make the long 'oh' sound.",
        "syllable",
      ),
    ],
  },
  {
    id: "en-c-articles",
    grade: "c",
    subject: "language",
    title: "A, an or the",
    skill: "Using a, an and the",
    emoji: "🅰️",
    lesson:
      "We use a before words that start with a consonant sound, like a dog. We use an before words that start with a vowel sound (a, e, i, o, u), like an egg. We use the when we mean one special thing, like the sun.",
    questions: [
      pick(
        "I ate ___ apple for my snack.",
        ["a", "an"],
        1,
        "Apple starts with a vowel, so we say an apple.",
      ),
      pick(
        "Eleni has ___ new bike.",
        ["a", "an"],
        0,
        "New starts with n, a consonant, so we say a new bike.",
      ),
      pick(
        "___ sun is very hot in Cyprus in summer.",
        ["A", "An", "The"],
        2,
        "There is only one sun, so we say the sun.",
      ),
      multi(
        "Which words need an in front of them?",
        ["egg", "banana", "orange", "umbrella", "cat"],
        [0, 2, 3],
        "Egg, orange and umbrella start with a vowel, so we say an. Banana and cat take a.",
      ),
      match(
        "Match each word to a or an.",
        [
          ["___ owl", "an owl"],
          ["___ goat", "a goat"],
          ["___ ice cream", "an ice cream"],
          ["___ lemon", "a lemon"],
        ],
        "Owl and ice cream start with a vowel, so they take an. Goat and lemon take a.",
      ),
    ],
  },
  {
    id: "en-c-adjectives",
    grade: "c",
    subject: "language",
    title: "Describing words",
    skill: "Adjectives",
    emoji: "🎨",
    lesson:
      "Describing words (adjectives) tell us more about a naming word. They can tell us the colour, size, shape or feel of something. In 'a fluffy white cat', fluffy and white are describing words.",
    questions: [
      pick(
        "The fluffy cat sleeps on the sofa. Which word is a describing word?",
        ["cat", "fluffy", "sleeps", "sofa"],
        1,
        "Fluffy tells us what the cat is like.",
      ),
      multi(
        "Which are describing words?",
        ["tall", "run", "green", "shiny", "table"],
        [0, 2, 3],
        "Tall, green and shiny describe things. Run is a doing word and table is a naming word.",
      ),
      match(
        "Match each thing to a word that describes it.",
        [
          ["🍋", "sour"],
          ["❄️", "cold"],
          ["🐘", "huge"],
          ["🍯", "sticky"],
        ],
        "A lemon is sour, snow is cold, an elephant is huge and honey is sticky.",
      ),
      pick(
        "Choose the best describing word. The ___ baby is fast asleep.",
        ["noisy", "sleepy", "angry", "loud"],
        1,
        "The baby is fast asleep, so sleepy fits best.",
      ),
      order(
        "Put the words in order to make a sentence.",
        ["Andreas", "has", "a", "big", "red", "kite."],
        "Andreas has a big red kite. Big and red describe the kite.",
        "word",
      ),
    ],
  },
  {
    id: "en-c-irregular",
    grade: "c",
    subject: "language",
    title: "Tricky plurals",
    skill: "child/children, mouse/mice, foot/feet, sheep",
    emoji: "👥",
    lesson:
      "Most words add s for more than one, but some words are different. One child, two children. One mouse, two mice. One foot, two feet. Some words do not change at all: one sheep, two sheep.",
    questions: [
      match(
        "Match one to more than one.",
        [
          ["child", "children"],
          ["mouse", "mice"],
          ["foot", "feet"],
          ["tooth", "teeth"],
        ],
        "These words change inside instead of adding s.",
      ),
      pick(
        "One sheep, three ___.",
        ["sheeps", "sheepes", "sheep", "shoop"],
        2,
        "Sheep stays the same: one sheep, three sheep.",
      ),
      pick(
        "There are five ___ in the playground.",
        ["childs", "children", "childrens", "child"],
        1,
        "More than one child is children.",
      ),
      multi(
        "Which plurals are spelled correctly?",
        ["men", "mouses", "feet", "foots", "women"],
        [0, 2, 4],
        "Men, feet and women are correct. Mouse becomes mice, and foot becomes feet.",
      ),
      pick(
        "I walked all day and now my ___ hurt.",
        ["foot", "foots", "feets", "feet"],
        3,
        "Both of your feet hurt, so we say feet, not foot.",
      ),
    ],
  },
  {
    id: "en-c-punctuation",
    grade: "c",
    subject: "language",
    title: "Punctuation",
    skill: ". ? ! and commas in lists",
    emoji: "✒️",
    lesson:
      "A full stop ends a telling sentence. A question mark ends a question, and an exclamation mark shows a strong feeling or a shout. In a list, we put commas between the things, and 'and' before the last one.",
    questions: [
      match(
        "Match each sentence to the mark it needs at the end.",
        [
          ["Where do you live", "?"],
          ["I live in Paphos", "."],
          ["Watch out", "!"],
        ],
        "A question needs ?, a telling sentence needs . and a shout needs !",
      ),
      pick(
        "Which mark goes at the end? What time is it___",
        [".", "?", "!", ","],
        1,
        "It is asking something, so it needs a question mark.",
      ),
      pick(
        "Which list has the commas in the right places?",
        [
          "I bought apples, pears and figs.",
          "I bought, apples pears, and figs.",
          "I bought apples pears and, figs.",
          "I, bought apples pears and figs.",
        ],
        0,
        "The comma goes between apples and pears, and 'and' comes before the last thing.",
      ),
      multi(
        "Which sentences need a question mark?",
        ["Can you swim", "I can swim", "Who is your teacher", "My teacher is kind", "Do you like figs"],
        [0, 2, 4],
        "These three are asking something, so they end with a question mark.",
      ),
      pick(
        "Hooray, we won the match___ Which mark shows the strong feeling?",
        ["?", ",", "!", "."],
        2,
        "An exclamation mark shows a strong feeling, like being very happy.",
      ),
    ],
  },
  {
    id: "en-c-commands",
    grade: "c",
    subject: "language",
    title: "Bossy sentences",
    skill: "Commands",
    emoji: "👉",
    lesson:
      "A command tells someone what to do. It often starts with a bossy doing word, like sit, open or wash. Sit down, please. Wash your hands before lunch.",
    questions: [
      pick(
        "Which sentence is a command?",
        ["The door is open.", "Close the door, please.", "Is the door open?", "I like doors."],
        1,
        "Close the door tells someone what to do, so it is a command.",
      ),
      multi(
        "Which sentences are commands?",
        ["Put on your hat.", "It is sunny today.", "Drink some water.", "Where is my cap?", "Stand in a line."],
        [0, 2, 4],
        "These sentences tell someone what to do. They start with put, drink and stand.",
      ),
      pick(
        "Wash your hands before lunch. Which is the bossy word?",
        ["Wash", "your", "hands", "lunch"],
        0,
        "Wash tells you what to do, so it is the bossy word.",
      ),
      order(
        "Put the words in order to make a command.",
        ["Please", "tidy", "your", "desk."],
        "Please tidy your desk. Tidy is the bossy word.",
        "word",
      ),
      match(
        "Match each place to a command you might hear there.",
        [
          ["in the library", "Speak quietly."],
          ["at the pool", "Do not run."],
          ["in the kitchen", "Wash the cups."],
          ["at the crossing", "Look both ways."],
        ],
        "Each command tells you what to do in that place.",
      ),
    ],
  },
  {
    id: "en-c-months",
    grade: "c",
    subject: "language",
    title: "The months",
    skill: "Order and seasons",
    emoji: "🗓️",
    lesson:
      "There are twelve months in a year, from January to December. Months always start with a capital letter. In Cyprus, summer is in June, July and August, and winter is in December, January and February.",
    questions: [
      order(
        "Put the months in order.",
        ["March", "April", "May", "June"],
        "March, April, May, June. Then comes July!",
        "word",
      ),
      pick(
        "Which month comes after August?",
        ["July", "October", "September", "November"],
        2,
        "After August comes September, when school starts again.",
      ),
      pick(
        "Which is the first month of the year?",
        ["December", "January", "March", "June"],
        1,
        "The year starts in January.",
      ),
      multi(
        "Which are summer months in Cyprus?",
        ["June", "December", "July", "August", "January"],
        [0, 2, 3],
        "June, July and August are summer months. December and January are in winter.",
      ),
      match(
        "Match each month to its season.",
        [
          ["January", "winter"],
          ["April", "spring"],
          ["July", "summer"],
          ["October", "autumn"],
        ],
        "January is in winter, April in spring, July in summer and October in autumn.",
      ),
    ],
  },
  {
    id: "en-c-compare",
    grade: "c",
    subject: "language",
    title: "Bigger and biggest",
    skill: "Comparing with -er and -est",
    emoji: "📏",
    lesson:
      "We add -er to compare two things: a dog is bigger than a cat. We add -est to compare three or more: the elephant is the biggest. Sometimes the spelling changes: big, bigger, biggest and happy, happier, happiest.",
    questions: [
      pick(
        "Nikos is 130 cm. Andreas is 120 cm. Nikos is ___ than Andreas.",
        ["tall", "taller", "tallest", "more tall"],
        1,
        "We compare two boys, so we add -er: taller.",
      ),
      pick(
        "Mount Olympus is the ___ mountain in Cyprus.",
        ["high", "higher", "highest", "highs"],
        2,
        "We compare it with all the other mountains, so we add -est: highest.",
      ),
      match(
        "Match each word to its -er word.",
        [
          ["big", "bigger"],
          ["happy", "happier"],
          ["fast", "faster"],
          ["nice", "nicer"],
        ],
        "Big doubles the g, happy changes y to i, fast just adds -er and nice just adds -r.",
      ),
      multi(
        "Which words are spelled correctly?",
        ["bigger", "happyer", "hottest", "biger", "smallest"],
        [0, 2, 4],
        "Bigger, hottest and smallest are correct. It should be happier and bigger.",
      ),
      pick(
        "An elephant is ___ than a mouse.",
        ["heavy", "heavier", "heaviest", "heavyer"],
        1,
        "We compare two animals, so we say heavier. The y changes to i.",
      ),
    ],
  },
  {
    id: "en-c-abc",
    grade: "c",
    subject: "language",
    title: "Alphabetical order",
    skill: "First and second letter",
    emoji: "📚",
    lesson:
      "Alphabetical order means putting words in the order of the alphabet, by their first letter. If two words start with the same letter, look at the second letter. Bag comes before bed, because a comes before e.",
    questions: [
      order(
        "Put the words in alphabetical order.",
        ["cat", "dog", "fish", "goat"],
        "C, d, f, g. That is the order of the alphabet.",
        "word",
      ),
      order(
        "These words all start with b. Use the second letter to put them in order.",
        ["bag", "bed", "bin", "box"],
        "The second letters are a, e, i, o, so the order is bag, bed, bin, box.",
        "word",
      ),
      pick(
        "Which word comes first in alphabetical order?",
        ["sun", "sea", "snake", "ship"],
        1,
        "They all start with s. The second letters are u, e, n and h, and e comes first.",
      ),
      pick(
        "Which word comes last in alphabetical order?",
        ["map", "milk", "mum", "moon"],
        2,
        "They all start with m. The second letters are a, i, u and o, and u comes last.",
      ),
      multi(
        "Which lists are in alphabetical order?",
        ["ant, bee, cow", "pen, apple, zoo", "lamp, leg, lid", "tree, top, tap", "red, run, sad"],
        [0, 2, 4],
        "Ant, bee, cow and lamp, leg, lid and red, run, sad are in the right order.",
      ),
    ],
  },
  {
    id: "en-c-title",
    grade: "c",
    subject: "language",
    title: "The title",
    skill: "A few words for the whole text",
    emoji: "🏷️",
    lesson:
      "A title is the name of a text. It is short, just a few words, and it tells us what the whole text is about. A good title is not about one small part of the text.",
    questions: [
      pick(
        "Which is the best title for this text?",
        ["Ice Cream", "Summer at the Beach", "My Shoes", "A Cold Day"],
        1,
        "The whole text is about Nikos and his family at the beach in summer.",
        beachText,
      ),
      pick(
        "Which is the best title for this text?",
        ["Grandma's Garden", "A Salad", "Water", "The Kitchen"],
        0,
        "The whole text is about the plants Grandma grows in her garden.",
        gardenText,
      ),
      pick(
        "Which is the best title for this text?",
        ["A Wet Day", "The Kite", "Our Class Pet", "My Lunch Box"],
        2,
        "The whole text is about Sunny, the hamster that lives in the classroom.",
        petText,
      ),
      pick(
        "What makes a good title?",
        [
          "It is very long.",
          "It tells what the whole text is about.",
          "It is about one small thing in the text.",
          "It has nothing to do with the text.",
        ],
        1,
        "A good title is short and tells us what the whole text is about.",
      ),
      match(
        "Match each title to what the text is about.",
        [
          ["Our Trip to Troodos", "a day in the mountains"],
          ["How to Make Lemonade", "steps for a drink"],
          ["My Pet Dog", "an animal at home"],
          ["The Big Match", "a football game"],
        ],
        "Each title tells us in a few words what the whole text is about.",
      ),
    ],
  },
  {
    id: "en-c-news",
    grade: "c",
    subject: "language",
    title: "The news",
    skill: "Who, where, when",
    emoji: "📰",
    lesson:
      "A news report tells us about something that really happened. It answers questions like who, where and when. The headline at the top tells us the news in a few words.",
    questions: [
      pick(
        "Who heard the kitten crying?",
        ["a firefighter", "Maria", "Maria's mum", "a teacher"],
        1,
        "A girl called Maria, aged nine, heard the kitten crying.",
        kittenNews,
      ),
      pick(
        "Where was the kitten stuck?",
        ["on a roof in Paphos", "up a tree in a park in Limassol", "in a car", "at school"],
        1,
        "The kitten was stuck at the top of a tall tree in a park in Limassol.",
        kittenNews,
      ),
      pick(
        "When did it happen?",
        ["on Saturday morning", "on Sunday night", "on Monday", "last summer"],
        0,
        "The report starts with 'On Saturday morning'.",
        kittenNews,
      ),
      pick(
        "Who brought the kitten down from the tree?",
        ["Maria", "Maria's dad", "a firefighter", "a police officer"],
        2,
        "A firefighter climbed a ladder and brought the kitten down safely.",
        kittenNews,
      ),
      multi(
        "Which sentences are true?",
        ["Maria is nine.", "The kitten was big.", "The kitten is called Lucky.", "Maria climbed the tree.", "Maria ran to get help."],
        [0, 2, 4],
        "Maria is nine, she ran to get help, and the kitten is called Lucky. The firefighter climbed the tree.",
        kittenNews,
      ),
    ],
  },
  {
    id: "en-c-notice",
    grade: "c",
    subject: "language",
    title: "The notice",
    skill: "A short message for the class",
    emoji: "📌",
    lesson:
      "A notice is a short message that tells people something important. It says who it is for, what is happening, when and where. At the end, it says who wrote it.",
    questions: [
      pick(
        "Who is the notice for?",
        ["the families only", "Class 3", "Mrs Georgiou", "Class 6"],
        1,
        "The notice starts with 'Dear Class 3'.",
        playNotice,
      ),
      pick(
        "Where is the class play?",
        ["in the classroom", "in the playground", "in the school hall", "at the theatre"],
        2,
        "The play is in the school hall.",
        playNotice,
      ),
      pick(
        "What must the children bring on Monday?",
        ["a white T-shirt", "a costume", "a snack", "a book"],
        0,
        "The notice asks them to bring a white T-shirt for practice.",
        playNotice,
      ),
      multi(
        "What does the notice tell us about the play?",
        ["It is on Thursday.", "It is at six o'clock.", "It is on Friday.", "Families can come.", "It costs two euros."],
        [0, 1, 3],
        "The play is on Thursday at six o'clock, and families are welcome.",
        playNotice,
      ),
      pick(
        "Who wrote the notice?",
        ["Class 3", "the head teacher", "Mrs Georgiou", "Maria"],
        2,
        "At the end it says 'From Mrs Georgiou'.",
        playNotice,
      ),
    ],
  },
];
