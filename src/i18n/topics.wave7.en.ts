import type { TopicCopy } from "./topics.en";

const notice =
  "Class notice\nOn Friday we bring a storybook from home. We leave it in the basket next to the bookcase.";

const invitation =
  "Dear Maria,\nI invite you to my birthday on Saturday at 4, at my house on Lemon Street.\nBring a game for the yard.\nYour friend,\nEleni";

const glossary =
  "Glossary\nλεζάντα: the short sentence under a picture.\nευρετήριο: the list at the end of a book, with words and their pages.";

const breakTalk =
  "Position: break should stay 20 minutes.\nReason: the children have time to eat and play.\nOther side: some teachers say 20 minutes delays the next lesson.";

const yardNight =
  "Grandmother said: “In summer we slept in the yard, because it was hot indoors.” A photograph from 1965 shows a bed under a vine trellis.";

export const wave7EnTopics: Record<string, TopicCopy> = {
  "a-and": {
    title: "And",
    skill: "Two things together",
    lesson:
      "«Και» (and) joins two things in the same sentence. “I want an apple and water” says both. Without «και», the two stay apart. It is not a name and it is not a number.",
    questions: [
      {
        prompt: "In «Θέλω μήλο και νερό» (I want an apple and water), which word joins the apple and the water?",
        why: "«Και» sits between them and holds them together.",
      },
      {
        prompt: "Build the sentence.",
        why: "Θέλω ψωμί και τυρί. «Και» joins the bread and the cheese.",
      },
      {
        prompt: "«Η γάτα και ο σκύλος παίζουν» (The cat and the dog are playing). The sentence is about…",
        why: "The cat and the dog are two. «Και» puts them in the same sentence.",
        options: ["two animals", "only one animal", "a colour", "a city"],
      },
      {
        prompt: "Which two sentences use «και»?",
        why: "The first two join two things. The others say only one.",
      },
      {
        prompt: "«Και» is…",
        why: "It joins. It does not count, it does not name a place, and it does not paint.",
        options: ["a word that joins", "a number", "the name of a city", "a colour"],
      },
    ],
  },
  "b-you": {
    title: "You and I",
    skill: "I, you, we",
    lesson:
      "«Εγώ» (I) is what a child says about themselves. «Εσύ» (you) is for the person in front of them. «Εμείς» (we) is themselves together with someone else. «Αυτός» (he) is a third person, neither I nor you.",
    questions: [
      {
        prompt: "Match the word with the person it points to.",
        why: "Each word points to a different person.",
        pairs: [
          ["Εγώ (I)", "I am talking about me"],
          ["Εσύ (you)", "I am talking to you"],
          ["Εμείς (we)", "me together with someone else"],
          ["Αυτός (he)", "a third person"],
        ],
      },
      {
        prompt: "Anna says her own name: “… am Anna.”",
        why: "She is talking about herself. The word is «εγώ» (I).",
        options: ["Εγώ (I)", "Εσύ (you)", "Αυτός (he)", "the desk"],
      },
      {
        prompt: "Anna speaks to her friend: “… have a red pencil.”",
        why: "She is speaking to the person in front of her. The word is «εσύ» (you).",
        options: ["Εγώ (I)", "Εσύ (you)", "the desk", "yesterday"],
      },
      {
        prompt: "Anna and Nikos say together: “… are playing.”",
        why: "There are two of them. The word is «εμείς» (we).",
        options: ["Εγώ (I)", "Εσύ (you)", "Εμείς (we)", "the book"],
      },
      {
        prompt: "Which two words are about people?",
        why: "«Εγώ» and «εσύ» are people. A chair and an apple are things.",
        options: ["εγώ (I)", "εσύ (you)", "chair", "apple"],
      },
    ],
  },
  "c-notice": {
    title: "The notice",
    skill: "A short message for the whole class",
    lesson:
      "A notice tells many people at once what they need to know or do. It is short: when, what and where. It is not a fairy tale with a beginning and an end, and it is not a letter to one person.",
    questions: [
      { prompt: "What does the notice ask us to bring?", why: "The message says it plainly: a storybook from home.", options: ["a storybook", "a ball", "the dog from home", "a castle"], passage: notice },
      { prompt: "When do we bring it?", why: "The day is Friday.", options: ["on Friday", "last summer", "in a thousand years", "it names no day"], passage: notice },
      {
        prompt: "Where do we leave it?",
        why: "The place is the basket next to the bookcase.",
        options: ["in the basket next to the bookcase", "in the sea", "on the hob", "at Kyrenia Castle"],
        passage: notice,
      },
      { prompt: "The notice is for…", why: "It says “class notice”. It is for everyone together.", options: ["the whole class", "only one fish", "nobody", "only the past"], passage: notice },
      {
        prompt: "Which text is a notice?",
        why: "A notice tells many people what to do. A fairy tale, a letter and a sum are other kinds of text.",
        options: [
          "On Friday we bring a storybook and leave it in the basket.",
          "Once upon a time a dragon lost his hat.",
          "Dear grandmother, I am writing you my news.",
          "3 × 4 = 12",
        ],
      },
    ],
  },
  "d-invite": {
    title: "The invitation",
    skill: "What we are celebrating, when and where",
    lesson:
      "An invitation asks someone to a particular moment. It says who is inviting, what will happen, when and where. It can also say what to bring. Without a day and a place, the guest does not know where to go.",
    questions: [
      { prompt: "Who is inviting?", why: "She closes with her name: Eleni. Maria is the one invited.", options: ["Eleni", "Maria", "the lemon tree", "nobody"], passage: invitation },
      {
        prompt: "When is the birthday?",
        why: "The day and the time are Saturday at 4.",
        options: ["Saturday at 4", "every school morning", "a thousand years ago", "it gives no time"],
        passage: invitation,
      },
      {
        prompt: "Where will it be?",
        why: "The place is written: her house, Lemon Street.",
        options: ["at Eleni’s house, on Lemon Street", "at the harbour of Kyrenia", "inside a book", "on the moon"],
        passage: invitation,
      },
      {
        prompt: "What is Maria asked to bring?",
        why: "The invitation says: a game for the yard.",
        options: ["a game for the yard", "a ship", "only the maths notebook", "nothing, it does not say"],
        passage: invitation,
      },
      {
        prompt: "An invitation with no day and no place…",
        why: "The guest needs both, or they do not know when to set off.",
        options: ["does not tell the guest where and when to go", "is always enough", "is a map of Cyprus", "is a times table"],
      },
    ],
  },
  "e-gloss": {
    title: "The glossary",
    skill: "A hard word and a short explanation",
    lesson:
      "A glossary explains hard words in a few words. It does not tell the story. When a word stops us, we look there before we guess. A λεζάντα is the short sentence under a picture. An ευρετήριο is the list at the end, with the words and their pages.",
    questions: [
      {
        prompt: "According to the glossary, what is a λεζάντα?",
        why: "The glossary says it in a few words: the sentence under a picture.",
        options: ["the short sentence under a picture", "a kind of bread", "the map of Cyprus", "a day of the week"],
        passage: glossary,
      },
      {
        prompt: "Where do we usually find an ευρετήριο?",
        why: "The explanation says: at the end of the book.",
        options: ["at the end of the book", "on a plate", "in the sea", "on the hob"],
        passage: glossary,
      },
      {
        prompt: "Match the word with its explanation.",
        why: "Each word has its own short explanation, not a whole story.",
        pairs: [
          ["λεζάντα", "sentence under a picture"],
          ["ευρετήριο", "list of words and pages"],
          ["γλωσσάρι", "short explanations of words"],
        ],
      },
      {
        prompt: "A glossary is useful when…",
        why: "We stop at the hard word and read the explanation.",
        options: ["we do not understand a word in the text", "we want to count to 10", "we are looking for the bus time", "we want a whole story"],
      },
      {
        prompt: "Which of these would belong in a glossary?",
        why: "A glossary has a word and a short explanation. A story, a sum and a greeting are other kinds of text.",
        options: ["λεζάντα: the short sentence under a picture", "Once upon a time there lived a fisherman.", "3 × 4 = 12", "Good morning, miss."],
      },
    ],
  },
  "st-other": {
    title: "The other side",
    skill: "Hear the opposing reason too",
    lesson:
      "A serious text does not say only its own position. It also shows the other side, and then answers with a reason. “Anyone who disagrees is silly” is not an answer. It is an insult. The other side needs a reason, just as ours does.",
    questions: [
      {
        prompt: "What is the other side in this text?",
        why: "The other side is the opposing reason. Our own reason is the food and the play.",
        options: [
          "Some teachers say 20 minutes delays the lesson.",
          "The children have time to eat and play.",
          "Break should stay 20 minutes.",
          "The school has a yard.",
        ],
        passage: breakTalk,
      },
      {
        prompt: "“Anyone who disagrees is silly” is…",
        why: "An insult does not explain why our position holds. A reason does.",
        options: ["an insult, not an answer to the other side", "always a good enough reason", "news with a place and a time", "a glossary"],
      },
      {
        prompt: "Why do we also write the other side?",
        why: "First we hear it. Then we answer. We do not hide it and we do not mock it.",
        options: ["to show we heard it and to answer with a reason", "to hide it", "so that we have no position at all", "because every text is a fairy tale"],
      },
      {
        prompt: "Which two sentences are reasons and not insults?",
        why: "The first two give a why. The others insult and do not explain.",
        options: ["20 minutes is enough to eat and play.", "20 minutes may delay the lesson.", "You are silly.", "You know nothing."],
      },
      {
        prompt: "Put the pieces in an honest order.",
        why: "First what we say and why. Then the opposing reason, and at the end our answer to it.",
        parts: ["Our position.", "Our reason.", "The other side.", "Our answer to it."],
      },
    ],
  },
  "a-heavy": {
    title: "Heavier",
    skill: "Which one weighs more",
    lesson:
      "Heavier means it weighs more. A watermelon is heavier than an apple. A book is heavier than a feather. The bigger one is not always the heavier one: a balloon is big and light, a small stone is heavy.",
    questions: [
      { prompt: "Which of the two weighs more?", why: "A watermelon is heavier than an apple. A colour does not weigh anything.", options: ["the watermelon", "the apple", "they are always the same", "the colour red"] },
      { prompt: "Which is heavier than a feather?", why: "A book weighs more than a feather.", options: ["a book", "an identical feather", "the air inside a balloon", "nothing"] },
      {
        prompt: "A big balloon and a small stone. Which is more likely to weigh more?",
        why: "The stone is small and heavy. The balloon is big and full of air.",
        options: ["the stone", "the balloon, because it is bigger", "always the balloon", "neither, size is the same as weight"],
      },
      {
        prompt: "Match the pair with the one that weighs more.",
        why: "We look at the weight, not only at which one looks bigger.",
        pairs: [
          ["watermelon and apple", "the watermelon"],
          ["book and feather", "the book"],
          ["stone and balloon", "the stone"],
        ],
      },
      {
        prompt: "“Heavier” means…",
        why: "Weight is how much something weighs. Colour, height and being new are other things.",
        options: ["it weighs more", "it has a prettier colour", "it is always taller", "it is newer"],
      },
    ],
  },
  "b-left": {
    title: "Left over",
    skill: "What did not fit into equal groups",
    lesson:
      "When we share into equal groups, something is sometimes left over. 5 apples in twos make two pairs and 1 is left. 4 apples in twos leave nothing. What is left over is less than the number we put in each group.",
    questions: [
      { prompt: "5 apples, in twos. How many are left over?", why: "Two and two make 4. From 5, 1 is left.", options: ["1", "0", "5", "2"] },
      { prompt: "4 pencils, in twos. How many are left over?", why: "Two and two make 4. None is left outside.", options: ["0", "1", "2", "4"] },
      { prompt: "7 stickers, in threes. How many are left over?", why: "Three and three make 6. From 7, 1 is left.", options: ["1", "0", "3", "7"] },
      {
        prompt: "Which sharing leaves one over?",
        why: "5 makes two pairs and 1 is left. 6, 4 and 10 share exactly.",
        options: ["6 sweets in twos", "5 sweets in twos", "4 sweets in twos", "10 sweets in fives"],
      },
      { prompt: "9 biscuits in groups of 4. How many are left over?", why: "Two groups of 4 fit, which is 8. 9 − 8 = 1." },
    ],
  },
  "c-quarter": {
    title: "Quarter past",
    skill: "15 minutes after the hour",
    lesson:
      "An hour has 60 minutes. A quarter of an hour has 15. “Quarter past 2” means 2 and 15 minutes, which is 2:15. It is not half past 2: a half has 30 minutes. It is not 3 o’clock.",
    questions: [
      { prompt: "Which time is quarter past 2?", why: "A quarter is 15 minutes. 2 and 15 minutes is written 2:15.", options: ["2:15", "2:30", "2:45", "3:15"] },
      { prompt: "How many minutes are in a quarter of an hour?", why: "An hour has 60 minutes. One quarter is 15.", options: ["15", "30", "45", "60"] },
      { prompt: "Quarter past 4 is the same as…", why: "4 and 15 minutes is 4:15. 4:30 is half past 4.", options: ["4:15", "4:30", "4:00", "5:15"] },
      { prompt: "Which time is not “quarter past”?", why: "6:30 is half past 6. The others have 15 minutes.", options: ["6:15", "1:15", "6:30", "9:15"] },
      { prompt: "From 5 o’clock to quarter past 5, how long passes?", why: "From :00 to :15 is 15 minutes.", options: ["15 minutes", "30 minutes", "1 hour", "5 minutes"] },
    ],
  },
  "d-cubes": {
    title: "Towers of cubes",
    skill: "Count the ones you cannot see as well",
    lesson:
      "When cubes are stacked, we count all of them, not only the front one. A tower of 4 is 4 cubes. Two towers of 3 are 6. A full layer of 2 by 2, and another on top, makes 8. If we know the tower is solid, we also count the cube hidden at the back.",
    questions: [
      { prompt: "A tower has 4 cubes, one on top of another. How many cubes is that?", why: "Four places, four cubes. We do not count only the one at the front.", options: ["4", "1", "8", "16"] },
      { prompt: "Two towers, 3 cubes each. How many cubes altogether?", why: "3 + 3 = 6.", options: ["6", "3", "5", "9"] },
      { prompt: "A layer of 2 by 2, and the same layer on top. How many cubes?", why: "2 × 2 = 4 on the bottom layer. Another 4 on top. 4 + 4 = 8.", options: ["8", "4", "2", "6"] },
      { prompt: "One cube left a tower of 5. How many stayed?", why: "5 − 1 = 4.", options: ["4", "5", "6", "1"] },
      {
        prompt: "If the tower is solid, we count…",
        why: "A solid shape has cubes at the back as well. We count those too.",
        options: ["the hidden cubes too, because we know they are there", "only the colour", "always only one", "the cubes in someone else’s yard"],
      },
    ],
  },
  "e-unknown": {
    title: "The unknown",
    skill: "Which number makes the equation true",
    lesson:
      "The unknown is the missing number. In □ + 5 = 12, □ is 7, because 7 + 5 = 12. We use the opposite operation: from a plus we subtract, from a times we divide, from a minus we add.",
    questions: [
      { prompt: "□ + 5 = 12. What number is □?", why: "7 + 5 = 12. We subtract 5 from 12." },
      { prompt: "3 × □ = 18. What number is □?", why: "3 × 6 = 18. We divide 18 by 3." },
      { prompt: "□ − 4 = 9. What number is □?", why: "13 − 4 = 9. We add 4 to 9." },
      { prompt: "20 ÷ □ = 5. What number is □?", why: "20 ÷ 4 = 5. 4 fits into 20 five times." },
      { prompt: "In □ + □ = 16 the two squares are the same number. □ is…", why: "8 + 8 = 16. It is half of 16.", options: ["8", "16", "4", "32"] },
    ],
  },
  "st-pyth": {
    title: "3, 4 and 5",
    skill: "The squares of the shorter sides",
    lesson:
      "In a triangle with a right angle, the squares of the two shorter sides add up to the square of the longest side. 3 × 3 + 4 × 4 = 9 + 16 = 25, and 25 is 5 × 5. So sides 3, 4 and 5 make a right angle. If the squares do not match, the angle is not right. We add the squares, not the plain sides.",
    questions: [
      { prompt: "3 × 3 + 4 × 4 = ?", why: "9 + 16 = 25. 25 is 5 × 5.", options: ["25", "7", "12", "49"] },
      {
        prompt: "A triangle with sides 3, 4 and 5 has…",
        why: "9 + 16 = 25, the same as 5 × 5. The angle opposite the 5 is a right angle.",
        options: ["a right angle", "three right angles", "squares that add up to 7", "no sides"],
      },
      { prompt: "6 × 6 + 8 × 8 = ?", why: "36 + 64 = 100. 100 is 10 × 10, so 6, 8 and 10 also make a right angle.", options: ["100", "14", "48", "68"] },
      {
        prompt: "2 × 2 + 3 × 3 is 13, and 4 × 4 is 16. A triangle with sides 2, 3 and 4…",
        why: "13 is not equal to 16. The squares do not match, so no angle is a right angle.",
        options: ["has no right angle", "has a right angle because 2 + 3 = 5", "is a circle", "has sides 3, 4 and 5"],
      },
      {
        prompt: "To check for a right angle, we add…",
        why: "The comparison uses squares. Plain 3 + 4 does not say whether the angle is right.",
        options: ["the squares of the two shorter sides", "the plain sides, with no square", "only the longest side times itself", "all three angles and hope for 90"],
      },
    ],
  },
  "a-drink": {
    title: "Clean water",
    skill: "We drink from a clean glass",
    lesson:
      "The water we drink is clean, from the tap a grown-up has shown us or from a clean glass. A puddle in the yard, the sea and the water in a flowerpot are not for drinking. If the glass fell on the ground, we tell a grown-up.",
    questions: [
      {
        prompt: "Where do we drink water from?",
        why: "A clean glass and the tap we know are for drinking. The others are not.",
        options: ["a clean glass, or the tap a grown-up showed us", "the puddle in the yard", "the sea", "the water in a flowerpot"],
      },
      {
        prompt: "A puddle after the rain is…",
        why: "Puddle water is not for drinking. We can play beside it, not drink it.",
        options: ["for paper boats, not for drinking", "the best glass", "always boiled water", "the same as the kitchen tap"],
      },
      {
        prompt: "Which two do we not drink?",
        why: "The sea and a puddle are not drinking water. A glass from the tap, and one mum gave us, are.",
        options: ["sea water", "water from a puddle", "water in a clean glass from the tap", "water mum gave us in a glass"],
      },
      {
        prompt: "The glass fell on the ground. What do we do?",
        why: "A grown-up gives us clean water. Soil and the puddle do not go in the glass.",
        options: ["tell a grown-up and ask for a clean glass", "drink the water with the soil", "fill it from the puddle", "hide it and say nothing"],
      },
      {
        prompt: "Why do we not drink sea water?",
        why: "The salt of the sea makes it unfit to drink. Tap water is not seawater.",
        options: ["it is salty and not for drinking", "because it is always frozen", "because the sea has no water", "because tap water is salty and the sea is fresh"],
      },
    ],
  },
  "b-voices": {
    title: "Animal voices",
    skill: "Meow, bark, cluck, bleat",
    lesson:
      "Each animal has its own voice. A cat meows, a dog barks, a hen clucks and a sheep bleats. The voice tells us which animal is near, even when we cannot see it. A fish does not bark.",
    questions: [
      {
        prompt: "Match the animal with its voice.",
        why: "Each voice belongs to one animal.",
        pairs: [
          ["cat", "meows"],
          ["dog", "barks"],
          ["hen", "clucks"],
          ["sheep", "bleats"],
        ],
      },
      { prompt: "Which animal clucks?", why: "Clucking is the hen’s voice.", options: ["the hen", "the cat", "the sheep", "the fish"] },
      { prompt: "You hear a bark behind the door. Which animal is most likely?", why: "A dog barks. A hen clucks and a sheep bleats.", options: ["a dog", "a hen", "a sheep", "a fish"] },
      { prompt: "A fish…", why: "A fish does not make these voices. A bark belongs to a dog.", options: ["does not bark", "meows", "clucks like a hen", "bleats"] },
      {
        prompt: "Which two voices belong to animals in the yard?",
        why: "A hen and a sheep are animals. A siren and a school bell are machine sounds.",
        options: ["clucking", "bleating", "an ambulance siren", "the school bell"],
      },
    ],
  },
  "c-tame": {
    title: "Tame and wild",
    skill: "Which one lives with us, and which one on its own",
    lesson:
      "A tame animal lives with people, like the dog and the cat of the house, and waits for us to feed it. A wild animal finds its own food, like a fox in the countryside and a hedgehog. We do not take a wild animal home, and we do not go up to it for a cuddle.",
    questions: [
      { prompt: "A dog that lives with the family is…", why: "It lives with us and we look after it. That is a tame animal.", options: ["tame", "a wild animal of the countryside", "a fish", "a tree"] },
      {
        prompt: "A fox that lives outside and finds its own food is…",
        why: "No household feeds it. It finds its own food, so it is wild.",
        options: ["wild", "a pet on the desk", "always in the kitchen", "an insect with six legs"],
      },
      {
        prompt: "You see a hedgehog on the road. What do you do?",
        why: "It is a wild animal. We do not pick it up. A grown-up knows if it needs help.",
        options: ["leave it alone and tell a grown-up", "put it in your bag", "feed it sweets", "take it to your desk"],
      },
      {
        prompt: "Match the animal with its group.",
        why: "Animals that live with us, and that we look after, are tame. A fox and a hedgehog live on their own.",
        pairs: [
          ["the dog of the house", "tame"],
          ["a cat that lives with us", "tame"],
          ["a fox", "wild"],
          ["a hedgehog", "wild"],
        ],
      },
      {
        prompt: "Which difference is the right one?",
        why: "The difference is who gives the food, and who stays near people.",
        options: [
          "People look after a tame animal. A wild one finds its own food.",
          "All animals are pets.",
          "A fox sleeps in the bed of every house.",
          "A wild animal wants a cuddle from strangers.",
        ],
      },
    ],
  },
  "d-push": {
    title: "Push and pull",
    skill: "A force that moves something away or brings it closer",
    lesson:
      "You push when the force moves the thing away from you, like a swing. You pull when you bring it towards you, like a drawer by the handle. Both are forces. On the same flat road, a full cart needs a stronger push than an empty one.",
    questions: [
      { prompt: "To send the swing forward, you…", why: "Your hand pushes the swing away from you.", options: ["push it", "eat it", "read it", "water it"] },
      {
        prompt: "To open the drawer towards you, you…",
        why: "A pull brings the drawer towards you.",
        options: ["pull the handle", "push it further in", "leave it, because it always opens by itself", "heat it"],
      },
      {
        prompt: "Match the movement with the force.",
        why: "Away from me is a push. Towards me is a pull.",
        pairs: [
          ["a kick at a ball", "a push"],
          ["opening a drawer towards me", "a pull"],
          ["a bucket rope pulled upward", "a pull"],
          ["a door I open outward", "a push"],
        ],
      },
      {
        prompt: "On the same flat road, a full cart needs…",
        why: "More weight, on the same road, needs a greater force to start moving.",
        options: ["a stronger push than an empty one", "always no force at all", "only light", "the air of a closed classroom to push it"],
      },
      { prompt: "A push and a pull are…", why: "Both change how something moves. They are forces.", options: ["forces", "colours", "seasons of the year", "kinds of cloud"] },
    ],
  },
  "e-digest": {
    title: "Digestion",
    skill: "From the mouth to the stomach",
    lesson:
      "Digestion starts in the mouth, when we chew. Then the food goes down to the stomach, and the body keeps what it needs. The heart does not digest bread. We chew well, so a large lump does not go down.",
    questions: [
      { prompt: "Where does digestion start?", why: "The teeth cut the food. That is the start.", options: ["in the mouth, when we chew", "in the knee", "in the hair", "in a hat"] },
      {
        prompt: "After the mouth, the food goes…",
        why: "The path continues to the stomach. The heart is not the organ of digestion.",
        options: ["to the stomach", "to the heart, to be digested", "to the nails", "straight out of the body, still whole"],
      },
      { prompt: "The heart digests bread.", why: "The heart pushes the blood. The stomach takes on digestion after the mouth.", options: ["True", "False"] },
      {
        prompt: "Why do we chew well?",
        why: "A smaller piece goes down more easily, and digestion has already started.",
        options: ["so digestion can start, and a large lump does not go down", "so the bread becomes metal", "we never need to", "so we can breathe with the stomach"],
      },
      {
        prompt: "Put the path in order.",
        why: "First the mouth, then the way down, then the stomach, and at the end what the body keeps.",
        parts: ["We chew in the mouth.", "The food goes down.", "It reaches the stomach.", "The body keeps what it needs."],
      },
    ],
  },
  "st-seed": {
    title: "From seed to seed",
    skill: "Sprout, plant, flower, new seeds",
    lesson:
      "Many plants start from a seed. With water and the right warmth a sprout comes up, the plant grows and makes a flower. New seeds can come from the flower, and the cycle starts again. A seed is not a stone: inside it is the start of a plant, if it finds what it needs.",
    questions: [
      {
        prompt: "Put the cycle in order.",
        why: "First the seed, then the sprout, then the flower, and at the end new seeds.",
        parts: ["seed", "sprout", "plant with a flower", "new seeds"],
      },
      {
        prompt: "What does a seed usually need in order to sprout?",
        why: "Without water a seed stays inactive. The warmth of the season helps the sprout come up.",
        options: ["water and the right warmth", "to stay forever in a dry drawer", "only salt", "to become a stone"],
      },
      {
        prompt: "In many plants, the flower is useful because…",
        why: "The flower is the part from which many plants give the next seeds.",
        options: ["new seeds can come from it", "it is the root", "it keeps the plant underground forever", "it is a stone"],
      },
      {
        prompt: "An apple seed can…",
        why: "Inside it is the start of an apple tree. It needs water, soil and time. It does not become an animal.",
        options: ["grow a new apple tree, if it finds what it needs", "become a hen", "stay a flower forever, with no plant", "be a metal"],
      },
      {
        prompt: "The cycle “from seed to seed” means…",
        why: "The cycle closes when the new seeds can start again.",
        options: ["the plant can make seeds again", "every plant becomes an animal", "seeds never sprout", "the flower is the soil"],
      },
    ],
  },
  "c-remember": {
    title: "Grandmother remembers",
    skill: "A story and a photograph",
    lesson:
      "For the years grandparents still remember, a spoken account is a source. A photograph from the same time shows something the words may mix up. We listen politely. We do not make fun of the old way.",
    questions: [
      {
        prompt: "What does grandmother remember?",
        why: "Her words say the yard and the heat.",
        options: ["that in summer they slept in the yard", "that she flew to the moon every night", "that the school was a ship", "nothing about her house"],
        passage: yardNight,
      },
      {
        prompt: "What does the photograph add?",
        why: "The photograph shows the bed and the vine trellis. It does not fly and it is not a map.",
        options: ["it shows a bed under the vine trellis", "it proves grandmother flew", "it is a map of the Troodos", "it states a times table"],
        passage: yardNight,
      },
      {
        prompt: "Why do we look at the photograph as well as the words?",
        why: "Words and a photograph together are stronger than either one alone.",
        options: ["memory can mix up a detail", "grandmothers never say anything right", "photographs are always a lie", "history does not look at objects"],
        passage: yardNight,
      },
      {
        prompt: "How do we listen to a story like this?",
        why: "She is trusting us with a memory. We listen to the end.",
        options: ["politely, without making fun", "by laughing at her house", "by changing her words on purpose", "by leaving before she finishes"],
      },
      {
        prompt: "This source is about…",
        why: "Grandmother is talking about her own life, not about ages nobody saw.",
        options: ["years a person still remembers", "the age of the dinosaurs", "how the moon was made", "a times table"],
      },
    ],
  },
  "d-mill": {
    title: "The mill",
    skill: "Wheat became flour",
    lesson:
      "A mill ground wheat and made flour. A large stone turned on the grain. People made bread with the flour. Many villages had their own mill. Today flour more often comes from large mills. Where the old one survives, it shows us how the work was done.",
    questions: [
      { prompt: "What did the mill make from wheat?", why: "The stone ground the grain and flour came out, not oil and not metal.", options: ["flour", "olive oil", "copper", "glass"] },
      { prompt: "What turned on the grain?", why: "The millstone was the tool that rubbed the wheat.", options: ["a large stone", "a ship’s sail", "a flag", "a notebook"] },
      { prompt: "The flour was used for…", why: "Without flour there is no village bread.", options: ["bread", "building castles", "filling a well", "writing on a slate"] },
      {
        prompt: "Today, flour…",
        why: "The job stayed. The size of the mill changed. Flour did not stop existing.",
        options: ["often comes from large mills", "no longer exists anywhere", "comes out of the sea", "is the same thing as copper"],
      },
      {
        prompt: "A village’s old mill helps us…",
        why: "The building and the stone are traces of the work. It is not a school notebook or a map.",
        options: ["see how they ground wheat", "practise a times table", "learn the map of the sea", "switch on a lamp"],
      },
    ],
  },
  "e-onesilos": {
    title: "Onesilos",
    skill: "King of Salamis, around 500 BC",
    lesson:
      "Onesilos was king of Salamis, around 500 BC. At that time the Persians ruled Cyprus. He asked cities of the island not to follow them. Not every city agreed. He was killed in battle. Most of what we know was written by Herodotus, a historian who lived a little later, not by Onesilos himself.",
    questions: [
      {
        prompt: "Who was Onesilos?",
        why: "He was a king, a person in history, not a myth and not a builder of the 18th century.",
        options: ["king of Salamis", "a myth with no person in it", "the builder of the Kamares", "a painter of the Paphos mosaics"],
      },
      {
        prompt: "What did he ask cities of the island?",
        why: "His disagreement was with Persian rule, not with language or wells.",
        options: ["not to follow the Persians", "to leave for the moon", "to stop speaking", "to pull down every well"],
      },
      {
        prompt: "Did every city agree?",
        why: "The resistance was not unanimous. Some cities did not follow him.",
        options: ["No, not every city agreed", "Yes, every city on the island", "Yes, and Rome as well", "There were no cities then"],
      },
      {
        prompt: "How did the battle end for him?",
        why: "He fell in the battle. There were no aeroplanes and no photographs then.",
        options: ["he was killed", "he became king of Rome", "he left by aeroplane", "he wrote his own photo album"],
      },
      {
        prompt: "Where do we know most of this from?",
        why: "Herodotus is the written source. We do not have a text by Onesilos himself, or a photograph.",
        options: ["from Herodotus, who wrote a little later", "from a diary Onesilos wrote himself", "from a photograph of the battle", "from the writing on a euro coin"],
      },
    ],
  },
  "st-british": {
    title: "British rule",
    skill: "From 1878 to independence",
    lesson:
      "From 1878 to 1960 Cyprus was under British administration. In 1960 it became an independent republic and this period ended. One trace that stayed is that we drive on the left side of the road. English stayed a language many people speak, alongside Greek and Turkish. It is not the age of the ancient kingdoms.",
    questions: [
      {
        prompt: "Which years does British administration cover here?",
        why: "It begins in 1878 and closes with independence, in 1960.",
        options: ["1878–1960", "around 500 BC", "2004–2008", "only the 18th century"],
      },
      {
        prompt: "What ended this period?",
        why: "With independence, British administration ended. The mosaics and the copper are much older.",
        options: ["the independence of the Republic of Cyprus", "the mosaics of Paphos", "the copper mines of antiquity", "the Kamares in the 18th century"],
      },
      {
        prompt: "What trace stayed on the roads?",
        why: "The left side stayed after 1960. Not every country drives that way.",
        options: ["we drive on the left", "we drive on the right, like every country", "there are no roads", "cars only move backwards"],
      },
      {
        prompt: "English in Cyprus…",
        why: "It stayed as a language many people use. Greek and Turkish did not leave.",
        options: ["is spoken by many people, alongside Greek and Turkish", "was never heard on the island", "wiped out every other language", "was the language of the ancient kingdoms"],
      },
      {
        prompt: "British rule is not…",
        why: "The ancient kingdoms are another age, many centuries earlier.",
        options: ["the age of the ancient kingdoms", "a period before 1960", "years later than Onesilos", "administration that ended with independence"],
      },
    ],
  },
};
