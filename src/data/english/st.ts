import { match, multi, order, pick } from "../build";
import type { Topic } from "../types";

const oliveText =
  "Olive trees are some of the most useful trees in Cyprus. Their fruit gives us olives to eat and oil to cook with. Their hard wood is carved into bowls and spoons. In summer, their shade gives farmers a cool place to rest. Some olive trees on the island are hundreds of years old and still give fruit.";

const kourionText =
  "Kourion is an ancient city near Limassol. It has a theatre that was built about 2,000 years ago. I think it is the most beautiful place on the island. Visitors can walk along the old streets and see floor mosaics. Everyone should visit it at sunset.";

const letterText =
  "12 Lemon Street\nLarnaca\n3 May\n\nDear Aunt Sophia,\nThank you so much for the book about dolphins. I have already read half of it, and I learnt that dolphins sleep with one eye open! I hope you can visit us in the summer so we can go to the beach together.\n\nLove from,\nNikos";

const advertText =
  "Come to Splash World in Ayia Napa!\nThe biggest, fastest slides on the island!\nChildren under 6 go free all summer.\nDon't miss out. Book your tickets today!";

const seedText =
  "How to plant a seed\n1. Fill a small pot with soil.\n2. Push the seed in, about 2 cm deep.\n3. Water it a little every day.\n4. Keep the pot in a sunny place.";

const gardenText =
  "Our school should have a vegetable garden. The main reason is that pupils would learn where their food comes from. For example, they could grow tomatoes and see how long they take to ripen. Also, working outside in the fresh air is good for everyone's health.";

const homeworkText =
  "Some people say that homework should be banned. They argue that children need time to play and rest after school. However, a little homework helps pupils practise what they learnt in class. Although playtime is important, twenty minutes of homework still leaves plenty of time to play.";

