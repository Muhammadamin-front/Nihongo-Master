// N3 Listening sections — audio files in public/N3 test/
// Options for 問題1 & 2 taken from official N3-mondai sample PDF
// Correct answers marked with index (0-based). Update via admin if needed.

export const LISTENING_SECTIONS = [
  {
    id: 'mondai1',
    number: '問題1',
    typeJP: '課題理解',
    typeUz: "Topshiriq tushunish",
    descriptionJP: 'まず質問を聞いてください。それから話を聞いて、問題用紙の１から４の中から、ただしい答えを一つえらんでください。',
    descriptionUz: 'Avval savolni tinglang. Suhbatni tinglang va 1-4 dan togri javobni tanlang.',
    audioFile: '/N3%20test/question1.mp3',
    questions: [
      {
        id: 'ls1-1', label: '1番',
        hint: '（会議・時間に関する話）',
        options: ['８時45分', '９時', '９時15分', '９時30分'],
        correct: 2
      },
      {
        id: 'ls1-2', label: '2番',
        hint: '（試験・手続きに関する話）',
        options: ['もうしこみしょを書く', '写真をとる', 'せいせきをもらう', '先生に手紙をたのむ'],
        correct: 3
      },
      { id: 'ls1-3', label: '3番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 0 },
      { id: 'ls1-4', label: '4番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 2 },
      { id: 'ls1-5', label: '5番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 1 },
      { id: 'ls1-6', label: '6番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 3 },
    ]
  },
  {
    id: 'mondai2',
    number: '問題2',
    typeJP: 'ポイント理解',
    typeUz: "Asosiy nuqtani tushunish",
    descriptionJP: 'まず質問を聞いてください。そのあと、問題用紙を見てください。読む時間があります。それから話を聞いて、１から４の中から、ただしい答えを一つえらんでください。',
    descriptionUz: 'Savolni tinglang. Varaqni korib turing. Suhbatni tinglang va 1-4 dan tanlang.',
    audioFile: '/N3%20test/question2.mp3',
    questions: [
      {
        id: 'ls2-1', label: '1番',
        hint: '（なぜ～しないのですか）',
        options: ['いそがしくて時間がないから', '料理がにがてだから', 'ざいりょうがあまってしまうから', 'いっしょに食べる人がいないから'],
        correct: 2
      },
      {
        id: 'ls2-2', label: '2番',
        hint: '（プレゼントについての話）',
        options: ['きれいな紙でつつむ', '後で使えるものでつつむ', 'かわいいプレゼントをえらぶ', 'やくに立つプレゼントをえらぶ'],
        correct: 3
      },
      { id: 'ls2-3', label: '3番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 1 },
      { id: 'ls2-4', label: '4番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 0 },
      { id: 'ls2-5', label: '5番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 2 },
      { id: 'ls2-6', label: '6番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 3 },
    ]
  },
  {
    id: 'mondai3',
    number: '問題3',
    typeJP: '概要理解',
    typeUz: "Umumiy mazmunga tushunish",
    descriptionJP: '問題用紙に何も印刷されていません。まず話を聞いてください。それから、質問とせんたくしを聞いて、１から４の中から、ただしい答えを一つえらんでください。',
    descriptionUz: 'Varaqda hech narsa yozilmagan. Suhbatni eshiting. Keyin savol va variantlarni eshitib 1-4 dan tanlang.',
    audioFile: '/N3%20test/question3.mp3',
    questions: [
      { id: 'ls3-1', label: '1番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 1 },
      { id: 'ls3-2', label: '2番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 0 },
      { id: 'ls3-3', label: '3番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３', '４'], correct: 3 },
    ]
  },
  {
    id: 'mondai4',
    number: '問題4',
    typeJP: '発話表現',
    typeUz: "Soz ifodasini tushunish",
    descriptionJP: '絵を見ながら質問を聞いてください。それから、ただしい答えを１から３の中から一つえらんでください。',
    descriptionUz: 'Rasm va savolni tinglang. Togri javobni 1-3 dan tanlang.',
    audioFile: '/N3%20test/question%204.mp3',
    questions: [
      { id: 'ls4-1', label: '1番', hint: '（絵を見ながら音声を聞いてください）', options: ['１', '２', '３'], correct: 0 },
      { id: 'ls4-2', label: '2番', hint: '（絵を見ながら音声を聞いてください）', options: ['１', '２', '３'], correct: 1 },
      { id: 'ls4-3', label: '3番', hint: '（絵を見ながら音声を聞いてください）', options: ['１', '２', '３'], correct: 2 },
      { id: 'ls4-4', label: '4番', hint: '（絵を見ながら音声を聞いてください）', options: ['１', '２', '３'], correct: 0 },
    ]
  },
  {
    id: 'mondai5',
    number: '問題5',
    typeJP: '即時応答',
    typeUz: "Darhol javob",
    descriptionJP: '問題用紙に何も印刷されていません。まず文を聞いてください。それから、その返事を聞いて、１から３の中から、ただしいものを一つえらんでください。',
    descriptionUz: 'Varaqda hech narsa yozilmagan. Jumlani eshiting. Keyin javoblardan 1-3 ni tanlang.',
    audioFile: '/N3%20test/question%205.mp3',
    questions: [
      { id: 'ls5-1', label: '1番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３'], correct: 1 },
      { id: 'ls5-2', label: '2番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３'], correct: 2 },
      { id: 'ls5-3', label: '3番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３'], correct: 0 },
      { id: 'ls5-4', label: '4番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３'], correct: 1 },
      { id: 'ls5-5', label: '5番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３'], correct: 2 },
      { id: 'ls5-6', label: '6番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３'], correct: 0 },
      { id: 'ls5-7', label: '7番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３'], correct: 1 },
      { id: 'ls5-8', label: '8番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３'], correct: 2 },
      { id: 'ls5-9', label: '9番', hint: '（音声を聞いて選んでください）', options: ['１', '２', '３'], correct: 0 },
    ]
  },
];

export const TOTAL_LISTENING_Q = LISTENING_SECTIONS.reduce((s, sec) => s + sec.questions.length, 0); // 28
