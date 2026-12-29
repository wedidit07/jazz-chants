/* Jazz Chants Book 1 · 2곡 파일럿 데이터
   모든 가사·문장·문법·그림은 원본 PPTX(Song 01: p.4~7, Chant 02: p.8~11)에서 그대로 추출했습니다. */
window.JAZZ_DATA = {
  siteTitle: "Jazz Chants · Book 1",
  subtitle: "노래 2곡 시안 · Let's Sing & Learn!",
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
    }
  ]
};
