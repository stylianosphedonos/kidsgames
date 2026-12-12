import type { TopicCopy } from "./topics.en";

export const wave4EnTopics: Record<string, TopicCopy> = {
  "a-count": {
    title: "How many words",
    skill: "Count the words in a sentence",
    lesson: "A sentence is made of words. Between words we leave a space. In «Η γάτα πίνει γάλα» (the cat drinks milk) there are four words: η, γάτα, πίνει, γάλα.",
    questions: [
      { prompt: "How many words are in the sentence «Η γάτα πίνει γάλα»?", why: "Η, γάτα, πίνει, γάλα: 4 words." },
      { prompt: "How many words are in the sentence «Ο Νίκος τρέχει»?", why: "Ο, Νίκος, τρέχει: 3 words." },
      { prompt: "Build the sentence.", why: "Η μαμά φτιάχνει ψωμί means Mum makes bread." },
      { prompt: "Which sentence has two words?", why: "Βρέχει, δυνατά: 2 words. The others have 3 or 4." },
      { prompt: "Between words we leave…", why: "The space shows where one word ends and the next begins.", options: ["a space", "a full stop", "a number", "an accent"] },
    ],
  },
  "b-small": {
    title: "Small and sweet",
    skill: "σπίτι, σπιτάκι",
    lesson: "To say something is small or dear, we change the end of the word. σπίτι (house) becomes σπιτάκι. μπάλα (ball) becomes μπαλίτσα. γάτα (cat) becomes γατούλα.",
    questions: [
      { prompt: "Match the word with its small form.", why: "-άκι, -ίτσα and -ούλα make the word small." },
      { prompt: "The small form of «παιδί» (child) is…", why: "-άκι makes the child small." },
      { prompt: "Which word shows something small?", why: "-ούλα at the end says the boat is small." },
      { prompt: "«A small fish» is…", why: "ψάρι, ψαράκι. A ψαράς is the person who fishes." },
      { prompt: "Which two words show something small?", why: "-άκι and -ίτσα make the words small." },
    ],
  },
  "c-abc": {
    title: "Alphabetical order",
    skill: "Which word comes first in the dictionary",
    lesson: "In the dictionary, words follow the order of the alphabet: α, β, γ, δ… We look at the first letter. If it is the same, we look at the second. «αετός» comes before «βάρκα», and «βάρκα» before «βουνό».",
    questions: [
      { prompt: "Put the words in alphabetical order.", why: "Α, β, γ, δ: that is how the Greek alphabet begins." },
      { prompt: "Which word comes first in the dictionary?", why: "ε comes before κ, μ and σ." },
      { prompt: "«βάρκα» and «βουνό» both start with β. Which goes first?", why: "We look at the second letter: α comes before ο." },
      { prompt: "Which list is in alphabetical order?", why: "Ζ, η, θ: ζ is the 6th letter, η the 7th, θ the 8th." },
      { prompt: "Which word comes last in the dictionary?", why: "Λ, π, ρ, φ: φ is further along the alphabet than the others." },
    ],
  },
  "d-meanings": {
    title: "One word, many meanings",
    skill: "The sentence shows the meaning",
    lesson: "Some words have more than one meaning. φύλλο can be a leaf of a tree or a sheet of a notebook. μύτη can be the nose on a face or the tip of a pencil. The other words in the sentence tell us which meaning fits.",
    questions: [
      {
        prompt: "«Γύρισα το φύλλο του τετραδίου.» (I turned the φύλλο of the notebook.) Here φύλλο is…",
        why: "A notebook has sheets of paper.",
        options: ["the sheet of paper", "the leaf of the olive tree", "a fruit", "an animal"],
      },
      {
        prompt: "«Έσπασε η μύτη του μολυβιού.» (The μύτη of the pencil broke.) Here μύτη is…",
        why: "A pencil has no face. Its μύτη is the tip that writes.",
        options: ["the nose on a face", "the tip of the pencil", "a flower", "a door"],
      },
      {
        prompt: "Match the sentence with the meaning of «φύλλο».",
        why: "The same word has a different meaning in each sentence.",
        pairs: [
          ["The φύλλο of the fig tree is big.", "part of the tree"],
          ["Take a φύλλο of paper.", "a sheet for writing"],
          ["We roll out the φύλλο for the pie.", "thin pastry"],
        ],
      },
      {
        prompt: "«Η γλώσσα μου καίει από το ζεστό τσάι.» (My γλώσσα burns from the hot tea.) Here γλώσσα is…",
        why: "Hot tea burns the mouth. Here γλώσσα is the tongue, a part of the body.",
        options: ["the Language lesson", "part of the mouth", "a country", "a book"],
      },
      {
        prompt: "How do we know which meaning a word has?",
        why: "The other words in the sentence show us the meaning.",
        options: ["from the sentence around it", "from how many letters it has", "from the colour of the ink", "we never know"],
      },
    ],
  },
  "e-sayings": {
    title: "Proverbs",
    skill: "A few words, one piece of wisdom",
    lesson: "A proverb is a short saying that gives a piece of wisdom through a picture. “Slowly, slowly the sour grape becomes honey”: with patience, hard things get done. We do not read it word for word. We look for what it means.",
    questions: [
      {
        prompt: "“Slowly, slowly the sour grape becomes honey.” What does it mean?",
        why: "A sour grape is an unripe grape. With time it turns sweet. Hard things need time too.",
        options: ["with patience hard things get done", "grapes are always sour", "honey is made from grapes", "we must hurry"],
      },
      {
        prompt: "“Whoever hurries, stumbles.” What does it mean?",
        why: "Hurrying brings mistakes, just as it brings stumbles.",
        options: ["when we hurry we make mistakes", "we must always run", "stones are dangerous", "we never walk"],
      },
      {
        prompt: "Match the proverb with what it means.",
        why: "Each proverb hides a piece of advice behind its picture.",
        pairs: [
          ["Strength lies in unity.", "together we are stronger"],
          ["Many words are poverty.", "better few words that matter"],
          ["A good day shows from the morning.", "a good start shows what follows"],
        ],
      },
      {
        prompt: "We read a proverb…",
        why: "The grape is not the point. The point is the patience it shows.",
        options: ["to find the wisdom behind the picture", "only word for word", "like a cooking instruction", "like a bill"],
      },
      {
        prompt: "A team won because it worked together. Which proverb fits?",
        why: "Unity gives strength. The team won because it was together.",
        options: ["Strength lies in unity.", "Whoever hurries, stumbles.", "Many words are poverty.", "Slowly, slowly the sour grape becomes honey."],
      },
    ],
  },
  "st-alike": {
    title: "Same sound, different spelling",
    skill: "τοίχος and τείχος, κλίμα and κλήμα",
    lesson: "Some Greek words sound the same but are spelled differently and mean different things. A τοίχος is the wall of a house, a τείχος is the wall around a city. κλίμα is the climate of a place, κλήμα is the grapevine. The sentence tells us which spelling we need.",
    questions: [
      { prompt: "The Venetian ___ of Nicosia have eleven bastions.", why: "A τείχος protects a city. A τοίχος belongs to a house." },
      { prompt: "In grandfather’s yard a ___ gives grapes.", why: "κλήμα is the grapevine." },
      { prompt: "Cyprus has a Mediterranean ___.", why: "κλίμα is the weather of a place across the year." },
      {
        prompt: "Match the word with its meaning.",
        why: "The sound is the same. The letter that changes also changes the meaning.",
        pairs: [
          ["λύρα", "musical instrument"],
          ["λίρα", "currency"],
          ["τοίχος", "of a house"],
          ["τείχος", "around a city"],
        ],
      },
      {
        prompt: "Why does the right spelling matter in these words?",
        why: "The sound is the same. The spelling shows which word we mean.",
        options: ["because it changes the meaning", "because it changes the sound", "because it does not matter", "because it always changes the gender"],
      },
    ],
  },
  "a-numwords": {
    title: "Numbers in words",
    skill: "From 1 to 10",
    lesson: "Every number also has a name. 1 is one, 2 is two, 3 is three, all the way to 10, which is ten.",
    questions: [
      {
        prompt: "Match the number with the word.",
        why: "Each digit has its own name.",
        pairs: [
          ["1", "one"],
          ["3", "three"],
          ["5", "five"],
          ["8", "eight"],
        ],
      },
      { prompt: "How do you write 7 as a word?", why: "7 is seven.", options: ["seven", "six", "nine", "ten"] },
      { prompt: "Write “four” in digits.", why: "Four is 4." },
      { prompt: "Which number is “ten”?", why: "Ten is 10: a one and a zero." },
      { prompt: "Put the numbers in order, smallest first.", why: "Two, six, nine: 2, 6, 9.", parts: ["two", "six", "nine"] },
    ],
  },
  "b-line": {
    title: "The number line",
    skill: "Forward I add, back I take away",
    lesson: "On the number line the numbers stand in order. Going forward, we add. Going back, we take away. From 20, three steps forward takes us to 23.",
    questions: [
      { prompt: "You are on 20 and take 3 steps forward. Where do you land?", why: "20 + 3 = 23." },
      { prompt: "You are on 15 and take 5 steps back. Where do you land?", why: "15 − 5 = 10." },
      { prompt: "Which number is between 39 and 41?", why: "39, 40, 41. 40 stands in the middle." },
      { prompt: "I go back on the number line. What am I doing?", why: "Back means a smaller number. We take away.", options: ["adding", "taking away", "doubling", "nothing"] },
      { prompt: "From 30 you go to 50 in jumps of 10. How many jumps?", why: "30, 40, 50: two jumps." },
    ],
  },
  "c-check": {
    title: "Check the sum",
    skill: "Addition checks subtraction",
    lesson: "Addition and subtraction are opposite operations. If 45 − 20 = 25, then 25 + 20 = 45. That is how we check the answer. Multiplication and division work the same way.",
    questions: [
      { prompt: "We check 45 − 20 = 25 with…", why: "We add back what we took away. It must come to 45." },
      { prompt: "Andreas found 60 − 25 = 35. What is 35 + 25?", why: "35 + 25 = 60. It came to 60, so the subtraction was right." },
      {
        prompt: "Eleni wrote 52 − 18 = 44. She checks: 44 + 18 = 62. What does it mean?",
        why: "It should have come to 52, but it came to 62. The right answer is 52 − 18 = 34.",
        options: ["the subtraction has a mistake", "the subtraction is right", "18 is the wrong number", "it means nothing"],
      },
      { prompt: "We check 4 × 6 = 24 with…", why: "Division is the opposite of multiplication." },
      { prompt: "Which operation is the opposite of addition?", why: "Subtraction takes away what addition put in.", options: ["subtraction", "multiplication", "addition", "none"] },
    ],
  },
  "d-triangles": {
    title: "Kinds of triangle",
    skill: "Equilateral, isosceles, scalene",
    lesson: "We tell triangles apart by their sides. An equilateral triangle has all three sides equal. An isosceles triangle has two equal sides. A scalene triangle has no equal sides.",
    questions: [
      {
        prompt: "Match the triangle with its sides.",
        why: "We measure the sides and see how many are equal.",
        pairs: [
          ["equilateral", "three equal sides"],
          ["isosceles", "two equal sides"],
          ["scalene", "no equal sides"],
        ],
      },
      { prompt: "A triangle has sides of 5, 5 and 5 cm. It is…", why: "All three sides are equal.", options: ["equilateral", "scalene", "a rectangle", "a circle"] },
      { prompt: "Sides of 4, 4 and 6 cm. The triangle is…", why: "Two sides are equal, 4 and 4.", options: ["equilateral", "isosceles", "scalene", "a square"] },
      { prompt: "Sides of 3, 4 and 5 cm. The triangle is…", why: "No side is equal to another.", options: ["equilateral", "isosceles", "scalene", "a circle"] },
      { prompt: "An equilateral triangle has a side of 7 cm. What is its perimeter in cm?", why: "Three equal sides: 7 + 7 + 7 = 21." },
    ],
  },
  "e-squares": {
    title: "Square numbers",
    skill: "A number times itself",
    lesson: "A square number is a number multiplied by itself. 3 × 3 = 9, so 9 is a square number. With 9 tiles we make a 3 by 3 square. The first square numbers are 1, 4, 9, 16 and 25.",
    questions: [
      { prompt: "What is 6 × 6?", why: "6 × 6 = 36. 36 is a square number." },
      { prompt: "Which two are square numbers?", why: "16 = 4 × 4 and 25 = 5 × 5. 20 and 12 are not a number times itself." },
      { prompt: "Put the square numbers in order.", why: "1 × 1, 2 × 2, 3 × 3, 4 × 4." },
      { prompt: "You make a square with 49 tiles. How many tiles are on each side?", why: "7 × 7 = 49." },
      { prompt: "10 × 10 makes…", why: "Ten tens make 100." },
    ],
  },
  "st-speed": {
    title: "Speed",
    skill: "Distance, time, kilometres per hour",
    lesson: "Speed tells us how far we travel in a given time. A car going 60 kilometres per hour covers 120 kilometres in 2 hours. Distance = speed × time.",
    questions: [
      { prompt: "A bus goes 50 kilometres per hour. How many kilometres does it cover in 2 hours?", why: "50 × 2 = 100." },
      { prompt: "A cyclist covers 30 kilometres in 2 hours. How many kilometres per hour is that?", why: "30 ÷ 2 = 15." },
      { prompt: "Nicosia to Limassol is about 80 kilometres. At 80 kilometres per hour, how many hours do you need?", why: "80 ÷ 80 = 1 hour." },
      {
        prompt: "Which is the fastest?",
        why: "60, 50, 20 and 30 kilometres per hour. 60 is the biggest.",
        options: ["60 kilometres in 1 hour", "100 kilometres in 2 hours", "20 kilometres in 1 hour", "90 kilometres in 3 hours"],
      },
      { prompt: "Distance = speed × …", why: "The longer we travel at the same speed, the further we get.", options: ["time", "weight", "temperature", "price"] },
    ],
  },
  "a-young": {
    title: "Baby animals",
    skill: "Puppy, lamb, calf",
    lesson: "Animals have babies. A dog’s baby is a puppy. A sheep’s is a lamb. A cow’s is a calf. A hen’s is a chick, which hatches from an egg.",
    questions: [
      {
        prompt: "Match the animal with its baby.",
        why: "Each animal has its own baby.",
        pairs: [
          ["dog", "puppy"],
          ["sheep", "lamb"],
          ["cow", "calf"],
          ["hen", "chick"],
        ],
      },
      { prompt: "What does a chick hatch from?", why: "The hen lays an egg and the chick comes out of it.", options: ["an egg", "a flower", "water", "a stone"] },
      { prompt: "A goat’s baby is…", why: "Goat, kid.", options: ["a kid", "a lamb", "a calf", "a puppy"] },
      { prompt: "What does a baby animal need?", why: "Its mother feeds it and keeps it safe.", options: ["food and its mother", "a mobile phone", "a bicycle", "nothing"] },
      { prompt: "When a puppy grows up it becomes…", why: "A puppy is a young dog.", options: ["a dog", "a cat", "a horse", "a bird"] },
    ],
  },
  "b-clean": {
    title: "Keeping clean",
    skill: "Hands, teeth, bath",
    lesson: "We wash our hands with soap before eating and after the toilet. We brush our teeth in the morning and at night. A bath keeps the body clean. That way germs do not make us ill so easily.",
    questions: [
      { prompt: "When do we wash our hands?", why: "Hands touch many things. We wash them before we touch food.", options: ["before eating", "once a month", "never", "only when it rains"] },
      { prompt: "When do we brush our teeth?", why: "Twice a day keeps teeth strong.", options: ["in the morning and at night", "never", "only on Saturdays", "once a year"] },
      { prompt: "Which two do we need to wash our hands?", why: "Soap and water wash the dirt away.", options: ["soap", "water", "a pencil", "a ball"] },
      {
        prompt: "Match the object with its job.",
        why: "Each object has its own job in keeping clean.",
        pairs: [
          ["toothbrush", "cleans the teeth"],
          ["soap", "cleans the hands"],
          ["towel", "dries the body"],
          ["comb", "combs the hair"],
        ],
      },
      { prompt: "Why do we wash our hands?", why: "Germs cannot be seen, but soap washes them away.", options: ["to get rid of germs", "to make our nails longer", "to turn them blue", "to get hungry"] },
    ],
  },
  "c-insects": {
    title: "Insects",
    skill: "Six legs, bee, butterfly",
    lesson: "Insects have six legs. The bee, the butterfly, the ant and the ladybird are insects. A spider has eight legs, so it is not an insect. The bee goes from flower to flower and makes honey.",
    questions: [
      { prompt: "How many legs does an insect have?", why: "All insects have six legs." },
      { prompt: "Is a spider an insect?", why: "Insects have six legs. A spider has eight.", options: ["Yes", "No, it has eight legs"] },
      { prompt: "Which two are insects?", why: "The bee and the butterfly have six legs. The spider has eight and the snail has none.", options: ["bee", "butterfly", "spider", "snail"] },
      { prompt: "What does the bee make?", why: "It collects nectar from flowers and turns it into honey.", options: ["honey", "milk", "bread", "cheese"] },
      { prompt: "Before it was a butterfly, it was…", why: "The caterpillar wraps itself in a cocoon and comes out as a butterfly.", options: ["a caterpillar", "a fish", "a bird", "a spider"] },
    ],
  },
  "d-sound": {
    title: "Sound",
    skill: "Something vibrates, the air carries it",
    lesson: "Sound happens when something vibrates, which means it shakes very fast. A guitar string vibrates and we hear a note. Sound travels through the air to our ears. The further away we are, the quieter we hear it.",
    questions: [
      { prompt: "How is sound made?", why: "Without vibration there is no sound.", options: ["when something vibrates", "when something gets cold", "when the light goes out", "when everything stays still"] },
      { prompt: "If you touch a bell that has just rung, you feel…", why: "The bell is vibrating, and your fingers feel the shaking.", options: ["a shaking", "nothing", "ice", "water"] },
      { prompt: "Sound travels through the air.", why: "The air carries the vibration to our ears.", options: ["True", "False"] },
      { prompt: "A bell sounds louder when you are…", why: "As we move away, the sound fades.", options: ["close to it", "very far away", "in another town", "on another island"] },
      {
        prompt: "Match the instrument with the part that vibrates.",
        why: "In each instrument something different vibrates and makes the sound.",
        pairs: [
          ["guitar", "string"],
          ["drum", "skin"],
          ["recorder", "air inside the tube"],
        ],
      },
    ],
  },
  "e-circuit": {
    title: "Electric circuit",
    skill: "Battery, wire, bulb, switch",
    lesson: "For a bulb to light up it needs a closed circuit: a battery, wires and a bulb joined with no gap. The switch opens and closes the circuit. Metals such as copper let electricity through. Plastic and wood do not. We never put our fingers in a wall socket.",
    questions: [
      {
        prompt: "When does the bulb light up?",
        why: "Electricity needs a path with no gap, from the battery to the bulb and back.",
        options: ["when the circuit is closed", "when the wire is cut", "when we take out the battery", "when the circuit has a gap"],
      },
      {
        prompt: "Match the part with its job.",
        why: "Each part of the circuit has its own job.",
        pairs: [
          ["battery", "gives the electricity"],
          ["wire", "carries the electricity"],
          ["bulb", "makes light"],
          ["switch", "opens and closes the circuit"],
        ],
      },
      {
        prompt: "Which two let electricity through?",
        why: "Copper and iron are metals. Plastic and wood stop the electricity.",
        options: ["copper wire", "iron nail", "plastic ruler", "wooden spoon"],
      },
      {
        prompt: "The plastic around a wire is there to…",
        why: "Plastic does not let the electricity pass into our hand.",
        options: ["stop us getting a shock", "make the electricity faster", "give light", "heat the house"],
      },
      {
        prompt: "In a wall socket at home…",
        why: "The electricity in a socket is much stronger than a battery and is dangerous.",
        options: ["we never put fingers or objects", "we put a nail to see", "we pour water", "we touch it with wet hands"],
      },
    ],
  },
  "st-leaf": {
    title: "How a plant feeds",
    skill: "Light, water, air, chlorophyll",
    lesson: "Plants make their own food, in their leaves. They need light from the sun, water from the roots and carbon dioxide from the air. Green chlorophyll catches the light. This makes sugar for the plant and oxygen for the air. This work is called photosynthesis.",
    questions: [
      {
        prompt: "Where does a plant make its food?",
        why: "The leaves are the plant’s kitchen.",
        options: ["in the leaves", "it takes it ready-made from the soil", "only in the flowers", "it does not make food"],
      },
      {
        prompt: "What does a plant need for photosynthesis?",
        why: "Light, water and carbon dioxide. In the dark photosynthesis stops.",
        options: ["light", "water", "carbon dioxide", "darkness"],
      },
      { prompt: "What does a plant give to the air?", why: "The oxygen that comes from the leaves is what we breathe.", options: ["oxygen", "smoke", "salt", "dust"] },
      { prompt: "What makes leaves green?", why: "Chlorophyll is green and catches the light.", options: ["chlorophyll", "rainwater", "shade", "soil"] },
      {
        prompt: "A plant shut in a dark cupboard for days…",
        why: "Without light there is no photosynthesis.",
        options: ["cannot make food", "grows faster", "gets greener", "needs nothing"],
      },
    ],
  },
  "c-lace": {
    title: "Lefkara lace",
    skill: "The embroidery of Lefkara",
    lesson: "Lefkara is a village in the Larnaca district. There women embroidered lefkaritika by hand: white embroidery with patterns. It was patient work, passed from grandmother to mother to daughter. Today UNESCO protects it as cultural heritage.",
    questions: [
      { prompt: "Where is Lefkara?", why: "Lefkara is a village in Cyprus, in the Larnaca district.", options: ["in the Larnaca district", "in Athens", "in the middle of the sea", "on top of Mount Olympus"] },
      { prompt: "What are lefkaritika?", why: "They are white embroideries with patterns, made with needle and thread.", options: ["hand embroidery", "a kind of bread", "a ship", "a castle"] },
      { prompt: "Who did girls learn the craft from?", why: "The craft passed from generation to generation at home.", options: ["from grandmother and mother", "from the television", "from a machine", "from nobody"] },
      { prompt: "Embroidery by hand needs…", why: "Every stitch is made one at a time.", options: ["patience and time", "one minute", "only a machine", "no thread at all"] },
      { prompt: "Today lefkaritika…", why: "They are cultural heritage worth keeping alive.", options: ["are protected by UNESCO", "have disappeared completely", "are made of plastic", "are made only by robots"] },
    ],
  },
  "d-aqueduct": {
    title: "The Kamares of Larnaca",
    skill: "An aqueduct with arches",
    lesson: "In Larnaca the Kamares still stand: an aqueduct with many stone arches. It was built in the 18th century, when Cyprus was part of the Ottoman Empire, to bring water to the town from a river. An aqueduct is a structure that carries water. The arches hold the channel up high so the water flows slowly towards the town.",
    questions: [
      {
        prompt: "What is an aqueduct?",
        why: "The Greek word holds «ύδωρ», meaning water, and «άγω», meaning to bring.",
        options: ["a structure that carries water", "a theatre", "a ship", "a school"],
      },
      { prompt: "Which town are the Kamares in?", why: "The Kamares are a landmark of Larnaca.", options: ["Larnaca", "Paphos", "Kyrenia", "Famagusta"] },
      { prompt: "When were they built?", why: "They were built in the 18th century, in the years of the Ottoman Empire.", options: ["in the 18th century", "yesterday", "in 2004", "before the dinosaurs"] },
      {
        prompt: "Why does the channel stand on tall arches?",
        why: "Water flows from high to low. The arches keep the channel at the right height.",
        options: ["so the water flows towards the town", "so ships can pass underneath", "to hold up the sun", "only for decoration"],
      },
      {
        prompt: "Where did it bring water from?",
        why: "The water came from a river outside the town, over the arches.",
        options: ["from a river outside the town", "from the sea", "from a well inside the house", "from the snow on Olympus"],
      },
    ],
  },
  "e-zeno": {
    title: "Zeno of Kition",
    skill: "The philosopher from Kition",
    lesson: "Zeno was born in ancient Kition in the 4th century BC. He went to Athens and taught in a stoa, a covered walkway with columns, called the Painted Stoa. From the stoa his students were named Stoics. He taught that we should stay calm and do what is right, whatever happens.",
    questions: [
      { prompt: "Where was Zeno born?", why: "That is why we call him Zeno of Kition: he came from Kition.", options: ["in Kition", "in Rome", "in Egypt", "in Sparta"] },
      { prompt: "Zeno was…", why: "A philosopher is someone who thinks and teaches about how to live.", options: ["a philosopher", "a king", "a sailor", "an athlete"] },
      { prompt: "Where did he teach?", why: "He taught in the Painted Stoa in Athens.", options: ["in a stoa in Athens", "on a ship", "in a castle in Kyrenia", "in the theatre of Kourion"] },
      { prompt: "Why are his students called Stoics?", why: "Stoa, Stoics: the name came from the place of the lessons.", options: ["from the stoa where he taught", "from the name of a mountain", "from a sea", "from an animal"] },
      {
        prompt: "What did Zeno teach?",
        why: "Calm and doing right were at the heart of his teaching.",
        options: ["to stay calm and do what is right", "to get angry easily", "not to think", "to run in the Olympics"],
      },
    ],
  },
  "st-museum": {
    title: "At the Cyprus Museum",
    skill: "Finds, display cases, labels",
    lesson: "The Cyprus Museum in Nicosia is the oldest and largest archaeological museum in Cyprus. It keeps finds from all over the island: pots, figurines, jewellery, tools. They go into glass display cases so they are not damaged. The label says what the find is, where it came from and how old it is.",
    questions: [
      { prompt: "Which city is the Cyprus Museum in?", why: "The Cyprus Museum is in Nicosia, the capital.", options: ["Nicosia", "Limassol", "Paphos", "Athens"] },
      { prompt: "Why do finds go into glass display cases?", why: "The glass protects them and still lets us see them.", options: ["so they are not damaged", "so they cannot be seen", "to warm them up", "to sell them"] },
      {
        prompt: "Which two does a label usually tell you?",
        why: "The label is about the find itself: what it is, where it came from, how old it is.",
        options: ["where the find was found", "how old it is", "the weather tomorrow", "the guard’s name"],
      },
      {
        prompt: "A find in a museum is…",
        why: "Finds come from excavations and tell us how people lived long ago.",
        options: ["an object found by archaeologists", "a new toy", "a plant", "a room"],
      },
      {
        prompt: "Why do finds go to a museum?",
        why: "In the museum the find is safe and open to everyone.",
        options: ["to keep them safe and let everyone see them", "to hide them", "to throw them away", "to break them"],
      },
    ],
  },
};