export const englishSt: Topic[] = [
  {
    id: "en-st-clauses",
    grade: "st",
    subject: "language",
    title: "Clauses",
    skill: "Main and subordinate clauses",
    emoji: "🔎",
    lesson:
      "A clause is a group of words with a verb. A main clause makes sense on its own: we stayed inside. A subordinate clause does not make sense alone and often starts with a word like because, when, if or although: because it was raining. Together they make one complete sentence.",
    questions: [
      pick(
        "In \"When the bell rang, the children ran outside\", which part is the main clause?",
        ["When the bell rang", "the children ran outside", "When the bell", "rang, the children"],
        1,
        "The children ran outside makes sense on its own. When the bell rang needs more to be complete.",
      ),
      multi(
        "Which of these are subordinate clauses that cannot stand alone?",
        ["although it was cold", "we ate lunch", "because she was tired", "if it rains", "the dog barked"],
        [0, 2, 3],
        "They start with although, because and if, so they need a main clause to finish the idea.",
      ),
      pick(
        "Which word starts the subordinate clause in \"I stayed at home because I had a cold\"?",
        ["stayed", "home", "because", "had"],
        2,
        "Because I had a cold is the subordinate clause. It gives the reason.",
      ),
      match(
        "Match each main clause with a subordinate clause to make a sensible sentence.",
        [
          ["We took our umbrellas", "because it was raining."],
          ["Eleni smiled", "when she saw her grandma."],
          ["You can have dessert", "if you finish your dinner."],
          ["Nikos kept running", "although his legs hurt."],
        ],
        "Each subordinate clause adds a reason, a time, a condition or a contrast to its main clause.",
      ),
      order(
        "Build a sentence that starts with a subordinate clause.",
        ["Although", "it", "was", "raining,", "we", "played", "outside."],
        "Although it was raining, we played outside. A comma separates the subordinate clause from the main clause.",
        "word",
      ),
    ],
  },
  {
    id: "en-st-voice",
    grade: "st",
    subject: "language",
    title: "Active and passive",
    skill: "Who does the action and who receives it",
    emoji: "🔄",
    lesson:
      "In an active sentence, the subject does the action: The cat chased the mouse. In a passive sentence, the subject receives the action: The mouse was chased by the cat. The passive uses was or were with a verb like chased, eaten or written, and often the word by.",
    questions: [
      pick(
        "Which sentence is passive?",
        ["The cat chased the mouse.", "The mouse was chased by the cat.", "The cat is chasing the mouse.", "Chase the mouse!"],
        1,
        "The mouse is the subject, but it receives the action. That makes the sentence passive.",
      ),
      pick(
        "Change to the passive: \"Maria painted the picture.\"",
        ["The picture was painted by Maria.", "Maria was painted by the picture.", "The picture painted Maria.", "Maria is painting the picture."],
        0,
        "The picture becomes the subject, painted stays, and by Maria tells us who did it.",
      ),
      match(
        "Match each active sentence with its passive form.",
        [
          ["Nikos wrote the letter.", "The letter was written by Nikos."],
          ["The dog ate the cake.", "The cake was eaten by the dog."],
          ["Grandma made the halloumi.", "The halloumi was made by Grandma."],
        ],
        "The thing that receives the action moves to the front, and the doer comes after by.",
      ),
      multi(
        "Which sentences are active?",
        ["The waves hit the rocks.", "The window was broken.", "Andreas kicked the ball.", "The song was sung by the choir.", "Bees make honey."],
        [0, 2, 4],
        "In these the subject does the action. The other two use was and are passive.",
      ),
      order(
        "Build the passive sentence.",
        ["The", "lemons", "were", "picked", "by", "the", "children."],
        "The lemons were picked by the children. The lemons receive the action, so the sentence is passive.",
        "word",
      ),
    ],
  },
  {
    id: "en-st-paragraph",
    grade: "st",
    subject: "language",
    title: "A paragraph",
    skill: "Topic sentence and order",
    emoji: "📄",
    lesson:
      "A paragraph is a group of sentences about one main idea. The topic sentence, usually the first one, tells us what that idea is. The other sentences give details that support it. Linking words like first, next and finally help the sentences follow a clear order.",
    questions: [
      pick(
        "Which is the topic sentence of the paragraph?",
        [
          "Olive trees are some of the most useful trees in Cyprus.",
          "Their hard wood is carved into bowls and spoons.",
          "In summer, their shade gives farmers a cool place to rest.",
          "Their fruit gives us olives to eat and oil to cook with.",
        ],
        0,
        "The first sentence gives the main idea. All the others explain why olive trees are useful.",
        oliveText,
      ),
      pick(
        "What is the whole paragraph about?",
        ["how to cook with oil", "why olive trees are useful", "the history of Cyprus", "how farmers spend the summer"],
        1,
        "Every sentence gives another way that olive trees help us.",
        oliveText,
      ),
      order(
        "Put the sentences in order to make a paragraph.",
        [
          "Making lemonade is easy.",
          "First, squeeze three lemons into a jug.",
          "Next, add water and two spoons of sugar.",
          "Finally, stir it well and add some ice.",
        ],
        "The topic sentence comes first, then the steps follow with first, next and finally.",
        "word",
      ),
      pick(
        "Which sentence does NOT belong in a paragraph about olive trees?",
        [
          "Olive oil is used for cooking.",
          "Olive wood makes good bowls.",
          "My cousin has a new bicycle.",
          "Olive trees can live for hundreds of years.",
        ],
        2,
        "A paragraph sticks to one main idea. The bicycle has nothing to do with olive trees.",
      ),
      multi(
        "Which words help put the sentences of a paragraph in order?",
        ["First", "Next", "Banana", "Finally", "Blue"],
        [0, 1, 3],
        "First, next and finally are linking words that show order.",
      ),
    ],
  },
  {
    id: "en-st-quiz",
    grade: "st",
    subject: "language",
    title: "Unit quiz",
    skill: "Spelling, tense and meaning mixed",
    emoji: "🎯",
    lesson:
      "This quiz mixes everything: spelling, verb tenses and word meanings. Read each question slowly, check every option, and choose the best one. Take your time; careful readers make fewer mistakes.",
    questions: [
      pick(
        "Which word is spelt correctly?",
        ["beatiful", "beautiful", "beautifull", "butiful"],
        1,
        "Beautiful is spelt b-e-a-u-t-i-f-u-l, with only one l at the end.",
      ),
      pick(
        "By the time we arrived, the film ___ already started.",
        ["has", "have", "had", "having"],
        2,
        "The film started before we arrived, so we use had started.",
      ),
      pick(
        "What does \"enormous\" mean?",
        ["very small", "very fast", "very old", "very big"],
        3,
        "Enormous means very big, like a whale or a mountain.",
      ),
      match(
        "Match each word with a word that means the same.",
        [
          ["begin", "start"],
          ["quick", "fast"],
          ["angry", "cross"],
          ["tiny", "little"],
        ],
        "Words that mean the same are called synonyms.",
      ),
      multi(
        "Which words are spelt correctly?",
        ["necessary", "freind", "separate", "recieve", "library"],
        [0, 2, 4],
        "Friend and receive are the correct spellings of the other two words.",
      ),
    ],
  },
  {
    id: "en-st-figurative",
    grade: "st",
    subject: "language",
    title: "Similes and metaphors",
    skill: "Comparing in a colourful way",
    emoji: "🐇",
    lesson:
      "A simile compares two things using like or as: She ran as fast as a hare. A metaphor says one thing is another: The classroom was a zoo. The classroom was not really a zoo; it was just very noisy. Both help the reader picture something clearly.",
    questions: [
      pick(
        "Which sentence is a simile?",
        ["The snow was a white blanket.", "She ran as fast as the wind.", "The sun is hot today.", "He is my best friend."],
        1,
        "It compares her speed to the wind using as. That makes it a simile.",
      ),
      pick(
        "\"The classroom was a zoo.\" This is…",
        ["a simile", "a fact", "a metaphor", "a question"],
        2,
        "It says the classroom was a zoo, without like or as. It means the room was noisy and wild.",
      ),
      match(
        "Match each metaphor with its meaning.",
        [
          ["He is a night owl.", "He likes to stay up late."],
          ["The road was a silver ribbon.", "The road was long and shiny."],
          ["Time is money.", "Wasting time is like wasting money."],
          ["Her room was a pigsty.", "Her room was very messy."],
        ],
        "A metaphor does not mean exactly what it says. Think about what the two things have in common.",
      ),
      multi(
        "Which sentences are metaphors?",
        [
          "My brother is a couch potato.",
          "The baby slept like a log.",
          "The stars were diamonds in the sky.",
          "The sea was as smooth as glass.",
          "Life is a rollercoaster.",
        ],
        [0, 2, 4],
        "These say one thing is another. The other two use like and as, so they are similes.",
      ),
      pick(
        "Complete the simile: The water was as cold as ___.",
        ["a summer day", "ice", "toast", "sand"],
        1,
        "Ice is very cold, so it makes a good comparison for cold water.",
      ),
    ],
  },
  {
    id: "en-st-facts",
    grade: "st",
    subject: "language",
    title: "Fact and opinion",
    skill: "What is true and what someone thinks",
    emoji: "⚖️",
    lesson:
      "A fact is something that can be checked and proven true: Cyprus is an island. An opinion is what someone thinks or feels: Cyprus has the best beaches. Words like I think, best, beautiful and should often show an opinion.",
    questions: [
      pick(
        "Which sentence is a fact?",
        ["Nicosia is the best city in the world.", "Everyone loves Nicosia.", "Nicosia is the capital of Cyprus.", "Nicosia is too noisy."],
        2,
        "We can check that Nicosia is the capital. The others are what people think.",
      ),
      pick(
        "Which sentence is an opinion?",
        ["Halloumi is made from milk.", "Halloumi is the tastiest cheese.", "Halloumi can be grilled.", "Halloumi is made in Cyprus."],
        1,
        "Tastiest is what someone feels. Other people might prefer a different cheese.",
      ),
      multi(
        "Which sentences in the text are opinions?",
        [
          "Kourion is an ancient city near Limassol.",
          "I think it is the most beautiful place on the island.",
          "Visitors can walk along the old streets.",
          "Everyone should visit it at sunset.",
          "It has a theatre.",
        ],
        [1, 3],
        "I think and should show the writer's feelings. The other sentences can be checked.",
        kourionText,
      ),
      pick(
        "Which words often begin an opinion?",
        ["In my view", "In 1960", "It measures", "It is made of"],
        0,
        "In my view tells us the writer is giving their own opinion.",
      ),
      match(
        "Match each word with its meaning.",
        [
          ["fact", "something that can be proven true"],
          ["opinion", "what someone thinks or feels"],
          ["evidence", "information that shows something is true"],
        ],
        "We use evidence to prove a fact. An opinion cannot be proven, even if many people agree.",
      ),
    ],
  },
  {
    id: "en-st-letter",
    grade: "st",
    subject: "language",
    title: "A letter",
    skill: "Greeting, body, closing, signature",
    emoji: "✉️",
    lesson:
      "A letter has clear parts. At the top go the address and the date. Then comes the greeting, like Dear Eleni, followed by the body, where you say what you want to say. It ends with a closing, like Love from or Best wishes, and your signature.",
    questions: [
      pick(
        "Which part of the letter is the greeting?",
        ["Love from,", "Dear Aunt Sophia,", "Nikos", "3 May"],
        1,
        "The greeting is where we say hello to the person: Dear Aunt Sophia.",
        letterText,
      ),
      order(
        "Put the parts of a letter in the correct order.",
        ["address and date", "greeting", "body", "closing", "signature"],
        "A letter starts with the address and date, then the greeting, the body, the closing and finally the signature.",
        "word",
      ),
      pick(
        "Why did Nikos write the letter?",
        ["to thank his aunt for a present", "to ask for money", "to complain about a book", "to invite her to a party"],
        0,
        "He begins by thanking her for the book about dolphins.",
        letterText,
      ),
      match(
        "Match each part of a letter with an example.",
        [
          ["greeting", "Dear Eleni,"],
          ["closing", "Best wishes,"],
          ["signature", "Andreas"],
          ["date", "5 June"],
        ],
        "Each part has its own place and job in a letter.",
      ),
      multi(
        "What did Nikos write in the body of his letter?",
        [
          "He has read half of the book.",
          "Dolphins sleep with one eye open.",
          "He got a new bike.",
          "He hopes his aunt can visit in summer.",
        ],
        [0, 1, 3],
        "Nikos never mentions a bike. Everything else is in the body of the letter.",
        letterText,
      ),
    ],
  },
  {
    id: "en-st-purpose",
    grade: "st",
    subject: "language",
    title: "The purpose of a text",
    skill: "Inform, persuade, entertain, instruct",
    emoji: "📣",
    lesson:
      "Every text is written for a reason. Some texts inform us with facts, some persuade us to do or buy something, some entertain us with a story, and some instruct us with steps to follow. Ask yourself: what does the writer want me to do or feel?",
    questions: [
      match(
        "Match each text with its main purpose.",
        [
          ["a recipe for lemon cake", "to instruct"],
          ["an advert for a water park", "to persuade"],
          ["a funny story about a goat", "to entertain"],
          ["a fact sheet about turtles", "to inform"],
        ],
        "A recipe gives steps, an advert wants you to buy, a story is for fun and a fact sheet gives information.",
      ),
      pick(
        "What is the main purpose of this text?",
        ["to inform", "to persuade", "to entertain", "to instruct"],
        1,
        "It wants you to visit and book tickets, so it is trying to persuade.",
        advertText,
      ),
      pick(
        "What is the main purpose of this text?",
        ["to entertain", "to persuade", "to instruct", "to inform"],
        2,
        "It gives numbered steps to follow, so it is instructing.",
        seedText,
      ),
      multi(
        "Which clues show that a text is trying to persuade?",
        [
          "exclamation marks and exciting words",
          "speaking straight to the reader as you",
          "numbered steps",
          "words like best and amazing",
          "a glossary at the end",
        ],
        [0, 1, 3],
        "Persuasive texts sound exciting and speak to you directly. Numbered steps are for instructions.",
      ),
      pick(
        "A news report about a new school opening in Paphos mainly aims to…",
        ["entertain", "inform", "instruct", "persuade"],
        1,
        "A news report tells readers facts about what happened, so it informs.",
      ),
    ],
  },
  {
    id: "en-st-tone",
    grade: "st",
    subject: "language",
    title: "Loaded words",
    skill: "Neutral and emotive words",
    emoji: "🎭",
    lesson:
      "Some words are neutral: they just tell us what happened. Others are loaded, or emotive: they make us feel something. \"The man walked out\" is neutral, but \"The man stormed out\" makes him sound angry. Writers choose loaded words to change how we feel.",
    questions: [
      pick(
        "Which word is the most neutral way to describe an animal?",
        ["beast", "darling", "dog", "monster"],
        2,
        "Dog simply names the animal. The others show strong feelings.",
      ),
      multi(
        "\"The heroic firefighters rescued the terrified kitten.\" Which words are loaded?",
        ["heroic", "firefighters", "terrified", "kitten", "the"],
        [0, 2],
        "Heroic and terrified add strong feelings. The other words just name people and things.",
      ),
      match(
        "Match each neutral word with a loaded word that means something similar.",
        [
          ["walked", "stormed"],
          ["said", "shrieked"],
          ["ate", "gobbled"],
          ["looked", "glared"],
        ],
        "The loaded words give the same action but add feeling, like anger, fear or greed.",
      ),
      pick(
        "Which sentence sounds the most neutral?",
        [
          "The new park is a total disaster.",
          "The new park opened on Monday.",
          "The new park is a stunning paradise.",
          "The awful new park is ruining our town.",
        ],
        1,
        "It just gives a fact with no feelings. The others use loaded words like disaster and stunning.",
      ),
      pick(
        "Why might a writer selling a house call it \"cosy\" instead of \"small\"?",
        ["to make the house sound pleasant", "because cosy is shorter", "to show the house is huge", "to make it sound cold"],
        0,
        "Cosy gives a warm, happy feeling, so buyers like the house more.",
      ),
    ],
  },
  {
    id: "en-st-homophones",
    grade: "st",
    subject: "language",
    title: "Sound the same",
    skill: "their/there/they're, to/too/two, your/you're",
    emoji: "🎧",
    lesson:
      "Homophones sound the same but are spelt differently and mean different things. Their means belonging to them, there means in that place, and they're means they are. Too means also or very much, two is the number 2, and to is used for direction: go to school. You're means you are, and your means belonging to you.",
    questions: [
      pick(
        "___ going to the beach after school.",
        ["Their", "There", "They're"],
        2,
        "They're is short for they are: They are going to the beach.",
      ),
      pick(
        "I ate ___ much halloumi!",
        ["to", "too", "two"],
        1,
        "Too means very much here: too much halloumi.",
      ),
      pick(
        "Is this ___ bag?",
        ["you're", "your"],
        1,
        "Your means belonging to you. You're means you are, which does not fit.",
      ),
      match(
        "Match each word with its meaning.",
        [
          ["there", "in that place"],
          ["their", "belonging to them"],
          ["they're", "they are"],
        ],
        "They sound the same, but each one has its own job.",
      ),
      multi(
        "Which sentences are correct?",
        ["You're my best friend.", "The dogs wagged there tails.", "We have two cats.", "I want to come too.", "Your late again."],
        [0, 2, 3],
        "The dogs wagged their tails, and You're late again are the correct versions of the other two.",
      ),
    ],
  },
  {
    id: "en-st-formal",
    grade: "st",
    subject: "language",
    title: "Formal and informal",
    skill: "Who we are writing to",
    emoji: "💼",
    lesson:
      "We write in different ways for different people. With friends and family we can be informal: Hi Nikos! Thanks a lot! With people we do not know well, like a head teacher or a company, we are formal: Dear Mrs Christou, Thank you very much. Formal writing uses full words, polite phrases and no slang.",
    questions: [
      pick(
        "Which is the best way to start an email to your head teacher?",
        ["Hey!", "Dear Mrs Christou,", "Hi there, mate,", "Yo, Miss!"],
        1,
        "Dear and the person's name is polite and formal.",
      ),
      match(
        "Match each informal phrase with a formal one.",
        [
          ["Thanks a lot", "Thank you very much"],
          ["Can I…?", "May I…?"],
          ["kids", "children"],
          ["See you!", "Yours sincerely,"],
        ],
        "Formal writing uses full, polite words instead of everyday chatty ones.",
      ),
      pick(
        "Who would you write to in an informal way?",
        ["the mayor of Limassol", "a company you are complaining to", "your best friend", "a newspaper editor"],
        2,
        "You know your best friend well, so a relaxed, informal style is fine.",
      ),
      multi(
        "Which features belong in formal writing?",
        [
          "full words like do not",
          "polite phrases like I would be grateful",
          "slang like cool",
          "clear, complete sentences",
          "lots of emojis",
        ],
        [0, 1, 3],
        "Formal writing is polite and complete. Slang and emojis are for informal messages.",
      ),
      order(
        "Build a formal sentence.",
        ["I", "would", "be", "grateful", "for", "your", "help."],
        "I would be grateful for your help. This is a polite way to ask for something.",
        "word",
      ),
    ],
  },
  {
    id: "en-st-argue",
    grade: "st",
    subject: "language",
    title: "An argument",
    skill: "A point and a reason",
    emoji: "🧭",
    lesson:
      "In an argument, the writer gives a point, which is what they believe, and a reason, which explains why. A good argument also gives an example to make the reason stronger. Words like because, the main reason is and for example help the reader follow.",
    questions: [
      pick(
        "What is the writer's main point?",
        [
          "Tomatoes take a long time to ripen.",
          "Our school should have a vegetable garden.",
          "Fresh air is good for us.",
          "Pupils do not like vegetables.",
        ],
        1,
        "The first sentence states what the writer believes. The rest supports it.",
        gardenText,
      ),
      pick(
        "What is the main reason the writer gives?",
        [
          "Pupils would learn where their food comes from.",
          "Gardens look pretty.",
          "Teachers want more work.",
          "Tomatoes are cheap.",
        ],
        0,
        "The writer says: the main reason is that pupils would learn where their food comes from.",
        gardenText,
      ),
      pick(
        "Which sentence gives an example?",
        [
          "Our school should have a vegetable garden.",
          "Also, working outside is good for everyone's health.",
          "For example, they could grow tomatoes and see how long they take to ripen.",
          "The main reason is that pupils would learn.",
        ],
        2,
        "The words for example show that this sentence gives an example to support the reason.",
        gardenText,
      ),
      match(
        "Match each label with a part of this argument about school uniforms.",
        [
          ["point", "School uniforms should be comfortable."],
          ["reason", "Pupils learn better when they feel relaxed."],
          ["example", "On hot June days, thick shirts make pupils sticky."],
        ],
        "The point says what we believe, the reason says why, and the example shows it in real life.",
      ),
      multi(
        "Which words can introduce a reason?",
        ["because", "since", "for example", "however"],
        [0, 1],
        "Because and since give reasons. For example introduces an example, and however shows a contrast.",
      ),
    ],
  },
  {
    id: "en-st-counter",
    grade: "st",
    subject: "language",
    title: "The other side",
    skill: "Counter-arguments",
    emoji: "⚖️",
    lesson:
      "A counter-argument is what people on the other side think. A strong writer mentions it and then answers it. Phrases like some people say, on the other hand and however help us move between the two sides.",
    questions: [
      pick(
        "What is the counter-argument in this text?",
        [
          "Children need time to play and rest, so homework should be banned.",
          "A little homework helps pupils practise.",
          "Twenty minutes of homework leaves time to play.",
          "Pupils learn things in class.",
        ],
        0,
        "The writer starts with what some people say, the other side, and then answers it.",
        homeworkText,
      ),
      pick(
        "Which word shows the writer is turning back to their own side?",
        ["Some", "However", "They", "need"],
        1,
        "However signals a change of direction, from the other side to the writer's view.",
        homeworkText,
      ),
      pick(
        "What does the writer think about homework?",
        ["It should be banned.", "A little homework is useful.", "Children should never play.", "It should take hours every day."],
        1,
        "The writer says a little homework helps pupils practise and still leaves time to play.",
        homeworkText,
      ),
      order(
        "Build a sentence that mentions the other side and then answers it.",
        ["Some people say", "uniforms are boring,", "but they save time", "every morning."],
        "The sentence gives the counter-argument first and then answers it with but.",
        "word",
      ),
      multi(
        "Which phrases can introduce a counter-argument?",
        ["Some people believe", "On the other hand,", "For this reason,", "Others might argue", "As a result,"],
        [0, 1, 3],
        "These phrases bring in the other side. For this reason and as a result introduce effects.",
      ),
    ],
  },
];
