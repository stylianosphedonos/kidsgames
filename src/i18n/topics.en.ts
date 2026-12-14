export type QuestionCopy = {
  prompt?: string;
  why?: string;
  passage?: string;
  options?: string[];
  pairs?: [string, string][];
  parts?: string[];
  placeholder?: string;
};

export type TopicCopy = {
  title: string;
  skill: string;
  lesson: string;
  questions?: QuestionCopy[];
};

const andreas =
  "Andreas lives in Limassol. Every morning he goes to school by bus. In his bag he has a blue notebook and two pencils. At break he eats an apple and plays tag with his friends.";
const marios =
  "Marios has a red bicycle. Every afternoon he rides it to the square. His cousin Ria waits for him there. They play until the sun sets.";
const lemon =
  "Irini’s grandmother has a small yard with a lemon tree. Every Saturday Irini helps her water the tree. One day they found a yellow lemon, as big as a ball. Irini put it in a basket and took it to school to show the class.";
const rain =
  "It rained all morning in Pola’s village. The children stayed inside and made a board game from cardboard. Nikos wrote the questions and Pola drew the track. When the rain stopped, they invited their cousins to play. Whoever answered without rushing won.";
const dolphins = "Dolphins live in the sea. They breathe with lungs. The sun is a star. They eat fish.";
const chart = "The class’s favourite fruit\nApple: 8\nBanana: 5\nOrange: 7\nGrapes: 4";

