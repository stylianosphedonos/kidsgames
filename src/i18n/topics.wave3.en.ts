import type { TopicCopy } from "./topics.en";

const waterTree =
  "To water the lemon tree, do these in order. First fill the watering can. Then go to the yard. At the end pour the water around the trunk.";

const pencilBack = "Eleni lost the pencil. She looked for it under the lemon tree.";

const fruit =
  "Each fruit is one child.\nApple: 🍎🍎🍎🍎\nBanana: 🍌🍌\nOrange: 🍊🍊🍊";

export const wave3EnTopics: Record<string, TopicCopy> = {
  "a-acts": {
    title: "What they do",
    skill: "Runs, sleeps, eats, reads",
    lesson: "Some words say what someone does. Runs, sleeps, eats and reads are actions. A ball and an apple are things, not actions.",
    questions: [
      {
        prompt: "Match the picture with the action.",
        why: "Each picture shows one action.",
        pairs: [
          ["🏃", "runs"],
          ["😴", "sleeps"],
          ["🍎", "eats"],
          ["📖", "reads"],
        ],
      },
      { prompt: "The cat is on the bed with its eyes closed. What is it doing?", why: "Closed eyes on the bed: it is sleeping.", options: ["running", "sleeping", "reading", "jumping into the sea"] },
      { prompt: "The child has an open book and is looking at the words. What is the child doing?", why: "The open book and the words tell us the child is reading.", options: ["eating", "sleeping", "reading", "swimming"] },
      { prompt: "Which word is an action?", why: "Runs says what someone does. The others are things.", options: ["apple", "runs", "chair", "desk"] },
      { prompt: "“The child eats an apple.” What is the child doing?", why: "The verb in the sentence is eats.", options: ["sleeping", "eating", "reading", "nothing"] },
    ],
  },
  "b-kinds": {
    title: "Person, animal, thing",
    skill: "Three groups of words",
    lesson: "Words go into groups. A teacher is a person. The mouflon is an animal. A desk is a thing. A bus is a thing too: it does not live and it does not speak.",
    questions: [
      {
        prompt: "Match the word with its group.",
        why: "The teacher is a person. The mouflon lives. The bus does not live and does not speak: it is a thing.",
        pairs: [
          ["teacher", "person"],
          ["mouflon", "animal"],
          ["bus", "thing"],
        ],
      },
      { prompt: "Grandmother is…", why: "Grandmother is a person.", options: ["an animal", "a person", "a thing", "a plant"] },
      { prompt: "A pencil is…", why: "A pencil does not live and is not a person. It is a thing.", options: ["a person", "an animal", "a thing", "a meal"] },
      { prompt: "Which two are animals?", why: "The cat and the turtle live. The desk and the door are things.", options: ["cat", "turtle", "desk", "door"] },
      { prompt: "Which word is NOT a person?", why: "The mouflon is an animal. The other words are people.", options: ["the pupil", "mum", "the mouflon", "the teacher"] },
    ],
  },
  "c-bigger": {
    title: "Bigger",
    skill: "Compare with more",
    lesson: "“More” puts two things side by side. Taller means higher than someone else. The peak of Troodos is taller than a hill. The adjective follows the gender: the wall is taller in the masculine, the door taller in the feminine.",
    questions: [
      {
        prompt: "The peak of Troodos is ___ a hill.",
        why: "The peak rises higher than the hill. We say taller.",
        options: ["lower than", "taller than", "only the same colour as", "a day compared with"],
      },
      {
        prompt: "Which sentence compares?",
        why: "Sweeter than puts the two fruits side by side.",
        options: ["The apple is a fruit.", "The apple is sweeter than the lemon.", "I have an apple.", "The lemon is yellow."],
      },
      { prompt: "Choose the word that fits: Ο τοίχος είναι πιο ___ από την καρέκλα.", why: "The wall is masculine, so we say πιο ψηλός." },
      { prompt: "Choose the word that fits: Η πόρτα είναι πιο ___ από το θρανίο.", why: "The door is feminine, so we say πιο ψηλή." },
      { prompt: "Cyprus is bigger than the city of Limassol.", why: "The island holds many cities. Limassol is part of it, not the whole.", options: ["True", "False"] },
    ],
  },
  "d-how": {
    title: "Instructions",
    skill: "First, then, at the end",
    lesson: "Instructions say how something is done, in order. First, then, at the end. If we change the order, the job does not work: we do not pour the water before we fill the can.",
    questions: [
      { prompt: "What do you do first?", why: "The first instruction is to fill the watering can.", options: ["you pour the water", "you fill the watering can", "you sit under the lemon tree", "you count the leaves"], passage: waterTree },
      { prompt: "What do you do at the end?", why: "The end is the watering around the trunk.", options: ["you fill the watering can", "you go to the yard", "you pour the water around the trunk", "you leave the can empty at school"], passage: waterTree },
      {
        prompt: "Put the instructions in order.",
        why: "First the water in the can, then the yard, and at the end the watering.",
        parts: ["Fill the watering can.", "Go to the yard.", "Pour the water around the trunk."],
      },
      {
        prompt: "Which sentence is an instruction?",
        why: "Fill asks for something to be done. The other sentences say what happened or what something is.",
        options: ["Yesterday the lemon tree was green.", "Fill the watering can.", "Eleni lost the pencil.", "Limassol is a city."],
      },
      {
        prompt: "Why does the order matter?",
        why: "Each step rests on the one before it.",
        options: ["because without water in the can you have nothing to pour", "because instructions are always a song", "because the yard changes its name", "it never matters"],
      },
    ],
  },
  "e-this": {
    title: "What it points back to",
    skill: "He, she, it",
    lesson: "A small word can point back to something we already said. In “Eleni lost the pencil. She looked for it.” the “it” points to the pencil, because pencil is neuter and Eleni is feminine. Grandfather, alone in the sentence, is the “he”.",
    questions: [
      { prompt: "What does “it” point to?", why: "The pencil is neuter. “It” points there, not to Eleni.", options: ["Eleni", "the pencil", "the lemon tree", "the yard"], passage: pencilBack },
      { prompt: "“Grandfather came in. He was holding the basket.” “He” is…", why: "Grandfather is the only masculine person. “He” points back to him.", options: ["the basket", "grandfather", "the door", "nobody"] },
      {
        prompt: "Match the small word with the gender it shows.",
        why: "Gender helps us find who the word points back to.",
        pairs: [
          ["αυτός", "masculine"],
          ["αυτή", "feminine"],
          ["αυτό", "neuter"],
        ],
      },
      {
        prompt: "If we erase the first sentence, “She looked for it”…",
        why: "The small word needs the sentence that named the pencil.",
        options: ["says clearly what was lost", "does not tell us what “it” is", "becomes a cooking instruction", "talks about Limassol"],
      },
      { prompt: "“Ria opened the door. She smiled.” In this sentence “she” is…", why: "Ria is the person. A door does not smile. “She” points back to Ria.", options: ["the door", "Ria", "the smile", "a desk"] },
    ],
  },
  "st-tone": {
    title: "A plain word and a loaded one",
    skill: "What happened, and what we are pushed to feel",
    lesson: "A plain word says what happened: the dog barked. A loaded word pushes a feeling before we check: the awful dog. Stone and wooden describe a material. Wonderful and awful load in an opinion.",
    questions: [
      {
        prompt: "Which sentence is plain?",
        why: "Barked says the action. The other sentences have already decided whether we like it.",
        options: ["The awful dog howled.", "The dog barked.", "The perfect dog saved the day.", "That unbearable animal."],
      },
      { prompt: "Which word is loaded?", why: "Awful says dislike. The others say a material or a shape.", options: ["stone", "awful", "wooden", "round"] },
      {
        prompt: "Which two words are loaded?",
        why: "Wonderful and awful push a feeling. Stone and wooden say a material.",
        options: ["wonderful", "awful", "stone", "wooden"],
      },
      {
        prompt: "“Boring Limassol” differs from “Limassol is a city” because…",
        why: "Boring cannot be checked the way “is a city” can. It is there to make us feel something.",
        options: ["the first loads an opinion into the name", "the second is a song", "both are instructions", "the first states the population"],
      },
      {
        prompt: "When we want first to see what happened, we choose…",
        why: "A plain wording leaves the check for afterwards. It has not decided for us.",
        options: ["the most loaded word", "a plain wording", "only exclamation marks", "a word that means nothing"],
      },
    ],
  },
  "a-rank": {
    title: "First and second",
    skill: "The place at the front",
    lesson: "First is at the front of the line. Then comes second, then third, then fourth. In the line turtle, hare, cat, the turtle is first.",
    questions: [
      {
        prompt: "Match the place with its number.",
        why: "First is 1, second is 2, third is 3 and fourth is 4.",
        pairs: [
          ["first", "1"],
          ["second", "2"],
          ["third", "3"],
          ["fourth", "4"],
        ],
      },
      { prompt: "In the line turtle, hare, cat, who is first?", why: "The turtle is the first one we name. It is at the front.", options: ["the hare", "the turtle", "the cat", "nobody"] },
      { prompt: "In the same line, who is third?", why: "Turtle first, hare second, cat third.", options: ["the turtle", "the hare", "the cat", "a bird"] },
      { prompt: "First is the one standing at the front.", why: "At the front of the line means first.", options: ["True", "False"] },
      { prompt: "After first comes second.", why: "The order is first, second, third.", options: ["True", "False"] },
    ],
  },
  "b-change": {
    title: "Change",
    skill: "I paid more, how much comes back",
    lesson: "Change is the difference between what you give and the price. If the notebook costs 6 euros and you give 10, 4 come back. If the price is what you gave, the change is 0.",
    questions: [
      { prompt: "The notebook costs 6 euros. You pay with 10. How many euros is the change?", why: "10 − 6 = 4. 4 euros come back." },
      { prompt: "The toy costs 4 euros. You pay with 5. The change is…", why: "5 − 4 = 1." },
      { prompt: "The juice costs 3 euros. You pay with 5. The change is…", why: "5 − 3 = 2." },
      { prompt: "The book costs 8 euros and you pay 8. The change is…", why: "8 − 8 = 0. Nothing is left over." },
      {
        prompt: "Change is…",
        why: "We subtract the price from what we gave. What is left comes back.",
        options: ["the difference between what you gave and the price", "always 10 euros", "the price times two", "zero even when you gave more"],
      },
    ],
  },
  "c-pict": {
    title: "Pictures that count",
    skill: "Each picture is one child",
    lesson: "In this picture each fruit is one child who chose that fruit. Four apples mean 4 children. They do not mean 40. To compare, we count the pictures.",
    questions: [
      { prompt: "How many children chose an apple?", why: "Four apples, and each one is a child: 4.", passage: fruit },
      { prompt: "How many children chose a banana?", why: "Two bananas: 2 children.", passage: fruit },
      {
        prompt: "Which fruit did more children choose?",
        why: "Apple 4, orange 3, banana 2. 4 is the greatest.",
        options: ["the apple", "the banana", "the orange", "all the same"],
        passage: fruit,
      },
      { prompt: "How many children chose an apple or a banana, together?", why: "4 + 2 = 6.", passage: fruit },
      { prompt: "Each fruit in the picture is one child.", why: "The rule says so. We do not count each picture as ten.", options: ["True", "False"], passage: fruit },
    ],
  },
  "d-km": {
    title: "Kilometres",
    skill: "1 kilometre is 1000 metres",
    lesson: "A kilometre measures long distances, such as from one village to another. 1 kilometre is 1000 metres. Half a kilometre is 500 metres. The metre stays for the height of a door. The kilometre is for the road.",
    questions: [
      { prompt: "How many metres are in 1 kilometre?", why: "1 km = 1000 m." },
      { prompt: "How many metres are in 2 kilometres?", why: "2 × 1000 = 2000 metres." },
      { prompt: "How many metres are in half a kilometre?", why: "Half of 1000 is 500." },
      {
        prompt: "Which distance is longer?",
        why: "1 kilometre is 1000 metres. 1000 is more than 400.",
        options: ["400 metres", "1 kilometre", "they are the same", "40 metres"],
      },
      { prompt: "4 kilometres are…", why: "4 × 1000 = 4000 metres.", options: ["40 metres", "400 metres", "4000 metres", "4 metres"] },
    ],
  },
  "e-scale": {
    title: "Scale",
    skill: "1 centimetre on the map is 10 kilometres",
    lesson: "The map is small and the place is large. On this map, 1 centimetre on the paper is 10 kilometres in real life. 2 centimetres are 20 kilometres. The line on the paper is always much shorter than the road.",
    questions: [
      { prompt: "On the map the line is 2 centimetres. How many kilometres is the road?", why: "2 × 10 = 20 kilometres." },
      { prompt: "The line is 5 centimetres. How many kilometres is it?", why: "5 × 10 = 50 kilometres." },
      { prompt: "Two villages are 30 kilometres apart. How many centimetres is the line on the map?", why: "30 ÷ 10 = 3 centimetres." },
      { prompt: "4 centimetres on this map are…", why: "4 × 10 = 40 kilometres.", options: ["4 kilometres", "14 kilometres", "40 kilometres", "400 kilometres"] },
      { prompt: "The line on the paper is shorter than the real road.", why: "That is why there is a scale. The paper holds the place because it shrinks it.", options: ["True", "False"] },
    ],
  },
  "st-circle": {
    title: "The circle",
    skill: "Centre, radius, diameter",
    lesson: "The centre is the middle of the circle. The radius goes from the centre to the edge. The diameter passes through the centre and joins two points on the edge. The diameter is twice the radius. All the radii of the same circle are equal.",
    questions: [
      { prompt: "The radius is 6 centimetres. How many centimetres is the diameter?", why: "The diameter is two radii: 6 × 2 = 12." },
      { prompt: "The diameter is 10 centimetres. How many centimetres is the radius?", why: "The radius is half the diameter: 10 ÷ 2 = 5." },
      { prompt: "The diameter is twice the radius.", why: "It passes through the centre, so it holds two radii.", options: ["True", "False"] },
      { prompt: "In the same circle, all the radii are equal.", why: "Every radius reaches from the centre to the edge. That distance does not change.", options: ["True", "False"] },
      { prompt: "In the same circle, which is longer?", why: "The diameter has two radii inside it, so it is longer.", options: ["the radius", "the diameter", "they are always equal", "the centre"] },
    ],
  },
  "a-pets": {
    title: "Pets",
    skill: "Food, water, care",
    lesson: "A dog, a cat and a fish can live with us. They need food and clean water. A fish lives in water. We do not leave an animal in a closed car in the sun.",
    questions: [
      {
        prompt: "Match the animal with what it needs.",
        why: "All of them need care. The fish, as well, lives in water.",
        pairs: [
          ["dog", "a walk and water"],
          ["cat", "food and a quiet corner"],
          ["fish", "water to live in"],
          ["canary", "seeds and water"],
        ],
      },
      { prompt: "What does a dog need every day?", why: "Food and water are its every day.", options: ["only a toy, with no water", "food and water", "a map", "snow"] },
      { prompt: "Where does a fish live?", why: "Without water a fish does not live.", options: ["in water", "up in a pine", "inside a book", "on the desk"] },
      { prompt: "In a closed car in the sun, an animal…", why: "A closed car in the sun becomes dangerously hot.", options: ["is fine for hours", "we do not leave it", "sleeps better", "never gets hot"] },
      { prompt: "A pet means an animal that…", why: "It stays in the house or the yard, and we give it what it needs.", options: ["lives only in the forest and we do not go near it", "lives with us and we look after it", "is always a fish", "never eats"] },
    ],
  },
  "b-weather": {
    title: "Today’s weather",
    skill: "Sun, cloud, rain, wind",
    lesson: "The weather is the day in front of us, not the whole year. Clear means sun. Cloud hides the sun. Rain wants a jacket or an umbrella. Wind is air that moves. In summer in Cyprus many days are clear, not all of them.",
    questions: [
      {
        prompt: "Match what you see with its name.",
        why: "We look at the sky and we feel the air. That is how we name the weather of the day.",
        pairs: [
          ["sun with no clouds", "clear weather"],
          ["a covered sky", "cloud"],
          ["drops that fall", "rain"],
          ["air that moves hard", "wind"],
        ],
      },
      { prompt: "What do we often take when it rains?", why: "An umbrella keeps us drier.", options: ["an umbrella", "only sun cream, and nothing else", "a snowball from the beach", "nothing, because rain does not wet"] },
      {
        prompt: "Which two fit a rainy day?",
        why: "The umbrella and the jacket are for the rain. The others are not care for the rain.",
        options: ["an umbrella", "a jacket", "forgetting water in the sun all midday", "looking straight at the sun"],
      },
      { prompt: "Wind is…", why: "When the air moves and we feel it, we say it is windy.", options: ["air that moves", "a kind of bread", "always rain", "an animal of the forest"] },
      {
        prompt: "In summer in Cyprus…",
        why: "The sun is frequent. We do not say there is never a cloudy day.",
        options: ["it snows on the beach every day", "many days are clear, not all of them", "there is never any sun", "the sky is one cloud for the whole of July"],
      },
    ],
  },
  "c-shadow": {
    title: "The shadow",
    skill: "Something stands in the light",
    lesson: "A shadow happens when something stops the light. Outside, the sun throws it on the opposite side. At midday, with the sun high, the shadow is usually shorter than in the afternoon. In a completely dark room there is no shadow, because there is no light.",
    questions: [
      { prompt: "What does a shadow need?", why: "Without light there is no shadow. Without a block the light passes.", options: ["light and something that stops it", "only darkness", "a closed book inside a drawer", "snow"] },
      { prompt: "If the sun is on your left, the shadow falls…", why: "Your body stops the light, and the shadow stays on the other side.", options: ["towards the sun", "on the opposite side", "onto the sun", "nowhere, ever"] },
      { prompt: "At midday the shadow is usually…", why: "The sun is high and the shadow draws in. In the afternoon it lengthens.", options: ["shorter than it is in the afternoon", "always bigger than the tree", "a second child", "inside the ground, invisible forever"] },
      { prompt: "In a room with no light at all…", why: "A shadow is light that is missing. If all the light is missing, no shadow stands out.", options: ["the shadow is clearer", "we do not see a shadow", "the sun comes in by itself", "the shadow becomes water"] },
      { prompt: "A child’s shadow is…", why: "It is not a second person. It is the light that did not pass.", options: ["another child", "the shape left when the body stops the light", "always blue water", "a cloud"] },
    ],
  },
  "d-pine": {
    title: "The forest",
    skill: "Pines, shade, and no fire",
    lesson: "On Troodos there are forests of pines. The trees give shade and hold the soil. Animals find cover there. In the forest we do not light a fire. We stay on the path.",
    questions: [
      {
        prompt: "Match the word with what fits it.",
        why: "The forest has trees, shade and rules.",
        pairs: [
          ["pine", "a tree of Troodos"],
          ["shade", "under the trees"],
          ["fire", "we do not light it in the forest"],
          ["path", "the way we follow"],
        ],
      },
      { prompt: "Which tree is usual in the forests of Troodos?", why: "Pine forests are a sight of Troodos.", options: ["the pine", "the seaweed of the beach", "only a desert cactus", "no tree"] },
      { prompt: "What are the trees of the forest for?", why: "Shade and roots are two jobs of the forest. Animals find cover too.", options: ["they give shade and hold the soil", "they put the sun out forever", "they are dams", "they become the sea"] },
      { prompt: "In the forest, a fire…", why: "A fire in a pine forest spreads. We do not light one.", options: ["is lit for a game", "is not lit", "is the way we water", "always goes out by itself before it starts"] },
      { prompt: "Where do we walk?", why: "The path keeps us and the plants.", options: ["wherever we like, on the small plants", "on the path", "in the riverbed when it is in flood", "on dry branches that snap"] },
    ],
  },
  "e-magnet": {
    title: "A magnet",
    skill: "Iron yes, wood no",
    lesson: "A magnet pulls iron and steel, such as a paperclip. It does not pull wood, plastic or glass. It does not pull every metal: copper does not stick. It has two ends, the poles. Two magnets sometimes pull and sometimes push.",
    questions: [
      { prompt: "Which of these usually sticks to a magnet?", why: "A paperclip is made of steel. Wood, glass and paper do not stick.", options: ["a paperclip", "a wooden pencil", "a glass", "a piece of paper"] },
      { prompt: "Every metal sticks to a magnet.", why: "Iron and steel stick. Copper does not. We do not say “every metal”.", options: ["True", "False"] },
      { prompt: "The two ends of a magnet are called…", why: "Every magnet has two poles.", options: ["poles", "roots", "clouds", "coasts"] },
      { prompt: "Two magnets…", why: "It depends on which ends face each other.", options: ["only push, they never pull", "sometimes pull and sometimes push", "become water", "work only at night"] },
      { prompt: "A wooden spoon and a magnet…", why: "Wood is not iron. The magnet does not pull it.", options: ["stick hard", "do not stick", "the wood becomes iron", "the spoon loses its shape"] },
    ],
  },
  "st-drops": {
    title: "Less water",
    skill: "The tap, the summer, the hose",
    lesson: "In summer in Cyprus the rain is scarce, and the water in the dams is not endless. We turn the tap off while we soap our hands. We do not leave the hose running in the yard for no reason. A dripping tap loses water all day.",
    questions: [
      { prompt: "While we soap our hands, the tap…", why: "The soap does not need a running tap. Rinsing needs water, soaping does not.", options: ["keeps running", "can be off", "must fill the yard", "opens more by itself"] },
      { prompt: "A dripping tap…", why: "The drop repeats. By the end of the day the water that left is a lot.", options: ["loses no water", "loses water all day", "fills the dam", "is better than a closed tap"] },
      {
        prompt: "The hose in the yard…",
        why: "A hose left running for no reason empties water that is scarce in summer.",
        options: ["we leave it on all afternoon for no reason", "we turn it off when the job is done", "replaces the winter rain forever", "waters better when nobody watches it"],
      },
      {
        prompt: "Why does it matter in Cyprus to take care with water in summer?",
        why: "The dry summer does not refill the dams by itself. The water kept in winter runs out.",
        options: ["because the rain is scarce", "because the dams fill every midday in August", "because the sea is the water of the tap", "it does not matter"],
      },
      {
        prompt: "Which habit keeps water?",
        why: "We turn the tap off when the water is not doing a job.",
        options: ["a tap left on while soaping", "a tap turned off while we soap", "a hose running onto an empty yard", "a tap that drips all night"],
      },
    ],
  },
  "c-oven": {
    title: "The village oven",
    skill: "Dough, bread, a shared fire",
    lesson: "In many villages there was one oven for the whole place. People took their dough and brought back bread. Dough is the bread before it is baked. Today many houses have an electric oven. We still eat bread.",
    questions: [
      {
        prompt: "Match the word with its job.",
        why: "The oven changed. The bread stayed.",
        pairs: [
          ["the village oven", "they baked bread together"],
          ["dough", "the bread before it is baked"],
          ["an electric oven", "in many houses today"],
          ["bread", "we still eat it"],
        ],
      },
      { prompt: "What did people do with the village oven?", why: "Its fire was for the bread, and they shared it.", options: ["they baked the bread of the place", "they kept the class books there", "it was a harbour", "it was the dam"] },
      { prompt: "Dough is…", why: "First it is kneaded. Then it is baked and becomes bread.", options: ["the baked bread of another day", "the bread before it goes into the oven", "a kind of stone", "the smoke"] },
      { prompt: "Today, in many houses, bread is baked…", why: "The electric oven did the job inside the house. The shared oven was the older habit of many villages.", options: ["only in the oven of the square", "in an electric oven too", "never", "inside a well"] },
      {
        prompt: "Which sentence is the most accurate?",
        why: "We keep the food and we see that the tool changed.",
        options: ["People in Cyprus never ate bread.", "The way of baking changed, and bread stayed a food.", "Dough is already a baked cake.", "The village oven was a school."],
      },
    ],
  },
  "d-theatre": {
    title: "The theatre of Kourion",
    skill: "Stone steps and a performance",
    lesson: "At Kourion, near Limassol, there is an ancient theatre with stone steps. The audience sat there and watched performances, with the sea towards the stage. Today we visit it. Some summers there are performances again.",
    questions: [
      { prompt: "Where is this theatre?", why: "Kourion is an archaeological site near Limassol.", options: ["at Kourion, near Limassol", "in the middle of the sea", "at Kouris dam", "in a classroom in Athens"] },
      { prompt: "Where did the audience sit?", why: "The steps are stone and they rise. From there they saw the stage.", options: ["on stone steps", "inside ships", "on the wall of a dam", "at the desks of a school today"] },
      { prompt: "What did they watch?", why: "The theatre was for the play, not for an arithmetic lesson.", options: ["performances", "the water bill", "only a map", "the times-table lesson"] },
      { prompt: "Today the theatre…", why: "The place is open for a visit, and some summers a play is performed again.", options: ["we visit it", "is closed inside a book and there is no place", "became a harbour", "is the village oven"] },
      {
        prompt: "Which sentence is correct?",
        why: "Steps, stage and sea. That sets the theatre of Kourion apart from a castle or an oven.",
        options: [
          "Kourion has no theatre.",
          "The stone steps held the audience, looking towards the stage and the sea.",
          "The performances happened inside the dam.",
          "The theatre was built yesterday.",
        ],
      },
    ],
  },
  "e-wreck": {
    title: "The Kyrenia ship",
    skill: "A merchant ship of the 4th century BC",
    lesson: "The Kyrenia ship was a merchant ship of the 4th century BC. It was found in the sea near Kyrenia. It carried goods in clay amphorae, large jars. The same picture of the ship is on the 10, 20 and 50 cent coins. The wreck tells us what travelled, not only that a ship existed.",
    questions: [
      { prompt: "What was the Kyrenia ship?", why: "It carried goods. It was not a fort and not a stage.", options: ["a merchant ship", "a dam", "the village oven", "a theatre"] },
      { prompt: "When is it from?", why: "It is an ancient merchant ship, centuries before independence.", options: ["the 4th century BC", "1960", "2004", "yesterday"] },
      { prompt: "Where was it found?", why: "It was a wreck. The sea kept it.", options: ["in the sea near Kyrenia", "on the peak of Troodos", "inside an electric oven", "on a desk"] },
      { prompt: "The amphorae were…", why: "Liquids or fruit travelled in them. Their shape tells us the ship carried a cargo.", options: ["clay jars for goods", "shutters", "maps", "magnets"] },
      {
        prompt: "Why does the wreck matter to us?",
        why: "The cargo and the ship itself are evidence of trade. Its picture stayed on the coins too.",
        options: ["because it shows what a merchant ship carried", "because it is the map of today’s school", "because it replaces mathematics", "because it is a cloud"],
      },
    ],
  },
  "st-path": {
    title: "At an archaeological site",
    skill: "The path, the sign, no pebble in a pocket",
    lesson: "At Choirokoitia, at Kourion and at other places we walk on the path. We read the sign. We do not take stones or pieces of clay, and we do not climb a wall that has collapsed. The place stays for the people who will come later.",
    questions: [
      { prompt: "Where do we walk?", why: "The path is the way that does not step on the finds.", options: ["on the path", "on the walls", "wherever is handy, among the finds", "inside a tomb to see better"] },
      { prompt: "A small piece of clay in the soil…", why: "Even the small piece belongs to the place. It leaves only with the archaeologists, when it must.", options: ["we put it in a pocket", "we leave it where it is", "we throw it in the sea", "we break it to see the colour"] },
      { prompt: "The sign is there so that…", why: "It says what the place is and how we look after it.", options: ["it tells us what we are seeing", "it hides the place", "it replaces the path", "it tells us to take a stone"] },
      { prompt: "On a wall that has collapsed…", why: "The wall can fall further. Our weight, and a stone that leaves, damage it.", options: ["we climb", "we do not climb", "we rest all our weight", "we take stones for the yard"] },
      {
        prompt: "Why do we not take one “small” pebble?",
        why: "If each person takes one small one, the place empties. We leave it as we found it.",
        options: ["because even the small one belongs to the place others will see", "because the stones are all new", "because the sign asks for it as a souvenir", "it does not matter, if it is small"],
      },
    ],
  },
};
