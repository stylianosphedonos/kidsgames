import type { TopicCopy } from "./topics.en";

const canary =
  "Petros has a canary. Every morning he gives it water and seeds. The canary sings when the sun comes up.";

const raincoat =
  "Eleni looked outside. She took her raincoat and fastened it well. Then she went out of the door.";

const stove =
  "All the windows were closed. The stove was lit and the cat was asleep beside it.";

const bars =
  "Each square stands for 5 children.\nApple: ■■■■\nBanana: ■■\nOrange: ■■■";

export const wave5EnTopics: Record<string, TopicCopy> = {
  "a-last": {
    title: "The last letter",
    skill: "Which letter a word ends with",
    lesson: "Every word starts with one letter and ends with another. γάτα ends in α. νερό ends in ο. ψωμί ends in ι. ήλιος ends in ς, because at the end of a word σ is written ς.",
    questions: [
      {
        prompt: "Match the word with its last letter.",
        why: "γάτα-α, νερό-ο, ψωμί-ι. ήλιος ends in ς.",
      },
      { prompt: "What is the last letter of «λεμόνι»?", why: "Λ-ε-μ-ό-ν-ι. The last one is ι." },
      { prompt: "Which word ends in ο?", why: "δέντρο: the last letter is ο." },
      { prompt: "«ήλιος» ends in…", why: "At the end of a word we write ς, not σ." },
      { prompt: "Which two words end in α?", why: "γάτα and θάλασσα end in α. νερό ends in ο and ψωμί in ι." },
    ],
  },
  "b-thanks": {
    title: "Thank you",
    skill: "Please, thank you, sorry",
    lesson: "Small words show politeness. We say please when we ask for something. We say thank you when someone gives us something. We say sorry when we bump someone or make a mistake. In the morning we say good morning.",
    questions: [
      {
        prompt: "Match the moment with the words that fit.",
        why: "Each moment has its own polite words.",
        pairs: [
          ["someone gives you the pencil", "thank you"],
          ["you ask for some water", "please"],
          ["you bump someone by accident", "sorry"],
          ["you leave your friend’s house", "goodbye"],
        ],
      },
      { prompt: "In the morning, when you see the teacher, you say…", why: "Morning goes with good morning. Good night is for the evening.", options: ["good night", "good morning", "sorry", "goodbye"] },
      { prompt: "Your friend gives you half a sandwich. What do you say?", why: "When someone gives us something, we say thank you.", options: ["thank you", "good night", "nothing, ever", "the name of the town"] },
      { prompt: "You walked past someone and bumped them. What do you say?", why: "Sorry shows you did not mean to bother them.", options: ["please, and nothing else", "sorry", "good night", "the bus number"] },
      { prompt: "The word “please” fits when…", why: "Please goes with a request.", options: ["we ask for something", "we have already left and are not speaking", "we count to ten", "we are asleep"] },
    ],
  },
  "c-title": {
    title: "The title",
    skill: "A few words for the whole text",
    lesson: "A title is short and says what the text is about. “Petros’s canary” fits a text about the canary. A title about fish does not fit a text about a bird. A title does not need to tell the whole story.",
    questions: [
      {
        prompt: "Which title fits?",
        why: "The text is about Petros’s canary, the water and the seeds.",
        options: ["Petros’s canary", "The fish in the yard", "The map of Cyprus", "The 7 times table"],
        passage: canary,
      },
      {
        prompt: "Which title does NOT fit this text?",
        why: "The castle is not in the text at all. The other titles say something that really is there.",
        options: ["The canary’s morning", "Water and seeds", "Kyrenia Castle", "Petros and his bird"],
        passage: canary,
      },
      {
        prompt: "Match the text with its title.",
        why: "The title says the topic, not some other story.",
        pairs: [
          ["Every morning I feed the canary.", "The canary"],
          ["The bus stops outside the school.", "The school bus"],
          ["Grandmother waters the tomatoes in the yard.", "Grandmother’s tomatoes"],
        ],
      },
      {
        prompt: "A good title is…",
        why: "A few words are enough, as long as they show what we are about to read.",
        options: ["short and says the topic", "the whole story from beginning to end", "a number with no words", "a word that has nothing to do with the text"],
      },
      {
        prompt: "Which of these looks like a title and not a whole story?",
        why: "A title is short. The other sentences already tell the story.",
        options: [
          "Petros’s canary",
          "Petros woke up, went to the kitchen, filled the bowl with seeds and then sat down to eat bread with olives.",
          "Yesterday it rained and Petros put on a coat, took an umbrella and was late for school.",
          "Grandmother told a long story about the sea, the ship and the harbour.",
        ],
      },
    ],
  },
  "d-manner": {
    title: "How they do it",
    skill: "Quickly, slowly, loudly, quietly",
    lesson: "Some words say how something is done. The hare runs quickly. The tortoise walks slowly. γρήγορα is an adverb: it says the manner. γρήγορος is an adjective: it says what someone is like. τρέχει needs an adverb.",
    questions: [
      { prompt: "Choose the word that fits: Ο λαγός τρέχει ___.", why: "τρέχει needs a word that says the manner: γρήγορα." },
      { prompt: "Choose the word that fits: Η χελώνα περπατά ___.", why: "περπατά needs an adverb: αργά." },
      {
        prompt: "Match the action with the manner that fits.",
        why: "The manner fits the action: a whisper is quiet, an experiment needs care.",
        pairs: [
          ["runs", "quickly"],
          ["whispers", "quietly"],
          ["watches the experiment", "carefully"],
        ],
      },
      { prompt: "In “sings loudly”, the word “loudly” says…", why: "Loudly says the manner, not the person.", options: ["who is singing", "how they sing", "where they live", "what day it is"] },
      { prompt: "Which two words say the manner?", why: "γρήγορα and προσεκτικά say how something is done. γρήγορος and προσεκτικός say what someone is like." },
    ],
  },
  "e-infer": {
    title: "What we can tell",
    skill: "What the text does not say outright",
    lesson: "Some things the text says outright. Others we work out from the details. If Eleni takes a raincoat and fastens it well, we can tell she expects rain, even if the word “rain” is not written. That is an inference. We do not add whatever we like: we lean on what the text says.",
    questions: [
      {
        prompt: "What can we tell, even though the word “rain” is not written?",
        why: "The raincoat, fastened well, points to rain. The text does not say swimming or snow.",
        options: ["that Eleni expects rain", "that Eleni is going for a swim in the sea", "that the raincoat is a book", "that it is snowing at school all through August"],
        passage: raincoat,
      },
      {
        prompt: "What can we tell about the weather outside?",
        why: "Closed windows and a lit stove fit cold weather. The cat beside the stove supports the same inference.",
        options: ["that it is cold", "that it is a heatwave and everything is open", "that it is raining inside the room", "nothing, windows never tell us anything"],
        passage: stove,
      },
      {
        prompt: "“Andreas arrived with wet hair and a closed umbrella.” The text says outright that…",
        why: "Only the wet hair and the closed umbrella are written. The rest is not.",
        options: ["his hair was wet", "Andreas swam in the sea", "he missed the bus", "the umbrella was red"],
      },
      {
        prompt: "From the same sentence, what can we infer?",
        why: "Wet hair and an umbrella support rain. They do not support a town, a job or the age of the umbrella.",
        options: ["that it had been raining", "that Andreas is the headteacher", "that the umbrella is new", "that he lives in Limassol"],
      },
      {
        prompt: "An inference is sound when…",
        why: "An inference starts from the details in the text. It is not a free guess.",
        options: ["it rests on something the text says", "we like it, even if the text says the opposite", "it is always about the sea", "it comes from a different book"],
      },
    ],
  },
  "st-talk": {
    title: "Who we are speaking to",
    skill: "Friendly or formal",
    lesson: "We do not speak the same way to everyone. To a friend we say “Come on, let’s go outside.” To the teacher we say “Miss, may I go out, please?” A letter to the headteacher starts formally and uses full sentences. A note to a friend can be short. The manner changes with the person and the reason.",
    questions: [
      {
        prompt: "Match the phrase with the person.",
        why: "The phrase shows who we are speaking to. “Come on” is for a friend. “Miss” and “Dear Mr Headteacher” are formal.",
        pairs: [
          ["Come on, let’s go outside!", "a friend"],
          ["Miss, may I go out, please?", "a teacher"],
          ["Dear Mr Headteacher,", "the opening of a formal letter"],
        ],
      },
      {
        prompt: "Which sentence fits a letter to the school?",
        why: "To the school we write a full, calm sentence. The other phrases are for a friend.",
        options: ["I would like to let you know that I was absent.", "Hey, where are you?", "Haha, wild.", "See you in a minute!!!"],
      },
      {
        prompt: "“Come right now” fits better…",
        why: "It is short and familiar. In a formal letter we would write something like “Please come”.",
        options: ["in a note to a friend", "at the start of a letter to the headteacher", "on a museum sign", "on a map"],
      },
      {
        prompt: "Which two phrases are formal?",
        why: "“Yours sincerely” closes a formal letter. “I would like to ask” makes a polite request. The other two are friendly.",
        options: ["Yours sincerely,", "I would like to ask", "Hey you", "What’s up?"],
      },
      {
        prompt: "Why do we change the way we write?",
        why: "A different person means a different distance. The words we choose show both.",
        options: ["because the person and the reason are not always the same", "because formal words mean nothing", "because we always write to friends as if they were the headteacher", "we never change"],
      },
    ],
  },
  "a-half": {
    title: "Half of them",
    skill: "Share into two equal parts",
    lesson: "A half is one of two equal parts. Half of 2 apples is 1. Half of 4 is 2. Half of 6 is 3. The two halves together make the number again.",
    questions: [
      { prompt: "Half of 4 apples is…", why: "4 apples in two equal parts: 2 and 2." },
      { prompt: "Half of 8 is…", why: "8 = 4 + 4. One part is 4." },
      { prompt: "Half of 10 is…", why: "10 = 5 + 5." },
      { prompt: "Half of 6 is…", why: "6 = 3 + 3. One part is 3, not 4 and not 12." },
      { prompt: "Half of 2 is 1.", why: "2 = 1 + 1. One of the two equal parts is 1.", options: ["True", "False"] },
    ],
  },
  "b-twice": {
    title: "Double and half",
    skill: "Two times, and the other way",
    lesson: "A double is the number twice. Double 14 is 28. A half is the other way round: half of 40 is 20. If you double a number and then take half, you come back to the same number.",
    questions: [
      { prompt: "What is double 14?", why: "14 + 14 = 28." },
      { prompt: "What is half of 40?", why: "40 = 20 + 20." },
      { prompt: "Double 25 is…", why: "25 + 25 = 50." },
      { prompt: "Half of 18 is…", why: "18 = 9 + 9." },
      { prompt: "The double of a number is 16. The number is…", why: "8 + 8 = 16. Half of 16 is 8." },
    ],
  },
  "c-tiles": {
    title: "Counting squares",
    skill: "Rows times squares",
    lesson: "We count a shape made of squares by multiplying. 3 rows of 4 squares is 3 × 4 = 12. A square with 3 squares on each side has 3 × 3 = 9 inside it.",
    questions: [
      { prompt: "A rectangle has 3 rows of 4 squares. How many squares is that?", why: "3 × 4 = 12." },
      { prompt: "2 rows of 7 squares. How many is that?", why: "2 × 7 = 14." },
      { prompt: "Which has more squares?", why: "5 × 2 = 10 and 3 × 4 = 12. 12 is more.", options: ["5 rows of 2", "3 rows of 4", "they are the same", "1 row of 3"] },
      { prompt: "A square has 3 squares on each side. How many squares are inside?", why: "3 × 3 = 9." },
      { prompt: "We find the number of squares by…", why: "Each row has the same number of squares. We multiply the rows.", options: ["rows times squares in a row", "rows plus one", "only the first row", "the corners times ten"] },
    ],
  },
  "d-times67": {
    title: "The 6 and 7 times tables",
    skill: "Sixes and sevens",
    lesson: "6 × 7 is six sevens or seven sixes: both make 42. 7 × 4 = 28. 6 × 8 = 48. 7 × 7 = 49. The order of the numbers does not change the product.",
    questions: [
      { prompt: "6 × 7 = ?", why: "Six sevens: 7 + 7 + 7 + 7 + 7 + 7 = 42." },
      { prompt: "7 × 4 = ?", why: "Four sevens: 14 + 14 = 28." },
      { prompt: "6 × 8 = ?", why: "Eight sixes make 48." },
      { prompt: "7 × 6 = ?", why: "Seven sixes are the same as six sevens: 42." },
      { prompt: "7 × 7 = ?", why: "Seven sevens make 49." },
    ],
  },
  "e-fracsum": {
    title: "Same denominator",
    skill: "Add the pieces, not the cuts",
    lesson: "When two fractions have the same denominator, we add the numerators and the denominator stays. 1/5 + 2/5 = 3/5. We do not add the denominators: 3/10 would be a different cutting. In subtraction we take numerators away: 4/8 − 1/8 = 3/8.",
    questions: [
      { prompt: "1/5 + 2/5 = ?", why: "Same denominator, so 5 stays. 1 + 2 = 3, so 3/5." },
      { prompt: "4/8 − 1/8 = ?", why: "4 − 1 = 3. The denominator stays 8." },
      { prompt: "2/6 + 3/6 = ?", why: "2 + 3 = 5. Cut into 6 stays: 5/6." },
      { prompt: "When we add fractions with the same denominator…", why: "The pieces are added. How many we cut into does not change.", options: ["we add the numerators and the denominator stays", "we add the denominators too", "we erase the numerator", "the denominator always becomes 1"] },
      { prompt: "1/4 + 1/4 = ?", why: "1 + 1 = 2. The denominator stays 4, so 2/4." },
    ],
  },
  "st-bars": {
    title: "Bar chart",
    skill: "Each square stands for 5",
    lesson: "In this bar chart each square stands for 5 children, not 1. Four squares on apple is 4 × 5 = 20 children. Before we count, we read what each square is worth.",
    questions: [
      { prompt: "How many children chose apple?", why: "4 squares × 5 = 20.", passage: bars },
      { prompt: "How many children chose banana?", why: "2 × 5 = 10.", passage: bars },
      { prompt: "Which fruit did more children choose?", why: "Apple 20, orange 15, banana 10.", passage: bars, options: ["apple", "banana", "orange", "all the same"] },
      { prompt: "How many children chose apple or orange, together?", why: "20 + 15 = 35. Orange is 3 × 5 = 15.", passage: bars },
      { prompt: "Each square in this bar chart is one child.", why: "The line above the chart says each square stands for 5 children.", options: ["True", "False"], passage: bars },
    ],
  },
  "a-road": {
    title: "On the road",
    skill: "Crossing, red, a hand",
    lesson: "On the road we walk on the crossing. When the pedestrian light is red, we stop. When it shows the green person, we may cross, looking both ways. We hold a grown-up’s hand. If the ball runs into the road, we do not run after it.",
    questions: [
      { prompt: "Where do we cross the road?", why: "The crossing is the place where drivers can see us.", options: ["at the crossing", "between moving cars", "with our eyes closed", "running"] },
      { prompt: "The red person on the traffic light says…", why: "Red means we wait.", options: ["stop", "run", "sit in the middle of the road", "play ball"] },
      { prompt: "When we cross, we hold…", why: "The grown-up watches the road with us.", options: ["a grown-up’s hand", "a toy with both hands busy", "our eyes closed", "the steering wheel of a car"] },
      { prompt: "The ball rolled into the road. What do we do?", why: "A ball is not worth stepping between the cars.", options: ["we wait and ask a grown-up", "we run after it at once", "we close our eyes and walk", "we sit in the middle of the road"] },
      {
        prompt: "Match the signal with what we do.",
        why: "Each signal has its own job.",
        pairs: [
          ["red person", "we stop"],
          ["green person", "we cross, looking"],
          ["crossing", "the place where we cross"],
        ],
      },
    ],
  },
  "b-farm": {
    title: "From the farm",
    skill: "Milk, eggs, olives, flour",
    lesson: "Many foods start from an animal or a plant. Milk comes from the cow, the goat or the sheep, and halloumi is made from milk. An egg comes from the hen. Olive oil comes from olives. Bread comes from flour.",
    questions: [
      {
        prompt: "Match the food with what it comes from.",
        why: "Each food has a start: an animal or a plant.",
        pairs: [
          ["halloumi", "milk"],
          ["egg", "hen"],
          ["olive oil", "olives"],
          ["bread", "flour"],
        ],
      },
      { prompt: "What is halloumi made from?", why: "Halloumi is a cheese. Cheese is made from milk.", options: ["milk", "stone", "sea water", "paper"] },
      { prompt: "Where does the egg we usually eat come from?", why: "The hen lays the egg.", options: ["the hen", "the olive tree", "wheat", "a well"] },
      { prompt: "Olive oil comes from…", why: "Olives are pressed and give oil.", options: ["olives", "milk", "eggs", "sand"] },
      { prompt: "Bread is made from…", why: "Flour is kneaded and baked. That is how bread is made.", options: ["flour", "glass", "stone", "sea salt alone"] },
    ],
  },
  "c-air": {
    title: "The air",
    skill: "Around us, even when we cannot see it",
    lesson: "Air is around us, even when we cannot see it. We breathe it. An “empty” glass is full of air. A balloon grows because air goes into it. Animals and plants need air.",
    questions: [
      { prompt: "A glass that looks empty…", why: "Air takes up space. We just cannot see it.", options: ["is full of air", "has nothing, not even air", "is full of stone", "has a sea inside"] },
      { prompt: "The balloon blows up because…", why: "The air we blow goes in and stretches it.", options: ["air goes into it", "all the air leaves and it stays empty", "it turns into water", "it fills with sand by itself"] },
      { prompt: "We can see clean air the way we see a desk.", why: "We cannot see air. We know it is there because we breathe it and because it moves leaves and balloons.", options: ["True", "False"] },
      { prompt: "Which two need air?", why: "People and plants need air. A stone and a book do not breathe.", options: ["children", "plants", "a stone, so it can grow", "a closed book, so it can breathe"] },
      { prompt: "Air…", why: "That is why a balloon grows and an “empty” glass is not really empty.", options: ["takes up space", "does not exist", "is always water", "looks like a chair"] },
    ],
  },
  "d-rocks": {
    title: "Rocks",
    skill: "Troodos and the sea floor",
    lesson: "Rock is hard material of the earth, not a plant and not an animal. Many of the rocks of Troodos formed on the sea floor, a very long time ago. A pebble is a small stone smoothed by water. Sand is pieces of rock, very small ones.",
    questions: [
      { prompt: "Rock is…", why: "It is not eaten and it does not breathe. It is material of the ground.", options: ["hard material of the earth", "a kind of bread", "an animal of the forest", "a cloud"] },
      {
        prompt: "Many rocks of Troodos…",
        why: "The mountain holds rocks that were once under the sea.",
        options: ["formed on the sea floor", "were made yesterday in an oven", "are all made of wood", "fall from the moon every night"],
      },
      { prompt: "A pebble on the beach is…", why: "The waves rub the stone for a long time and make it smooth.", options: ["a small stone smoothed by water", "a seed", "an insect", "a cloud"] },
      { prompt: "Sand is…", why: "If you look at sand closely, you see grains.", options: ["very small pieces of rock", "flour from wheat", "water that stood still", "olive leaves"] },
      { prompt: "A rock and a plant differ because rock…", why: "A plant is alive. Rock is material.", options: ["does not grow like a plant and does not need water to live", "flowers every spring", "grows olives", "breathes with leaves"] },
    ],
  },
  "e-mix": {
    title: "It dissolves",
    skill: "Salt yes, sand no",
    lesson: "Salt in water stops being visible, but it is not gone: the water is salty. We say it dissolved. Sand does not dissolve. It sits on the bottom. If the salty water dries, the salt is left behind. Sugar dissolves too.",
    questions: [
      { prompt: "The salt we can no longer see in the water…", why: "The water tastes salty. The salt dissolved, it did not vanish.", options: ["is still there", "is gone forever", "turned into sand", "turned into a rock of Troodos"] },
      { prompt: "Sand in a glass of water…", why: "The grains of sand do not dissolve. We see them at the bottom.", options: ["sits on the bottom", "dissolves like salt", "turns into salt", "all flies into the air"] },
      { prompt: "If the salty water dries…", why: "The water leaves. The salt, which was dissolved, shows again.", options: ["the salt is left", "nothing is left, not even salt", "sand is left that was never there", "a leaf is left"] },
      { prompt: "Which two dissolve in water?", why: "Salt and sugar dissolve. Sand and a pebble sit on the bottom.", options: ["salt", "sugar", "sand", "a pebble"] },
      { prompt: "“Dissolves” means…", why: "The grains cannot be seen. Their stuff stays in the water.", options: ["it mixes into the water so the grains cannot be seen", "it vanishes and no longer exists", "it always turns into ice", "it leaves the glass by itself"] },
    ],
  },
  "st-plate": {
    title: "The plate",
    skill: "Vegetable, bread, cheese, water",
    lesson: "A meal sits better when it has more than one kind of food. A vegetable or a fruit, bread or potato, and something like halloumi, egg, fish or pulses. Water is the drink that belongs beside them. A sweet can be there now and then. It is not the whole meal.",
    questions: [
      {
        prompt: "Which two belong in a meal that has variety?",
        why: "Tomato and bread are two different kinds. Sweets on their own, or only a drink, are not a meal.",
        options: ["tomato", "bread", "only sweets", "only a fizzy drink, with no food"],
      },
      { prompt: "Halloumi, egg, fish and pulses are…", why: "They complete the plate. They do not replace the water or the vegetable.", options: ["foods we put beside the bread and the vegetable", "drinks", "sweets we eat instead of every meal", "stones"] },
      { prompt: "Which drink belongs beside the meal, every day?", why: "Water is the everyday drink. A fizzy drink does not take its place every day.", options: ["water", "only a fizzy drink", "nothing, ever", "sea water"] },
      {
        prompt: "Which plate has more variety?",
        why: "It has bread, a vegetable, cheese and fruit. The others are a single kind, or nothing.",
        options: ["bread, tomato, halloumi and a fruit", "only sweets", "only sugar", "an empty plate"],
      },
      { prompt: "A sweet…", why: "It has a place as an extra. The meal needs the other kinds too.", options: ["can be there now and then, not as the whole meal", "is the only food the body needs", "replaces water", "is a vegetable"] },
    ],
  },
  "c-dance": {
    title: "Dances",
    skill: "Syrtos and karsilamas",
    lesson: "In Cyprus these dances are danced at weddings and festivals. In the syrtos the dancers hold hands, in a line. In the karsilamas one dancer stands facing the other. You learn the dance by watching and stepping into the circle. They are still danced today.",
    questions: [
      { prompt: "Where are these dances danced?", why: "A wedding and a festival are their usual moments.", options: ["at weddings and festivals", "only inside an arithmetic book", "only in the sea", "never in Cyprus"] },
      { prompt: "In the syrtos the dancers…", why: "The line and the hands are the shape of the syrtos.", options: ["hold hands, in a line", "sit on stone steps", "each dance in a different village", "hold a seal"] },
      { prompt: "In the karsilamas the dancers…", why: "The name says this facing. It is not a line like the syrtos.", options: ["stand facing each other", "sit at desks", "are always only one person", "hold the watering can"] },
      { prompt: "How is the dance usually learned?", why: "The dance passes by eye and by body, from older people to younger ones.", options: ["by watching and stepping into the circle", "from a map", "by counting fractions", "by only reading the flag"] },
      { prompt: "These dances…", why: "We still see them at weddings and festivals.", options: ["are still danced today", "stopped before the alphabet and nobody remembers them", "are a kind of rock", "are the Kyrenia ship"] },
    ],
  },
  "d-puppet": {
    title: "Karagiozis",
    skill: "Shadow theatre",
    lesson: "Karagiozis is shadow theatre. A lamp stands behind flat figures and their shadow falls on a white cloth. Karagiozis is the poor, funny hero. Hadjiavatis is the neighbour who calls him. It is not the stone theatre at Kourion: here the play is done with light and cloth, and the neighbourhood came to watch.",
    questions: [
      { prompt: "Karagiozis is…", why: "The story appears as a shadow on the cloth.", options: ["shadow theatre", "a castle", "an aqueduct", "a stone theatre with steps"] },
      { prompt: "What does a figure need so it can be seen?", why: "The lamp throws the shadow of the flat figure onto the cloth.", options: ["a lamp and a white cloth", "eleven bastions", "a dam", "snow"] },
      { prompt: "The figures are…", why: "They are cut flat, so they make a clear shadow.", options: ["flat", "stone steps", "ships", "mountains"] },
      {
        prompt: "Match the name with what it is.",
        why: "The people are figures. The cloth is where the shadow falls.",
        pairs: [
          ["Karagiozis", "the funny hero"],
          ["Hadjiavatis", "the neighbour who calls him"],
          ["the cloth", "where the shadow falls"],
        ],
      },
      {
        prompt: "How is it different from the theatre at Kourion?",
        why: "Kourion has stone steps and a stage. Karagiozis has a lamp, figures and a cloth.",
        options: ["it is played with light and cloth, not on stone steps", "it is also eleven bastions", "it is an oven", "it has no hero"],
      },
    ],
  },
  "e-seal": {
    title: "The seal",
    skill: "A picture pressed into soft clay",
    lesson: "In ancient Cyprus people had small seals, usually carved in stone. They pressed them into soft clay. The picture that stayed showed the owner, a little like a name does today. The piece of clay with the picture is called a sealing. Archaeologists find them and learn who kept or sent goods.",
    questions: [
      { prompt: "A seal was usually…", why: "Small, so the owner could carry it, with a picture carved on it.", options: ["a small carved stone", "a ship", "a castle", "a school notebook"] },
      { prompt: "Where did they press it?", why: "Soft clay holds the picture. Water does not.", options: ["into soft clay", "onto a lit stove", "onto a balloon", "into the sea, where the picture stayed forever"] },
      { prompt: "The picture in the clay showed…", why: "It was the mark of the person who kept or sent something.", options: ["the owner", "next week’s weather", "the times-table lesson", "the name of a school today"] },
      { prompt: "A sealing is…", why: "The seal is the tool. The sealing is the mark it leaves.", options: ["the piece of clay with the picture", "the mountain itself", "a song", "a dance"] },
      {
        prompt: "Why do archaeologists care about them?",
        why: "A mark of ownership is evidence of people and goods, not only a drawing.",
        options: ["because they show who kept or sent goods", "because they replace the map of Cyprus", "because they are sweet recipes", "because they recite the 6 times table"],
      },
    ],
  },
  "st-source": {
    title: "The source",
    skill: "From the time, or written later",
    lesson: "A source from the time is something made then: a coin, a pot, a letter from those years. A text written much later, such as a school book, tells us about the time but is not from the time. A photo of a castle taken today shows the castle as it is now. Both kinds of source are useful. The source from the time is closer to the events themselves.",
    questions: [
      { prompt: "Which is a source from the time of an ancient trading ship?", why: "The wreck was built and sank then. The book was written centuries later.", options: ["the wreck itself", "a school book that describes it", "a poster made today", "an exercise book"] },
      { prompt: "A school history book is…", why: "People of our own time wrote it, looking at the older sources.", options: ["a text written later", "always an object from the time it describes", "an ancient coin", "a clay sealing"] },
      {
        prompt: "Match the object with the kind of source.",
        why: "The coin and the pot are from then. The book talks about then.",
        pairs: [
          ["an ancient coin", "a source from its time"],
          ["a clay pot from the time", "a source from its time"],
          ["a school book about ancient Cyprus", "a text written later"],
        ],
      },
      {
        prompt: "A photograph of Limassol Castle, taken today…",
        why: "The camera is today’s. The photo is evidence of the castle now, not of the day it was built.",
        options: ["shows the castle as it is now", "is an object from the year the castle was built", "is an ancient coin", "is a seal"],
      },
      {
        prompt: "Why does the difference matter?",
        why: "The book is useful too. It just stands one step further from the events.",
        options: ["because a source from the time is closer to the events", "because books are not allowed to be read", "because coins tell us nothing", "there is no difference between a wreck and a book written today"],
      },
    ],
  },
};
