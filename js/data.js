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
      audio: "assets/audio/ernie.mp3?v=20261230-clean",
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
      audio: "assets/audio/give-me-a-c.mp3?v=20261230-clean",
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
      "audio": "assets/audio/the-sun-is-shining.mp3?v=20261230-clean",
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
      "audio": "assets/audio/snow-is-hot.mp3?v=20261230-clean",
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
      "audio": "assets/audio/stop-that-noise.mp3?v=20261230-clean",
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
      "audio": "assets/audio/i-found-a-cow.mp3?v=20261230-clean",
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
      "audio": "assets/audio/the-hot-dog-song.mp3?v=20261230-clean",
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
    },
    {
      "id": "im-mad-at-you",
      "kind": "CHANT",
      "badge": "CHANT 08",
      "title": "I'm Mad at You",
      "topic": "화난 마음 · I'm mad at you / him / her",
      "page": "Book 1 · p.32–35",
      "accent": "#DC2626",
      "audio": "assets/audio/im-mad-at-you.mp3?v=20261230-clean",
      "look": "assets/img/look-im-mad-at-you.webp",
      "lookAlt": "I'm Mad at You 활동지: 화난 사람들의 6칸 그림(He's mad at ... / They're mad at ...)",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-im-mad-at-you-1.webp"
          ],
          "label": "I'm mad at you!"
        },
        {
          "imgs": [
            "assets/img/chip-im-mad-at-you-2.webp"
          ],
          "label": "What did I do?"
        },
        {
          "imgs": [
            "assets/img/chip-im-mad-at-you-3.webp"
          ],
          "label": "I'm mad at him!"
        }
      ],
      "lyrics": [
        {
          "text": "I'm mad at you."
        },
        {
          "text": "What did I do?",
          "echo": true
        },
        {
          "text": "I'm mad at you."
        },
        {
          "text": "What did I do?",
          "echo": true
        },
        {
          "text": "I'm mad at you."
        },
        {
          "text": "What did I do?",
          "echo": true
        },
        {
          "text": "What's the matter?",
          "echo": true
        },
        {
          "text": "I'm mad at you.",
          "gapAfter": true
        },
        {
          "text": "I'm mad at her."
        },
        {
          "text": "What did she do?",
          "echo": true
        },
        {
          "text": "I'm mad at her."
        },
        {
          "text": "What did she do?",
          "echo": true
        },
        {
          "text": "I'm mad at her."
        },
        {
          "text": "What did she do?",
          "echo": true
        },
        {
          "text": "What's the matter?",
          "echo": true
        },
        {
          "text": "I'm mad at you.",
          "gapAfter": true
        },
        {
          "text": "I'm mad at him."
        },
        {
          "text": "What did he do?",
          "echo": true
        },
        {
          "text": "I'm mad at him."
        },
        {
          "text": "What did he do?",
          "echo": true
        },
        {
          "text": "I'm mad at him."
        },
        {
          "text": "What did he do?",
          "echo": true
        },
        {
          "text": "What's the matter?",
          "echo": true
        },
        {
          "text": "I'm mad at you."
        }
      ],
      "sentences": [
        "I'm mad at you.",
        "What did I do?",
        "I'm mad at her.",
        "What did she do?"
      ],
      "sentenceAudio": [
        "assets/audio/sent_im_mad_at_you_1.mp3",
        "assets/audio/sent_im_mad_at_you_2.mp3",
        "assets/audio/sent_im_mad_at_you_3.mp3",
        "assets/audio/sent_im_mad_at_you_4.mp3"
      ],
      "grammar": {
        "title": "누구에게 화났을까?",
        "lines": [
          "누구에게 화났는지 말해요.",
          "he → him   she → her   they → them",
          "I'm mad at him/her/them."
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "match",
            "id": "pronoun-match",
            "title": "누구에게 화났니?",
            "hint": "그림 속 사람과 알맞은 말을 차례대로 눌러 이어요.",
            "pairs": [
              {
                "left": "남자 아이 (boy)",
                "right": "him"
              },
              {
                "left": "여자 아이 (girl)",
                "right": "her"
              },
              {
                "left": "여러 명 (kids)",
                "right": "them"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "pronoun-quiz",
            "title": "her / him / them",
            "hint": "빈칸에 알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "She is a girl. → I'm mad at ___.",
                "opts": [
                  "her",
                  "him",
                  "them"
                ],
                "answer": "her"
              },
              {
                "q": "He is a boy. → I'm mad at ___.",
                "opts": [
                  "her",
                  "him",
                  "them"
                ],
                "answer": "him"
              },
              {
                "q": "They are kids. → I'm mad at ___.",
                "opts": [
                  "her",
                  "him",
                  "them"
                ],
                "answer": "them"
              },
              {
                "q": "'그녀가 뭘 했어?' 를 영어로?",
                "opts": [
                  "What did she do?",
                  "What did he do?",
                  "What did I do?"
                ],
                "answer": "What did she do?"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 표정도 그려 보세요.",
            "words": [
              "I'm mad at you.",
              "What did I do?",
              "I'm mad at her."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "im-always-right",
      "kind": "CHANT",
      "badge": "CHANT 09",
      "title": "I'm Always Right",
      "topic": "맞아! 틀려! · That's right / That's wrong",
      "page": "Book 1 · p.36–39",
      "accent": "#7C3AED",
      "audio": "assets/audio/im-always-right.mp3?v=20261230-clean",
      "look": "assets/img/look-im-always-right.webp",
      "lookAlt": "I'm Always Right 활동지: 오른쪽·왼쪽 비교 문장과 Right/Wrong 체크 표",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-im-always-right-1.webp"
          ],
          "label": "I'm always right."
        },
        {
          "imgs": [
            "assets/img/chip-im-always-right-2.webp"
          ],
          "label": "You're always wrong."
        },
        {
          "imgs": [
            "assets/img/chip-im-always-right-3.webp"
          ],
          "label": "That's right!"
        }
      ],
      "lyrics": [
        {
          "text": "I'm right. Clap, Clap"
        },
        {
          "text": "I'm always right."
        },
        {
          "text": "I'm right. Clap, Clap"
        },
        {
          "text": "I'm always right.",
          "gapAfter": true
        },
        {
          "text": "You're wrong. Clap, Clap",
          "echo": true
        },
        {
          "text": "You're always wrong.",
          "echo": true
        },
        {
          "text": "You're wrong. Clap, Clap",
          "echo": true
        },
        {
          "text": "You're always wrong.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "Sometimes I'm wrong.",
          "gapAfter": true
        },
        {
          "text": "That's right. Clap, Clap",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "Sometimes I'm wrong.",
          "gapAfter": true
        },
        {
          "text": "That's right. Clap, Clap",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "You're always wrong."
        },
        {
          "text": "I'm right. Clap, Clap",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "You're always wrong."
        },
        {
          "text": "I'm right. Clap, Clap",
          "echo": true
        }
      ],
      "sentences": [
        "I'm always right.",
        "You're always wrong.",
        "That's right!"
      ],
      "sentenceAudio": [
        "assets/audio/sent_im_always_right_1.mp3",
        "assets/audio/sent_im_always_right_2.mp3",
        "assets/audio/sent_im_always_right_3.mp3"
      ],
      "grammar": {
        "title": "right의 두 가지 뜻",
        "lines": [
          "right = ① 맞는  ② 오른쪽",
          "I'm ~ (나는) ↔ You're ~ (너는)",
          "맞으면 That's right! 틀리면 That's wrong!"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "right-wrong",
            "title": "That's right? That's wrong?",
            "hint": "맞으면 That's right! 틀리면 That's wrong! 을 골라요.",
            "questions": [
              {
                "q": "The sun is hot. → ?",
                "opts": [
                  "That's right!",
                  "That's wrong!"
                ],
                "answer": "That's right!"
              },
              {
                "q": "Snow is hot. → ?",
                "opts": [
                  "That's right!",
                  "That's wrong!"
                ],
                "answer": "That's wrong!"
              },
              {
                "q": "Ice cream is cold. → ?",
                "opts": [
                  "That's right!",
                  "That's wrong!"
                ],
                "answer": "That's right!"
              },
              {
                "q": "Fire is cold. → ?",
                "opts": [
                  "That's right!",
                  "That's wrong!"
                ],
                "answer": "That's wrong!"
              },
              {
                "q": "A bike is bigger than a pencil. → ?",
                "opts": [
                  "That's right!",
                  "That's wrong!"
                ],
                "answer": "That's right!"
              }
            ]
          },
          {
            "kind": "order",
            "id": "order",
            "title": "가사 순서 맞추기",
            "hint": "노래 가사를 순서대로 눌러 보세요.",
            "answer": [
              "I'm right. Clap, Clap",
              "I'm always right.",
              "You're wrong. Clap, Clap",
              "You're always wrong."
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 그림도 그려 보세요.",
            "words": [
              "I'm always right.",
              "You're always wrong.",
              "That's right!"
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "ive-got-a-secret",
      "kind": "SONG",
      "badge": "SONG 10",
      "title": "I've Got a Secret",
      "topic": "비밀 · I've got a secret / I won't tell",
      "page": "Book 1 · p.40–43",
      "accent": "#0F766E",
      "audio": "assets/audio/ive-got-a-secret.mp3?v=20261230-clean",
      "look": "assets/img/look-ive-got-a-secret.webp",
      "lookAlt": "I've Got a Secret 활동지: 수수께끼 알파벳 사이로 돌아다니는 생쥐와 알파벳 퍼즐 위의 고양이 그림",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-ive-got-a-secret-1.webp"
          ],
          "label": "a secret"
        },
        {
          "imgs": [
            "assets/img/chip-ive-got-a-secret-2.webp"
          ],
          "label": "Whisper it!"
        },
        {
          "imgs": [
            "assets/img/chip-ive-got-a-secret-3.webp"
          ],
          "label": "I won't tell."
        }
      ],
      "lyrics": [
        {
          "text": "I've got a secret, I won't tell."
        },
        {
          "text": "I've got a secret, I won't tell."
        },
        {
          "text": "I've got a secret, I won't tell."
        },
        {
          "text": "I won't tell anybody here."
        },
        {
          "text": "Tell me, tell me.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I won't tell."
        },
        {
          "text": "Tell me, tell me.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I won't tell."
        },
        {
          "text": "Tell me, tell me.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I won't tell."
        },
        {
          "text": "I won't tell anybody here."
        },
        {
          "text": "Say it softly.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I won't say it."
        },
        {
          "text": "Say it softly.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I won't say it."
        },
        {
          "text": "Say it softly.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I won't say it."
        },
        {
          "text": "Whisper it in my ear.",
          "echo": true
        },
        {
          "text": "Tell me, tell me.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I won't tell you."
        },
        {
          "text": "Tell him, tell him.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I won't tell him."
        },
        {
          "text": "Tell her, tell her.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I won't tell her."
        },
        {
          "text": "I won't tell anybody here."
        },
        {
          "text": "Whisper it softly. pss pss",
          "echo": true
        },
        {
          "text": "Whisper it softly. pss pss",
          "echo": true
        },
        {
          "text": "Whisper it softly. pss pss",
          "echo": true
        },
        {
          "text": "I won't tell anybody here.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "I'll whisper it to you. pss pss"
        },
        {
          "text": "I'll whisper it to you. pss pss"
        },
        {
          "text": "I'll whisper it to you. pss pss"
        },
        {
          "text": "but don't tell anybody here."
        },
        {
          "text": "I won't!",
          "echo": true
        }
      ],
      "sentences": [
        "I've got a secret.",
        "I won't tell.",
        "Tell me, tell me."
      ],
      "sentenceAudio": [
        "assets/audio/sent_ive_got_a_secret_1.mp3",
        "assets/audio/sent_ive_got_a_secret_2.mp3",
        "assets/audio/sent_ive_got_a_secret_3.mp3"
      ],
      "grammar": {
        "title": "won't = will not",
        "lines": [
          "won't = will not (안 할 거야)",
          "won't [오운트] ≠ want [원트]",
          "I've got = I have (가지고 있어)"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "count",
            "id": "count-wont",
            "title": "won't 찾기!",
            "hint": "가사에서 won't 를 모두 찾아 눌러 보세요.",
            "target": "won't",
            "lines": [
              "I've got a secret, I won't tell.",
              "I've got a secret, I won't tell.",
              "I've got a secret, I won't tell.",
              "I won't tell anybody here.",
              "Tell me, tell me.",
              "I won't tell.",
              "Tell me, tell me.",
              "I won't tell.",
              "Tell me, tell me.",
              "I won't tell.",
              "I won't tell anybody here.",
              "Say it softly.",
              "I won't say it.",
              "Say it softly.",
              "I won't say it.",
              "Say it softly.",
              "I won't say it.",
              "Whisper it in my ear.",
              "Tell me, tell me.",
              "I won't tell you.",
              "Tell him, tell him.",
              "I won't tell him.",
              "Tell her, tell her.",
              "I won't tell her.",
              "I won't tell anybody here.",
              "Whisper it softly. pss pss",
              "Whisper it softly. pss pss",
              "Whisper it softly. pss pss",
              "I won't tell anybody here.",
              "I'll whisper it to you. pss pss",
              "I'll whisper it to you. pss pss",
              "I'll whisper it to you. pss pss",
              "but don't tell anybody here.",
              "I won't!"
            ]
          },
          {
            "kind": "choice",
            "id": "wont-quiz",
            "title": "won't / want 고르기",
            "hint": "문장에 알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "I ___ tell. (비밀을 말 안 할 거야)",
                "opts": [
                  "won't",
                  "want"
                ],
                "answer": "won't"
              },
              {
                "q": "I ___ to eat a hot dog.",
                "opts": [
                  "won't",
                  "want"
                ],
                "answer": "want"
              },
              {
                "q": "won't = ?",
                "opts": [
                  "will not",
                  "want to"
                ],
                "answer": "will not"
              },
              {
                "q": "I've got a secret = ?",
                "opts": [
                  "I have a secret.",
                  "I want a secret."
                ],
                "answer": "I have a secret."
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 그림도 그려 보세요.",
            "words": [
              "I've got a secret.",
              "I won't tell.",
              "Tell me, tell me."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "go-away",
      "kind": "CHANT",
      "badge": "CHANT 11",
      "title": "Go Away!",
      "topic": "싫어! 들어와! · Go away! / Come on in!",
      "page": "Book 1 · p.44–47",
      "accent": "#EA580C",
      "audio": "assets/audio/go-away.mp3?v=20261230-clean",
      "look": "assets/img/look-go-away.webp",
      "lookAlt": "Go Away! 활동지: 단어 퍼즐이 적힌 옷을 입고 화난 얼굴을 한 남자 아이 그림",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-go-away-1.webp",
            "assets/img/chip-go-away-2.webp"
          ],
          "label": "Go away!"
        },
        {
          "imgs": [
            "assets/img/chip-go-away-3.webp",
            "assets/img/chip-go-away-4.webp"
          ],
          "label": "Come on in!"
        },
        {
          "imgs": [
            "assets/img/chip-go-away-5.webp"
          ],
          "label": "Stop bothering me!"
        }
      ],
      "lyrics": [
        {
          "text": "Go away!"
        },
        {
          "text": "What?",
          "echo": true
        },
        {
          "text": "Go away!"
        },
        {
          "text": "Stop bothering me!"
        },
        {
          "text": "I'm not bothering you.",
          "echo": true
        },
        {
          "text": "Yes, you are,"
        },
        {
          "text": "No, I'm not.",
          "echo": true
        },
        {
          "text": "Yes, you are,"
        },
        {
          "text": "No, I'm not.",
          "echo": true
        },
        {
          "text": "You are too."
        },
        {
          "text": "I am not.",
          "echo": true
        },
        {
          "text": "You are too."
        },
        {
          "text": "I am not.",
          "echo": true
        },
        {
          "text": "You do it all the time."
        },
        {
          "text": "I do not.",
          "echo": true
        },
        {
          "text": "Yes, you do."
        },
        {
          "text": "No, I don't.",
          "echo": true
        },
        {
          "text": "Yes, you do."
        },
        {
          "text": "No, I don't.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "You do too."
        },
        {
          "text": "I do not.",
          "echo": true
        },
        {
          "text": "You do too."
        },
        {
          "text": "I do not.",
          "echo": true
        },
        {
          "text": "You're just like your sister."
        },
        {
          "text": "I am not.",
          "echo": true
        },
        {
          "text": "Yes, you are,"
        },
        {
          "text": "No, I'm not.",
          "echo": true
        },
        {
          "text": "Yes, you are."
        },
        {
          "text": "No, I'm not.",
          "echo": true
        },
        {
          "text": "She does it all the time."
        },
        {
          "text": "No, she doesn't.",
          "echo": true
        },
        {
          "text": "Yes, she does."
        },
        {
          "text": "No, she doesn't.",
          "echo": true
        },
        {
          "text": "Go away!"
        },
        {
          "text": "Go away!"
        },
        {
          "text": "Stop bothering me!"
        }
      ],
      "sentences": [
        "Go away!",
        "Yes, you are.",
        "No, I'm not."
      ],
      "sentenceAudio": [
        "assets/audio/sent_go_away_1.mp3",
        "assets/audio/sent_go_away_2.mp3",
        "assets/audio/sent_go_away_3.mp3"
      ],
      "grammar": {
        "title": "Go away! / Come on in!",
        "lines": [
          "싫을 때 → Go away!",
          "반가울 때 → Come on in!",
          "You are ~ 에는 No, I'm not. 으로 대답해요."
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "go-away-quiz",
            "title": "Go away? Come on in?",
            "hint": "상황에 알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "친구가 방에 놀러 왔어요. 반가워요!",
                "opts": [
                  "Come on in!",
                  "Go away!"
                ],
                "answer": "Come on in!"
              },
              {
                "q": "동생이 자꾸 괴롭혀요. 싫어!",
                "opts": [
                  "Come on in!",
                  "Go away!"
                ],
                "answer": "Go away!"
              },
              {
                "q": "'네가 괴롭히잖아!' 라고 할 때?",
                "opts": [
                  "Yes, you are.",
                  "No, I'm not."
                ],
                "answer": "Yes, you are."
              },
              {
                "q": "'Stop bothering me!' 는 무슨 뜻?",
                "opts": [
                  "괴롭히지 마!",
                  "다시 해 봐!"
                ],
                "answer": "괴롭히지 마!"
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
            "title": "Let's Draw! 그려 보고 말해요",
            "hint": "오늘의 문장을 골라 따라 쓰고 그림도 그려 보세요.",
            "words": [
              "Go away!",
              "Come on in!",
              "Stop bothering me."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "if-you-go-ill-go",
      "kind": "SONG",
      "badge": "SONG 12",
      "title": "If You Go, I'll Go",
      "topic": "조건 · If you go, I'll go",
      "page": "Book 1 · p.48–51",
      "accent": "#0284C7",
      "audio": "assets/audio/if-you-go-ill-go.mp3?v=20261230-clean",
      "look": "assets/img/look-if-you-go-ill-go.webp",
      "lookAlt": "If You Go, I'll Go 활동지: First Street·Second Street 마을 지도(WHERE WILL TOM GO?)",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-if-you-go-ill-go-1.webp",
            "assets/img/chip-if-you-go-ill-go-2.webp"
          ],
          "label": "I'll go with you."
        },
        {
          "imgs": [
            "assets/img/chip-if-you-go-ill-go-3.webp"
          ],
          "label": "If you go, I'll go."
        },
        {
          "imgs": [
            "assets/img/chip-if-you-go-ill-go-4.webp"
          ],
          "label": "the candy store"
        }
      ],
      "lyrics": [
        {
          "text": "If you go, I'll go,"
        },
        {
          "text": "I'll go with you."
        },
        {
          "text": "If you go, I'll go,",
          "echo": true
        },
        {
          "text": "I'll go along with you.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "If you go, I'll go, I'll go too,"
        },
        {
          "text": "If you go, I'll go too,",
          "echo": true
        },
        {
          "text": "I'll go along with you.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "If she goes, I'll go, I'll go too,"
        },
        {
          "text": "If she goes, I'll go,",
          "echo": true
        },
        {
          "text": "I'll go along with her,",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "If she goes, I'll go, I'll go too,"
        },
        {
          "text": "If she goes, I'll go,",
          "echo": true
        },
        {
          "text": "I'll go along with you.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "If he goes, I'll go, I'll go too."
        },
        {
          "text": "If he goes, I'll go,",
          "echo": true
        },
        {
          "text": "I'll go along with him,",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "If he goes, I'll go, I'll go too,"
        },
        {
          "text": "If he goes, I'll go,",
          "echo": true
        },
        {
          "text": "I'll go along with you.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "If they go, we'll go, we'll go too."
        },
        {
          "text": "If they go, we'll go,",
          "echo": true
        },
        {
          "text": "We'll go along with them.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "If they go, we'll go, we'll go too."
        },
        {
          "text": "We'll go along with you.",
          "echo": true
        }
      ],
      "sentences": [
        "If you go, I'll go.",
        "If she goes, I'll go.",
        "I'll go with you."
      ],
      "sentenceAudio": [
        "assets/audio/sent_if_you_go_ill_go_1.mp3",
        "assets/audio/sent_if_you_go_ill_go_2.mp3",
        "assets/audio/sent_if_you_go_ill_go_3.mp3"
      ],
      "grammar": {
        "title": "go 와 goes",
        "lines": [
          "I, you, they → go",
          "he, she → goes (s를 붙여요!)",
          "with you / with her / with him / with them"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "go-goes",
            "title": "go 일까? goes 일까?",
            "hint": "빈칸에 알맞은 go 또는 goes를 골라 보세요.",
            "questions": [
              {
                "q": "If you ___, I'll go.",
                "opts": [
                  "go",
                  "goes"
                ],
                "answer": "go"
              },
              {
                "q": "If she ___, I'll go.",
                "opts": [
                  "go",
                  "goes"
                ],
                "answer": "goes"
              },
              {
                "q": "If he ___, I'll go.",
                "opts": [
                  "go",
                  "goes"
                ],
                "answer": "goes"
              },
              {
                "q": "If they ___, we'll go.",
                "opts": [
                  "go",
                  "goes"
                ],
                "answer": "go"
              },
              {
                "q": "I'll ___ with you.",
                "opts": [
                  "go",
                  "goes"
                ],
                "answer": "go"
              }
            ]
          },
          {
            "kind": "order",
            "id": "order",
            "title": "가사 순서 맞추기",
            "hint": "노래 가사를 순서대로 눌러 보세요.",
            "answer": [
              "If you go, I'll go,",
              "I'll go with you.",
              "If she goes, I'll go,",
              "I'll go along with her."
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 그림도 그려 보세요.",
            "words": [
              "If you go, I'll go.",
              "If she goes, I'll go.",
              "I'll go with you."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "who-is-sylvia",
      "kind": "CHANT",
      "badge": "CHANT 13",
      "title": "Who Is Sylvia?",
      "topic": "이름 · starts with / ends with",
      "page": "Book 1 · p.52–55",
      "accent": "#C026D3",
      "audio": "assets/audio/who-is-sylvia.mp3?v=20261230-clean",
      "look": "assets/img/look-who-is-sylvia.webp",
      "lookAlt": "Who Is Sylvia? 활동지: Peter·Mary·Sally·Tom 그림과 이름의 첫 글자·끝 글자 질문",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-who-is-sylvia-1.webp"
          ],
          "label": "Sylvia"
        },
        {
          "imgs": [
            "assets/img/chip-who-is-sylvia-2.webp"
          ],
          "label": "S-Y-L-V-I-A"
        },
        {
          "imgs": [
            "assets/img/chip-who-is-sylvia-3.webp"
          ],
          "label": "starts with S"
        }
      ],
      "lyrics": [
        {
          "text": "Who has a name that starts with S?"
        },
        {
          "text": "I do."
        },
        {
          "text": "She does.",
          "echo": true
        },
        {
          "text": "What's her name?"
        },
        {
          "text": "Sylvia.",
          "echo": true
        },
        {
          "text": "Who has a name that ends with A?"
        },
        {
          "text": "I do."
        },
        {
          "text": "She does.",
          "echo": true
        },
        {
          "text": "What's her name?"
        },
        {
          "text": "Sylvia.",
          "echo": true
        },
        {
          "text": "Who has a name with a V in the middle?"
        },
        {
          "text": "I do."
        },
        {
          "text": "She does.",
          "echo": true
        },
        {
          "text": "What's her name?"
        },
        {
          "text": "Sylvia.",
          "echo": true
        },
        {
          "text": "Who has a name with an L in the middle?"
        },
        {
          "text": "I do."
        },
        {
          "text": "She does.",
          "echo": true
        },
        {
          "text": "What's her name?"
        },
        {
          "text": "Sylvia.",
          "echo": true
        },
        {
          "text": "Who is Sylvia?"
        },
        {
          "text": "I am."
        },
        {
          "text": "She is.",
          "echo": true
        },
        {
          "text": "What's her name?"
        },
        {
          "text": "SYLVIA!",
          "echo": true
        }
      ],
      "sentences": [
        "Who has a name that starts with S?",
        "I do.",
        "She does."
      ],
      "sentenceAudio": [
        "assets/audio/sent_who_is_sylvia_1.mp3",
        "assets/audio/sent_who_is_sylvia_2.mp3",
        "assets/audio/sent_who_is_sylvia_3.mp3"
      ],
      "grammar": {
        "title": "starts with ~ / ends with ~",
        "lines": [
          "starts with ~ = ~로 시작해요",
          "ends with ~ = ~로 끝나요",
          "대답: 나 → I do.  그 아이(여) → She does.  (남) → He does."
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "sylvia-quiz",
            "title": "Sylvia의 이름을 알아봐요",
            "hint": "Sylvia 라는 이름에 대해 골라 보세요.",
            "questions": [
              {
                "q": "Sylvia 는 어떤 글자로 시작해요?",
                "opts": [
                  "S",
                  "A",
                  "V"
                ],
                "answer": "S"
              },
              {
                "q": "Sylvia 는 어떤 글자로 끝나요?",
                "opts": [
                  "S",
                  "A",
                  "L"
                ],
                "answer": "A"
              },
              {
                "q": "'S로 시작해' 를 영어로?",
                "opts": [
                  "starts with S",
                  "ends with S"
                ],
                "answer": "starts with S"
              },
              {
                "q": "'A로 끝나' 를 영어로?",
                "opts": [
                  "starts with A",
                  "ends with A"
                ],
                "answer": "ends with A"
              },
              {
                "q": "이름 가운데에 V가 있는 이름은?",
                "opts": [
                  "Sylvia",
                  "Sally",
                  "Peter"
                ],
                "answer": "Sylvia"
              }
            ]
          },
          {
            "kind": "order",
            "id": "order",
            "title": "가사 순서 맞추기",
            "hint": "노래 가사를 순서대로 눌러 보세요.",
            "answer": [
              "Who has a name that starts with S?",
              "I do.",
              "She does.",
              "What's her name?",
              "Sylvia."
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "내 이름을 영어로 써요",
            "hint": "문장을 골라 내 이름을 영어로 따라 써 보세요.",
            "words": [
              "My name is ____.",
              "My name starts with __.",
              "My name ends with __."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "what-color-is-the-sun",
      "kind": "CHANT",
      "badge": "CHANT 14",
      "title": "What Color Is the Sun?",
      "topic": "색깔과 느낌 · What color is ~? / How does it feel?",
      "page": "Book 1 · p.56–59",
      "accent": "#65A30D",
      "audio": "assets/audio/what-color-is-the-sun.mp3?v=20261230-clean",
      "look": "assets/img/look-what-color-is-the-sun.webp",
      "lookAlt": "What Color Is the Sun? 활동지: 구름 위의 해와 눈, 온도계 그림, 색깔 빈칸 문장",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-what-color-is-the-sun-1.webp"
          ],
          "label": "The sun is gold."
        },
        {
          "imgs": [
            "assets/img/chip-what-color-is-the-sun-2.webp"
          ],
          "label": "The snow is white."
        },
        {
          "imgs": [
            "assets/img/chip-what-color-is-the-sun-3.webp"
          ],
          "label": "How does it feel?"
        }
      ],
      "lyrics": [
        {
          "text": "What color is the sun?"
        },
        {
          "text": "The sun is gold.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "How does it feel?"
        },
        {
          "text": "Nice and warm.",
          "echo": true
        },
        {
          "text": "What color is the snow?"
        },
        {
          "text": "The snow is white,",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "How does it feel?"
        },
        {
          "text": "Nice and cold.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "The sun feels good."
        },
        {
          "text": "How does it feel?",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "The sun feels good."
        },
        {
          "text": "How does it feel?",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "The sun is warm."
        },
        {
          "text": "The sun is gold."
        },
        {
          "text": "The snow is white.",
          "echo": true
        },
        {
          "text": "The snow is cold.",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "The sun feels good."
        },
        {
          "text": "How does it feel?",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "The sun feels good."
        },
        {
          "text": "How does it feel?",
          "echo": true,
          "gapAfter": true
        },
        {
          "text": "The sun feels warm."
        },
        {
          "text": "The snow feels cold."
        },
        {
          "text": "The snow is white.",
          "echo": true
        },
        {
          "text": "The sun is gold.",
          "echo": true
        }
      ],
      "sentences": [
        "What color is the sun?",
        "The sun is gold.",
        "How does it feel?"
      ],
      "sentenceAudio": [
        "assets/audio/sent_what_color_is_the_sun_1.mp3",
        "assets/audio/sent_what_color_is_the_sun_2.mp3",
        "assets/audio/sent_what_color_is_the_sun_3.mp3"
      ],
      "grammar": {
        "title": "What color is ~?",
        "lines": [
          "What color is ~? = ~는 무슨 색이야?",
          "The ~ is (색깔). 로 대답해요.",
          "How does it feel? = 느낌이 어때?"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "color-quiz",
            "title": "색깔과 느낌 고르기",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "What color is the sun? → ?",
                "opts": [
                  "The sun is gold.",
                  "The sun is white."
                ],
                "answer": "The sun is gold."
              },
              {
                "q": "What color is the snow? → ?",
                "opts": [
                  "The snow is white.",
                  "The snow is gold."
                ],
                "answer": "The snow is white."
              },
              {
                "q": "How does the sun feel?",
                "opts": [
                  "Nice and warm.",
                  "Nice and cold."
                ],
                "answer": "Nice and warm."
              },
              {
                "q": "How does the snow feel?",
                "opts": [
                  "Nice and warm.",
                  "Nice and cold."
                ],
                "answer": "Nice and cold."
              }
            ]
          },
          {
            "kind": "fill",
            "id": "color-fill",
            "title": "Color Hunting! 색깔 찾기",
            "hint": "빈칸을 누르고 알맞은 색깔 단어를 골라 문장을 완성해요.",
            "bank": [
              "gold",
              "white",
              "red",
              "blue",
              "yellow",
              "green"
            ],
            "items": [
              {
                "before": "The sun is ",
                "after": ".",
                "answer": "gold"
              },
              {
                "before": "The snow is ",
                "after": ".",
                "answer": "white"
              },
              {
                "before": "The apple is ",
                "after": ".",
                "answer": "red"
              },
              {
                "before": "The sky is ",
                "after": ".",
                "answer": "blue"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 그림도 그려 보세요.",
            "words": [
              "What color is the sun?",
              "The sun is gold.",
              "How does it feel?"
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "downtown",
      "kind": "SONG",
      "badge": "SONG 15",
      "title": "Downtown",
      "topic": "하고 싶어 · want to / going to",
      "page": "Book 1 · p.60–63",
      "accent": "#6D28D9",
      "audio": "assets/audio/downtown.mp3?v=20261230-clean",
      "look": "assets/img/look-downtown.webp",
      "lookAlt": "Downtown 활동지: DOWNTOWN 이 적힌 자전거 그림과 단어 순서 문제",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-downtown-1.webp"
          ],
          "label": "downtown"
        },
        {
          "imgs": [
            "assets/img/chip-downtown-2.webp"
          ],
          "label": "ride my bike"
        },
        {
          "imgs": [
            "assets/img/chip-downtown-3.webp"
          ],
          "label": "the swimming pool"
        }
      ],
      "lyrics": [
        {
          "text": "I want to go downtown and fool around."
        },
        {
          "text": "I want to fool around and go downtown."
        },
        {
          "text": "I'm going to ride my bike right past the school."
        },
        {
          "text": "I'm going to jump into the swimming pool."
        },
        {
          "text": "I'm going to watch the people come and go."
        },
        {
          "text": "I'm going to say, “Hello, hello, hello!”"
        },
        {
          "text": "If you want to, you can go with me."
        },
        {
          "text": "We'll have a wonderful time."
        }
      ],
      "sentences": [
        "I want to go downtown.",
        "I'm going to ride my bike."
      ],
      "sentenceAudio": [
        "assets/audio/sent_downtown_1.mp3",
        "assets/audio/sent_downtown_2.mp3"
      ],
      "grammar": {
        "title": "want to → wanna / going to → gonna",
        "lines": [
          "want to → wanna (하고 싶어)",
          "going to → gonna (할 거야)",
          "노래에서는 줄여서 빠르게 불러요!"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "wanna-gonna",
            "title": "want to 일까? going to 일까?",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "want to = ?",
                "opts": [
                  "wanna",
                  "gonna"
                ],
                "answer": "wanna"
              },
              {
                "q": "going to = ?",
                "opts": [
                  "wanna",
                  "gonna"
                ],
                "answer": "gonna"
              },
              {
                "q": "I ___ go downtown. (가고 싶어)",
                "opts": [
                  "want to",
                  "going to"
                ],
                "answer": "want to"
              },
              {
                "q": "I'm ___ ride my bike. (탈 거야)",
                "opts": [
                  "going to",
                  "want to"
                ],
                "answer": "going to"
              }
            ]
          },
          {
            "kind": "order",
            "id": "order",
            "title": "가사 순서 맞추기",
            "hint": "노래 가사를 순서대로 눌러 보세요.",
            "answer": [
              "I want to go downtown and fool around.",
              "I'm going to ride my bike right past the school.",
              "I'm going to jump into the swimming pool.",
              "If you want to, you can go with me."
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "내가 하고 싶은 것을 써요",
            "hint": "문장을 골라 따라 쓰고 하고 싶은 일을 그려 보세요.",
            "words": [
              "I want to go downtown.",
              "I'm going to ride my bike.",
              "I'm going to jump into the swimming pool."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "wheres-mine-is-this-mine",
      "kind": "CHANT",
      "badge": "CHANT 16",
      "title": "Where's Mine? Is This Mine?",
      "topic": "누구 거야? · mine / his / hers / theirs",
      "page": "Book 1 · p.64–67",
      "accent": "#DB2777",
      "audio": "assets/audio/wheres-mine-is-this-mine.mp3?v=20261230-clean",
      "look": "assets/img/look-wheres-mine-is-this-mine.webp",
      "lookAlt": "Where's Mine? Is This Mine? 활동지: 옷장 네 개와 야구공·가방·우산·책 그림",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-wheres-mine-is-this-mine-1.webp"
          ],
          "label": "That's mine."
        },
        {
          "imgs": [
            "assets/img/chip-wheres-mine-is-this-mine-2.webp",
            "assets/img/chip-wheres-mine-is-this-mine-3.webp"
          ],
          "label": "That's his."
        },
        {
          "imgs": [
            "assets/img/chip-wheres-mine-is-this-mine-4.webp"
          ],
          "label": "That's hers."
        },
        {
          "imgs": [
            "assets/img/chip-wheres-mine-is-this-mine-5.webp"
          ],
          "label": "That's theirs."
        }
      ],
      "lyrics": [
        {
          "text": "Where's mine? Is this mine?"
        },
        {
          "text": "No, that's hers.",
          "echo": true
        },
        {
          "text": "Where's mine? Is this mine?"
        },
        {
          "text": "No, that's his.",
          "echo": true
        },
        {
          "text": "Where are mine? Are these mine?"
        },
        {
          "text": "No, those are theirs.",
          "echo": true
        },
        {
          "text": "Where are mine? Where are mine?"
        },
        {
          "text": "Yours are there,",
          "echo": true
        },
        {
          "text": "on the chair.",
          "echo": true
        },
        {
          "text": "Where?"
        },
        {
          "text": "On the chair.",
          "echo": true
        }
      ],
      "sentences": [
        "That's mine.",
        "That's his.",
        "That's hers.",
        "That's theirs."
      ],
      "sentenceAudio": [
        "assets/audio/sent_wheres_mine_is_this_mine_1.mp3",
        "assets/audio/sent_wheres_mine_is_this_mine_2.mp3",
        "assets/audio/sent_wheres_mine_is_this_mine_3.mp3",
        "assets/audio/sent_wheres_mine_is_this_mine_4.mp3"
      ],
      "grammar": {
        "title": "나의 것 · his / hers / theirs",
        "lines": [
          "나의 것 → mine",
          "그의 것 → his",
          "그녀의 것 → hers",
          "그들의 것 → theirs"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "match",
            "id": "whose-match",
            "title": "누구 거야?",
            "hint": "사람과 알맞은 말을 차례대로 눌러 이어요.",
            "pairs": [
              {
                "left": "나 (I)",
                "right": "mine"
              },
              {
                "left": "그 (he)",
                "right": "his"
              },
              {
                "left": "그녀 (she)",
                "right": "hers"
              },
              {
                "left": "그들 (they)",
                "right": "theirs"
              }
            ]
          },
          {
            "kind": "choice",
            "id": "whose-quiz",
            "title": "That's ___ .",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "She has a pink umbrella. → That's ___.",
                "opts": [
                  "hers",
                  "his",
                  "mine"
                ],
                "answer": "hers"
              },
              {
                "q": "He has a brown bag. → That's ___.",
                "opts": [
                  "hers",
                  "his",
                  "mine"
                ],
                "answer": "his"
              },
              {
                "q": "I have a baseball. → That's ___.",
                "opts": [
                  "mine",
                  "hers",
                  "theirs"
                ],
                "answer": "mine"
              },
              {
                "q": "They have books. → Those are ___.",
                "opts": [
                  "theirs",
                  "mine",
                  "his"
                ],
                "answer": "theirs"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 내 물건도 그려 보세요.",
            "words": [
              "That's mine.",
              "That's his.",
              "That's hers.",
              "That's theirs."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "when-i-was-a-baby",
      "kind": "SONG",
      "badge": "SONG 17",
      "title": "When I Was a Baby",
      "topic": "예전에 · When I was a ~ / used to ~",
      "page": "Book 1 · p.68–71",
      "accent": "#15803D",
      "audio": "assets/audio/when-i-was-a-baby.mp3?v=20261230-clean",
      "look": "assets/img/look-when-i-was-a-baby.webp",
      "lookAlt": "When I Was a Baby 활동지: 알파벳이 적힌 물고기 그림(CAT, BIRDS, FLY, BABY, SWIM, DOG, BARK ...)",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-when-i-was-a-baby-1.webp"
          ],
          "label": "cry"
        },
        {
          "imgs": [
            "assets/img/chip-when-i-was-a-baby-2.webp"
          ],
          "label": "bark"
        },
        {
          "imgs": [
            "assets/img/chip-when-i-was-a-baby-3.webp"
          ],
          "label": "purr"
        },
        {
          "imgs": [
            "assets/img/chip-when-i-was-a-baby-4.webp"
          ],
          "label": "fly"
        }
      ],
      "lyrics": [
        {
          "text": "When I was a baby, a baby, a baby,"
        },
        {
          "text": "When I was a baby, I used to cry."
        },
        {
          "text": "When I was a baby, a baby, a baby,"
        },
        {
          "text": "When I was a baby, I used to cry.",
          "gapAfter": true
        },
        {
          "text": "When I was a dog, I used to bark."
        },
        {
          "text": "When I was a kitten, I used to purr."
        },
        {
          "text": "When I was a bird, I used to fly."
        },
        {
          "text": "But when I was a baby, a baby, a baby,"
        },
        {
          "text": "When I was a baby, I used to cry.",
          "gapAfter": true
        },
        {
          "text": "When I was a fish, I used to swim."
        },
        {
          "text": "When I was a tiger, I used to bite."
        },
        {
          "text": "When I was a bluebird, I used to fly."
        },
        {
          "text": "But when I was a baby, a baby, a baby,"
        },
        {
          "text": "When I was a baby, I used to cry."
        }
      ],
      "sentences": [
        "When I was a baby,",
        "I used to cry."
      ],
      "sentenceAudio": [
        "assets/audio/sent_when_i_was_a_baby_1.mp3",
        "assets/audio/sent_when_i_was_a_baby_2.mp3"
      ],
      "grammar": {
        "title": "When I was a ~ / used to ~",
        "lines": [
          "When I was a ~ = 내가 ~였을 때",
          "used to ~ = (예전에) ~하곤 했어",
          "bark, purr, fly, cry, swim, bite"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "match",
            "id": "animal-match",
            "title": "누가 울고, 누가 짖을까?",
            "hint": "동물과 알맞은 말을 차례대로 눌러 이어요.",
            "pairs": [
              {
                "left": "baby",
                "right": "cry"
              },
              {
                "left": "dog",
                "right": "bark"
              },
              {
                "left": "kitten",
                "right": "purr"
              },
              {
                "left": "bird",
                "right": "fly"
              },
              {
                "left": "fish",
                "right": "swim"
              }
            ]
          },
          {
            "kind": "fill",
            "id": "used-to-fill",
            "title": "When I was a ___, I used to ___ .",
            "hint": "빈칸을 누르고 알맞은 말을 골라 문장을 완성해요.",
            "bank": [
              "dog",
              "kitten",
              "bird",
              "cry",
              "bark",
              "purr",
              "fly"
            ],
            "items": [
              {
                "before": "When I was a ",
                "after": ", I used to bark.",
                "answer": "dog"
              },
              {
                "before": "When I was a ",
                "after": ", I used to purr.",
                "answer": "kitten"
              },
              {
                "before": "When I was a ",
                "after": ", I used to fly.",
                "answer": "bird"
              },
              {
                "before": "When I was a baby, I used to ",
                "after": ".",
                "answer": "cry"
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 아기 때 모습도 그려 보세요.",
            "words": [
              "When I was a baby,",
              "I used to cry."
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "ive-got-a-friend-named-fia",
      "kind": "SONG",
      "badge": "SONG 19",
      "title": "I've Got a Friend Named Fia",
      "topic": "철자와 발음 · spell / pronounce",
      "page": "Book 1 · p.72–75",
      "accent": "#B45309",
      "audio": "assets/audio/ive-got-a-friend-named-fia.mp3?v=20261230-clean",
      "look": "assets/img/look-ive-got-a-friend-named-fia.webp",
      "lookAlt": "I've Got a Friend Named Fia 활동지: 기차·연·가위·신발·당근·키 등 그림과 스펠링 문제, 통 위에 앉은 고양이 그림",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-ive-got-a-friend-named-fia-1.webp"
          ],
          "label": "Fia"
        },
        {
          "imgs": [
            "assets/img/chip-ive-got-a-friend-named-fia-2.webp"
          ],
          "label": "F - I - A"
        },
        {
          "imgs": [
            "assets/img/chip-ive-got-a-friend-named-fia-3.webp"
          ],
          "label": "How do you spell it?"
        }
      ],
      "lyrics": [
        {
          "text": "I've got a friend named Fia, F I A."
        },
        {
          "text": "I've got a friend named Fia, F I A."
        },
        {
          "text": "How do you spell it?"
        },
        {
          "text": "F I A."
        },
        {
          "text": "How do you spell it?"
        },
        {
          "text": "F I A."
        },
        {
          "text": "How do you pronounce it?"
        },
        {
          "text": "Fia."
        },
        {
          "text": "How do you pronounce it?"
        },
        {
          "text": "Fia.",
          "gapAfter": true
        },
        {
          "text": "I've got a friend named Bobby,"
        },
        {
          "text": "B O B B Y."
        },
        {
          "text": "I've got a friend named Bobby,"
        },
        {
          "text": "B O B B Y."
        },
        {
          "text": "How do you spell it?"
        },
        {
          "text": "B O B."
        },
        {
          "text": "How do you spell it?"
        },
        {
          "text": "B O B."
        },
        {
          "text": "How do you spell it?"
        },
        {
          "text": "B O B, B O B B Y.",
          "gapAfter": true
        },
        {
          "text": "How do you pronounce it?"
        },
        {
          "text": "Bobby."
        },
        {
          "text": "How do you pronounce it?"
        },
        {
          "text": "Bobby.",
          "gapAfter": true
        },
        {
          "text": "I've got a friend named Annie, A N N I E."
        },
        {
          "text": "I've got a friend named Annie, A N N I E."
        },
        {
          "text": "How do you spell it?"
        },
        {
          "text": "A N N."
        },
        {
          "text": "How do you spell it?"
        },
        {
          "text": "A N N."
        },
        {
          "text": "How do you pronounce it?"
        },
        {
          "text": "Annie."
        },
        {
          "text": "How do you pronounce it?"
        },
        {
          "text": "Annie."
        },
        {
          "text": "How do you spell it?",
          "gapAfter": true
        },
        {
          "text": "A N N,"
        },
        {
          "text": "A N N, I've got a friend named Annie."
        },
        {
          "text": "A N N, I've got a friend named Annie."
        },
        {
          "text": "A N N I E."
        }
      ],
      "sentences": [
        "I've got a friend named Fia.",
        "How do you spell it?",
        "How do you pronounce it?"
      ],
      "sentenceAudio": [
        "assets/audio/sent_ive_got_a_friend_named_fia_1.mp3",
        "assets/audio/sent_ive_got_a_friend_named_fia_2.mp3",
        "assets/audio/sent_ive_got_a_friend_named_fia_3.mp3"
      ],
      "grammar": {
        "title": "spell / pronounce",
        "lines": [
          "spell = 철자를 하나씩 말하기 (F-I-A)",
          "pronounce = 소리 내어 읽기 (Fia)",
          "I've got a friend named ~ = ~라는 친구가 있어"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "spell-quiz",
            "title": "Fia, Bobby, Annie 스펠링",
            "hint": "알맞은 철자와 표현을 골라 보세요.",
            "questions": [
              {
                "q": "How do you spell Fia?",
                "opts": [
                  "F-I-A",
                  "F-Y-A",
                  "F-E-A"
                ],
                "answer": "F-I-A"
              },
              {
                "q": "How do you spell Bobby?",
                "opts": [
                  "B-O-B-Y",
                  "B-O-B-B-Y",
                  "B-O-B-I-E"
                ],
                "answer": "B-O-B-B-Y"
              },
              {
                "q": "How do you spell Annie?",
                "opts": [
                  "A-N-I-E",
                  "A-N-N-I-E",
                  "A-N-Y"
                ],
                "answer": "A-N-N-I-E"
              },
              {
                "q": "'철자를 하나씩 말해 봐' 를 영어로?",
                "opts": [
                  "How do you spell it?",
                  "How do you pronounce it?"
                ],
                "answer": "How do you spell it?"
              },
              {
                "q": "'어떻게 읽어?' 를 영어로?",
                "opts": [
                  "How do you spell it?",
                  "How do you pronounce it?"
                ],
                "answer": "How do you pronounce it?"
              }
            ]
          },
          {
            "kind": "fill",
            "id": "friend-fill",
            "title": "Let me introduce my friend!",
            "hint": "빈칸을 누르고 알맞은 말을 골라 문장을 완성해요.",
            "items": [
              {
                "before": "I've got a friend named ",
                "after": ".",
                "answer": "Fia",
                "bank": [
                  "Fia",
                  "Bobby",
                  "Annie"
                ]
              },
              {
                "before": "How do you spell it? ",
                "after": ".",
                "answer": "F-I-A",
                "bank": [
                  "F-I-A",
                  "B-O-B-B-Y",
                  "A-N-N-I-E"
                ]
              }
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "내 친구 소개하기 · 따라 쓰기",
            "hint": "문장을 골라 따라 쓰고 내 친구도 그려 보세요.",
            "words": [
              "I've got a friend named Fia.",
              "How do you spell it?",
              "How do you pronounce it?"
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "mama-mama-my-socks-dont-match",
      "kind": "CHANT",
      "badge": "CHANT 20",
      "title": "Mama! Mama! My Socks Don't Match!",
      "topic": "짝이 안 맞아 · one ~ the other / bigger than",
      "page": "Book 1 · p.76–79",
      "accent": "#9D174D",
      "audio": "assets/audio/mama-mama-my-socks-dont-match.mp3?v=20261230-clean",
      "look": "assets/img/look-mama-mama-my-socks-dont-match.webp",
      "lookAlt": "Mama! Mama! My Socks Don't Match! 활동지: 빨랫줄에 널린 여러 무늬의 양말 그림",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-mama-mama-my-socks-dont-match-1.webp"
          ],
          "label": "My socks don't match!"
        },
        {
          "imgs": [
            "assets/img/chip-mama-mama-my-socks-dont-match-2.webp"
          ],
          "label": "my shoes"
        },
        {
          "imgs": [
            "assets/img/chip-mama-mama-my-socks-dont-match-3.webp"
          ],
          "label": "my feet"
        }
      ],
      "lyrics": [
        {
          "text": "Mama! Mama! My socks don't match!"
        },
        {
          "text": "One is red and one is blue."
        },
        {
          "text": "One is bigger than the other!"
        },
        {
          "text": "Oh, no!",
          "echo": true
        },
        {
          "text": "Mama! Mama! My socks don't match!"
        },
        {
          "text": "One is bigger than the other!"
        },
        {
          "text": "Oh, no!",
          "echo": true
        },
        {
          "text": "Mama! Mama! My shoes don't match!"
        },
        {
          "text": "One is black and one is brown."
        },
        {
          "text": "One is bigger than the other!"
        },
        {
          "text": "Oh, no!",
          "echo": true
        },
        {
          "text": "Mama! Mama! My feet don't match!"
        },
        {
          "text": "One is bigger than the other!"
        },
        {
          "text": "Oh, no!",
          "echo": true
        }
      ],
      "sentences": [
        "My socks don't match!",
        "One is red and one is blue.",
        "One is bigger than the other."
      ],
      "sentenceAudio": [
        "assets/audio/sent_mama_mama_my_socks_dont_match_1.mp3",
        "assets/audio/sent_mama_mama_my_socks_dont_match_2.mp3",
        "assets/audio/sent_mama_mama_my_socks_dont_match_3.mp3"
      ],
      "grammar": {
        "title": "one ~ the other · big → bigger",
        "lines": [
          "one ~ the other = 하나는 ~, 다른 하나는",
          "big → bigger (더 큰)",
          "don't match = 짝이 안 맞아"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "match-quiz",
            "title": "색깔과 크기 고르기",
            "hint": "가사를 떠올리며 알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "My socks don't match! One is red and one is ___.",
                "opts": [
                  "blue",
                  "red",
                  "green"
                ],
                "answer": "blue"
              },
              {
                "q": "My shoes don't match! One is black and one is ___.",
                "opts": [
                  "brown",
                  "black",
                  "white"
                ],
                "answer": "brown"
              },
              {
                "q": "big → ? (더 큰)",
                "opts": [
                  "bigger",
                  "biger",
                  "biggest"
                ],
                "answer": "bigger"
              },
              {
                "q": "don't match = ?",
                "opts": [
                  "짝이 안 맞아",
                  "짝이 맞아"
                ],
                "answer": "짝이 안 맞아"
              }
            ]
          },
          {
            "kind": "order",
            "id": "order",
            "title": "가사 순서 맞추기",
            "hint": "노래 가사를 순서대로 눌러 보세요.",
            "answer": [
              "Mama! Mama! My socks don't match!",
              "One is red and one is blue.",
              "One is bigger than the other!",
              "Oh, no!"
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Speed Drawing! 30초 안에 그려요",
            "hint": "양말·신발·발을 골라 30초 안에 그려 보세요.",
            "words": [
              "socks",
              "shoes",
              "feet"
            ],
            "free": "자유 그리기"
          }
        ]
      }
    },
    {
      "id": "the-horse-march",
      "kind": "SONG",
      "badge": "SONG 21",
      "title": "The Horse March",
      "topic": "갖고 싶어 · I wish I had a ~",
      "page": "Book 1 · p.80–83",
      "accent": "#1D4ED8",
      "audio": "assets/audio/the-horse-march.mp3?v=20261230-clean",
      "look": "assets/img/look-the-horse-march.webp",
      "lookAlt": "The Horse March 활동지: 꽃 장식 창가에 서 있는 갈색 말 그림",
      "lookCaption": "그림을 보며 노래 내용을 상상해요",
      "singCaption": "가사를 보며 신나게 노래해요",
      "words": [
        {
          "imgs": [
            "assets/img/chip-the-horse-march-1.webp"
          ],
          "label": "I wish I had a horse."
        },
        {
          "imgs": [
            "assets/img/chip-the-horse-march-2.webp",
            "assets/img/chip-the-horse-march-3.webp"
          ],
          "label": "by my window"
        },
        {
          "imgs": [
            "assets/img/chip-the-horse-march-4.webp"
          ],
          "label": "March!"
        }
      ],
      "lyrics": [
        {
          "text": "I wish I had a horse,"
        },
        {
          "text": "I wish I had a horse of my own."
        },
        {
          "text": "And if I had a horse of my own,"
        },
        {
          "text": "that horse would never be lonely,",
          "gapAfter": true
        },
        {
          "text": "If I had a horse of my own,"
        },
        {
          "text": "he would stay every day"
        },
        {
          "text": "by my window,",
          "gapAfter": true
        },
        {
          "text": "If I had a horse of my own,"
        },
        {
          "text": "he would never be alone,",
          "gapAfter": true
        },
        {
          "text": "If I had a horse of my own,"
        },
        {
          "text": "he would stay every day"
        },
        {
          "text": "right by my window,",
          "gapAfter": true
        },
        {
          "text": "If I had a horse of my own,"
        },
        {
          "text": "I only know"
        },
        {
          "text": "that horse and I"
        },
        {
          "text": "would not be lonely."
        }
      ],
      "sentences": [
        "I wish I had a horse."
      ],
      "sentenceAudio": [
        "assets/audio/sent_the_horse_march_1.mp3"
      ],
      "grammar": {
        "title": "I wish I had a ~",
        "lines": [
          "I wish I had a ~ = ~가 있으면 좋겠다",
          "(지금은 없지만 갖고 싶을 때)"
        ]
      },
      "doIt": {
        "type": "cards",
        "cards": [
          {
            "kind": "choice",
            "id": "wish-quiz",
            "title": "I wish I had a ___ .",
            "hint": "알맞은 말을 골라 보세요.",
            "questions": [
              {
                "q": "'말 한 마리가 있으면 좋겠다.' 를 영어로?",
                "opts": [
                  "I wish I had a horse.",
                  "I have a horse.",
                  "I want a horse."
                ],
                "answer": "I wish I had a horse."
              },
              {
                "q": "I wish I had a ___ . (강아지가 갖고 싶어요)",
                "opts": [
                  "puppy",
                  "window",
                  "march"
                ],
                "answer": "puppy"
              },
              {
                "q": "I wish I had ~ 는 무슨 뜻?",
                "opts": [
                  "~가 있으면 좋겠다",
                  "~가 있어서 좋다"
                ],
                "answer": "~가 있으면 좋겠다"
              }
            ]
          },
          {
            "kind": "order",
            "id": "order",
            "title": "가사 순서 맞추기",
            "hint": "노래 가사를 순서대로 눌러 보세요.",
            "answer": [
              "I wish I had a horse,",
              "I wish I had a horse of my own.",
              "he would stay every day",
              "by my window,"
            ]
          },
          {
            "kind": "trace",
            "id": "draw",
            "title": "Let's Draw! 따라 쓰기",
            "hint": "오늘의 문장을 골라 따라 쓰고 갖고 싶은 것도 그려 보세요.",
            "words": [
              "I wish I had a horse.",
              "by my window",
              "March!"
            ],
            "free": "자유 그리기"
          }
        ]
      }
    }
  ]
};
