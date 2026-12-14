import { match, multi, order, pick } from "../build";
import type { Topic } from "../types";

const rainyDay =
  "A Rainy Saturday\nIt rained all Saturday morning in Limassol, so Andreas and his sister Eleni could not go to the beach. Andreas found an old shoebox and cut it into a game board. Eleni painted the board blue and drew a road of thirty squares. Their cousin Nikos came round at eleven and wrote twenty quiz questions on small cards. They played until lunch. Grandma, who had never played a board game before, joined in and won both games.";

const kiteText =
  "The Kite\nMaria wanted to fly the kite her grandfather had made for her. On the first try it crashed into a lemon tree. On the second try the string broke. Maria did not give up. She tied the string again, waited for a stronger wind and ran across the field. This time the kite rose high above the houses, and Maria laughed all the way home.";

const firstPerson =
  "I woke up early on the day of the school trip. I packed my water bottle and two halloumi sandwiches. When the bus reached Troodos, I saw snow on the trees for the first time in my life.";

const thirdPerson =
  "Nikos woke up early on the day of the school trip. He packed his water bottle and two halloumi sandwiches. When the bus reached Troodos, he saw snow on the trees for the first time in his life.";

const petText =
  "Eleni and her brother Marios found a small kitten under their car. It was wet and shivering. Eleni wrapped it in a towel, and Marios ran inside to get some milk. Their mum smiled when she saw them. \"You two can keep it,\" she said, \"if you promise to look after it.\" They promised at once, and they called the kitten Pebble.";

const marketText =
  "Grandpa Costas put on his oldest hat and picked up three empty baskets. \"Back before the sun gets too hot,\" he told Grandma. Two hours later he came home with the baskets full of tomatoes, figs and lemons, and his face was bright red.";

const lightsText =
  "Sophia stared at the stage curtain. Her hands were shaking and her mouth felt dry. She whispered her first line again and again. Then the music started, and the curtain opened.";

const fishText =
  "Andreas held the empty fishing line and looked at the bucket. It had nothing in it. His dad patted his shoulder. \"There is always tomorrow,\" he said, and they walked slowly back along the harbour.";

const turtleText =
  "Turtles on the Beach\nEvery summer, green turtles come to the beaches near Paphos to lay their eggs. Each mother digs a nest in the sand at night. After about eight weeks, the hatchlings break out of their shells and crawl towards the sea. Volunteers protect the nests with cages so that dogs and people do not harm them.\n\nGlossary\nhatchling: a baby animal that has just come out of its egg.\nnest: a safe place an animal makes for its eggs or babies.\nvolunteer: a person who helps without being paid.";

