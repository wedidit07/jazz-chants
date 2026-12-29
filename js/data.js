/* Jazz Chants Book 1 · 20곡 전체 데이터
   모든 가사·문장·문법·그림은 원본 PPTX(JazzChants_Book1_Mint, 87 slides)에서 그대로 추출했습니다.
   Song 01 Ernie(p.4~7)·Chant 02 Give Me a C(p.8~11)는 v2 파일럿 원문 그대로, 나머지 18곡을 같은 구조로 확장했습니다. */
window.JAZZ_DATA = {
  siteTitle: "Jazz Chants · Book 1",
  subtitle: "Book 1 · 20곡 · Let's Sing & Learn!",
  songs: [
    {
      id: "ernie",
      badge: "SONG 01",
      title: "Ernie",
      topic: "인사 표현 · Hello / Good morning / Goodbye",
      page: "Book 1 · p.4–7",
      audio: "assets/audio/ernie.mp3",
      look: "assets/img/look-ernie.webp",
      lookAlt: "모자를 쓰고 손을 흔드는 Ernie 그림과 'Say Hello to Ernie' 점선 따라쓰기",
      lookCaption: "그림을 보며 노래 내용을 상상해요",
      singCaption: "가사를 보며 신나게 노래해요",
      words: [
        { img: "assets/img/icon-boy-wave.webp", label: "Hello!" },
        { img: "assets/img/icon-sun.webp", label: "Good morning!" },
        { img: "assets/img/icon-girl-wave.webp", label: "Goodbye!" }
      ],
      lyrics: [
        { text: "Good morning." },
        { text: "Hello." },
        { text: "Good morning." },
        { text: "Hello.", gapAfter: true },
        { text: "Where's Ernie?" },
        { text: "I don't know." },
        { text: "Where's Ernie?" },
        { text: "I don't know.", gapAfter: true },
        { text: "Good morning." },
        { text: "Hello." },
        { text: "Good morning." },
        { text: "Hello.", gapAfter: true },
        { text: "Where's Ernie?" },
        { text: "I don't know.", gapAfter: true },
        { text: "Here I am!", gapAfter: true },
        { text: "It's Ernie! Hello, Ernie." },
        { text: "It's Ernie! Hello, Ernie." },
        { text: "It's Ernie! Hello, Ernie." },
        { text: "It's Ernie! Hello, Ernie." },
        { text: "It's Ernie! Hello, Ernie." },
        { text: "It's Ernie! Hello, Ernie.", gapAfter: true },
        { text: "It's Ernie! Goodbye, Ernie." },
        { text: "Goodbye, goodbye, goodbye." }
      ],
      sentences: ["Hello!", "Good morning!", "Goodbye!"],
      sentenceAudio: [
        "assets/audio/sent_ernie_1.mp3",
        "assets/audio/sent_ernie_2.mp3",
        "assets/audio/sent_ernie_3.mp3"
      ],
      grammar: {
        title: "인사 표현",
        lines: [
          "만날 때는 Hello! / Good morning!",
          "헤어질 때는 Goodbye!",
          "아침 인사는 Good morning!"
        ]
      },
      doIt: {
        type: "ernie",
        greet: {
          title: "인사말 고르기",
          hint: "상황에 알맞은 인사를 골라 보세요.",
          options: ["Hello!", "Good morning!", "Goodbye!"],
          questions: [
            { q: "아침에 친구를 만나면?", answer: "Good morning!" },
            { q: "친구를 만나서 반가울 때?", answer: "Hello!" },
            { q: "친구와 헤어질 때?", answer: "Goodbye!" }
          ]
        },
        order: {
          title: "가사 순서 맞추기",
          hint: "노래 가사를 순서대로 눌러 보세요.",
          answer: ["Good morning.", "Where's Ernie?", "Here I am!", "It's Ernie! Goodbye, Ernie."]
        },
        trace: {
          title: "쓰기 · 무궁화꽃이 피었습니다!",
          hint: "오늘의 문장을 골라 따라 쓰고, 그림도 그려 보세요.",
          words: ["Hello", "Good morning", "Goodbye"],
          free: "자유 그리기"
        }
      }
    },
    {
      id: "give-me-a-c",
      badge: "CHANT 02",
      title: "Give Me a C",
      topic: "스펠링 · a / an",
      page: "Book 1 · p.8–11",
      audio: "assets/audio/give-me-a-c.mp3",
      look: "assets/img/look-give-me-a-c.webp",
      lookAlt: "Give Me a C 낱말 그림: 고양이 cat 보기와 강아지·곰·말·토끼·소·당나귀·염소·닭·칠면조·돼지 그림",
      lookCaption: "그림을 보며 노래 내용을 상상해요",
      singCaption: "가사를 보며 신나게 노래해요",
      words: [
        { img: "assets/img/word-cat.webp", label: "C - A - T" },
        { img: "assets/img/word-dog.webp", label: "D - O - G" },
        { img: "assets/img/word-pig.webp", label: "P - I - G" }
      ],
      lyrics: [
        { text: "Give me a C." },
        { text: "C", echo: true },
        { text: "Give me an A." },
        { text: "A", echo: true },
        { text: "Give me a T." },
        { text: "T", echo: true },
        { text: "What does it spell?" },
        { text: "CAT", echo: true },
        { text: "No kidding!" },
        { text: "I didn't know that." }
      ],
      sentences: ["Give me a B.", "Give me an A.", "What does it spell?"],
      sentenceAudio: [
        "assets/audio/sent_give_me_a_c_1.mp3",
        "assets/audio/sent_give_me_a_c_2.mp3",
        "assets/audio/sent_give_me_a_c_3.mp3"
      ],
      grammar: {
        title: "a 와 an",
        lines: [
          "B, C, T 앞에서는 a → a B",
          "A, E, I, O 처럼 소리가 '아·에·이·오'로 시작하면 an → an A"
        ]
      },
      doIt: {
        type: "giveMeAC",
        example: { word: "cat", img: "assets/img/spell-cat.webp", letters: ["c", "a", "t"] },
        spelling: {
          title: "스펠링 퀴즈",
          hint: "그림을 보고 빈칸에 알맞은 글자를 써요",
          words: [
            { id: "dog", word: "dog", img: "assets/img/spell-dog.webp" },
            { id: "pig", word: "pig", img: "assets/img/spell-pig.webp" },
            { id: "cow", word: "cow", img: "assets/img/spell-cow.webp" },
            { id: "hen", word: "hen", img: "assets/img/spell-hen.webp" },
            { id: "duck", word: "duck", img: "assets/img/spell-duck.webp" },
            { id: "fish", word: "fish", img: "assets/img/spell-fish.webp" },
            { id: "bird", word: "bird", img: "assets/img/spell-bird.webp" },
            { id: "bug", word: "bug", img: "assets/img/spell-bug.webp" },
            { id: "rabbit", word: "rabbit", img: "assets/img/spell-rabbit.webp" },
            { id: "fox", word: "fox", img: "assets/img/spell-fox.webp" },
            { id: "ant", word: "ant", img: "assets/img/spell-ant.webp" }
          ]
        },
        anQuiz: {
          title: "a / an 고르기",
          hint: "빈칸에 a와 an 중 알맞은 것을 골라 보세요.",
          items: ["B", "A", "C", "E", "T", "I", "O"]
        }
      }
    },
    {
      "id": "the-sun-is-shining",
      "kind": "SONG",
      "badge": "SONG 03",
      "title": "The Sun Is Shining",
      "topic": "날씨 · is + ~ing",
      "page": "Book 1 · p.12–15",
      "accent": "#D97706",
      "audio": "assets/audio/the-sun-is-shining.mp3",
      "look": "assets/img/look-the-sun-is-shining.webp",
      "lookAlt": "날씨 활동지: 해가 비치는 날의 해 그림과 비 오는 날의 비구름 그림, What do you do when the sun is shining? 질문",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-the-sun-is-shining-1.webp"
          ],
          "label": "The sun is shining."
        },
        {
          "imgs": [
            "assets/img/chip-the-sun-is-shining-2.webp",
            "assets/img/chip-the-sun-is-shining-3.webp"
          ],
          "label": "It's raining."
        },
        {
          "imgs": [
            "assets/img/chip-the-sun-is-shining-4.webp",
            "assets/img/chip-the-sun-is-shining-5.webp"
          ],
          "label": "It's snowing."
        }
      ],
      "lyrics": [
        {
          "text": "The sun is shining."
        },
        {
          "text": "I love the sun."
        },
        {
          "text": "Me too.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "The sun is shining."
        },
        {
          "text": "I love the sun."
        },
        {
          "text": "Me too.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "The sun is shining."
        },
        {
          "text": "I love the sun."
        },
        {
          "text": "The sun is shining today.",
          "gapAfter": true
        },
        {
          "text": "It's raining today."
        },
        {
          "text": "I love the rain."
        },
        {
          "text": "Not me.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "It's raining today."
        },
        {
          "text": "I love the rain."
        },
        {
          "text": "Not me.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "It's raining today."
        },
        {
          "text": "I love the rain."
        },
        {
          "text": "It's raining, raining today.",
          "gapAfter": true
        },
        {
          "text": "It's snowing today."
        },
        {
          "text": "I love the snow."
        },
        {
          "text": "I'm cold.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "It's snowing today."
        },
        {
          "text": "I love the snow."
        },
        {
          "text": "I'm cold.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "It's snowing today."
        },
        {
          "text": "I love the snow."
        },
        {
          "text": "It's snowing, snowing today."
        }
      ],
      "sentences": [
        "The sun is shining.",
        "It's raining today.",
        "It's snowing today."
      ],
      "sentenceAudio": [
        "assets/audio/sent_the_sun_is_shining_1.mp3",
        "assets/audio/sent_the_sun_is_shining_2.mp3",
        "assets/audio/sent_the_sun_is_shining_3.mp3"
      ],
      "grammar": {
        "title": "현재진행형",
        "lines": [
          "지금 하고 있는 일은 is + ~ing",
          "shine → shining",
          "rain → raining",
          "snow → snowing"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "weather-quiz",
            "title": "날씨 문장 고르기",
            "hint": "그림에 알맞은 문장을 골라 보세요.",
            "questions": [
              {
                "q": "해가 비치고 있어요.",
                "opts": [
                  "The sun is shining.",
                  "It's raining today.",
                  "It's snowing today."
                ],
                "answer": "The sun is shining."
              },
              {
                "q": "오늘 비가 와요.",
                "opts": [
                  "The sun is shining.",
                  "It's raining today.",
                  "It's snowing today."
                ],
                "answer": "It's raining today."
              },
              {
                "q": "오늘 눈이 와요.",
                "opts": [
                  "The sun is shining.",
                  "It's raining today.",
                  "It's snowing today."
                ],
                "answer": "It's snowing today."
              },
              {
                "q": "is + shine + ing = ?",
                "opts": [
                  "shining",
                  "shineing",
                  "shines"
                ],
                "answer": "shining"
              },
              {
                "q": "It + is + raining = ?",
                "opts": [
                  "It's raining.",
                  "It's rain.",
                  "It's rains."
                ],
                "answer": "It's raining."
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Speed Drawing! 듣고 그려요",
            "hint": "문장을 골라 듣고, 그 내용을 그려 보세요.",
            "words": [
              "The sun is shining.",
              "It's raining today.",
              "It's snowing today."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "snow-is-hot",
      "kind": "CHANT",
      "badge": "CHANT 04",
      "title": "Snow Is Hot",
      "topic": "반대말 · Hot / Cold · Is it ~?",
      "page": "Book 1 · p.16–19",
      "accent": "#0891B2",
      "audio": "assets/audio/snow-is-hot.mp3",
      "look": "assets/img/look-snow-is-hot.webp",
      "lookAlt": "Hot or cold 활동지: 눈사람, 불, 수프, 아이스크림, 따뜻한 코코아, 모닥불 그림과 Hot·Cold 표",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-snow-is-hot-1.webp",
            "assets/img/chip-snow-is-hot-2.webp"
          ],
          "label": "Snow is hot?"
        },
        {
          "imgs": [
            "assets/img/chip-snow-is-hot-3.webp"
          ],
          "label": "No, it's not!"
        },
        {
          "imgs": [
            "assets/img/chip-snow-is-hot-4.webp"
          ],
          "label": "Yes, it is!"
        }
      ],
      "lyrics": [
        {
          "text": "Snow is hot."
        },
        {
          "text": "No, it's not,",
          "echo": true
        },
        {
          "text": "No, it's not,",
          "echo": true
        },
        {
          "text": "Snow is hot."
        },
        {
          "text": "Snow is hot."
        },
        {
          "text": "No, it's not,",
          "echo": true
        },
        {
          "text": "Yes, it is."
        },
        {
          "text": "No, it's not.",
          "echo": true
        },
        {
          "text": "No, it's not.",
          "echo": true
        },
        {
          "text": "Snow's not hot.",
          "echo": true
        },
        {
          "text": "Snow's not hot.",
          "echo": true
        },
        {
          "text": "Yes, it is,"
        },
        {
          "text": "No, it's not.",
          "echo": true
        },
        {
          "text": "Snow's not hot.",
          "echo": true
        }
      ],
      "sentences": [
        "Snow is hot.",
        "No, it's not.",
        "Yes, it is."
      ],
      "sentenceAudio": [
        "assets/audio/sent_snow_is_hot_1.mp3",
        "assets/audio/sent_snow_is_hot_2.mp3",
        "assets/audio/sent_snow_is_hot_3.mp3"
      ],
      "grammar": {
        "title": "Is it ~? 에 대답할 때",
        "lines": [
          "맞으면 → Yes, it is.",
          "틀리면 → No, it's not.",
          "(it's not = it is not)"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "sort",
            "id": "hot-cold",
            "title": "Hot or Cold?",
            "hint": "Hot 인지 Cold 인지 알맞은 칸을 눌러 보세요.",
            "columns": [
              "Hot",
              "Cold"
            ],
            "items": [
              {
                "label": "Snow is",
                "answer": "Cold",
                "img": "assets/img/sort-snow-is-hot-1.webp"
              },
              {
                "label": "Soup is",
                "answer": "Hot",
                "img": "assets/img/sort-snow-is-hot-2.webp"
              },
              {
                "label": "Ice cream is",
                "answer": "Cold",
                "img": "assets/img/sort-snow-is-hot-3.webp"
              },
              {
                "label": "The sun is",
                "answer": "Hot",
                "img": "assets/img/sort-snow-is-hot-4.webp"
              },
              {
                "label": "Hot cocoa is",
                "answer": "Hot",
                "img": "assets/img/sort-snow-is-hot-5.webp"
              },
              {
                "label": "Fire is",
                "answer": "Hot",
                "img": "assets/img/sort-snow-is-hot-6.webp"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "yes-no",
            "title": "Yes, it is. / No, it's not.",
            "hint": "질문을 읽고 알맞게 대답해요.",
            "questions": [
              {
                "q": "Is snow hot?",
                "opts": [
                  "Yes, it is.",
                  "No, it's not."
                ],
                "answer": "No, it's not."
              },
              {
                "q": "Is ice cream cold?",
                "opts": [
                  "Yes, it is.",
                  "No, it's not."
                ],
                "answer": "Yes, it is."
              },
              {
                "q": "Is fire cold?",
                "opts": [
                  "Yes, it is.",
                  "No, it's not."
                ],
                "answer": "No, it's not."
              },
              {
                "q": "Is soup hot?",
                "opts": [
                  "Yes, it is.",
                  "No, it's not."
                ],
                "answer": "Yes, it is."
              }
            ]
          }
        ]
      }
    },
    {
      "id": "stop-that-noise",
      "kind": "CHANT",
      "badge": "CHANT 05",
      "title": "Stop That Noise!",
      "topic": "조용히 시키기 · Stop ~! / Please be quiet.",
      "page": "Book 1 · p.20–23",
      "accent": "#E11D48",
      "audio": "assets/audio/stop-that-noise.mp3",
      "look": "assets/img/look-stop-that-noise.webp",
      "lookAlt": "Stop That Noise! 활동지: 자동차·사람·개·비행기로 시끄러운 도시 거리 그림(WHO'S MAKING ALL THAT NOISE?)",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-stop-that-noise-1.webp",
            "assets/img/chip-stop-that-noise-2.webp"
          ],
          "label": "Noise!"
        },
        {
          "imgs": [
            "assets/img/chip-stop-that-noise-3.webp"
          ],
          "label": "Stop that noise!"
        },
        {
          "imgs": [
            "assets/img/chip-stop-that-noise-4.webp"
          ],
          "label": "Please be quiet."
        }
      ],
      "lyrics": [
        {
          "text": "Teacher: Sh! Sh! Stop that noise!"
        },
        {
          "text": "Chorus: Sh! Sh! Stop that noise!"
        },
        {
          "text": "Sh! Sh! Stop that noise!",
          "echo": true
        },
        {
          "text": "Teacher: Come on girls,"
        },
        {
          "text": "tell all the boys."
        },
        {
          "text": "Tell all the boys"
        },
        {
          "text": "to stop that noise!"
        },
        {
          "text": "Girls: Please be quiet."
        },
        {
          "text": "Stop that noise!",
          "echo": true
        },
        {
          "text": "Please be quiet.",
          "echo": true
        },
        {
          "text": "Stop that noise!",
          "echo": true
        },
        {
          "text": "Please be quiet.",
          "echo": true
        },
        {
          "text": "Stop that noise!",
          "echo": true
        },
        {
          "text": "Teacher: Come on boys,"
        },
        {
          "text": "tell all the girls."
        },
        {
          "text": "Tell all the girls"
        },
        {
          "text": "to stop that noise!"
        }
      ],
      "sentences": [
        "Stop that noise!",
        "Please be quiet."
      ],
      "sentenceAudio": [
        "assets/audio/sent_stop_that_noise_1.mp3",
        "assets/audio/sent_stop_that_noise_2.mp3"
      ],
      "grammar": {
        "title": "부탁하거나 시킬 때",
        "lines": [
          "부탁하거나 시킬 때는 동사로 시작해요.",
          "Stop ~! / Be quiet!",
          "앞에 Please를 붙이면 더 공손해요."
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "noise-quiz",
            "title": "상황에 맞는 말 고르기",
            "hint": "어떤 말을 해야 할까요?",
            "questions": [
              {
                "q": "친구들이 너무 시끄러워요. 뭐라고 할까요?",
                "opts": [
                  "Stop that noise!",
                  "Yes, it is."
                ],
                "answer": "Stop that noise!"
              },
              {
                "q": "공손하게 조용히 해 달라고 할 때?",
                "opts": [
                  "Please be quiet.",
                  "Go away!"
                ],
                "answer": "Please be quiet."
              },
              {
                "q": "noise 는 무슨 뜻?",
                "opts": [
                  "소리·소음",
                  "조용함"
                ],
                "answer": "소리·소음"
              },
              {
                "q": "Stop + ~ = ?",
                "opts": [
                  "동사로 시작해요",
                  "명사로 시작해요"
                ],
                "answer": "동사로 시작해요"
              }
            ]
          },
          {
            "kind": "order",
            "id": "order",
            "title": "가사 순서 맞추기",
            "hint": "노래 가사를 순서대로 눌러 보세요.",
            "answer": [
              "Go away!",
              "Stop bothering me!",
              "You are too.",
              "I am not."
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 그림도 그려 보세요.",
            "words": [
              "Stop that noise!",
              "Please be quiet."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "i-found-a-cow",
      "kind": "CHANT",
      "badge": "CHANT 06",
      "title": "I Found a Cow",
      "topic": "찾았다! · I found a ~ · How / Where / When",
      "page": "Book 1 · p.24–27",
      "accent": "#147A63",
      "audio": "assets/audio/i-found-a-cow.mp3",
      "look": "assets/img/look-i-found-a-cow.webp",
      "lookAlt": "I Found a Cow 활동지: 소·곰·여우·새·파리 등이 숨은 미로 그림(Find the cow.)",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-i-found-a-cow-1.webp"
          ],
          "label": "I found a ..."
        },
        {
          "imgs": [
            "assets/img/chip-i-found-a-cow-2.webp"
          ],
          "label": "a cow"
        },
        {
          "imgs": [
            "assets/img/chip-i-found-a-cow-3.webp"
          ],
          "label": "a hen"
        }
      ],
      "lyrics": [
        {
          "text": "I found a cow!"
        },
        {
          "text": "How?",
          "echo": true
        },
        {
          "text": "I found a cow!"
        },
        {
          "text": "How?",
          "echo": true
        },
        {
          "text": "I found a bear!"
        },
        {
          "text": "Where?",
          "echo": true
        },
        {
          "text": "I found a bear!"
        },
        {
          "text": "Where?",
          "echo": true
        },
        {
          "text": "I found a hen!"
        },
        {
          "text": "When?",
          "echo": true
        },
        {
          "text": "I found a hen!"
        },
        {
          "text": "When?",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I found a cow."
        },
        {
          "text": "I found a bear."
        },
        {
          "text": "I found a hen."
        },
        {
          "text": "When?",
          "echo": true
        },
        {
          "text": "I found a hen."
        },
        {
          "text": "I found a cow."
        },
        {
          "text": "I found a bear."
        },
        {
          "text": "Where?",
          "echo": true
        },
        {
          "text": "I found a bear."
        },
        {
          "text": "I found a hen."
        },
        {
          "text": "I found a cow."
        },
        {
          "text": "How?",
          "echo": true
        },
        {
          "text": "I found a bear."
        },
        {
          "text": "I found a hen."
        },
        {
          "text": "I found a cow."
        },
        {
          "text": "Wow!",
          "echo": true
        }
      ],
      "sentences": [
        "I found a cow.",
        "I found a bear.",
        "I found a hen."
      ],
      "sentenceAudio": [
        "assets/audio/sent_i_found_a_cow_1.mp3",
        "assets/audio/sent_i_found_a_cow_2.mp3",
        "assets/audio/sent_i_found_a_cow_3.mp3"
      ],
      "grammar": {
        "title": "find → found · 의문사",
        "lines": [
          "find(찾다) → found(찾았다)",
          "I found a ___. = 나는 ___을 찾았어.",
          "짝꿍 소리: cow-how, bear-where, hen-when"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "match",
            "id": "rhyme",
            "title": "Rhyming words · 짝꿍 단어 잇기",
            "hint": "소리가 같은 짝꿍 단어를 차례대로 눌러 이어요.",
            "pairs": [
              {
                "left": "cow",
                "right": "how"
              },
              {
                "left": "bear",
                "right": "where"
              },
              {
                "left": "hen",
                "right": "when"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "wh-quiz",
            "title": "How? Where? When?",
            "hint": "알맞은 의문사를 골라 보세요.",
            "questions": [
              {
                "q": "'어떻게?' 를 묻는 말은?",
                "opts": [
                  "How?",
                  "Where?",
                  "When?"
                ],
                "answer": "How?"
              },
              {
                "q": "'어디에?' 를 묻는 말은?",
                "opts": [
                  "How?",
                  "Where?",
                  "When?"
                ],
                "answer": "Where?"
              },
              {
                "q": "'언제?' 를 묻는 말은?",
                "opts": [
                  "How?",
                  "Where?",
                  "When?"
                ],
                "answer": "When?"
              },
              {
                "q": "find(찾다) 의 과거형은?",
                "opts": [
                  "found",
                  "finded",
                  "finding"
                ],
                "answer": "found"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 찾은 동물도 그려 보세요.",
            "words": [
              "I found a cow.",
              "I found a bear.",
              "I found a hen."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "the-hot-dog-song",
      "kind": "SONG",
      "badge": "SONG 07",
      "title": "The Hot Dog Song",
      "topic": "먹어 본 적 있니? · Have you ever had ~?",
      "page": "Book 1 · p.28–31",
      "accent": "#5B4BDB",
      "audio": "assets/audio/the-hot-dog-song.mp3",
      "look": "assets/img/look-the-hot-dog-song.webp",
      "lookAlt": "The Hot Dog Song 활동지: 핫도그를 먹는 아이 그림과 Have you ever had...? 질문 목록",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-the-hot-dog-song-1.webp"
          ],
          "label": "a hot dog"
        },
        {
          "imgs": [
            "assets/img/chip-the-hot-dog-song-2.webp",
            "assets/img/chip-the-hot-dog-song-3.webp"
          ],
          "label": "salt and pepper"
        },
        {
          "imgs": [
            "assets/img/chip-the-hot-dog-song-4.webp"
          ],
          "label": "Yes, I have!"
        }
      ],
      "lyrics": [
        {
          "text": "Have you ever had a hot dog with mustard and mayonnaise?"
        },
        {
          "text": "Have you ever had a hot dog with pepper and salt?"
        },
        {
          "text": "With mustard and mayonnaise"
        },
        {
          "text": "and catsup and pickles."
        },
        {
          "text": "Have you ever had a hot dog with pepper and salt?",
          "gapAfter": true
        },
        {
          "text": "With mustard and mayonnaise"
        },
        {
          "text": "and lettuce and onions"
        },
        {
          "text": "and mustard and mayonnaise"
        },
        {
          "text": "and catsup and pickles"
        },
        {
          "text": "and mustard and mayonnaise"
        },
        {
          "text": "and lettuce and onions"
        },
        {
          "text": "and mustard and mayonnaise"
        },
        {
          "text": "and pepper and salt."
        }
      ],
      "sentences": [
        "Have you ever had a hot dog?",
        "Yes, I have.",
        "No, I haven't."
      ],
      "sentenceAudio": [
        "assets/audio/sent_the_hot_dog_song_1.mp3",
        "assets/audio/sent_the_hot_dog_song_2.mp3",
        "assets/audio/sent_the_hot_dog_song_3.mp3"
      ],
      "grammar": {
        "title": "Have you ever had ~?",
        "lines": [
          "Have you ever had ~? = ~ 먹어 본 적 있어?",
          "먹어 봤으면 → Yes, I have.",
          "안 먹어 봤으면 → No, I haven't."
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "fill",
            "id": "sentence-fill",
            "title": "친구에게 물어볼 문장 완성",
            "hint": "빈칸을 누르고 알맞은 말을 골라 문장을 완성해요.",
            "bank": [
              "hot dog",
              "mustard",
              "mayonnaise",
              "pepper",
              "salt",
              "catsup",
              "pickles"
            ],
            "items": [
              {
                "before": "Have you ever had a ",
                "after": "?",
                "answer": "hot dog"
              },
              {
                "before": "Have you ever had a hot dog with ",
                "after": "?",
                "answer": "mustard"
              },
              {
                "before": "Have you ever had a hot dog with pepper and ",
                "after": "?",
                "answer": "salt"
              },
              {
                "before": "Have you ever had a hot dog with mustard and ",
                "after": "?",
                "answer": "mayonnaise"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "ever-quiz",
            "title": "Yes, I have. / No, I haven't.",
            "hint": "알맞은 대답과 표현을 골라 보세요.",
            "questions": [
              {
                "q": "먹어 봤어요! 라고 대답할 때?",
                "opts": [
                  "Yes, I have.",
                  "No, I haven't."
                ],
                "answer": "Yes, I have."
              },
              {
                "q": "먹어 본 적 없어요! 라고 대답할 때?",
                "opts": [
                  "Yes, I have.",
                  "No, I haven't."
                ],
                "answer": "No, I haven't."
              },
              {
                "q": "'~ 먹어 본 적 있어?' 를 영어로?",
                "opts": [
                  "Have you ever had ~?",
                  "What did you have ~?",
                  "Do you have ~?"
                ],
                "answer": "Have you ever had ~?"
              },
              {
                "q": "I have not = ?",
                "opts": [
                  "I haven't.",
                  "I've.",
                  "I not."
                ],
                "answer": "I haven't."
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 나만의 핫도그도 그려 보세요.",
            "words": [
              "Have you ever had a hot dog?",
              "Yes, I have.",
              "No, I haven't."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    }
  ]
};