export const enTopics: Record<string, TopicCopy> = {
  "a-letters": {
    title: "Letters",
    skill: "Capitals and small letters",
    lesson: "Every capital has its small letter. Α is the same letter as α. We use the capital at the start of a name.",
    questions: [
      { prompt: "Match each capital with its small letter.", why: "Α-α, Ε-ε, Μ-μ and Σ-σ are the same letters." },
      { prompt: "Which is the small letter for Ο;", why: "The small letter for Ο is ο." },
      { prompt: "Which is the capital for λ;", why: "The capital for λ is Λ." },
      { prompt: "The word «μαμά» starts with the letter…", why: "Μαμά: the first letter is μ." },
      { prompt: "Which word starts with σ;", why: "Σπίτι starts with σ. Ήλιος starts with ή, νερό with ν and γάτα with γ." },
    ],
  },
  "a-syllables": {
    title: "Syllables",
    skill: "Breaking words into parts",
    lesson: "Clap once for each part. Μαμά has two: μα-μά.",
    questions: [
      { prompt: "Put the syllables in order: μαμά.", why: "Μα-μά. The accent is on the second part." },
      { prompt: "Put the syllables in order: νερό.", why: "Νε-ρό. Two syllables." },
      { prompt: "Put the syllables in order: σχολείο.", why: "Σχο-λεί-ο. Three syllables." },
      { prompt: "How many syllables are in «γάτα»?", why: "Γά-τα. Two claps, two syllables.", options: ["1", "2", "3", "4"] },
      { prompt: "Which is the right split for «βιβλίο»?", why: "Βι-βλί-ο. Three syllables, with the accent on βλί." },
    ],
  },
  "a-words": {
    title: "First words",
    skill: "Picture and word",
    lesson: "Look at the picture and read the word slowly, syllable by syllable.",
    questions: [
      { prompt: "Match the picture with the word.", why: "The picture and the word name the same thing." },
      { prompt: "What is this? 🍎", why: "🍎 is an apple. The word is μήλο." },
      { prompt: "What is this? 🏠", why: "🏠 is a house. The word is σπίτι." },
      { prompt: "Which word is an animal?", why: "Γάτα is an animal. The others are things." },
      { prompt: "What is this? 💧", why: "The drop is water. The word is νερό." },
    ],
  },
  "a-read": {
    title: "I can read",
    skill: "Short sentences",
    lesson: "Read the whole sentence. Ask: who? what do they do? what?",
    questions: [
      { prompt: "The cat drinks milk. What does the cat drink?", why: "The sentence says: she drinks milk.", options: ["water", "milk", "juice", "tea"] },
      { prompt: "The sun is yellow. What colour is the sun?", why: "The sentence says the sun is yellow.", options: ["blue", "green", "yellow", "black"] },
      { prompt: "The fish flies in the sky.", why: "Fish live in water. They do not fly.", options: ["True", "False"] },
      { prompt: "The child reads a book. What does the child do?", why: "The verb in the sentence is «διαβάζει», reads.", options: ["runs", "reads", "sleeps", "swims"] },
      { prompt: "Put the words in order.", why: "Ο σκύλος τρέχει. First who, then what they do.", parts: ["Ο", "σκύλος", "τρέχει."] },
    ],
  },
  "b-spelling": {
    title: "Spelling",
    skill: "Everyday words",
    lesson: "Look at the accent and the right letter. If you are not sure, say the word slowly.",
    questions: [
      { prompt: "Which word is spelled correctly?", why: "Βιβλίο: with ι, and the accent on ί." },
      { prompt: "Which word is spelled correctly?", why: "Μητέρα: with η and the accent on έ." },
      { prompt: "Which word is spelled correctly?", why: "Ψωμί: with ω and the accent on ί." },
      { prompt: "Which word is spelled correctly?", why: "Κορίτσι: with ι, not η." },
      { prompt: "Which word is spelled correctly?", why: "Αγόρι: the accent is on ό." },
    ],
  },
  "b-words": {
    title: "Nouns and verbs",
    skill: "Things and actions",
    lesson: "A noun is a person, an animal, a thing or a place. A verb is what someone does.",
    questions: [
      { prompt: "Which word is a noun?", why: "Μολύβι is a thing. The others tell an action, a way or a quality." },
      { prompt: "Which word is a verb?", why: "Διαβάζω is an action. The other words name something." },
      { prompt: "Which one is a thing, not an action?", why: "Θρανίο is a thing. Τρέχω, πηδώ and γράφω are verbs." },
      { prompt: "Which word is an action?", why: "Γράφω is a verb. Τραγούδι is the thing. Τραγουδώ would be the action." },
      { prompt: "Which words are nouns? Choose two.", why: "Γάτα and θάλασσα name something. Τρέχω is a verb and γρήγορα tells the way." },
    ],
  },
  "b-sentences": {
    title: "Proper sentences",
    skill: "Capital, accent and full stop",
    lesson: "A sentence starts with a capital and ends with a full stop. A question ends with the Greek question mark.",
    questions: [
      { prompt: "Which sentence is correct?", why: "It needs a capital at the start and a full stop at the end." },
      { prompt: "Which sentence is correct?", why: "A capital on Η and on the name Άννα, and a full stop at the end." },
      { prompt: "Which question is correct?", why: "«Πού» takes an accent, and the question closes with ;" },
      { prompt: "Which sentence is correct?", why: "Έχω: capital and accent on Έ, and a full stop at the end." },
      { prompt: "Put the words in order.", why: "Η μαμά διαβάζει. The name comes before the verb." },
    ],
  },
  "b-read": {
    title: "A short text",
    skill: "Find the fact",
    lesson: "You do not need to remember the text by heart. Go back to the sentence that answers the question.",
    questions: [
      { prompt: "What colour is the bicycle?", why: "The first sentence says: a red bicycle.", passage: marios, options: ["blue", "red", "yellow", "green"] },
      { prompt: "Where does Marios go?", why: "He goes to the square.", passage: marios, options: ["to school", "to the sea", "to the square", "to the village"] },
      { prompt: "Who is waiting for him?", why: "His cousin Ria is waiting.", passage: marios, options: ["his grandmother", "Ria", "the teacher", "his mum"] },
      { prompt: "When do they play?", why: "Every afternoon he takes the bicycle and they go to the square.", passage: marios, options: ["every afternoon", "only in the morning", "only on Sunday", "at night"] },
      { prompt: "“Until the sun sets” means…", why: "When the sun sets, evening begins.", passage: marios, options: ["until it gets dark", "until it rains", "until the bell rings", "until the bus comes"] },
    ],
  },
  "c-read": {
    title: "Understand the text",
    skill: "Read and answer",
    lesson: "Look for the words from the question inside the text. The answer is usually there, not in what we imagine.",
    questions: [
      { prompt: "Where does Andreas live?", why: "The first sentence says he lives in Limassol.", passage: andreas, options: ["Nicosia", "Limassol", "Paphos", "Larnaca"] },
      { prompt: "How does he go to school?", why: "He goes by bus.", passage: andreas, options: ["on foot", "by bicycle", "by bus", "in his dad’s car"] },
      { prompt: "What colour is the notebook?", why: "He has a blue notebook.", passage: andreas, options: ["red", "green", "yellow", "blue"] },
      { prompt: "What does he eat at break?", why: "At break he eats an apple.", passage: andreas, options: ["an apple", "a banana", "bread", "halloumi"] },
      { prompt: "Who does he play tag with?", why: "He plays tag with his friends.", passage: andreas, options: ["on his own", "with the teacher", "with his friends", "with his grandmother"] },
    ],
  },
  "c-spelling": {
    title: "Spelling and accent",
    skill: "αι, ει, ω and the accent",
    lesson: "You hear the accent on the syllable you stress. αι and ει often sound like «ε» and «ι», so look at them carefully.",
    questions: [
      { prompt: "Which word is correct?", why: "Παιδί: with αι and the accent on ί." },
      { prompt: "Which word is correct?", why: "Παίζω is written with αι, not ε." },
      { prompt: "Which word is correct?", why: "Κλειδί: with ει and the accent on ί." },
      { prompt: "Which word is correct?", why: "Ωραίος starts with ω and has αι." },
      { prompt: "Which word is correct?", why: "Ευχαριστώ: ευ at the start and ω at the end." },
    ],
  },
  "c-gender": {
    title: "Ο, η, το",
    skill: "The gender of a noun",
    lesson: "The article tells us the gender. Ο for masculine, η for feminine, το for neuter.",
    questions: [
      { prompt: "Choose the article: ___ σκύλος κοιμάται.", why: "Ο σκύλος is masculine." },
      { prompt: "Choose the article: ___ θάλασσα είναι ήρεμη.", why: "Η θάλασσα is feminine." },
      { prompt: "Choose the article: ___ βιβλίο είναι καινούριο.", why: "Το βιβλίο is neuter." },
      { prompt: "Choose the article: ___ μητέρα διαβάζει.", why: "Η μητέρα is feminine." },
      { prompt: "Choose the article: ___ σχολείο είναι κλειστό.", why: "Το σχολείο is neuter." },
    ],
  },
  "c-adjectives": {
    title: "Adjectives",
    skill: "They agree with the noun",
    lesson: "The adjective changes with the noun. Η μπάλα is feminine, so we say κόκκινη, not κόκκινος.",
    questions: [
      { prompt: "Choose the adjective that fits: η ___ μπάλα", why: "Η μπάλα is feminine: η κόκκινη μπάλα." },
      { prompt: "Choose the adjective that fits: ο ___ ουρανός", why: "Ο ουρανός is masculine: ο γαλάζιος ουρανός." },
      { prompt: "Choose the adjective that fits: το ___ μήλο", why: "Το μήλο is neuter: το κόκκινο μήλο." },
      { prompt: "Choose the adjective that fits: οι ___ γάτες", why: "Οι γάτες is feminine plural: οι μικρές γάτες." },
      { prompt: "Choose the adjective that fits: ένα ___ παιδί", why: "Το παιδί is neuter: ένα χαρούμενο παιδί." },
    ],
  },
  "d-story": {
    title: "A story",
    skill: "Facts and the main idea",
    lesson: "The details say what happened. The main idea says what the whole story is about.",
    questions: [
      { prompt: "Which tree does the grandmother have?", why: "There is a lemon tree in the yard.", passage: lemon, options: ["an apple tree", "an olive tree", "a lemon tree", "an orange tree"] },
      { prompt: "When does Irini help?", why: "They water the tree every Saturday.", passage: lemon, options: ["every Sunday", "every Saturday", "every morning", "only in summer"] },
      { prompt: "What did they find?", why: "They found a yellow lemon, as big as a ball.", passage: lemon, options: ["a small flower", "a big lemon", "a ball", "an empty basket"] },
      { prompt: "Where did the lemon go?", why: "Irini took it to school to show it.", passage: lemon, options: ["it stayed in the yard", "they ate it at once", "to school", "to the market"] },
      { prompt: "What is the main idea?", why: "The whole story is about helping and sharing, not about one detail.", passage: lemon, options: ["Irini does not want to go to school.", "The grandmother sells lemons.", "Irini helps her grandmother and shares the lemon with the class.", "The lemon tree dried up."] },
    ],
  },
  "d-tenses": {
    title: "Tenses",
    skill: "Yesterday, now, tomorrow",
    lesson: "«Χθες» looks back, «τώρα» is happening now, «αύριο» has not happened yet. The verb changes with them.",
    questions: [
      { prompt: "Yesterday ___ ball in the yard.", why: "«Χθες» needs the past: έπαιξα." },
      { prompt: "Tomorrow ___ my grandmother.", why: "«Αύριο» needs the future: θα πάω." },
      { prompt: "Now ___ a book.", why: "«Τώρα» needs the present: διαβάζω." },
      { prompt: "Last year I used to play ball every Tuesday. «Έπαιζα» shows something that…", why: "The past continuous, like έπαιζα, tells something that happened again and again.", options: ["happens once now", "used to happen often", "will happen tomorrow", "never happened"] },
      { prompt: "We ___ on a trip tomorrow.", why: "Tomorrow and we: θα πάμε." },
    ],
  },
  "d-syntax": {
    title: "Subject and verb",
    skill: "They agree",
    lesson: "The verb follows the subject. One person: παίζει. Many people: παίζουν.",
    questions: [
      { prompt: "The children ___ in the yard.", why: "Τα παιδιά is plural: παίζουν." },
      { prompt: "The sea ___ calm today.", why: "Η θάλασσα is one thing, third person: είναι." },
      { prompt: "I ___ water.", why: "With εγώ the verb ends in -ω: πίνω." },
      { prompt: "The cats ___ on the rug.", why: "Οι γάτες are many: κοιμούνται." },
      { prompt: "The girl and the boy ___ hide and seek.", why: "Two people together make a plural: παίζουν." },
    ],
  },
  "d-vocab": {
    title: "Vocabulary",
    skill: "Synonyms and opposites",
    lesson: "Synonyms are words with a close meaning. Opposites are words with the opposite meaning.",
    questions: [
      { prompt: "Which is a synonym of «χαρούμενος»?", why: "Χαρούμενος and ευτυχισμένος say almost the same thing." },
      { prompt: "Which is the opposite of «γρήγορα»?", why: "The opposite of γρήγορα is αργά." },
      { prompt: "Which is a synonym of «όμορφος»?", why: "Όμορφος and ωραίος have a close meaning." },
      { prompt: "Which is the opposite of «μεγάλος»?", why: "The opposite of μεγάλος is μικρός." },
      { prompt: "The lemon tree is a ___.", why: "Η λεμονιά is a tree.", options: ["animal", "tree", "piece of furniture", "piece of clothing"] },
    ],
  },
  "e-parts": {
    title: "Parts of speech",
    skill: "Article, noun, adjective, verb, adverb",
    lesson: "In «Η μικρή γάτα κοιμάται ήσυχα» every word has its job.",
    questions: [
      { prompt: "In «Η μικρή γάτα κοιμάται ήσυχα», the word «γάτα» is…", why: "Γάτα names the animal. It is a noun.", options: ["an article", "a noun", "an adjective", "a verb"] },
      { prompt: "In the same sentence, «μικρή» is…", why: "Μικρή gives a quality to the cat. It is an adjective.", options: ["an adjective", "a verb", "an adverb", "an article"] },
      { prompt: "In the same sentence, «κοιμάται» is…", why: "Κοιμάται says what the cat does. It is a verb.", options: ["a noun", "an adjective", "a verb", "an article"] },
      { prompt: "In the same sentence, «ήσυχα» is…", why: "Ήσυχα tells the way: how she sleeps. It is an adverb.", options: ["an adjective", "an adverb", "a noun", "an article"] },
      { prompt: "In the same sentence, «Η» is…", why: "Η is an article. It stands in front of the noun.", options: ["an article", "a noun", "an adjective", "a verb"] },
    ],
  },
  "e-affixes": {
    title: "Prefixes and endings",
    skill: "What a word adds at the start",
    lesson: "A piece at the start changes the meaning. ξανα- says “one more time”. α- often says “not”.",
    questions: [
      { prompt: "What does «ξαναδιαβάζω» mean?", why: "ξανα- means one more time.", options: ["I read for the first time", "I read one more time", "I do not read at all", "I only read the title"] },
      { prompt: "What does «άγνωστος» mean?", why: "α- in front of γνωστός gives the opposite meaning.", options: ["someone we know well", "someone we do not know", "someone everyone knows", "someone who writes"] },
      { prompt: "«Παιδάκι» is…", why: "The ending -άκι makes a little, affectionate word.", options: ["a completely different word", "a word with no link to παιδί", "a small, affectionate word for a child", "the opposite of a child"] },
      { prompt: "«Υπο-» in «υποβρύχιος» means…", why: "Υποβρύχιος: something under the sea.", options: ["above", "under", "again", "without"] },
      { prompt: "Which word means “I write again”?", why: "Ξανά and γράφω become ξαναγράφω." },
    ],
  },
  "e-verbs": {
    title: "Verb endings",
    skill: "Person and tense",
    lesson: "The person shows in the ending: εγώ -ω, εσύ -εις, αυτός -ει, εμείς -ουμε, εσείς -ετε, αυτοί -ουν.",
    questions: [
      { prompt: "You ___ loudly.", why: "Εσύ needs the ending -εις: διαβάζεις." },
      { prompt: "We ___ in the yard.", why: "Εμείς needs -ουμε: παίζουμε." },
      { prompt: "Yesterday ___ the film.", why: "The past of βλέπω for εγώ is είδα." },
      { prompt: "The children ___ water.", why: "Τα παιδιά, third person plural: πίνουν." },
      { prompt: "I ___ the exercise.", why: "Εγώ needs -ω: γράφω." },
    ],
  },
  "e-read": {
    title: "A text",
    skill: "Who did what",
    lesson: "In a text with several people, note who did each action.",
    questions: [
      { prompt: "Why did the children stay inside?", why: "It rained all morning, so they stayed inside.", passage: rain, options: ["because it was very hot", "because it was raining", "because it was night", "because they had no toys"] },
      { prompt: "What did they make?", why: "They made a board game from cardboard.", passage: rain, options: ["a boat", "a board game", "only a picture of the village", "a song"] },
      { prompt: "Who wrote the questions?", why: "Nikos wrote the questions.", passage: rain, options: ["Pola", "Nikos", "the cousins", "nobody"] },
      { prompt: "What did Pola do?", why: "Pola drew the track.", passage: rain, options: ["wrote the questions", "drew the track", "brought the ball", "cooked"] },
      { prompt: "Who won?", why: "The last sentence says it clearly: without rushing.", passage: rain, options: ["whoever finished first", "whoever shouted loudest", "whoever answered without rushing", "whoever was older"] },
    ],
  },
  "st-grammar": {
    title: "Grammar",
    skill: "Subject, command, να, passive",
    lesson: "Look at who does the action. In the passive, the subject is the one that receives the action.",
    questions: [
      { prompt: "Which sentence is passive?", why: "Passive: the cake receives the action and becomes the subject.", options: ["Nikos cut the cake.", "The cake was cut by Nikos.", "Nikos will cut the cake.", "Cut the cake."] },
      { prompt: "I want ___ come with you.", why: "After θέλω comes να: θέλω να έρθω." },
      { prompt: "What is the subject in «Οι μαθητές έλυσαν το πρόβλημα»?", why: "Οι μαθητές did the action. They are the subject.", options: ["Οι μαθητές", "έλυσαν", "το πρόβλημα", "the sentence"] },
      { prompt: "Please, ___ the door.", why: "The command for εσύ is κλείσε." },
      { prompt: "An ___ book.", why: "Το βιβλίο is neuter: ένα ενδιαφέρον βιβλίο." },
    ],
  },
  "st-words": {
    title: "Synonyms and opposites",
    skill: "How words relate",
    lesson: "A word can have a synonym, an opposite, or not belong with the words beside it.",
    questions: [
      { prompt: "Which is a synonym of «αρχίζω»?", why: "Αρχίζω and ξεκινώ have the same meaning." },
      { prompt: "Which is the opposite of «γενναίος»?", why: "The opposite of γενναίος is δειλός." },
      { prompt: "Which is the opposite of «φως»?", why: "The opposite of light is darkness. The word is σκοτάδι." },
      { prompt: "Which words are synonyms of «χαρούμενος»? Choose two.", why: "Ευτυχισμένος and γελαστός move toward joy. The others do not." },
      { prompt: "Which word does not belong?", why: "Three words say joy. Λυπημένος is the opposite." },
    ],
  },
  "st-paragraph": {
    title: "A paragraph",
    skill: "Main idea and order",
    lesson: "The first sentence often says the topic. The next ones give details. A sentence about something else does not belong.",
    questions: [
      {
        prompt: "Which sentence states the topic, not a detail?",
        why: "The sentence about recycling starting holds the whole paragraph. The others are details.",
        options: [
          "We collect paper, plastic and bottle tops.",
          "Recycling at our school started in October.",
          "Every Friday the class counts the bags.",
          "Yesterday the bag was full.",
        ],
      },
      { prompt: "Which sentence does not belong in the paragraph?", why: "Three sentences are about dolphins. The sun is a different topic.", passage: dolphins, options: ["Dolphins live in the sea.", "They breathe with lungs.", "The sun is a star.", "They eat fish."] },
      {
        prompt: "Put the sentences in a sensible order.",
        why: "First the experiment, then the notes, and at the end the conclusion.",
        parts: ["In the morning the class did an experiment.", "Then they wrote what they noticed.", "At the end they discussed the conclusion."],
      },
      { prompt: "Which title fits a text about counting the recycling bags every Friday?", why: "The title should promise what the text actually says.", options: ["Fish of the Mediterranean", "Friday recycling", "Games in the yard", "The history of the school since 1920"] },
      { prompt: "Which sentence would close a paragraph about why we collect bottle tops?", why: "The ending ties the reason together. The colour and the bag are unrelated details.", options: ["The bottle tops are blue.", "That way less plastic stays outside the bin.", "I have a red bag.", "Break is at ten."] },
    ],
  },
  "st-quiz": {
    title: "Unit quiz",
    skill: "Spelling, tense and meaning",
    lesson: "The quiz mixes things you already know. Read every choice before you pick.",
    questions: [
      { prompt: "Which word is correct?", why: "Πουλί is written with ου and the accent on ί." },
      { prompt: "Yesterday we ___ to the museum.", why: "Yesterday and we: πήγαμε." },
      { prompt: "Which word is correct?", why: "The past of βρίσκω is βρήκα." },
      { prompt: "What is the opposite of «αρχή»?", why: "The beginning and the end are opposites." },
      { prompt: "Which word is correct?", why: "Πληρώνω: with η and with ω." },
    ],
  },
  "a-bond1": {
    title: "Pairs to 1",
    skill: "Numbers that make 1",
    lesson: "The pair of 1 is 0+1. If we add nothing to 1, it stays 1.",
    questions: [
      { prompt: "Tap the two numbers that make 1.", why: "0 and 1 make 1." },
      { prompt: "0 + 1 = ?", why: "0 and 1 make 1." },
      { prompt: "1 + 0 = ?", why: "If we add nothing to 1, it stays 1." },
      { prompt: "Which pair makes 1?", why: "0 + 1 = 1. 1 + 1 makes 2." },
      { prompt: "1 − 1 = ?", why: "If you take 1 from 1, 0 is left. The pair is 1 and 0." },
    ],
  },
  "a-bond2": {
    title: "Pairs to 2",
    skill: "Numbers that make 2",
    lesson: "The pairs of 2 are 0+2 and 1+1. Two ones make 2.",
    questions: [
      { prompt: "Tap two numbers that make 2. Find both pairs.", why: "0 with 2 and 1 with 1." },
      { prompt: "1 + □ = 2. Which number is missing?", why: "1 and 1 make 2." },
      { prompt: "0 + 2 = ?", why: "0 and 2 make 2." },
      { prompt: "Which pair makes 2?", why: "1 + 1 = 2. 0 + 1 makes 1." },
      { prompt: "2 − 1 = ?", why: "If you take 1 from 2, 1 is left. The pair is 1 and 1." },
    ],
  },
  "a-bond3": {
    title: "Pairs to 3",
    skill: "Numbers that make 3",
    lesson: "The pairs of 3 are 0+3 and 1+2. If you hide one of three fingers, two are left.",
    questions: [
      { prompt: "Tap two numbers that make 3. Find both pairs.", why: "0 with 3 and 1 with 2." },
      { prompt: "1 + □ = 3. Which number is missing?", why: "1 and 2 make 3." },
      { prompt: "2 + 1 = ?", why: "2 and 1 make 3." },
      { prompt: "Which pair makes 3?", why: "2 + 1 = 3. 1 + 1 makes 2." },
      { prompt: "3 + 0 = ?", why: "If we add nothing to 3, it stays 3." },
    ],
  },
  "a-bond4": {
    title: "Pairs to 4",
    skill: "Numbers that make 4",
    lesson: "The pairs of 4 are 0+4, 1+3 and 2+2. Two and two is the double of 2.",
    questions: [
      { prompt: "Tap two numbers that make 4. Find all three pairs.", why: "0 with 4, 1 with 3 and 2 with 2." },
      { prompt: "1 + □ = 4. Which number is missing?", why: "1 and 3 make 4." },
      { prompt: "3 + 1 = ?", why: "3 and 1 make 4." },
      { prompt: "Which pair makes 4?", why: "2 + 2 = 4. 1 + 2 makes 3." },
      { prompt: "4 − 3 = ?", why: "If you take 3 from 4, 1 is left. The pair is 1 and 3." },
    ],
  },
  "a-bond5": {
    title: "Pairs to 5",
    skill: "Numbers that make 5",
    lesson: "The pairs of 5 are 0+5, 1+4 and 2+3. If you know one finger, you can find the other.",
    questions: [
      { prompt: "Tap two numbers that make 5. Find all three pairs.", why: "0 with 5, 1 with 4 and 2 with 3." },
      { prompt: "2 + □ = 5. Which number is missing?", why: "2 and 3 make 5." },
      { prompt: "4 + 1 = ?", why: "4 and 1 make 5." },
      { prompt: "Which pair makes 5?", why: "1 + 4 = 5. 2 + 2 makes 4." },
      { prompt: "5 + 0 = ?", why: "If we add nothing to 5, it stays 5." },
    ],
  },
  "a-bond6": {
    title: "Pairs to 6",
    skill: "Numbers that make 6",
    lesson: "The pairs of 6 are 0+6, 1+5, 2+4 and 3+3. Three and three is the double of 3.",
    questions: [
      { prompt: "Tap two numbers that make 6. Find all three pairs.", why: "0 with 6, 1 with 5 and 2 with 4." },
      { prompt: "4 + □ = 6. Which number is missing?", why: "4 and 2 make 6." },
      { prompt: "1 + 5 = ?", why: "1 and 5 make 6." },
      { prompt: "Which pair makes 6?", why: "3 + 3 = 6. 2 + 3 makes 5." },
      { prompt: "6 − 2 = ?", why: "If you take 2 from 6, 4 are left. The pair is 2 and 4." },
    ],
  },
  "a-bond7": {
    title: "Pairs to 7",
    skill: "Numbers that make 7",
    lesson: "The pairs of 7 are 0+7, 1+6, 2+5 and 3+4.",
    questions: [
      { prompt: "Tap two numbers that make 7. Find all three pairs.", why: "0 with 7, 1 with 6 and 3 with 4." },
      { prompt: "3 + □ = 7. Which number is missing?", why: "3 and 4 make 7." },
      { prompt: "2 + 5 = ?", why: "2 and 5 make 7." },
      { prompt: "Which pair makes 7?", why: "3 + 4 = 7. 2 + 4 makes 6." },
      { prompt: "7 − 1 = ?", why: "If you take 1 from 7, 6 are left. The pair is 1 and 6." },
    ],
  },
  "a-bond8": {
    title: "Pairs to 8",
    skill: "Numbers that make 8",
    lesson: "The pairs of 8 are 0+8, 1+7, 2+6, 3+5 and 4+4.",
    questions: [
      { prompt: "Tap two numbers that make 8. Find all three pairs.", why: "0 with 8, 1 with 7 and 4 with 4." },
      { prompt: "5 + □ = 8. Which number is missing?", why: "5 and 3 make 8." },
      { prompt: "2 + 6 = ?", why: "2 and 6 make 8." },
      { prompt: "Which pair makes 8?", why: "4 + 4 = 8. 3 + 4 makes 7." },
      { prompt: "8 − 4 = ?", why: "If you take 4 from 8, 4 are left. The pair is 4 and 4." },
    ],
  },
  "a-bond9": {
    title: "Pairs to 9",
    skill: "Numbers that make 9",
    lesson: "The pairs of 9 are 0+9, 1+8, 2+7, 3+6 and 4+5.",
    questions: [
      { prompt: "Tap two numbers that make 9. Find all three pairs.", why: "0 with 9, 1 with 8 and 4 with 5." },
      { prompt: "6 + □ = 9. Which number is missing?", why: "6 and 3 make 9." },
      { prompt: "1 + 8 = ?", why: "1 and 8 make 9." },
      { prompt: "Which pair makes 9?", why: "4 + 5 = 9. 3 + 5 makes 8." },
      { prompt: "9 − 2 = ?", why: "If you take 2 from 9, 7 are left. The pair is 2 and 7." },
    ],
  },
  "a-bond10": {
    title: "Pairs to 10",
    skill: "Numbers that make 10",
    lesson: "10 is two hands. 1+9, 2+8, 3+7, 4+6, 5+5 and 0+10.",
    questions: [
      { prompt: "Tap two numbers that make 10. Find all three pairs.", why: "10 with 0, 1 with 9 and 2 with 8." },
      { prompt: "7 + □ = 10. Which number is missing?", why: "7 and 3 make 10." },
      { prompt: "5 + 5 = ?", why: "Two fives make 10." },
      { prompt: "Which pair makes 10?", why: "4 + 6 = 10. The others make 9." },
      { prompt: "10 − 4 = ?", why: "If you take 4 from 10, 6 are left. The pair is 4 and 6." },
    ],
  },
  "a-add": {
    title: "Addition to 10",
    skill: "Small sums",
    lesson: "Keep the first number in your head and count on as many as the second number says.",
    questions: [
      { prompt: "3 + 2 = ?", why: "3 and 2 more make 5." },
      { prompt: "4 + 4 = ?", why: "4 and 4 make 8." },
      { prompt: "1 + 6 = ?", why: "1 and 6 make 7." },
      { prompt: "5 + 3 = ?", why: "5 and 3 make 8." },
      { prompt: "2 + 2 = ?", why: "2 and 2 make 4." },
    ],
  },
  "a-shapes": {
    title: "Shapes and counting",
    skill: "Count and name shapes",
    lesson: "A circle has no corners. A triangle has 3 sides. A square has 4 equal sides.",
    questions: [
      { prompt: "Which shape is a triangle?", why: "A triangle has three corners, like a roof.", options: ["🔵 circle", "🔺 triangle", "⬛ square"] },
      { prompt: "How many sides does a square have?", why: "A square has 4 sides, all equal." },
      { prompt: "How many animals do you see? 🐶🐶🐶", why: "One, two, three. There are 3." },
      { prompt: "Which shape has no corners?", why: "A circle is round and has no corners.", options: ["triangle", "square", "circle", "rectangle"] },
      { prompt: "How many stars do you see? ⭐⭐⭐⭐⭐", why: "We count one by one: 5 stars." },
    ],
  },
  "b-place": {
    title: "Tens and ones",
    skill: "Place value",
    lesson: "In 47, the 4 is tens and the 7 is ones. 4 tens make 40.",
    questions: [
      { prompt: "What is the number 47?", why: "Tens first, then ones: 4 tens and 7 ones.", options: ["4 tens and 7 ones", "7 tens and 4 ones", "47 tens", "4 ones and 7 tens"] },
      { prompt: "5 tens and 2 ones make the number…", why: "5 tens are 50, plus 2 ones: 52." },
      { prompt: "The number 30 is…", why: "The 3 is in the tens place and the 0 is in the ones place.", options: ["3 tens and 0 ones", "30 tens", "3 ones", "0 tens and 3 ones"] },
      { prompt: "How many tens are in 80?", why: "80 is 8 tens and no ones." },
      { prompt: "Write the number: 6 tens and 4 ones.", why: "6 tens make 60. With 4 ones that is 64." },
    ],
  },
  "b-hundred": {
    title: "Up to 100",
    skill: "Order and compare",
    lesson: "Compare the tens first. The number with more tens is larger.",
    questions: [
      { prompt: "Which is larger?", why: "74 has 7 tens. The others have fewer." },
      { prompt: "Which number is between 48 and 50?", why: "After 48 comes 49, then 50." },
      { prompt: "I count in tens: 30, 40, 50, …", why: "30, 40, 50, 60. Each time we add one ten." },
      { prompt: "Put the numbers from smallest to largest.", why: "14 first, because it has only 1 ten. Then 40 and 41." },
      { prompt: "100 is…", why: "10 tens make 100.", options: ["10 tens", "1 ten", "100 tens", "5 tens"] },
    ],
  },
  "b-add": {
    title: "Addition with carrying",
    skill: "Add two-digit numbers",
    lesson: "Ones first. If they make 10 or more, write what is left and carry 1 ten.",
    questions: [
      { prompt: "27 + 15 = ?", why: "7+5=12. Write 2 and carry 1 ten. 2+1+1=4 tens. So 42." },
      { prompt: "46 + 18 = ?", why: "6+8=14. Write 4, carry 1. 4+1+1=6. So 64." },
      { prompt: "35 + 27 = ?", why: "5+7=12. Write 2, carry 1. 3+2+1=6. So 62." },
      { prompt: "58 + 24 = ?", why: "8+4=12. Write 2, carry 1. 5+2+1=8. So 82." },
      { prompt: "19 + 19 = ?", why: "9+9=18. Write 8, carry 1. 1+1+1=3. So 38." },
    ],
  },
  "b-sub": {
    title: "Subtraction",
    skill: "Take away, including borrowing",
    lesson: "If the ones are not enough, borrow one ten. That ten becomes 10 ones.",
    questions: [
      { prompt: "40 − 15 = ?", why: "You cannot take 5 from 0. Borrow 1 ten: 10−5=5. 3−1=2 tens left. So 25." },
      { prompt: "50 − 8 = ?", why: "Borrow 1 ten: 10−8=2 ones and 4 tens left. So 42." },
      { prompt: "63 − 20 = ?", why: "3−0=3 ones. 6−2=4 tens. No borrowing. So 43." },
      { prompt: "72 − 28 = ?", why: "2 is smaller than 8. 12−8=4. 6 tens minus 2 = 4. So 44." },
      { prompt: "90 − 36 = ?", why: "10−6=4 ones. 8 tens minus 3 = 5. So 54." },
    ],
  },
  "c-thousands": {
    title: "Up to 1,000",
    skill: "Hundreds, tens, ones",
    lesson: "In 348, the 3 is hundreds, the 4 is tens and the 8 is ones. 3 hundreds make 300.",
    questions: [
      { prompt: "How many hundreds are in 700?", why: "The 7 is in the hundreds place. 7 hundreds make 700." },
      { prompt: "Which is the largest?", why: "Look at the hundreds first. 988 has 9 hundreds, while 899 has 8." },
      { prompt: "4 hundreds and 6 ones make…", why: "4 hundreds = 400, no tens, 6 ones: 406." },
      { prompt: "100 more than 250 is…", why: "250 + 100 = 350. We add one hundred." },
      { prompt: "Put the numbers from smallest to largest.", why: "299, then 305, then 350. Hundreds first, then tens." },
    ],
  },
  "c-times": {
    title: "Times tables 2, 5 and 10",
    skill: "Doubles, fives and tens",
    lesson: "2 × 6 is 6 + 6. × 10 puts a 0 on the end. Multiples of 5 end in 0 or 5.",
    questions: [
      { prompt: "2 × 6 = ?", why: "6 + 6 = 12. Two sixes make 12." },
      { prompt: "5 × 4 = ?", why: "5 + 5 + 5 + 5 = 20." },
      { prompt: "10 × 7 = ?", why: "× 10 puts a zero on the end: 7 becomes 70." },
      { prompt: "2 × 9 = ?", why: "9 + 9 = 18." },
      { prompt: "5 × 8 = ?", why: "Eight fives: 5 × 8 = 40." },
    ],
  },
  "c-fractions": {
    title: "Halves and quarters",
    skill: "½ and ¼",
    lesson: "A half means 2 equal pieces and we take 1. A quarter means 4 equal pieces and we take 1.",
    questions: [
      { prompt: "Half of 8 is…", why: "8 ÷ 2 = 4. The two halves are 4 and 4." },
      { prompt: "Half of 10 is…", why: "10 ÷ 2 = 5." },
      { prompt: "A quarter of 8 is…", why: "8 ÷ 4 = 2. Four pieces of 2." },
      { prompt: "From the same pie, which piece is larger?", why: "The fewer pieces we cut, the bigger each one is. A half is the largest.", options: ["½ a half", "¼ a quarter", "⅛ an eighth"] },
      { prompt: "A chocolate bar was cut into 4 equal pieces. Nefeli eats 1 piece. What part did she eat?", why: "1 of the 4 equal pieces is ¼.", options: ["½", "¼", "⅛", "the whole bar"] },
    ],
  },
  "c-review": {
    title: "Review",
    skill: "A little of everything",
    lesson: "In a review we do not rush. First say what kind of question it is: compare, add, times table or fraction.",
    questions: [
      { prompt: "6 × 10 = ?", why: "6 × 10 = 60." },
      { prompt: "Half of 12 is…", why: "12 ÷ 2 = 6." },
      { prompt: "Which is larger?", why: "640 has 6 hundreds. 460 has 4." },
      { prompt: "200 + 30 + 5 = ?", why: "2 hundreds, 3 tens and 5 ones: 235." },
      { prompt: "2 × 8 = ?", why: "8 + 8 = 16." },
    ],
  },
  "d-numbers": {
    title: "Large numbers",
    skill: "Thousands and rounding",
    lesson: "The dot separates the thousands. In 4.308 the 4 is thousands, the 3 hundreds, the 0 tens and the 8 ones.",
    questions: [
      { prompt: "Which is larger?", why: "They all have 1 thousand. Between 205 and 250, 250 is larger. So 1.250." },
      { prompt: "In 4.308, which digit is in the hundreds?", why: "After the thousands come the hundreds. The digit is 3." },
      { prompt: "2.000 + 50 + 7 = ?", why: "Two thousand, no hundreds, 5 tens and 7 ones: 2.057." },
      { prompt: "Round 3.480 to the nearest thousand.", why: "The hundreds are 4, less than 5, so we stay at 3.000." },
      { prompt: "Which is the smallest?", why: "8.990 has 8 thousands. The others have 9." },
    ],
  },
  "d-angles": {
    title: "Angles",
    skill: "Acute, right, obtuse",
    lesson: "Acute: smaller than 90°. Right: exactly 90°, like the corner of a book. Obtuse: between 90° and 180°.",
    questions: [
      { prompt: "A 40° angle is…", why: "40 is less than 90, so the angle is acute.", options: ["acute", "right", "obtuse", "straight"] },
      { prompt: "A 90° angle is…", why: "90° is exactly one right angle.", options: ["acute", "right", "obtuse", "straight"] },
      { prompt: "A 120° angle is…", why: "120 is more than 90 and less than 180: obtuse.", options: ["acute", "right", "obtuse", "straight"] },
      { prompt: "A 180° angle is…", why: "180° opens into a straight line.", options: ["acute", "right", "obtuse", "straight"] },
      { prompt: "The angle of a square is…", why: "Every angle of a square is 90°, a right angle.", options: ["acute", "right", "obtuse", "straight"] },
    ],
  },
  "d-area": {
    title: "Area and perimeter",
    skill: "Inside and all the way around",
    lesson: "Area of a rectangle = length × width. Perimeter = 2 × (length + width). Area measures the surface. Perimeter measures the outline.",
    questions: [
      { prompt: "A rectangle is 5 cm long and 3 cm wide. Write the area in square centimetres.", why: "5 × 3 = 15. The area is 15 square centimetres." },
      { prompt: "The same rectangle, 5 cm by 3 cm. Write the perimeter in centimetres.", why: "5 + 3 = 8 and 8 × 2 = 16. The perimeter is 16 cm." },
      { prompt: "A square has sides of 4 cm. Write the area.", why: "4 × 4 = 16 square centimetres." },
      { prompt: "A rectangle has 4 rows of 6 squares. Write the area.", why: "4 × 6 = 24 squares." },
      { prompt: "The perimeter of a shape is…", why: "Perimeter is the outline. Area is the surface inside.", options: ["the surface inside it", "the length all the way around", "only the height", "the number of corners"] },
    ],
  },
  "d-problems": {
    title: "Problems",
    skill: "Choose the operation",
    lesson: "Before you calculate, say what the problem asks: how many are left, how many altogether, or how many times.",
    questions: [
      { prompt: "A village is 80 kilometres from Limassol. The car has already done 35. How many kilometres are left?", why: "What is left is what has not been done yet: 80 − 35 = 45." },
      { prompt: "A notebook costs 3 euros. How much do 4 notebooks cost?", why: "4 times 3 euros: 4 × 3 = 12." },
      { prompt: "A box has 56 markers. 29 are blue. How many are not blue?", why: "Take the blue ones from the total: 56 − 29 = 27." },
      { prompt: "Giorgos reads 12 pages a day. How many pages does he read in 5 days?", why: "5 times 12 pages: 5 × 12 = 60." },
      { prompt: "A crate has 40 juices. 17 were sold. How many are left?", why: "40 − 17 = 23 juices." },
    ],
  },
  "e-primes": {
    title: "Prime numbers",
    skill: "Only 1 and themselves",
    lesson: "A prime is a number greater than 1 that divides exactly only by 1 and itself. 1 is not prime. 2 is the only even prime.",
    questions: [
      { prompt: "Is 1 a prime number?", why: "1 is not prime. Primes start at 2.", options: ["Yes", "No"] },
      { prompt: "Which number is prime?", why: "13 divides only by 1 and 13. 9 = 3×3, 15 = 3×5, 21 = 3×7." },
      { prompt: "Which number is NOT prime?", why: "15 = 3 × 5, so it is not prime. The others are." },
      { prompt: "Which of these are prime? Choose two.", why: "2 and 19 are prime. 9 = 3×3 and 21 = 3×7." },
      { prompt: "2 is the only prime number that is even.", why: "Every other even number divides by 2, so it is not prime.", options: ["True", "False"] },
    ],
  },
  "e-multiples": {
    title: "Multiples",
    skill: "Times tables going up",
    lesson: "A multiple of 6 is what you get if you count in sixes: 6, 12, 18, 24…",
    questions: [
      { prompt: "Which is a multiple of 6?", why: "18 = 6 × 3. The others do not divide exactly by 6." },
      { prompt: "Which is NOT a multiple of 4?", why: "14 ÷ 4 = 3.5. That is not an exact division." },
      { prompt: "Which is a multiple of 5?", why: "Multiples of 5 end in 0 or 5. 25 ends in 5." },
      { prompt: "Write a multiple of 3 that is greater than 10 and less than 20.", why: "3 × 4 = 12, 3 × 5 = 15 and 3 × 6 = 18. 21 is already over 20." },
      { prompt: "24 is a multiple of both 6 and 8.", why: "24 ÷ 6 = 4 and 24 ÷ 8 = 3. Both divisions are exact.", options: ["Yes", "No"] },
    ],
  },
  "e-lcm": {
    title: "LCM",
    skill: "Lowest common multiple",
    lesson: "The LCM is the smallest number that is a multiple of both. Try the multiples of the larger one.",
    questions: [
      { prompt: "LCM(4, 6) = ?", why: "Multiples of 6: 6, 12, 18… 12 is also a multiple of 4. It is the smallest." },
      { prompt: "LCM(3, 5) = ?", why: "3 and 5 share no factors. Their LCM is their product: 15." },
      { prompt: "LCM(6, 8) = ?", why: "Multiples of 8: 8, 16, 24. 24 also divides by 6." },
      { prompt: "LCM(4, 10) = ?", why: "Multiples of 10: 10, 20, 30. 20 divides by 4." },
      { prompt: "LCM(5, 10) = ?", why: "10 is already a multiple of 5, so it is the lowest common one." },
    ],
  },
  "e-gcd": {
    title: "GCD",
    skill: "Greatest common divisor",
    lesson: "The GCD is the largest number that fits exactly into both. Being common is not enough. It has to be the largest.",
    questions: [
      { prompt: "GCD(12, 18) = ?", why: "Common divisors are 1, 2, 3 and 6. The largest is 6. 9 does not fit into 12." },
      { prompt: "GCD(8, 12) = ?", why: "4 fits into both 8 and 12. 8 does not fit into 12." },
      { prompt: "GCD(9, 15) = ?", why: "9 = 3×3 and 15 = 3×5. The greatest common one is 3." },
      { prompt: "GCD(14, 21) = ?", why: "14 = 2×7 and 21 = 3×7. The common prime is 7." },
      { prompt: "GCD(20, 30) = ?", why: "20 = 2×2×5 and 30 = 2×3×5. Together: 2×5 = 10." },
    ],
  },
  "st-decimals": {
    title: "Decimals",
    skill: "Tenths and the comma",
    lesson: "The comma separates the whole units from the tenths. 0,5 is a half. 0,1 is one tenth. When we multiply by 10, the comma moves one place to the right.",
    questions: [
      { prompt: "0,5 + 0,5 = ?", why: "A half and a half make one whole. 0,5 + 0,5 = 1." },
      { prompt: "1,4 + 2,3 = ?", why: "Wholes: 1+2=3. Tenths: 4+3=7. So 3,7." },
      { prompt: "6,8 − 2,5 = ?", why: "8 tenths minus 5 tenths make 3. 6−2=4. So 4,3." },
      { prompt: "Which is larger?", why: "0,8 is the same as 0,80. And 0,80 is larger than 0,75.", options: ["0,75", "0,8", "they are equal"] },
      { prompt: "3,2 × 10 = ?", why: "The comma moves one place to the right: 3,2 becomes 32." },
    ],
  },
  "st-percent": {
    title: "Percentages",
    skill: "10%, 20%, 25% and 50%",
    lesson: "10% is one tenth. 50% is a half. 25% is one quarter. 20% is one fifth.",
    questions: [
      { prompt: "What is 10% of 70?", why: "10% is 1/10. 70 ÷ 10 = 7." },
      { prompt: "What is 50% of 36?", why: "50% is half. 36 ÷ 2 = 18." },
      { prompt: "What is 25% of 80?", why: "25% is 1/4. 80 ÷ 4 = 20." },
      { prompt: "What is 20% of 50?", why: "20% is 1/5. 50 ÷ 5 = 10. Or: 10% is 5, so 20% is 10." },
      { prompt: "In a class of 30 children, 10% were absent. How many children were absent?", why: "10% of 30: 30 ÷ 10 = 3 children." },
    ],
  },
  "st-ratio": {
    title: "Ratios",
    skill: "So many to so many",
    lesson: "The ratio 1:2 means that for every 1 there are 2. Simplify by dividing both numbers by the same divisor.",
    questions: [
      { prompt: "Simplify the ratio 4:6.", why: "Divide both by 2. 4:6 = 2:3." },
      { prompt: "Simplify the ratio 6:9.", why: "Divide both by 3. 6:9 = 2:3." },
      { prompt: "For every 1 glass of juice we add 2 glasses of water. If we use 3 glasses of juice, how many glasses of water do we need?", why: "The ratio is 1:2. Triple both: 3 glasses of juice and 6 of water." },
      { prompt: "The ratio of girls to boys is 2:3. There are 8 girls. How many boys are there?", why: "8 is 4 times 2. The boys are 4 × 3 = 12." },
      { prompt: "Which ratio is the same as 1:2?", why: "2:4 divided by 2 becomes 1:2." },
    ],
  },
  "st-data": {
    title: "Tables and data",
    skill: "Read a small tally",
    lesson: "In the table, first find the row the question asks about. For a total, add every row. For a difference, subtract.",
    questions: [
      { prompt: "How many children chose apple?", why: "The apple row says 8.", passage: chart },
      { prompt: "Which fruit did the fewest children choose?", why: "Grapes have 4, fewer than 5, 7 and 8.", passage: chart, options: ["Apple", "Banana", "Orange", "Grapes"] },
      { prompt: "How many more children chose apple than banana?", why: "8 − 5 = 3.", passage: chart },
      { prompt: "How many children answered in total?", why: "8 + 5 + 7 + 4 = 24.", passage: chart },
      { prompt: "How many children did not choose orange?", why: "Everyone is 24. 7 chose orange. 24 − 7 = 17.", passage: chart },
    ],
  },
};