export const englishE: Topic[] = [
  {
    id: "en-e-parts",
    grade: "e",
    subject: "language",
    title: "Parts of speech",
    skill: "Noun, verb, adjective, adverb, preposition",
    emoji: "🧩",
    lesson:
      "Every word in a sentence has a job. In \"The little cat slept quietly under the table\", cat is a noun (a thing), slept is a verb (an action), little is an adjective (it describes the cat), quietly is an adverb (it tells us how) and under is a preposition (it tells us where).",
    questions: [
      match(
        "Match each word from \"The happy girl ran quickly to the park\" with its job.",
        [
          ["girl", "noun"],
          ["ran", "verb"],
          ["happy", "adjective"],
          ["quickly", "adverb"],
        ],
        "Girl names a person, ran is the action, happy describes the girl and quickly tells us how she ran.",
      ),
      pick(
        "In \"The dog hid behind the sofa\", what is the word \"behind\"?",
        ["a noun", "a verb", "a preposition", "an adjective"],
        2,
        "Behind tells us where the dog is in relation to the sofa, so it is a preposition.",
      ),
      pick(
        "Which word is an adverb?",
        ["loudly", "loud", "noise", "listen"],
        0,
        "Loudly tells us how something is done. Many adverbs end in -ly.",
      ),
      multi(
        "Which of these words are nouns?",
        ["lemon", "Paphos", "swim", "teacher", "slowly"],
        [0, 1, 3],
        "Lemon, Paphos and teacher all name things, places or people. Swim is a verb and slowly is an adverb.",
      ),
      pick(
        "In \"Maria wrote a long letter\", which word is the verb?",
        ["Maria", "wrote", "long", "letter"],
        1,
        "Wrote is the action Maria did, so it is the verb.",
      ),
    ],
  },
  {
    id: "en-e-affixes",
    grade: "e",
    subject: "language",
    title: "Prefixes and suffixes",
    skill: "un-, re-, dis-, -ful, -less, -ness",
    emoji: "🔁",
    lesson:
      "A prefix goes at the start of a word and a suffix goes at the end. They change the meaning. Un- and dis- often mean \"not\", and re- means \"again\". The suffix -ful means \"full of\", -less means \"without\", and -ness turns a describing word into a thing: kind becomes kindness.",
    questions: [
      pick(
        "What does \"rewrite\" mean?",
        ["to write for the first time", "to write again", "to stop writing", "to write badly"],
        1,
        "The prefix re- means again, so rewrite means to write again.",
      ),
      match(
        "Match each word with its meaning.",
        [
          ["careless", "without care"],
          ["careful", "full of care"],
          ["unhappy", "not happy"],
          ["dislike", "not like"],
        ],
        "-less means without, -ful means full of, and un- and dis- both mean not.",
      ),
      pick(
        "Which suffix turns \"dark\" into a noun?",
        ["-ness", "-ful", "-less", "re-"],
        0,
        "Darkness is a thing, a noun. The suffix -ness makes nouns from adjectives.",
      ),
      multi(
        "Which words have a prefix that means \"not\"?",
        ["unkind", "replay", "disagree", "helpful", "untidy"],
        [0, 2, 4],
        "Unkind, disagree and untidy all mean the opposite. Re- in replay means again, and -ful in helpful is a suffix.",
      ),
      order(
        "Build a word that means \"without fear\".",
        ["fear", "less"],
        "Fear + less = fearless, which means without fear, or very brave.",
        "syllable",
      ),
    ],
  },
  {
    id: "en-e-irregular",
    grade: "e",
    subject: "language",
    title: "Irregular past tense",
    skill: "go/went, see/saw, bring/brought",
    emoji: "✍️",
    lesson:
      "Most verbs make the past tense by adding -ed: play becomes played. Irregular verbs do not follow this rule, so we have to learn them. Go becomes went, see becomes saw, and bring becomes brought. We never say \"goed\" or \"bringed\".",
    questions: [
      pick(
        "Yesterday we ___ to the beach in Larnaca.",
        ["goed", "went", "go", "gone"],
        1,
        "The past tense of go is went.",
      ),
      match(
        "Match each verb with its past tense.",
        [
          ["see", "saw"],
          ["bring", "brought"],
          ["eat", "ate"],
          ["write", "wrote"],
        ],
        "These are all irregular verbs. They change in their own way instead of adding -ed.",
      ),
      pick(
        "Eleni ___ a cake to the party last Sunday.",
        ["bringed", "brung", "brought", "bring"],
        2,
        "Bring is irregular. Its past tense is brought.",
      ),
      multi(
        "Which sentences use the past tense correctly?",
        ["I saw a dolphin.", "We buyed some lemons.", "Nikos took the bus.", "She runned home.", "They found the key."],
        [0, 2, 4],
        "Saw, took and found are correct. The past of buy is bought and the past of run is ran.",
      ),
      pick(
        "What is the past tense of \"think\"?",
        ["thinked", "thank", "thought", "thunk"],
        2,
        "Think is irregular: today I think, yesterday I thought.",
      ),
    ],
  },
  {
    id: "en-e-read",
    grade: "e",
    subject: "language",
    title: "A rainy-day story",
    skill: "Who did what in a text",
    emoji: "🌧️",
    lesson:
      "When a story has several people, keep track of who did each thing. Read slowly and stop at every name. Ask yourself: who did this, and what did they do?",
    questions: [
      pick(
        "Why could the children not go to the beach?",
        ["It was too hot.", "It was raining.", "The beach was closed.", "They were ill."],
        1,
        "The text says it rained all Saturday morning, so they could not go.",
        rainyDay,
      ),
      pick(
        "Who painted the board blue?",
        ["Andreas", "Nikos", "Grandma", "Eleni"],
        3,
        "Andreas cut the board, but Eleni painted it blue and drew the road.",
        rainyDay,
      ),
      pick(
        "How many squares did the road on the board have?",
        ["twenty", "eleven", "thirty", "two"],
        2,
        "Eleni drew a road of thirty squares. Twenty is the number of quiz cards.",
        rainyDay,
      ),
      pick(
        "What is surprising about Grandma?",
        ["She painted the board.", "She had never played a board game, but she won.", "She came at eleven.", "She did not want to play."],
        1,
        "Grandma had never played a board game before, yet she won both games.",
        rainyDay,
      ),
      multi(
        "Which of these things happened in the story?",
        ["Nikos came round at eleven.", "The children went swimming.", "They played until lunch.", "Eleni wrote the questions.", "Andreas found an old shoebox."],
        [0, 2, 4],
        "The children never went swimming, and it was Nikos, not Eleni, who wrote the questions.",
        rainyDay,
      ),
    ],
  },
  {
    id: "en-e-summary",
    grade: "e",
    subject: "language",
    title: "A summary",
    skill: "The whole text in one idea",
    emoji: "🧺",
    lesson:
      "A summary tells the main idea of a text in a few words. It leaves out small details like colours and times. Ask: what is the whole text mostly about? The best summary covers the beginning, the middle and the end.",
    questions: [
      pick(
        "Which sentence is the best summary of the text?",
        [
          "Maria's kite crashed into a lemon tree.",
          "Maria kept trying until her kite finally flew.",
          "Maria's grandfather is good at making things.",
          "Maria likes windy days.",
        ],
        1,
        "This sentence covers the whole story: the problems and the happy ending. The others are only small parts.",
        kiteText,
      ),
      pick(
        "Which detail could you leave out of a summary?",
        ["the kite crashed into a lemon tree", "Maria did not give up", "the kite finally flew", "Maria wanted to fly her kite"],
        0,
        "The lemon tree is a small detail. The story still makes sense without it.",
        kiteText,
      ),
      pick(
        "Which summary has the events in the right order?",
        [
          "The kite crashed, the string broke, then the kite flew.",
          "The kite flew, then it crashed, then the string broke.",
          "The string broke, the kite flew, then it crashed.",
          "The kite crashed, it flew, then the string broke.",
        ],
        0,
        "First the kite crashed, then the string broke, and only at the end did it fly.",
        kiteText,
      ),
      pick(
        "What lesson does the text teach?",
        ["Kites are dangerous.", "Never fly a kite near trees.", "Keep trying when things go wrong.", "Always listen to your grandfather."],
        2,
        "Maria failed twice but did not give up, and in the end she succeeded.",
        kiteText,
      ),
      multi(
        "Which two words best describe Maria in this text?",
        ["patient", "lazy", "determined", "angry"],
        [0, 2],
        "She waited for a stronger wind (patient) and refused to give up (determined).",
        kiteText,
      ),
    ],
  },
  {
    id: "en-e-speech",
    grade: "e",
    subject: "language",
    title: "Direct speech",
    skill: "Punctuating speech correctly",
    emoji: "💬",
    lesson:
      "When we write the exact words someone says, we put them inside speech marks. A comma, question mark or exclamation mark goes inside the speech marks too: \"Can I come?\" asked Nikos. Every new speaker starts on a new line, and the spoken words begin with a capital letter.",
    questions: [
      pick(
        "Which sentence is punctuated correctly?",
        [
          "\"I love the sea,\" said Eleni.",
          "\"I love the sea\" said Eleni.",
          "I love the sea, \"said Eleni.\"",
          "\"I love the sea\", said Eleni,",
        ],
        0,
        "The comma goes inside the speech marks, before they close.",
      ),
      pick(
        "Where should the question mark go? \"Where is my bag___\" asked Andreas.",
        ["inside the speech marks", "after Andreas", "at the very start", "nowhere"],
        0,
        "The question belongs to the spoken words, so the question mark goes inside the speech marks.",
      ),
      multi(
        "Which sentences are punctuated correctly?",
        [
          "\"Watch out!\" shouted Dad.",
          "Mum said, \"Dinner is ready.\"",
          "\"are you coming?\" asked Maria.",
          "\"It's my turn,\" said Nikos.",
          "\"Help\" cried the boy!",
        ],
        [0, 1, 3],
        "Spoken words start with a capital letter, and the ! belongs inside the speech marks after Help.",
      ),
      order(
        "Put the parts in order to make a correctly punctuated sentence.",
        ["\"Let's", "go", "swimming,\"", "said", "Sophia."],
        "\"Let's go swimming,\" said Sophia. The spoken words come first, with the comma inside the speech marks.",
        "word",
      ),
      pick(
        "When two people are talking, when do we start a new line?",
        ["every time a new person speaks", "after every three sentences", "only at the end", "never"],
        0,
        "A new speaker always starts a new line. It makes a conversation easy to follow.",
      ),
    ],
  },
  {
    id: "en-e-because",
    grade: "e",
    subject: "language",
    title: "Cause and effect",
    skill: "because, so, as a result",
    emoji: "🔗",
    lesson:
      "A cause is why something happens, and an effect is what happens. \"Because\" comes before the cause: I wore a coat because it was cold. \"So\" and \"as a result\" come before the effect: It was cold, so I wore a coat.",
    questions: [
      pick(
        "I forgot my umbrella, ___ I got wet.",
        ["because", "so", "but", "or"],
        1,
        "Getting wet is the effect of forgetting the umbrella, so we use so.",
      ),
      pick(
        "The shop was closed ___ it was a holiday.",
        ["so", "because", "as a result", "and then"],
        1,
        "The holiday is the reason, the cause, so we use because.",
      ),
      pick(
        "In \"The road was icy, so the bus drove slowly\", what is the cause?",
        ["the bus drove slowly", "the road was icy", "the bus", "slowly"],
        1,
        "The icy road made the bus slow down, so the icy road is the cause.",
      ),
      match(
        "Match each cause with its effect.",
        [
          ["Nikos practised every day.", "He won the race."],
          ["The milk was left in the sun.", "It went sour."],
          ["Eleni lost her key.", "She could not open the door."],
        ],
        "Each cause on the left leads to the effect on the right.",
      ),
      multi(
        "Which sentences show cause and effect correctly?",
        [
          "It was very hot, so we went to the beach.",
          "We were hungry because we ate a big lunch.",
          "The plant died because nobody watered it.",
          "Andreas studied hard. As a result, he passed the test.",
        ],
        [0, 2, 3],
        "Eating a big lunch makes you full, not hungry, so the second sentence does not make sense.",
      ),
    ],
  },
  {
    id: "en-e-viewpoint",
    grade: "e",
    subject: "language",
    title: "Who is telling it",
    skill: "First person and third person",
    emoji: "🗣️",
    lesson:
      "In the first person, the person in the story tells it themselves, using I, me, my and we. In the third person, someone outside the story tells it, using he, she, they and names. \"I ran home\" is first person. \"She ran home\" is third person.",
    questions: [
      pick(
        "Who is telling this story?",
        ["a narrator outside the story", "the child who went on the trip", "the bus driver", "the teacher"],
        1,
        "The words I and my show that the child is telling the story.",
        firstPerson,
      ),
      pick(
        "This version of the story is written in…",
        ["the first person", "the third person", "the future tense", "a letter"],
        1,
        "It uses Nikos, he and his, so someone outside the story is telling it.",
        thirdPerson,
      ),
      multi(
        "Which words tell you a text is in the first person?",
        ["I", "she", "my", "we", "they"],
        [0, 2, 3],
        "I, my and we are first person words. She and they are third person.",
      ),
      match(
        "Match each first person word with the third person word that replaces it in a story about Maria and her friends.",
        [
          ["I", "she"],
          ["my", "her"],
          ["we", "they"],
          ["our", "their"],
        ],
        "When the story is about Maria and her friends, I becomes she, my becomes her, we becomes they and our becomes their.",
      ),
      pick(
        "Which sentence is written in the third person?",
        ["I love halloumi.", "We visited Kyrenia.", "They played football in the park.", "My brother is tall."],
        2,
        "They is a third person word. The others use I, we or my.",
      ),
    ],
  },
  {
    id: "en-e-refer",
    grade: "e",
    subject: "language",
    title: "What it points back to",
    skill: "he, she, it, they in a text",
    emoji: "👈",
    lesson:
      "Words like he, she, it and they stand in for a noun we already said, so we do not repeat it. In \"Eleni found a shell. She kept it\", she means Eleni and it means the shell. Look back in the text to find what each one points to.",
    questions: [
      pick(
        "In \"It was wet and shivering\", what does \"It\" mean?",
        ["the car", "the towel", "the kitten", "the milk"],
        2,
        "The sentence before talks about a small kitten, so it is the kitten.",
        petText,
      ),
      pick(
        "In \"Their mum smiled when she saw them\", who is \"them\"?",
        ["Eleni and Marios", "the kitten", "the neighbours", "Mum and Dad"],
        0,
        "Them points back to the two children, Eleni and Marios.",
        petText,
      ),
      pick(
        "In \"You two can keep it\", who is \"You two\"?",
        ["Mum and the kitten", "Eleni and Marios", "Marios and his dad", "the readers"],
        1,
        "Mum is talking to her two children, Eleni and Marios.",
        petText,
      ),
      match(
        "Match each word in bold capitals with what it points back to.",
        [
          ["The bus was late, so IT left at nine.", "the bus"],
          ["Sophia smiled because SHE won.", "Sophia"],
          ["Dad called the boys, and THEY came in.", "the boys"],
          ["Nikos lost his pen, so Mum lent HIM one.", "Nikos"],
        ],
        "Each word stands for a noun that came earlier in the same sentence.",
      ),
      pick(
        "Who ran inside to get some milk?",
        ["Eleni", "Mum", "Marios", "Pebble"],
        2,
        "The text says Marios ran inside to get some milk.",
        petText,
      ),
    ],
  },
  {
    id: "en-e-idioms",
    grade: "e",
    subject: "language",
    title: "Idioms and proverbs",
    skill: "Meaning of common sayings",
    emoji: "📜",
    lesson:
      "An idiom is a saying that does not mean exactly what the words say. If it is \"raining cats and dogs\", no animals fall from the sky; it is just raining very hard. A proverb is a short, wise saying, like \"Practice makes perfect.\"",
    questions: [
      pick(
        "If something is \"a piece of cake\", it is…",
        ["very easy", "very sweet", "very small", "a birthday present"],
        0,
        "A piece of cake means something is very easy to do.",
      ),
      match(
        "Match each idiom with its meaning.",
        [
          ["break the ice", "start a friendly conversation"],
          ["under the weather", "feeling a little ill"],
          ["hit the books", "study hard"],
          ["once in a blue moon", "very rarely"],
        ],
        "None of these mean what the words say. You have to learn what each one means.",
      ),
      pick(
        "What does the proverb \"Don't count your chickens before they hatch\" mean?",
        [
          "Don't be sure of something before it happens.",
          "Chickens are hard to count.",
          "Always look after animals.",
          "Eggs take a long time to hatch.",
        ],
        0,
        "It means we should not plan on something good until it has really happened.",
      ),
      pick(
        "Andreas let the secret slip. Which idiom fits?",
        ["He let the cat out of the bag.", "He was over the moon.", "He was all ears.", "He had cold feet."],
        0,
        "To let the cat out of the bag means to tell a secret by mistake.",
      ),
      multi(
        "Which two sayings mean that working together helps?",
        ["Two heads are better than one.", "Many hands make light work.", "The early bird catches the worm.", "Look before you leap."],
        [0, 1],
        "Both say that a job is easier with others. The other two are about getting up early and being careful.",
      ),
    ],
  },
  {
    id: "en-e-infer",
    grade: "e",
    subject: "language",
    title: "Reading between the lines",
    skill: "What the text suggests",
    emoji: "🔎",
    lesson:
      "Sometimes a writer does not say everything directly. We use clues in the text to work it out. This is called inferring. If someone's hands are shaking before a show, the text does not need to say \"nervous\" for us to know.",
    questions: [
      pick(
        "How is Sophia feeling?",
        ["bored", "nervous", "sleepy", "angry"],
        1,
        "Shaking hands, a dry mouth and repeating her line all show that she is nervous.",
        lightsText,
      ),
      pick(
        "Where is Sophia most likely to be?",
        ["at the beach", "in a shop", "behind the stage before a show", "in a classroom test"],
        2,
        "The stage curtain, her first line and the music all suggest she is about to perform.",
        lightsText,
      ),
      pick(
        "What can you work out about the fishing trip?",
        ["They caught lots of fish.", "They did not catch any fish.", "They went swimming instead.", "Dad was angry."],
        1,
        "The line was empty and the bucket had nothing in it, so they caught nothing.",
        fishText,
      ),
      pick(
        "Where did Grandpa Costas most likely go?",
        ["to school", "to the market or his garden", "to the cinema", "to the doctor"],
        1,
        "He came back with baskets full of tomatoes, figs and lemons.",
        marketText,
      ),
      multi(
        "Which clues show it was a hot day for Grandpa?",
        ["He wanted to be back before the sun got too hot.", "He took three baskets.", "His face was bright red.", "He wore his oldest hat."],
        [0, 2],
        "He worried about the heat, and his red face suggests the sun was strong. The baskets do not tell us about the weather.",
        marketText,
      ),
    ],
  },
  {
    id: "en-e-reported",
    grade: "e",
    subject: "language",
    title: "Reported speech",
    skill: "said that, without speech marks",
    emoji: "🗨️",
    lesson:
      "Reported speech tells what someone said without using their exact words, so there are no speech marks. We often use \"said that\" and move the verb into the past. \"I am tired,\" said Nikos becomes: Nikos said that he was tired.",
    questions: [
      pick(
        "\"I am hungry,\" said Maria. Which is the reported speech?",
        [
          "Maria said that she was hungry.",
          "Maria said, \"I am hungry.\"",
          "Maria said that I am hungry.",
          "\"Maria was hungry,\" said she.",
        ],
        0,
        "No speech marks, I becomes she, and am becomes was.",
      ),
      pick(
        "Which sentence is reported speech?",
        [
          "\"We won!\" shouted the team.",
          "The team said that they had won.",
          "\"Did we win?\" asked the team.",
          "The team shouted, \"We won!\"",
        ],
        1,
        "It has no speech marks and tells us what they said in other words.",
      ),
      order(
        "Make the reported speech sentence.",
        ["Andreas", "said", "that", "he", "liked", "football."],
        "Andreas said that he liked football. The verb moves into the past: like becomes liked.",
        "word",
      ),
      match(
        "Match each direct speech verb with how it changes in reported speech.",
        [
          ["is", "was"],
          ["can", "could"],
          ["will", "would"],
          ["have", "had"],
        ],
        "In reported speech the verb usually moves one step back into the past.",
      ),
      multi(
        "\"I will help you,\" said Eleni to Nikos. Which reported sentences are correct?",
        [
          "Eleni said that she would help Nikos.",
          "Eleni told Nikos that she would help him.",
          "Eleni said that I will help you.",
          "Eleni said, \"She would help him.\"",
        ],
        [0, 1],
        "Will becomes would, I becomes she, and there are no speech marks. Both said that and told him that work.",
      ),
    ],
  },
  {
    id: "en-e-glossary",
    grade: "e",
    subject: "language",
    title: "The glossary",
    skill: "Hard words and short explanations",
    emoji: "📖",
    lesson:
      "A glossary is a small list of hard words with short explanations. It is usually at the end of a text or book, and the words are in alphabetical order. When you meet a word you do not know, look it up in the glossary.",
    questions: [
      pick(
        "What is a hatchling?",
        ["a type of sand", "a baby animal that has just come out of its egg", "a person who helps turtles", "a cage"],
        1,
        "The glossary explains that a hatchling is a baby animal just out of its egg.",
        turtleText,
      ),
      pick(
        "According to the glossary, a volunteer is someone who…",
        ["helps without being paid", "sells turtles", "digs nests", "works at a hotel"],
        0,
        "The glossary says a volunteer helps without being paid.",
        turtleText,
      ),
      pick(
        "Which word from the glossary means a safe place for eggs or babies?",
        ["hatchling", "volunteer", "nest", "cage"],
        2,
        "The glossary explains that a nest is a safe place an animal makes for its eggs or babies.",
        turtleText,
      ),
      order(
        "A glossary lists words in alphabetical order. Put these words in that order.",
        ["beach", "egg", "harbour", "shell", "turtle"],
        "b, e, h, s, t: alphabetical order lets you find any word quickly, just like in a dictionary.",
        "word",
      ),
      multi(
        "Which of these are true about the turtles?",
        [
          "They lay their eggs near Paphos.",
          "Mothers dig nests during the day.",
          "Hatchlings crawl towards the sea.",
          "Cages protect the nests.",
        ],
        [0, 2, 3],
        "The mothers dig their nests at night, not during the day.",
        turtleText,
      ),
    ],
  },
];
