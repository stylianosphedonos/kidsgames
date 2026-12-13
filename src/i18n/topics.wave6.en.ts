import type { TopicCopy } from "./topics.en";

const saltLake =
  "Yesterday morning the class of year 3 went to the salt lake of Larnaca. There they saw flamingos.";

const basketTalk =
  "— Where did you leave the basket? asked grandmother.\n— Under the lemon tree, said Petros.";

const coinPoster =
  "An ancient coin shows a ship. On a new poster the same ship also has a red flag. No flag can be seen on the coin.";

export const wave6EnTopics: Record<string, TopicCopy> = {
  "a-names": {
    title: "Names",
    skill: "A person's name and a place name",
    lesson: "A person's name and a place name start with a capital letter. Ελένη, Νίκος, Λεμεσός and Κύπρος are written that way. μήλο (apple) and καρέκλα (chair) are not names, so they do not take a capital in the middle of a sentence.",
    questions: [
      { prompt: "Build the sentence.", why: "Η Ελένη μένει στη Λεμεσό. The name and the city have a capital." },
      { prompt: "Which spelling is right?", why: "Λεμεσός is the name of a city. The Λ is a capital." },
      { prompt: "Which two words are names?", why: "Ελένη and Νίκος are people's names. καρέκλα and μήλο are things." },
      { prompt: "In the sentence «Η Ελένη τρώει μήλο», which word is a name?", why: "Ελένη is the child's name. μήλο is a thing." },
      { prompt: "The word «Κύπρος» starts with a capital because it is…", why: "Κύπρος is the name of the island.", options: ["the name of a place", "a colour", "a number", "a day of the week"] },
    ],
  },
  "b-feel": {
    title: "Feelings",
    skill: "Joy, sadness, anger, fear",
    lesson: "Feelings say how someone feels. Happy when they smile and like something. Sad when they cry or have lost something. Angry when something seems unfair. Frightened when something scares them. They are not things, like a chair.",
    questions: [
      {
        prompt: "Match the face with the feeling.",
        why: "A smile, tears, a frown and wide eyes each show a different feeling.",
        pairs: [
          ["😊", "happy"],
          ["😢", "sad"],
          ["😠", "angry"],
          ["😨", "frightened"],
        ],
      },
      { prompt: "The child lost a toy and has tears. The child feels…", why: "Tears and a loss fit sadness.", options: ["happy", "sad", "only hungry", "nothing, ever"] },
      { prompt: "Grandmother gave him the basket and he smiled. He feels…", why: "A smile after a gift shows happiness.", options: ["angry", "frightened", "happy", "lost"] },
      { prompt: "The dog barked loudly and the child hid behind mum. The child is…", why: "The child hides because of a fright. That is fear.", options: ["frightened", "happy", "hungry", "an animal"] },
      { prompt: "Which two words are feelings?", why: "Joy and anger are feelings. A chair and an apple are things.", options: ["happy", "angry", "chair", "apple"] },
    ],
  },
  "c-news": {
    title: "The news",
    skill: "Who, where and when",
    lesson: "A news item says what happened, and it usually answers three questions: who, where and when. “Yesterday morning” is the when. “At the salt lake of Larnaca” is the where. “The year 3 class” is the who. “Flamingos are the most beautiful” is not news. It is an opinion.",
    questions: [
      { prompt: "When was the visit?", why: "The first phrase says: yesterday morning.", options: ["yesterday morning", "next summer", "a thousand years ago", "it gives neither a day nor a time"], passage: saltLake },
      { prompt: "Where did the class go?", why: "The text says the salt lake of Larnaca.", options: ["to the salt lake of Larnaca", "to Kyrenia Castle", "to a classroom in Athens", "to the top of Mount Olympus"], passage: saltLake },
      { prompt: "Who went?", why: "The year 3 class is the one that went and saw them.", options: ["the year 3 class", "only one flamingo", "the headteacher of another school", "nobody"], passage: saltLake },
      {
        prompt: "Which sentence is an opinion and not news?",
        why: "“Most beautiful” is an opinion. The other sentences say who, where or when.",
        options: ["Flamingos are the most beautiful birds in the world.", "The class went to the salt lake.", "The visit was yesterday morning.", "The salt lake is in Larnaca."],
      },
      { prompt: "A news item usually tells us…", why: "Without a person, a place and a time the news is unfinished.", options: ["who, where and when", "only which colour we like", "the times table", "a greeting"] },
    ],
  },
  "d-said": {
    title: "Dialogue",
    skill: "The dash shows who is speaking",
    lesson: "In dialogue a dash at the start of the line shows that a person is speaking. When the dash changes, the person changes too. “asked grandmother” and “said Petros” tell us who said the words. Two dashes, two people.",
    questions: [
      { prompt: "Who asks about the basket?", why: "After the question it says: asked grandmother.", options: ["grandmother", "Petros", "the lemon tree", "the basket"], passage: basketTalk },
      { prompt: "Who answers?", why: "The second dash is Petros. “Said Petros” tells us.", options: ["grandmother", "Petros", "a bird", "nobody"], passage: basketTalk },
      { prompt: "How many dashes does the dialogue have?", why: "Each dash is one person taking a turn.", options: ["1", "2", "4", "none"], passage: basketTalk },
      { prompt: "A dash at the start of the line shows…", why: "A new dash, a new speaker.", options: ["that a person starts speaking", "that the story is over", "that the word is a number", "that we must add"] },
      { prompt: "Where is the basket, according to Petros?", why: "Petros says it plainly: under the lemon tree.", options: ["under the lemon tree", "in the sea", "at a school in Nicosia", "on the stove"], passage: basketTalk },
    ],
  },
  "e-report": {
    title: "Reported speech",
    skill: "Said that, without quotation marks",
    lesson: "When we tell someone's words in our own sentence, without quotation marks, we use reported speech. “Grandmother said that the bread is ready.” The word “that” joins her words to the sentence. In direct speech the same words go in quotation marks: She said: “The bread is ready.”",
    questions: [
      { prompt: "“Grandmother said that the bread is ready.” What did grandmother say?", why: "“That” gives us her words: the bread is ready.", options: ["that the bread is ready", "that the bread was lost", "that there is no grandmother", "the map of Cyprus"] },
      { prompt: "Which sentence is reported speech?", why: "“That”, without quotation marks, makes reported speech. Quotation marks are direct speech.", options: ["She said that it is raining.", "She said: “It is raining.”", "It is raining.", "“Raining” is only a verb."] },
      { prompt: "“Petros said that he is hungry.” Who is hungry?", why: "“That he is hungry” points back to Petros, who is the subject of “said”.", options: ["Petros", "the word that", "the bread", "nobody"] },
      { prompt: "Reported speech needs quotation marks.", why: "Quotation marks are for direct speech. Reported speech is joined with “that”.", options: ["True", "False"] },
      {
        prompt: "Match the kind with the sentence.",
        why: "The same news, another way of telling it. “That” takes away the quotation marks.",
        pairs: [
          ["reported speech", "She said that the bus was late."],
          ["direct speech", "She said: “The bus was late.”"],
        ],
      },
    ],
  },
  "st-argue": {
    title: "An argument",
    skill: "A position and a reason",
    lesson: "An argument has a position and a reason. The position says what we propose: let's plant a carob tree in the yard. The reason says why: it gives shade in summer. A slogan with no why is not an argument yet. The reason has to support the position, not talk about something else.",
    questions: [
      {
        prompt: "Put the position first and the reason after it.",
        why: "First what we are asking for. Then why we are asking for it.",
        parts: ["Let's plant a carob tree in the yard.", "The carob tree gives shade in summer."],
      },
      {
        prompt: "Which sentence is the position?",
        why: "The position is what is being proposed. The other sentences are a reason or plain information.",
        options: ["The school should plant a carob tree in the yard.", "The carob tree gives shade in summer.", "Yesterday it was sunny.", "The yard has soil."],
      },
      {
        prompt: "Which sentence is a reason for the carob tree?",
        why: "A reason answers why. Shade is a why. The command on its own is a position with no reason.",
        options: ["It gives shade in summer.", "Plant it.", "The school has a door.", "Tomorrow is Tuesday."],
      },
      {
        prompt: "“Plant trees!” with no other reason is…",
        why: "The why is missing. Without a reason the position stays a slogan.",
        options: ["a slogan, not a full argument", "always enough, because a command counts as proof", "a news item with a place and a time", "a map"],
      },
      {
        prompt: "A reason supports the position when…",
        why: "Shade explains why a carob tree in the yard makes sense. An unrelated reason does not support it.",
        options: ["it explains why the position is worth it", "it talks about another topic", "it is always a number", "it copies the position in the same words and adds nothing"],
      },
    ],
  },
  "a-zero": {
    title: "Zero",
    skill: "Nothing left, or nothing taken away",
    lesson: "0 means nothing. If you have 4 apples and give them all away, 0 are left. If you add 0, the number does not change: 0 + 5 = 5. If you take away 0, it still does not change: 8 − 0 = 8. 0 is smaller than 1.",
    questions: [
      { prompt: "4 − 4 = ?", why: "We took away all 4. Nothing is left." },
      { prompt: "0 + 5 = ?", why: "We added nothing to 5. It stays 5." },
      { prompt: "The basket is empty. How many lemons are in it?", why: "Empty means none. We write that as 0." },
      { prompt: "0 is smaller than 1.", why: "After 0 comes 1. So 0 is smaller.", options: ["True", "False"] },
      { prompt: "8 − 0 = ?", why: "We took nothing away from 8. It stays 8." },
    ],
  },
  "b-tens": {
    title: "Tens together",
    skill: "20, 30, 40, with no ones",
    lesson: "20 is 2 tens. 30 is 3. When we add only tens, we add the tens and put 0 on the end. 2 tens and 3 tens make 5 tens, which is 50. Subtraction works the same way: 70 − 20 = 50.",
    questions: [
      { prompt: "20 + 30 = ?", why: "2 tens + 3 tens = 5 tens. 50." },
      { prompt: "40 + 40 = ?", why: "4 tens and another 4 make 8 tens: 80." },
      { prompt: "70 − 20 = ?", why: "7 tens minus 2 tens make 5 tens: 50." },
      { prompt: "50 + 30 = ?", why: "5 + 3 = 8 tens. 80." },
      { prompt: "3 tens and 2 tens make…", why: "5 tens is 50, not 5 and not 32." },
    ],
  },
  "c-around": {
    title: "All the way round",
    skill: "Add every side",
    lesson: "The perimeter is the path around a shape. We add every side. A triangle with sides of 4, 5 and 6 cm has a perimeter of 15. A square with a side of 6 has four sides: 6 + 6 + 6 + 6 = 24.",
    questions: [
      { prompt: "A triangle has sides of 4, 5 and 6 cm. What is the perimeter in cm?", why: "4 + 5 + 6 = 15." },
      { prompt: "A rectangle is 8 cm long and 3 cm wide. What is the perimeter in cm?", why: "8 + 3 + 8 + 3 = 22. Opposite sides are equal." },
      { prompt: "A square has a side of 6 cm. The perimeter is…", why: "Four equal sides: 6 × 4 = 24." },
      { prompt: "A shape has 5 sides, and each one is 3 cm. What is the perimeter in cm?", why: "5 × 3 = 15." },
      { prompt: "The perimeter measures…", why: "We walk all the sides and add them.", options: ["the way round the outside", "only one side", "how many kilograms the shape weighs", "the corners times ten"] },
    ],
  },
  "d-times89": {
    title: "The 8 and 9 times tables",
    skill: "Eights and nines",
    lesson: "8 × 3 = 24. 8 × 7 = 56. 9 × 4 = 36. 9 × 6 = 54. 8 × 9 is eight nines or nine eights: both make 72.",
    questions: [
      { prompt: "8 × 7 = ?", why: "Seven eights: 8 + 8 + 8 + 8 + 8 + 8 + 8 = 56." },
      { prompt: "9 × 4 = ?", why: "Four nines: 18 + 18 = 36." },
      { prompt: "8 × 3 = ?", why: "Three eights: 8 + 8 + 8 = 24." },
      { prompt: "9 × 6 = ?", why: "Six nines make 54." },
      { prompt: "8 × 9 = ?", why: "Eight nines make 72." },
    ],
  },
  "e-triarea": {
    title: "Area of a triangle",
    skill: "Base times height, divided by two",
    lesson: "The area of a triangle is base × height ÷ 2. The height falls straight down to the base. It is not always the slanted side. Base 10 and height 4: 10 × 4 = 40, and half of that is 20. If we stop at 40, we have measured a rectangle, not the triangle.",
    questions: [
      { prompt: "Base 10 cm and height 4. What is the area in square cm?", why: "10 × 4 = 40. Half of that is 20." },
      { prompt: "Base 6 and height 4. The area is…", why: "6 × 4 = 24. 24 ÷ 2 = 12." },
      { prompt: "Base 8 and height 5. The area is…", why: "8 × 5 = 40. 40 ÷ 2 = 20." },
      { prompt: "For the area of a triangle, base times height…", why: "The product is the rectangle. The triangle is half of it.", options: ["and then divided by 2", "is already the answer, with no other step", "times 2 once more", "gives us the perimeter"] },
      { prompt: "Base 12 and height 3. What is the area?", why: "12 × 3 = 36. 36 ÷ 2 = 18." },
    ],
  },
  "st-join": {
    title: "Two rectangles",
    skill: "Add areas, or take away the piece",
    lesson: "When two rectangles do not lie on top of each other, we add their areas. 6 × 4 = 24 and 2 × 3 = 6, together 30. When a corner is missing from a rectangle, we subtract the piece that went. If we add two areas that cover the same spot, we count the shared piece twice.",
    questions: [
      { prompt: "Two rectangles do not lie on top of each other: 6 by 4 and 2 by 3. What is the total area?", why: "6 × 4 = 24 and 2 × 3 = 6. 24 + 6 = 30." },
      { prompt: "A rectangle is 10 by 5. A 4 by 2 rectangle is missing from one corner. What area is left?", why: "10 × 5 = 50. 4 × 2 = 8. 50 − 8 = 42." },
      { prompt: "When a piece is missing from the corner…", why: "The piece that went is no longer inside the shape.", options: ["we subtract its area", "we add it a second time", "the area stays the same", "we only measure the perimeter"] },
      { prompt: "5 by 2 and 5 by 3, with neither one on top of the other. The total is…", why: "5 × 2 = 10 and 5 × 3 = 15. 10 + 15 = 25." },
      { prompt: "If two shapes cover the same spot and we add both areas…", why: "The shared part went into the first area and into the second.", options: ["we count the shared piece twice", "the shared piece disappears", "we always find the perimeter", "the answer is 0"] },
    ],
  },
  "a-home": {
    title: "Careful at home",
    skill: "Hot, sharp, medicine",
    lesson: "At home some things are for grown-ups. A lit hob burns, so we do not touch it. A knife cuts. Only a grown-up gives medicine. We do not put fingers or toys into a socket.",
    questions: [
      {
        prompt: "Match the thing with the rule.",
        why: "Each one has its own danger. A grown-up handles it.",
        pairs: [
          ["a lit hob", "we do not touch it"],
          ["a knife", "a grown-up holds it"],
          ["medicine", "a grown-up gives it"],
          ["a socket", "we put nothing inside"],
        ],
      },
      { prompt: "The hob is on. What do we do?", why: "A lit hob burns.", options: ["we do not touch it", "we put a hand on it to see", "we touch it with our face", "we splash water for a game"] },
      { prompt: "Who gives the medicine?", why: "Medicine is not a sweet. A grown-up knows the amount.", options: ["a grown-up", "the child, whenever they want", "the dog", "nobody, we take it ourselves from the cupboard"] },
      { prompt: "In a socket…", why: "A socket has electricity. Only a plug goes in, and a grown-up does that.", options: ["we put neither fingers nor toys", "a pencil fits, as a test", "we pour water", "we hide a coin"] },
      { prompt: "The kitchen knife…", why: "It cuts. The handle and the job are for someone who knows.", options: ["is used by a grown-up", "is a toy", "we hold it by the blade", "we leave it on the edge of the sofa"] },
    ],
  },
  "b-shore": {
    title: "At the beach",
    skill: "A grown-up nearby, rubbish with us",
    lesson: "At the beach we swim where a grown-up can see us, and not far out in the sea. Rubbish goes in the bin or comes back with us. We do not leave glass and plastic on the sand or throw them in the water.",
    questions: [
      { prompt: "Where do we swim?", why: "The grown-up can see us. If we need help, they are close.", options: ["where a grown-up can see us", "far away, on our own", "at night with nobody there", "under a boat that is moving"] },
      { prompt: "Rubbish at the beach…", why: "The sand and the sea are not a bin.", options: ["goes in the bin or comes back with us", "we bury it in the sand", "we leave it by the towel", "we throw it in the sea"] },
      { prompt: "A broken piece of glass on the sand…", why: "Glass cuts the foot of whoever steps on it. We do not leave it.", options: ["a grown-up picks it up and it leaves the beach", "we cover it with sand and leave", "is a toy", "we throw it further into the water"] },
      { prompt: "Which two fit a careful day at the beach?", why: "Close to a grown-up, and the rubbish not on the sand.", options: ["we swim near a grown-up", "the rubbish comes back with us", "we go far out on our own", "we leave the plastic in the waves"] },
      { prompt: "Why do we not go far out in the sea on our own?", why: "Near the shore we can stand. Further out, help takes longer.", options: ["because the water gets deep and a grown-up cannot reach us easily", "because the water is always only up to our knees", "because that is how we find rubbish", "it never matters"] },
    ],
  },
  "c-soil": {
    title: "Soil",
    skill: "Roots, water and small pieces",
    lesson: "Soil is not one rock. It is small pieces of rock together with leaves that have rotted. Roots hold on there and take up water. An earthworm mixes the soil as it opens tunnels. Plastic is not food for the soil. We do not bury it in the garden.",
    questions: [
      { prompt: "Soil is…", why: "If you rub it in your fingers, you feel grains. There are bits of plants in it too.", options: ["small pieces of rock and old leaves", "one whole rock", "always plastic", "only water"] },
      { prompt: "A plant's roots…", why: "The soil supports them and holds the water they drink.", options: ["hold on in the soil and take up water", "stay in the air and need nothing", "are wires", "leave every night"] },
      { prompt: "A garden earthworm…", why: "The tunnels let air and water through. The soil does not stay packed like a brick.", options: ["mixes the soil with its tunnels", "eats the stones of the house", "is a bird", "dries the soil out forever"] },
      { prompt: "A plastic bottle in the garden…", why: "Plastic stays plastic. We do not bury it as if it were a leaf.", options: ["is not food for the soil", "becomes soil in one day", "waters the roots", "is an earthworm"] },
      { prompt: "After the rain, soil…", why: "Water goes in between the grains. The plant takes it from there.", options: ["holds water for the roots", "disappears", "turns into glass", "never gets wet"] },
    ],
  },
  "d-lever": {
    title: "A lever",
    skill: "A point that stays, and a bar",
    lesson: "A lever is a bar that turns around a point, the pivot. On a seesaw the pivot is in the middle. The further from the middle you sit, the more easily you can lift someone heavier on the other side. A seesaw, a wheelbarrow and a bottle opener are levers. A ball is not.",
    questions: [
      { prompt: "On a seesaw, the point in the middle is called…", why: "The board turns there. That point does not travel with you.", options: ["the pivot", "a root", "a cloud", "a denominator"] },
      { prompt: "To lift a heavier person more easily on a seesaw…", why: "The long side helps you. Close to the middle your push counts for less.", options: ["you sit further from the middle", "you sit right against the middle", "you get off the board", "you hold a ball"] },
      { prompt: "Which two are levers?", why: "Both have a bar that turns around a point. A ball and a cushion do not.", options: ["a seesaw", "a bottle opener", "a ball", "a cushion"] },
      { prompt: "A garden wheelbarrow is a lever.", why: "The wheel is the pivot. Your hands on the long handles lift the load.", options: ["True", "False"] },
      { prompt: "The pivot is…", why: "Without that point the bar is not a lever.", options: ["the point the bar turns around", "the load we lift", "the soil under our feet", "always only one end"] },
    ],
  },
  "e-grip": {
    title: "Friction",
    skill: "A rough sole, a smooth surface",
    lesson: "Friction makes sliding harder. A rough sole grips the ground, which is why we can walk. On ice and on a wet smooth tile the friction is smaller and we slip more easily. Bicycle brakes rub the wheel and slow it down. With no friction at all a foot would not find a hold.",
    questions: [
      { prompt: "Why does a rough sole help us walk?", why: "The ridges on the sole make slipping harder.", options: ["because it grips the ground", "because it is always smooth", "because it gives off water", "because it weighs nothing"] },
      { prompt: "Where do we slip more easily?", why: "Ice is smooth. The friction there is small.", options: ["on smooth ice", "on dry rough ground", "on a thick woven rug", "on sand that gives a little"] },
      { prompt: "Bicycle brakes slow the wheel because…", why: "Friction between the brake and the wheel takes away speed.", options: ["they rub against it", "they make it smooth forever", "they let the air out of the tyre every time", "they cut the chain"] },
      { prompt: "With no friction at all between the shoe and the ground…", why: "A step depends on a little friction. Otherwise the foot slides back.", options: ["the foot slips and walking gets hard", "we walk better", "the ground turns into soil", "the brakes get stronger"] },
      { prompt: "Friction…", why: "Wherever two surfaces rub, sliding gets harder.", options: ["makes sliding harder", "exists only in liquids", "cancels gravity", "makes soil"] },
    ],
  },
  "st-germs": {
    title: "Microbes",
    skill: "Very small, and not all harmful",
    lesson: "Microbes are living things so small that we cannot see them with our eyes alone. Not all of them are harmful. Some help to make yoghurt. Others can make us ill. Soap and water, before we eat, wash away many of the ones that collected on our hands.",
    questions: [
      { prompt: "Microbes…", why: "We need a microscope. A counter can look clean to the eye and not be.", options: ["are so small we cannot see them with our eyes alone", "are all visible, like ants", "are rocks", "are only one kind of Troodos plant"] },
      { prompt: "Making yoghurt is helped by…", why: "Those microbes change the milk and turn it into yoghurt. They are not harmful.", options: ["certain microbes", "only rocks", "bicycle brakes", "nothing living"] },
      { prompt: "Which two statements are true?", why: "There are useful ones and harmful ones. They cannot be seen with the eye alone.", options: ["Some microbes help to make yoghurt.", "Some microbes can make us ill.", "Every microbe is harmful.", "We can see all microbes without a microscope."] },
      { prompt: "Every microbe makes us ill.", why: "The ones in yoghurt are useful to us. The word “every” goes too far.", options: ["True", "False"] },
      { prompt: "Soap before eating…", why: "Hands touch door handles and soil. Soap washes them before they touch food.", options: ["washes many microbes off our hands", "feeds the microbes", "makes them visible forever", "replaces cooking"] },
    ],
  },
  "c-dress": {
    title: "Village dress",
    skill: "Vraka and sayia",
    lesson: "In the villages of Cyprus, in older times, men wore the vraka, a baggy pair of trousers. Women wore the sayia, the long outer dress of the costume. Today we do not wear the vraka at school. We see the costume at weddings, at festivals and in dance groups.",
    questions: [
      { prompt: "The vraka was…", why: "Men wore it. It is not the sayia.", options: ["the men's baggy trousers", "the women's dress", "a hat", "a plate"] },
      { prompt: "The sayia was…", why: "It belongs to the women's costume.", options: ["the women's long outer dress", "the men's trousers", "a shoe", "a storage jar"] },
      { prompt: "Where did people wear it in everyday life, in older times?", why: "It was village clothing, not a costume for the sea.", options: ["in the villages", "only in the sea", "only in a workshop in Athens", "never in Cyprus"] },
      { prompt: "Today we see the costume…", why: "It left everyday life. It stayed in celebrations and in dance.", options: ["at weddings, festivals and in dance groups", "every day in every classroom, as a school uniform", "only in paintings, and nowhere else", "in no place"] },
      { prompt: "Most pupils at school today…", why: "The vraka belongs to an older everyday life. A school day now has other clothes.", options: ["do not wear the vraka", "wear the sayia as a uniform", "wear a 19th-century costume every morning", "wear no clothes at all"] },
    ],
  },
  "d-jar": {
    title: "The storage jar",
    skill: "A large clay pot for keeping things",
    lesson: "A pithari is a large pot of clay baked in the fire. In old houses and in ancient settlements people kept wheat, oil or water in it. It stayed in the storeroom. A ship's amphora was clay too, but it travelled: it carried goods on the sea. The pithari stayed where it was.",
    questions: [
      { prompt: "What is a pithari made of?", why: "Clay hardens in the kiln and holds liquids and grain.", options: ["clay baked in the fire", "glass", "cloth", "paper"] },
      { prompt: "What did people keep in it?", why: "It was the store of the house, for food and water.", options: ["wheat, oil or water", "the class books", "school maps", "only flowers for one hour"] },
      { prompt: "Where did it usually stand?", why: "Its size is for staying put. People did not carry it on every journey.", options: ["in the storeroom or the yard of the house", "tied to the bow, so it could travel", "inside a drawer", "on a desk"] },
      { prompt: "How is it different from a ship's amphora?", why: "Both are clay. A storeroom is one thing, a ship's cargo is another.", options: ["the pithari stayed for storage, the amphora travelled with a cargo", "they do not differ at all, not even in travelling", "the pithari is made of paper", "an amphora is never clay"] },
      { prompt: "Today we can see a pithari…", why: "Many stayed in yards. Others are kept as finds.", options: ["in old houses and in museums", "only inside a cloud", "nowhere in Cyprus", "as a school notebook"] },
    ],
  },
  "e-mosaic": {
    title: "Mosaics",
    skill: "Small stones, a picture on the floor",
    lesson: "A mosaic is a picture made of small coloured stones, fixed one beside the other. In Paphos, mosaic floors of Roman houses survive. A fresco is something else: paint on the plaster of a wall, not little stones. We do not pick up a stone that has come loose. It belongs to the picture.",
    questions: [
      { prompt: "A mosaic is made of…", why: "Each little stone is one bit of the colour. Together they make the picture.", options: ["small coloured stones", "one big slab with no picture", "water", "cloth"] },
      { prompt: "In Paphos the famous mosaics are…", why: "They survive in Roman houses, as in Kato Paphos, and we walk on a path beside them.", options: ["floors of Roman houses", "the cloths of Karagiozis", "the Kamares of Larnaca", "school maps"] },
      { prompt: "A fresco is different because it is…", why: "Mosaic: stones. Fresco: a painting on the wall.", options: ["paint on the plaster of a wall", "also stones on the floor", "a storage jar", "a coin"] },
      { prompt: "A stone that has come loose from the floor…", why: "The picture loses a piece of itself. Only conservators touch it.", options: ["stays where it is", "goes in a pocket as a souvenir", "gets painted another colour", "is replaced with glass by the visitor"] },
      {
        prompt: "Why do the small stones matter to us?",
        why: "The picture tells us what people of that time put on the floors of their houses.",
        options: ["because together they keep a picture from the Roman period", "because each one is a modern toy", "because they replace the times table", "because they are all new"],
      },
    ],
  },
  "st-tell": {
    title: "Two accounts",
    skill: "What the object shows, and what was added later",
    lesson: "Two accounts of the same thing may not say the same. The coin shows a ship. The new poster adds a red flag that is not on the coin. From the coin we can say that a ship was pictured. We cannot say that the coin had the flag. We keep what was added later apart from what shows on the object itself.",
    questions: [
      { prompt: "What can we say from the coin?", why: "The ship is there in the metal. The flag is not.", options: ["that a ship is pictured on it", "that the ship certainly had a red flag", "that the poster was made on the same day as the coin", "that the coin is a banknote from today"], passage: coinPoster },
      { prompt: "The red flag on the poster…", why: "Since it is not on the coin, the flag is an addition by the poster.", options: ["was added in a later picture", "can clearly be seen on the coin too", "proves the colour of the sails", "is part of the metal"], passage: coinPoster },
      {
        prompt: "A note written in the year of an event, and a story written 200 years later that adds a conversation nobody wrote down at the time. Which is closer to the day?",
        why: "The note is from the time. A conversation that appears centuries later has no record from then.",
        options: ["the note from that year", "the story that added the conversation", "both the same, because both are texts", "neither, because texts do not count"],
      },
      {
        prompt: "Match the source with what we can rely on.",
        why: "We rely on what shows on the object. We keep the addition separate.",
        pairs: [
          ["the coin", "the ship that shows on it"],
          ["the new poster", "it may have added details"],
        ],
      },
      {
        prompt: "Why do we compare two accounts?",
        why: "The difference shows us the addition. We do not drop the older evidence because the new picture is fuller.",
        options: ["to see what the older evidence shows and what was added later", "to pick whichever we like more", "because the newer one is always more correct", "because objects show nothing"],
      },
    ],
  },
};
