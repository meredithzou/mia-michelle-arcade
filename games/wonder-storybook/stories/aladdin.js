/* Aladdin and the Magic Lamp — Personal family storybook retelling with
   easier, vivid Grade-2 English vocabulary, 4 chapters, 12 illustrated pages,
   and 12 multiple-choice comprehension questions (3 per chapter). */
(function (root) {
  "use strict";

  root.STORYBOOK_STORIES = root.STORYBOOK_STORIES || {};

  var vocab = {
    // Chapter 1
    agrabah: {
      word: "Agrabah",
      partOfSpeech: "proper noun",
      definition: "Pronounced ah-grah-bah. The sunny desert city where Aladdin and Princess Jasmine live."
    },
    market: {
      word: "market",
      partOfSpeech: "noun",
      definition: "A busy place with many outdoor stands selling food, fruit, and cloth."
    },
    monkey: {
      word: "monkey",
      partOfSpeech: "noun",
      definition: "A playful, clever animal with a long tail that loves to climb."
    },
    hungry: {
      word: "hungry",
      partOfSpeech: "adjective",
      definition: "Wanting or needing something good to eat."
    },
    palace: {
      word: "palace",
      partOfSpeech: "noun",
      definition: "A huge, beautiful home where a royal family lives."
    },
    cloak: {
      word: "cloak",
      partOfSpeech: "noun",
      definition: "A long, loose cape worn over clothes like a big blanket."
    },
    disguise: {
      word: "disguise",
      partOfSpeech: "noun",
      definition: "Clothes you wear so other people do not know who you really are."
    },
    bored: {
      word: "bored",
      partOfSpeech: "adjective",
      definition: "Feeling tired of doing the same thing with nothing fun to do."
    },
    trouble: {
      word: "trouble",
      partOfSpeech: "noun",
      definition: "A tricky problem or a situation where something goes wrong."
    },
    clever: {
      word: "clever",
      partOfSpeech: "adjective",
      definition: "Smart and quick at thinking up good ideas."
    },
    rescue: {
      word: "rescue",
      partOfSpeech: "verb",
      definition: "To save someone from danger or a bad spot."
    },
    rooftop: {
      word: "rooftop",
      partOfSpeech: "noun",
      definition: "The flat outside top of a house or building."
    },
    secret: {
      word: "secret",
      partOfSpeech: "noun",
      definition: "Something hidden that only a few people know."
    },
    dreamed: {
      word: "dreamed",
      partOfSpeech: "verb",
      definition: "Wished and imagined something wonderful happening one day."
    },
    freedom: {
      word: "freedom",
      partOfSpeech: "noun",
      definition: "Being able to make your own choices and go where you wish."
    },
    guards: {
      word: "guards",
      partOfSpeech: "noun",
      definition: "Soldiers whose job is to watch over the palace and keep watch."
    },

    // Chapter 2
    royal: {
      word: "royal",
      partOfSpeech: "adjective",
      definition: "Belonging to a king, queen, sultan, or princess."
    },
    advisor: {
      word: "advisor",
      partOfSpeech: "noun",
      definition: "A helper who gives advice and ideas to a leader."
    },
    sneaky: {
      word: "sneaky",
      partOfSpeech: "adjective",
      definition: "Doing tricky things in secret so nobody catches you."
    },
    parrot: {
      word: "parrot",
      partOfSpeech: "noun",
      definition: "A bright, colorful bird that can copy human words."
    },
    iago: {
      word: "Iago",
      partOfSpeech: "proper noun",
      definition: "Pronounced ee-ah-go. Jafar's loud, grumpy red parrot."
    },
    staff: {
      word: "staff",
      partOfSpeech: "noun",
      definition: "A tall, fancy stick carried in one hand."
    },
    desert: {
      word: "desert",
      partOfSpeech: "noun",
      definition: "A huge, dry land covered in warm sand and dunes."
    },
    giant: {
      word: "giant",
      partOfSpeech: "adjective",
      definition: "Enormous and much, much bigger than normal."
    },
    tiger: {
      word: "tiger",
      partOfSpeech: "noun",
      definition: "A big, strong wild cat with orange fur and dark stripes."
    },
    roared: {
      word: "roared",
      partOfSpeech: "verb",
      definition: "Made a deep, booming sound like a lion or tiger."
    },
    wonders: {
      word: "wonders",
      partOfSpeech: "noun",
      definition: "Amazing, magical things that fill you with surprise."
    },
    treasure: {
      word: "treasure",
      partOfSpeech: "noun",
      definition: "A pile of gold, jewels, and special valuable things."
    },
    carpet: {
      word: "carpet",
      partOfSpeech: "noun",
      definition: "A thick, woven rug with pretty patterns."
    },
    tassels: {
      word: "tassels",
      partOfSpeech: "noun",
      definition: "Little bunches of soft golden threads hanging from the corners of a rug."
    },
    sparkled: {
      word: "sparkled",
      partOfSpeech: "verb",
      definition: "Shone with lots of tiny, bright flashes of light."
    },
    ruby: {
      word: "ruby",
      partOfSpeech: "noun",
      definition: "A shiny, bright red jewel."
    },
    shook: {
      word: "shook",
      partOfSpeech: "verb",
      definition: "Moved back and forth hard like an earthquake."
    },
    trapped: {
      word: "trapped",
      partOfSpeech: "adjective",
      definition: "Stuck inside a place with no easy way out."
    },

    // Chapter 3
    genie: {
      word: "Genie",
      partOfSpeech: "noun",
      definition: "Pronounced jee-nee. A magical, friendly spirit who lives inside a lamp and grants wishes."
    },
    cloud: {
      word: "cloud",
      partOfSpeech: "noun",
      definition: "A big, fluffy puff floating in the air."
    },
    magic: {
      word: "magic",
      partOfSpeech: "noun",
      definition: "A special power that makes amazing, impossible things happen."
    },
    cheerful: {
      word: "cheerful",
      partOfSpeech: "adjective",
      definition: "Full of big smiles, laughs, and happy energy."
    },
    giggled: {
      word: "giggled",
      partOfSpeech: "verb",
      definition: "Laughed in a light, silly, happy way."
    },
    promise: {
      word: "promise",
      partOfSpeech: "noun",
      definition: "Giving your word that you will truly do something."
    },
    escape: {
      word: "escape",
      partOfSpeech: "verb",
      definition: "To break free and get safely away from a tricky place."
    },
    parade: {
      word: "parade",
      partOfSpeech: "noun",
      definition: "A joyful street celebration with music, dancers, and colorful banners."
    },
    sultan: {
      word: "Sultan",
      partOfSpeech: "noun",
      definition: "The ruler of Agrabah and Princess Jasmine's kind father."
    },
    elephant: {
      word: "elephant",
      partOfSpeech: "noun",
      definition: "A huge, gentle gray animal with a long trunk and big ears."
    },
    balcony: {
      word: "balcony",
      partOfSpeech: "noun",
      definition: "A small outdoor porch built high up on the side of a building."
    },
    soared: {
      word: "soared",
      partOfSpeech: "verb",
      definition: "Flew smoothly and high up through the open sky."
    },
    clouds: {
      word: "clouds",
      partOfSpeech: "noun",
      definition: "Soft, fluffy white puffs drifting high in the sky."
    },
    fireflies: {
      word: "fireflies",
      partOfSpeech: "noun",
      definition: "Tiny nighttime bugs that blink with warm yellow lights."
    },
    honest: {
      word: "honest",
      partOfSpeech: "adjective",
      definition: "Telling the truth and being yourself."
    },
    brave: {
      word: "brave",
      partOfSpeech: "adjective",
      definition: "Doing what is right even when something feels scary."
    },

    // Chapter 4
    greedy: {
      word: "greedy",
      partOfSpeech: "adjective",
      definition: "Always wanting more power or things than anyone should have."
    },
    stole: {
      word: "stole",
      partOfSpeech: "verb",
      definition: "Took something that did not belong to you without asking."
    },
    shadow: {
      word: "shadow",
      partOfSpeech: "noun",
      definition: "A dark patch where light is blocked."
    },
    pillar: {
      word: "pillar",
      partOfSpeech: "noun",
      definition: "A tall, thick stone post that holds up a roof."
    },
    whispered: {
      word: "whispered",
      partOfSpeech: "verb",
      definition: "Spoke very softly so only someone right next to you could hear."
    },
    tricked: {
      word: "tricked",
      partOfSpeech: "verb",
      definition: "Fooled someone using a smart idea."
    },
    powerful: {
      word: "powerful",
      partOfSpeech: "adjective",
      definition: "Having huge strength or mighty control."
    },
    forever: {
      word: "forever",
      partOfSpeech: "adverb",
      definition: "For all time, without ever ending."
    },
    swirling: {
      word: "swirling",
      partOfSpeech: "adjective",
      definition: "Spinning around and around in fast circles."
    },
    vanished: {
      word: "vanished",
      partOfSpeech: "verb",
      definition: "Disappeared completely out of sight."
    },
    cheered: {
      word: "cheered",
      partOfSpeech: "verb",
      definition: "Shouted happily and clapped to celebrate."
    },
    cuffs: {
      word: "cuffs",
      partOfSpeech: "noun",
      definition: "Metal bands worn around the wrists."
    },
    hugging: {
      word: "hugging",
      partOfSpeech: "verb",
      definition: "Wrapping your arms tightly around someone you love."
    },
    petals: {
      word: "petals",
      partOfSpeech: "noun",
      definition: "The soft, colorful leaves that make up a flower."
    },
    courage: {
      word: "courage",
      partOfSpeech: "noun",
      definition: "Being strong and brave inside your heart."
    },
    kindness: {
      word: "kindness",
      partOfSpeech: "noun",
      definition: "Being warm, caring, and gentle to others."
    },
    bold: {
      word: "bold",
      partOfSpeech: "adjective",
      definition: "Brave and ready to try a big, daring idea."
    },
    bravely: {
      word: "bravely",
      partOfSpeech: "adverb",
      definition: "In a strong, fearless way even when something feels scary."
    },
    breath: {
      word: "breath",
      partOfSpeech: "noun",
      definition: "The air you pull into your lungs and let out."
    },
    breeze: {
      word: "breeze",
      partOfSpeech: "noun",
      definition: "A light, soft, gentle wind."
    },
    burst: {
      word: "burst",
      partOfSpeech: "verb",
      definition: "Popped or rushed out suddenly with lots of energy."
    },
    cast: {
      word: "cast",
      partOfSpeech: "verb",
      definition: "Threw or spread light or shadows across a place."
    },
    drifted: {
      word: "drifted",
      partOfSpeech: "verb",
      definition: "Floated slowly and gently through the air."
    },
    dusty: {
      word: "dusty",
      partOfSpeech: "adjective",
      definition: "Covered with a thin layer of dry dust."
    },
    enter: {
      word: "enter",
      partOfSpeech: "verb",
      definition: "To step or walk inside a place."
    },
    flick: {
      word: "flick",
      partOfSpeech: "noun",
      definition: "A quick, light snap of your finger."
    },
    floated: {
      word: "floated",
      partOfSpeech: "verb",
      definition: "Hung gently in the air without touching the ground."
    },
    grinned: {
      word: "grinned",
      partOfSpeech: "verb",
      definition: "Gave a very big, wide smile."
    },
    honesty: {
      word: "honesty",
      partOfSpeech: "noun",
      definition: "Telling the truth and keeping your word."
    },
    instead: {
      word: "instead",
      partOfSpeech: "adverb",
      definition: "In place of another choice."
    },
    stiff: {
      word: "stiff",
      partOfSpeech: "adjective",
      definition: "Hard to bend or move, like after sitting still for a long time."
    },
    strength: {
      word: "strength",
      partOfSpeech: "noun",
      definition: "Being physically strong or having great power."
    },
    tossed: {
      word: "tossed",
      partOfSpeech: "verb",
      definition: "Threw something lightly through the air."
    },
    trust: {
      word: "trust",
      partOfSpeech: "verb",
      definition: "To believe someone is good and will keep you safe."
    },
    marry: {
      word: "marry",
      partOfSpeech: "verb",
      definition: "To become husband and wife and build a life together."
    },
    law: {
      word: "law",
      partOfSpeech: "noun",
      definition: "An official rule that everyone in a kingdom must follow."
    }
  };

  root.STORYBOOK_STORIES.aladdin = {
    id: "aladdin",
    title: "Aladdin and the Magic Lamp",
    subtitle: "A magical adventure in Agrabah",
    vocab: vocab,
    chapters: [
      {
        id: "ch1",
        number: 1,
        title: "A Surprise in Agrabah",
        pages: [
          {
            id: "p1",
            heading: "Two Friends in the Market",
            image: "images/aladdin-market.jpg",
            imageAlt: "Aladdin and his little brown monkey Abu sharing bread in the sunny Agrabah market while Princess Jasmine smiles nearby in a disguise cloak",
            caption: "A sunny day in Agrabah starts with bread, kindness, and a big surprise.",
            paragraphs: [
              "In the sunny city of Agrabah, a kind young man named Aladdin lived with his little pet monkey, Abu. They loved racing through the bright market together.",
              "Even when they were hungry, Aladdin always shared his bread with kids who had none. One morning, a young woman in a simple cloak walked by. She was really Princess Jasmine in a disguise! She felt bored with palace rules and wanted to see the real city."
            ]
          },
          {
            id: "p2",
            heading: "A Rooftop Rescue",
            svgScene: "rooftop-sunset",
            caption: "Aladdin and Jasmine talk at sunset above the busy streets.",
            paragraphs: [
              "When Jasmine gave a sweet apple to a hungry child without paying, an angry shop man shouted. Uh-oh—trouble! Clever Aladdin jumped right in to rescue her with a quick trick, and Abu made a silly face.",
              "Aladdin led Jasmine up to his secret rooftop high above the streets. Looking at the big white palace together, they laughed and felt close right away. Both of them dreamed of freedom and a happy life."
            ]
          },
          {
            id: "p3",
            heading: "The Sneaky Advisor",
            svgScene: "jafar-dungeon",
            caption: "Not everyone in the palace has a kind heart.",
            paragraphs: [
              "Suddenly, palace guards ran up the steps and caught Aladdin! Who sent them? It was Jafar, the sneaky royal advisor, with his loud red parrot, Iago.",
              "Jafar held a glowing gold snake staff. He needed one kind, honest young man to enter a secret desert cave and bring back a magic lamp. \"Help me,\" Jafar said softly, \"and I will make you rich!\""
            ]
          }
        ],
        quiz: [
          {
            id: "aladdin:ch1:q1",
            question: "Why did Princess Jasmine wear a cloak in the market?",
            options: [
              "It was snowing in the desert",
              "It was a disguise so she could see the city outside the palace",
              "She was playing hide-and-seek with Abu",
              "She wanted to buy a new hat"
            ],
            correctIndex: 1,
            explanation: "Jasmine felt bored with palace rules and wore a cloak as a disguise to visit the market."
          },
          {
            id: "aladdin:ch1:q2",
            question: "How did Aladdin show kindness in the market?",
            options: [
              "He built a tall stone wall",
              "He shared his bread with hungry kids and helped Jasmine",
              "He painted all the tents blue",
              "He hid all the apples"
            ],
            correctIndex: 1,
            explanation: "Aladdin shared his bread with hungry kids and jumped in to rescue Jasmine."
          },
          {
            id: "aladdin:ch1:q3",
            question: "What does the word \"disguise\" mean?",
            options: [
              "A yummy kind of desert fruit",
              "Clothes you wear to hide who you really are",
              "A very loud thunder sound",
              "A flying purple rug"
            ],
            correctIndex: 1,
            explanation: "A disguise is clothes you wear so other people do not recognize you."
          }
        ]
      },
      {
        id: "ch2",
        number: 2,
        title: "The Cave of Wonders",
        pages: [
          {
            id: "p4",
            heading: "The Giant Sand Tiger",
            image: "images/aladdin-cave.jpg",
            imageAlt: "A giant glowing sandstone tiger head rising from the desert sand with glowing golden stairs inside its open mouth while Aladdin and Abu look up",
            caption: "A roaring voice echoes across the starry desert night.",
            paragraphs: [
              "Out in the dark desert, a giant sand tiger rose up from the ground! Its golden eyes glowed bright, and it roared, \"Only touch the lamp—touch nothing else!\"",
              "Its huge mouth opened wide into the Cave of Wonders. Aladdin took a brave breath, held Abu tight on his shoulder, and walked down the glowing stairs."
            ]
          },
          {
            id: "p5",
            heading: "A Flying Friend",
            svgScene: "cave-escape",
            caption: "Uh-oh! Abu spots a shiny red ruby!",
            paragraphs: [
              "Inside the cave, mountains of gold and treasure sparkled everywhere! Just then, a purple and gold carpet floated up and waved its cute tassels at them. It was a friendly Magic Carpet!",
              "Carpet showed Aladdin the old gold lamp at the top of a tall rock. Aladdin grabbed it—but oh no! Abu could not stop himself and grabbed a giant red ruby!"
            ]
          },
          {
            id: "p6",
            heading: "Trapped Inside!",
            svgScene: "blue-genie",
            caption: "One little rub changes everything in a flash of blue!",
            paragraphs: [
              "Boom! The cave shook and started to close! Aladdin and Abu jumped onto Magic Carpet and zoomed to the door. Jafar grabbed the lamp, pushed Aladdin back down, and laughed—but smart Abu grabbed the lamp right back before the cave shut!",
              "Trapped in the dark cave, Aladdin rubbed the dusty lamp. Poof! Out burst a huge, cheerful blue Genie in a cloud of magic stars! \"Ten thousand years will give you a stiff neck!\" Genie laughed. Aladdin and Abu giggled in surprise."
            ]
          }
        ],
        quiz: [
          {
            id: "aladdin:ch2:q1",
            question: "What rule did the Cave of Wonders roar at Aladdin?",
            options: [
              "Sing a song on the stairs",
              "Only touch the lamp and touch nothing else",
              "Bring back five red apples",
              "Close your eyes while walking"
            ],
            correctIndex: 1,
            explanation: "The tiger roared that Aladdin must only touch the lamp and nothing else."
          },
          {
            id: "aladdin:ch2:q2",
            question: "What made the cave shake and start to close?",
            options: [
              "Aladdin sneezed too loudly",
              "Abu grabbed a giant red ruby",
              "The lamp fell into water",
              "Iago flew into the cave"
            ],
            correctIndex: 1,
            explanation: "Abu could not resist grabbing a huge sparkling red ruby, which made the cave shake."
          },
          {
            id: "aladdin:ch2:q3",
            question: "What popped out when Aladdin rubbed the lamp in the dark cave?",
            options: [
              "A sleepy brown bear",
              "A flock of white birds",
              "A huge, cheerful blue Genie",
              "A box of gold coins"
            ],
            correctIndex: 2,
            explanation: "A huge, cheerful blue Genie burst out in a cloud of magic stars!"
          }
        ]
      },
      {
        id: "ch3",
        number: 3,
        title: "Three Wishes and a Magic Ride",
        pages: [
          {
            id: "p7",
            heading: "A Big Promise",
            svgScene: "prince-parade",
            caption: "Make way for Prince Ali—and a giant elephant named Abu!",
            paragraphs: [
              "Genie told Aladdin he could have three wishes—and Genie even helped them escape the cave for free! Genie quietly said his biggest dream was freedom from the lamp. \"I make a promise,\" Aladdin said warmly. \"My third wish will set you free!\"",
              "By palace law, Princess Jasmine could only marry a prince. So for his first wish, Aladdin asked to become a prince! Whoosh! Genie turned Abu into a giant elephant and led a huge, funny parade right through Agrabah to the Sultan's palace!"
            ]
          },
          {
            id: "p8",
            heading: "Flying Over the Palace",
            image: "images/aladdin-carpet.jpg",
            imageAlt: "Aladdin and Princess Jasmine flying high above the moonlit white domes of Agrabah on the purple and gold Magic Carpet among fireflies and clouds",
            caption: "High above the palace domes, the whole starry night sparkles.",
            paragraphs: [
              "At first, Jasmine did not like the noisy parade. So that night, Aladdin flew softly up to her palace balcony on Magic Carpet and held out his hand. \"Do you trust me?\" he asked.",
              "Jasmine smiled and hopped on! Together they soared high above the clouds and glowing fireflies. Looking into his kind eyes, Jasmine guessed his secret—Prince Ali was the brave young man she had fallen in love with in the market!"
            ]
          },
          {
            id: "p9",
            heading: "Jafar Steals the Lamp",
            image: "images/aladdin-jafar.jpg",
            imageAlt: "In a torch-lit palace hall, Jafar with his gold snake staff and red parrot Iago reaches for the glowing lamp while Aladdin and Abu peek from behind a marble pillar",
            caption: "Sneaky Jafar and Iago get their hands on the magic lamp!",
            paragraphs: [
              "Aladdin worried that if he was honest about being a poor young man from the market, Jasmine might not want to marry him. Before he could tell the truth, sneaky Iago flew into the room and stole the magic lamp for Jafar!",
              "In the dark palace hall, Jafar grinned and rubbed the lamp. Now Jafar had the Genie's magic! Hiding behind a tall stone pillar, brave Aladdin and Abu whispered a bold plan to stop him."
            ]
          }
        ],
        quiz: [
          {
            id: "aladdin:ch3:q1",
            question: "What promise did Aladdin make to the Genie?",
            options: [
              "To paint the lamp bright green",
              "To use his third wish to set Genie free",
              "To give Genie ten big apples",
              "To build Genie a sand castle"
            ],
            correctIndex: 1,
            explanation: "Aladdin promised to use his third and final wish to give Genie his freedom."
          },
          {
            id: "aladdin:ch3:q2",
            question: "How did Aladdin and Jasmine explore the starry night sky?",
            options: [
              "In a hot air balloon",
              "By soaring high on the Magic Carpet",
              "On top of a desert camel",
              "In a wooden sailboat"
            ],
            correctIndex: 1,
            explanation: "They soared high above the clouds and fireflies on Magic Carpet."
          },
          {
            id: "aladdin:ch3:q3",
            question: "What does the word \"soared\" mean in this chapter?",
            options: [
              "Dug deep into the sand",
              "Flew smoothly and high up in the sky",
              "Sat quietly on the floor",
              "Splashed in a cool river"
            ],
            correctIndex: 1,
            explanation: "Soared means flew smoothly and high up through the open sky."
          }
        ]
      },
      {
        id: "ch4",
        number: 4,
        title: "The Cleverest Wish of All",
        pages: [
          {
            id: "p10",
            heading: "Outsmarting Greedy Jafar",
            svgScene: "jafar-lamp-trap",
            caption: "Aladdin uses his brain instead of magic!",
            paragraphs: [
              "Greedy Jafar used two wishes to take over the palace and cast a dark shadow over Agrabah. Aladdin could not beat Jafar with strength—so he used his clever brain instead!",
              "\"You are still not as powerful as the Genie!\" Aladdin called out bravely. Angry and greedy, Jafar fell right for it! \"Genie!\" Jafar shouted. \"For my final wish, make me the most powerful genie in the world!\""
            ]
          },
          {
            id: "p11",
            heading: "Into the Tiny Black Lamp!",
            svgScene: "jafar-lamp-trap",
            caption: "Jafar forgot the biggest rule of being a genie!",
            paragraphs: [
              "Aladdin had tricked him! Being a genie meant living inside a tiny lamp forever! A swirling red wind grabbed Jafar and loud Iago and pulled them right inside a shiny black lamp.",
              "With one big happy flick, Genie tossed Jafar's lamp far, far away into the desert until it vanished. The dark clouds cleared, and warm sunlight filled the palace again!"
            ]
          },
          {
            id: "p12",
            heading: "Genie Is Free and True Love Wins!",
            svgScene: "genie-freedom",
            caption: "True love, friendship, and kindness are the best magic in the whole world.",
            paragraphs: [
              "Aladdin had one wish left. He could wish to stay a prince forever—but he chose to be honest and keep his promise. \"Genie,\" Aladdin smiled, \"I wish for your freedom!\"",
              "Poof! Genie's gold cuffs popped right off and flew into the sky! Genie cheered, hugging Aladdin and Jasmine as pink flower petals drifted in the breeze. The kind Sultan changed the old law so Jasmine could marry the young man she truly loved—and together at last, Aladdin and Jasmine knew courage, honesty, and kindness were the greatest magic of all."
            ]
          }
        ],
        quiz: [
          {
            id: "aladdin:ch4:q1",
            question: "How did Aladdin beat greedy Jafar?",
            options: [
              "He tricked Jafar into wishing to become a genie trapped in a lamp",
              "He challenged Jafar to a swimming race",
              "He hid Jafar's shoes in the market",
              "He threw apples from the balcony"
            ],
            correctIndex: 0,
            explanation: "Clever Aladdin reminded Jafar that Genie was more powerful, tricking Jafar into wishing to become a genie himself."
          },
          {
            id: "aladdin:ch4:q2",
            question: "What did Aladdin use his third and final wish for?",
            options: [
              "A mountain of shiny rubies",
              "A brand-new golden palace",
              "To set his friend Genie free",
              "A hundred loaves of bread"
            ],
            correctIndex: 2,
            explanation: "Aladdin kept his promise and used his final wish to give Genie his freedom."
          },
          {
            id: "aladdin:ch4:q3",
            question: "What does the word \"greedy\" mean?",
            options: [
              "Sharing your snacks with a friend",
              "Always wanting way more power or things than you should have",
              "Feeling sleepy after a long trip",
              "Singing loudly in a parade"
            ],
            correctIndex: 1,
            explanation: "Greedy means always wanting more power or things than anyone should have."
          }
        ]
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
