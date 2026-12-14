import { match, multi, order, pick } from "../build";
import type { Topic } from "../types";

const lemonStory =
  "The Lemon Stall\nOn Saturday morning, Eleni and her little brother Marios set up a lemonade stall outside their house in Limassol. Grandma gave them a big bag of lemons from her tree. Marios squeezed the lemons and Eleni added water and sugar. They sold each cup for fifty cents. By lunchtime they had sold twenty cups. They gave half of the money to the animal shelter and kept the rest for a new football.";

const partyInvite =
  "You're Invited!\nCome to Andreas's 10th birthday party!\nWhen: Saturday 12th June, from 4 o'clock to 7 o'clock\nWhere: Larnaca Park, next to the big playground\nWhat to bring: your swimming costume and a towel\nThere will be a water slide, games and pizza.\nPlease tell Andreas's mum by Wednesday if you can come.";

export const englishD: Topic[] = [
  {
    id: "en-d-story",
    grade: "d",
    subject: "language",
    title: "A story",
    skill: "Facts and the main idea",
    emoji: "🍋",
    lesson:
      "When you read a story, look for the facts: who, what, where and when. The main idea is what the whole story is mostly about. Small details help, but they are not the main idea.",
    questions: [
      pick(
        "Where did Eleni and Marios set up their stall?",
        ["outside their house in Limassol", "at the beach", "at school", "in Grandma's garden"],
        0,
        "The story says they set up the stall outside their house in Limassol.",
        lemonStory,
      ),
      pick(
        "Who gave them the lemons?",
        ["their mum", "Grandma", "a neighbour", "their teacher"],
        1,
        "Grandma gave them a big bag of lemons from her tree.",
        lemonStory,
      ),
      pick(
        "What is the main idea of the story?",
        [
          "Two children run a lemonade stall and share the money.",
          "Marios wants a new football.",
          "Grandma has a lemon tree.",
          "Lemonade needs sugar.",
        ],
        0,
        "The whole story is about the children's lemonade stall and what they did with the money. The other answers are only small details.",
        lemonStory,
      ),
      multi(
        "Which of these are true in the story?",
        [
          "Marios squeezed the lemons.",
          "They sold twenty cups by lunchtime.",
          "Each cup cost one euro.",
          "They gave half the money to the animal shelter.",
          "It happened on Sunday.",
        ],
        [0, 1, 3],
        "Marios squeezed the lemons, they sold twenty cups, and half the money went to the shelter. Each cup cost fifty cents, and it was Saturday.",
        lemonStory,
      ),
      pick(
        "What will they buy with the rest of the money?",
        ["more lemons", "a new football", "sweets", "a present for Grandma"],
        1,
        "They kept the rest of the money for a new football.",
        lemonStory,
      ),
    ],
  },
  {
    id: "en-d-tenses",
    grade: "d",
    subject: "language",
    title: "Past, present, future",
    skill: "Yesterday, now, tomorrow",
    emoji: "⏳",
    lesson:
      "Verbs tell us when something happens. Yesterday I played (past). Now I play or I am playing (present). Tomorrow I will play (future). Some past verbs are special: go becomes went, and eat becomes ate.",
    questions: [
      pick(
        "Yesterday, Nikos ___ to the park.",
        ["go", "goes", "went", "will go"],
        2,
        "Yesterday is in the past, and the past of go is went.",
      ),
      pick(
        "Tomorrow we ___ our grandparents in Paphos.",
        ["visited", "will visit", "visit", "visits"],
        1,
        "Tomorrow is in the future, so we use will visit.",
      ),
      match(
        "Match each sentence with its time.",
        [
          ["I jumped.", "past"],
          ["I am jumping.", "present"],
          ["I will jump.", "future"],
        ],
        "Jumped happened before, am jumping is happening now, and will jump has not happened yet.",
      ),
      multi(
        "Which sentences are in the past?",
        ["Maria ate an orange.", "Maria eats an orange.", "We swam in the sea.", "We will swim later.", "Dad cooked dinner."],
        [0, 2, 4],
        "Ate, swam and cooked are past verbs. Eats is present and will swim is future.",
      ),
      pick(
        "Which sentence is happening right now?",
        ["Eleni is reading a book.", "Eleni read a book.", "Eleni will read a book.", "Eleni had read a book."],
        0,
        "Is reading tells us it is happening now, in the present.",
      ),
    ],
  },
  {
    id: "en-d-agreement",
    grade: "d",
    subject: "language",
    title: "Subject and verb",
    skill: "He plays / they play, was / were",
    emoji: "🔗",
    lesson:
      "The verb must match who is doing it. With he, she, it or one person, add -s: he plays. With I, you, we, they or many people, there is no -s: they play. In the past, use was with I, he, she and it, and were with you, we and they.",
    questions: [
      pick(
        "My sister ___ the piano every day.",
        ["play", "plays", "playing", "were"],
        1,
        "My sister is one person, like she, so we add -s: plays.",
      ),
      pick(
        "The children ___ in the garden yesterday.",
        ["was", "were", "is", "plays"],
        1,
        "The children are many people, so we use were.",
      ),
      match(
        "Match each subject with the right verb.",
        [
          ["He", "runs"],
          ["They", "run"],
          ["I", "was"],
          ["We", "were"],
        ],
        "He runs takes -s, they run does not. I was and we were are the right past forms.",
      ),
      multi(
        "Which sentences are correct?",
        ["The dog barks at night.", "The dogs barks at night.", "She was very happy.", "You was late.", "We like ice cream."],
        [0, 2, 4],
        "One dog barks, she was and we like are all correct. It should be the dogs bark and you were late.",
      ),
      pick(
        "Which sentence is correct?",
        ["Andreas and Nikos is friends.", "Andreas and Nikos are friends.", "Andreas and Nikos am friends.", "Andreas and Nikos was friends."],
        1,
        "Andreas and Nikos are two people, so we use are.",
      ),
    ],
  },
  {
    id: "en-d-synonyms",
    grade: "d",
    subject: "language",
    title: "Words that mean the same",
    skill: "Synonyms",
    emoji: "💬",
    lesson:
      "Synonyms are words that mean the same or nearly the same. Big and large are synonyms. Using synonyms makes your writing more interesting, so you do not repeat the same word again and again.",
    questions: [
      pick(
        "Which word means the same as \"happy\"?",
        ["sad", "glad", "angry", "tired"],
        1,
        "Glad means the same as happy. Sad is the opposite.",
      ),
      match(
        "Match each word with its synonym.",
        [
          ["small", "tiny"],
          ["fast", "quick"],
          ["start", "begin"],
          ["shout", "yell"],
        ],
        "Each pair of words has nearly the same meaning.",
      ),
      pick(
        "\"The soup was very hot.\" Which word could replace \"hot\"?",
        ["boiling", "freezing", "cold", "cool"],
        0,
        "Boiling means very hot. The other words mean the opposite.",
      ),
      multi(
        "Which words mean the same as \"pretty\"?",
        ["lovely", "ugly", "beautiful", "noisy", "attractive"],
        [0, 2, 4],
        "Lovely, beautiful and attractive all mean nice to look at. Ugly is the opposite, and noisy is about sound.",
      ),
      pick(
        "Which pair of words are synonyms?",
        ["up and down", "smart and clever", "hot and cold", "day and night"],
        1,
        "Smart and clever mean the same. The other pairs are opposites.",
      ),
    ],
  },
  {
    id: "en-d-compounds",
    grade: "d",
    subject: "language",
    title: "Compound words",
    skill: "Football, sunflower, rainbow",
    emoji: "🧩",
    lesson:
      "A compound word is two small words joined together to make a new word. Foot + ball = football. Sun + flower = sunflower. The meaning often comes from both parts.",
    questions: [
      order(
        "Build the compound word for the colourful arch in the sky after rain.",
        ["rain", "bow"],
        "Rain + bow = rainbow.",
        "syllable",
      ),
      match(
        "Join the two parts to make compound words.",
        [
          ["tooth", "brush"],
          ["butter", "fly"],
          ["birth", "day"],
          ["star", "fish"],
        ],
        "Toothbrush, butterfly, birthday and starfish are all compound words.",
      ),
      multi(
        "Which of these are compound words?",
        ["sunflower", "happy", "bedroom", "teacher", "homework"],
        [0, 2, 4],
        "Sun + flower, bed + room and home + work are compound words. Happy and teacher are not made of two words.",
      ),
      pick(
        "Which word can join with \"ball\" to make a compound word?",
        ["foot", "run", "green", "cat"],
        0,
        "Foot + ball makes football.",
      ),
      pick(
        "What is a \"seashell\"?",
        ["a shell found by the sea", "a fish", "a boat", "a wave"],
        0,
        "Sea + shell: a shell you find by the sea. Both parts help with the meaning.",
      ),
    ],
  },
  {
    id: "en-d-conjunctions",
    grade: "d",
    subject: "language",
    title: "Joining words",
    skill: "And, but, because, so, or",
    emoji: "🪢",
    lesson:
      "Joining words (conjunctions) link two ideas. And adds more. But shows something different. Because gives a reason. So tells what happened next. Or gives a choice.",
    questions: [
      pick(
        "I wanted to swim, ___ the sea was too cold.",
        ["and", "but", "or", "because"],
        1,
        "But shows something different: you wanted to swim, but you could not.",
      ),
      pick(
        "Eleni wore her coat ___ it was raining.",
        ["because", "or", "but", "so"],
        0,
        "Because gives the reason she wore her coat.",
      ),
      match(
        "Match each joining word with its job.",
        [
          ["and", "adds more"],
          ["because", "gives a reason"],
          ["or", "gives a choice"],
          ["so", "tells what happened next"],
        ],
        "Each joining word links ideas in its own way.",
      ),
      pick(
        "Do you want an apple ___ a banana?",
        ["so", "because", "or", "but"],
        2,
        "Or gives a choice between the apple and the banana.",
      ),
      pick(
        "Nikos was hungry, ___ he made a sandwich.",
        ["or", "so", "because", "but"],
        1,
        "So tells us what happened next because he was hungry.",
      ),
    ],
  },
  {
    id: "en-d-describe",
    grade: "d",
    subject: "language",
    title: "Using the senses",
    skill: "See, hear, smell, taste, feel",
    emoji: "🫒",
    lesson:
      "Good writers use the five senses to describe things. What can you see, hear, smell, taste and feel? \"The salty olives\" is taste. \"The rustling leaves\" is sound. Sense words help the reader imagine the scene.",
    questions: [
      match(
        "Match each description with the sense it uses.",
        [
          ["the bright red tomato", "see"],
          ["the loud thunder", "hear"],
          ["the sweet smell of bread", "smell"],
          ["the soft fur of the cat", "feel"],
        ],
        "Bright red is seen, loud is heard, the smell of bread is smelled and soft fur is felt.",
      ),
      pick(
        "\"The lemon was very sour.\" Which sense is this?",
        ["taste", "hearing", "sight", "touch"],
        0,
        "Sour describes how something tastes.",
      ),
      multi(
        "Which words describe sounds?",
        ["buzzing", "shiny", "crash", "whisper", "smooth"],
        [0, 2, 3],
        "Buzzing, crash and whisper are things you hear. Shiny is sight and smooth is touch.",
      ),
      pick(
        "Which sentence uses the sense of touch?",
        ["The sand was hot under my feet.", "The sky was blue.", "The birds sang.", "The cake tasted sweet."],
        0,
        "Feeling hot sand under your feet uses the sense of touch.",
      ),
      pick(
        "Which word best describes how fresh bread smells?",
        ["delicious", "noisy", "rough", "bright"],
        0,
        "Delicious can describe a smell or taste. Noisy is sound, rough is touch and bright is sight.",
      ),
    ],
  },
  {
    id: "en-d-arc",
    grade: "d",
    subject: "language",
    title: "Beginning, middle, end",
    skill: "The order of a story",
    emoji: "📖",
    lesson:
      "Most stories have three parts. The beginning tells us who and where. The middle has a problem. The end shows how the problem is solved.",
    questions: [
      order(
        "Put the story in the right order.",
        [
          "Maria went to the beach with her dog.",
          "The dog ran off after a ball.",
          "Maria found him playing with some children.",
        ],
        "First Maria goes to the beach, then the dog runs off (the problem), and at the end she finds him.",
        "word",
      ),
      pick(
        "Which part of a story usually has the problem?",
        ["the beginning", "the middle", "the end", "the title"],
        1,
        "The problem usually happens in the middle of the story.",
      ),
      pick(
        "\"Once upon a time, a boy called Andreas lived in a village in Troodos.\" Which part of a story is this?",
        ["the beginning", "the middle", "the end", "it is not a story"],
        0,
        "It tells us who and where, so it is the beginning.",
      ),
      pick(
        "\"At last, everyone was safe and they all went home happy.\" Which part is this?",
        ["the beginning", "the middle", "the end", "the title"],
        2,
        "At last and the happy ending show this is the end.",
      ),
      match(
        "Match each part of the story with what it does.",
        [
          ["beginning", "meets the characters"],
          ["middle", "shows the problem"],
          ["end", "solves the problem"],
        ],
        "The beginning introduces the characters, the middle has the problem and the end solves it.",
      ),
    ],
  },
  {
    id: "en-d-instructions",
    grade: "d",
    subject: "language",
    title: "Instructions",
    skill: "First, next, then, finally",
    emoji: "💧",
    lesson:
      "Instructions tell us how to do something step by step. They use order words: first, next, then, finally. They often start with a bossy verb, like mix, pour or cut.",
    questions: [
      order(
        "Put the steps for making toast in order.",
        ["First, put the bread in the toaster.", "Next, wait until it pops up.", "Finally, spread butter on it."],
        "First starts the steps and finally ends them. Next goes in the middle.",
        "word",
      ),
      order(
        "Put the steps for watering a plant in order.",
        ["Fill the can with water.", "Carry it to the plant.", "Pour the water on the soil."],
        "You must fill the can first, then carry it, and finally pour the water.",
        "word",
      ),
      pick(
        "Which word starts the last step?",
        ["First", "Next", "Finally", "Then"],
        2,
        "Finally tells us it is the last step.",
      ),
      multi(
        "Which of these are bossy verbs used in instructions?",
        ["Stir", "happy", "Cut", "Pour", "slowly"],
        [0, 2, 3],
        "Stir, cut and pour tell you what to do. Happy and slowly are not action words.",
      ),
      pick(
        "Which sentence is an instruction?",
        ["Wash your hands with soap.", "I like soap.", "The soap is green.", "Soap smells nice."],
        0,
        "Wash your hands with soap tells you what to do, so it is an instruction.",
      ),
    ],
  },
  {
    id: "en-d-homonyms",
    grade: "d",
    subject: "language",
    title: "One word, two meanings",
    skill: "Bat, bank, wave, park",
    emoji: "🦇",
    lesson:
      "Some words are spelt the same but have two different meanings. A bat can be an animal that flies at night or a stick for hitting a ball. The rest of the sentence helps you know which meaning it is.",
    questions: [
      pick(
        "\"Mum put her money in the bank.\" What does \"bank\" mean here?",
        ["a place that keeps money", "the side of a river", "a bench", "a shop"],
        0,
        "Money goes in a bank that keeps money safe.",
      ),
      pick(
        "\"We sat on the bank of the river.\" What does \"bank\" mean here?",
        ["a place that keeps money", "the side of a river", "a boat", "a bridge"],
        1,
        "The bank of a river is the land along its side.",
      ),
      match(
        "Match each sentence with what \"wave\" or \"park\" means in it.",
        [
          ["Wave goodbye to Grandpa.", "move your hand"],
          ["A big wave hit the beach.", "moving water"],
          ["Dad will park the car.", "leave a car somewhere"],
          ["We played in the park.", "a green place to play"],
        ],
        "Wave and park each have two meanings. The sentence tells you which one.",
      ),
      pick(
        "\"A bat flew out of the cave.\" What is the bat?",
        ["an animal", "a stick for sport", "a bird's nest", "a ball"],
        0,
        "Bats that fly out of caves are animals.",
      ),
      multi(
        "Which sentences use \"bat\" to mean a stick for sport?",
        ["Nikos hit the ball with his bat.", "The bat sleeps upside down.", "Pass me the cricket bat.", "A bat eats insects."],
        [0, 2],
        "You hit a ball with a bat, and a cricket bat is for sport. The other sentences are about the animal.",
      ),
    ],
  },
  {
    id: "en-d-adverbs",
    grade: "d",
    subject: "language",
    title: "How they do it",
    skill: "Adverbs ending in -ly",
    emoji: "🐇",
    lesson:
      "An adverb tells us how something is done. Many adverbs end in -ly: quick becomes quickly, and quiet becomes quietly. The rabbit ran quickly. The baby slept quietly.",
    questions: [
      pick(
        "The rabbit ran ___ across the field.",
        ["quick", "quickly", "quicker", "quickness"],
        1,
        "Quickly tells us how the rabbit ran.",
      ),
      match(
        "Match each word with its adverb.",
        [
          ["slow", "slowly"],
          ["loud", "loudly"],
          ["careful", "carefully"],
          ["happy", "happily"],
        ],
        "We usually add -ly. When a word ends in y, like happy, the y changes to i: happily.",
      ),
      multi(
        "Which words are adverbs?",
        ["softly", "soft", "bravely", "brave", "gently"],
        [0, 2, 4],
        "Softly, bravely and gently tell us how something is done. Soft and brave are describing words.",
      ),
      pick(
        "\"Eleni whispered quietly.\" Which word is the adverb?",
        ["Eleni", "whispered", "quietly", "none"],
        2,
        "Quietly tells us how Eleni whispered.",
      ),
      pick(
        "Which adverb fits best? The baby is sleeping, so please talk ___.",
        ["loudly", "softly", "angrily", "noisily"],
        1,
        "You should talk softly so you do not wake the baby.",
      ),
    ],
  },
  {
    id: "en-d-speech",
    grade: "d",
    subject: "language",
    title: "Speech marks",
    skill: "Who is speaking",
    emoji: "🗣️",
    lesson:
      "Speech marks (\" \") go around the exact words someone says. \"I am hungry,\" said Nikos. The words inside the marks are spoken. The words outside tell us who is speaking.",
    questions: [
      pick(
        "Which sentence uses speech marks correctly?",
        [
          "\"Let's go to the beach,\" said Maria.",
          "\"Let's go to the beach, said Maria.\"",
          "Let's go \"to the beach,\" said Maria.",
          "Let's go to the beach, said \"Maria.\"",
        ],
        0,
        "The speech marks go only around the words Maria said.",
      ),
      pick(
        "\"Can I have some water?\" asked Andreas. Who is speaking?",
        ["Andreas", "Mum", "the teacher", "nobody"],
        0,
        "The words after the speech marks tell us Andreas asked.",
      ),
      pick(
        "Mum said, \"Dinner is ready.\" What words did Mum say?",
        ["Mum said", "Dinner is ready.", "said Dinner", "Mum"],
        1,
        "The words inside the speech marks are what Mum said.",
      ),
      multi(
        "Which sentences have speech marks in the right place?",
        [
          "\"Hello,\" said Eleni.",
          "Dad shouted, \"Watch out!\"",
          "\"Nikos said\" hello.",
          "\"I love cats,\" said Sophia.",
        ],
        [0, 1, 3],
        "Speech marks go around the spoken words only. In the third one, Nikos said is not what was spoken.",
      ),
      match(
        "Match each speaker with what they might say.",
        [
          ["the teacher", "\"Open your books, please.\""],
          ["the bus driver", "\"Please sit down.\""],
          ["the doctor", "\"Say aah.\""],
        ],
        "Each person says something that fits their job.",
      ),
    ],
  },
  {
    id: "en-d-invitation",
    grade: "d",
    subject: "language",
    title: "The invitation",
    skill: "What, when, where",
    emoji: "🎉",
    lesson:
      "An invitation asks someone to come to an event. It tells you what is happening, when it is, where it is and sometimes what to bring. Read it carefully to find each fact.",
    questions: [
      pick(
        "What is the invitation for?",
        ["a birthday party", "a school trip", "a wedding", "a football match"],
        0,
        "It invites you to Andreas's 10th birthday party.",
        partyInvite,
      ),
      pick(
        "Where is the party?",
        ["at Andreas's house", "Larnaca Park", "Limassol beach", "a pizza shop"],
        1,
        "The invitation says Larnaca Park, next to the big playground.",
        partyInvite,
      ),
      pick(
        "What time does the party finish?",
        ["4 o'clock", "5 o'clock", "7 o'clock", "9 o'clock"],
        2,
        "The party is from 4 o'clock to 7 o'clock, so it finishes at 7.",
        partyInvite,
      ),
      multi(
        "What should you bring?",
        ["a swimming costume", "a towel", "a pizza", "a football"],
        [0, 1],
        "You need your swimming costume and a towel. Pizza will be there already.",
        partyInvite,
      ),
      pick(
        "By when should you tell Andreas's mum if you can come?",
        ["Monday", "Wednesday", "Friday", "Saturday"],
        1,
        "The invitation says to tell Andreas's mum by Wednesday.",
        partyInvite,
      ),
    ],
  },
];
