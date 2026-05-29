const questions = {
  N5: {
    kanji: [
      { id: 'n5-k-1', question: '「山」の読み方は？', hint: 'This kanji means mountain', options: ['やま', 'かわ', 'うみ', 'もり'], correct: 0, explanation: '山 (やま) = mountain. 富士山 (Fujisan) is Japan\'s famous mountain.' },
      { id: 'n5-k-2', question: '「川」の読み方は？', hint: 'This kanji means river', options: ['うみ', 'かわ', 'いけ', 'みず'], correct: 1, explanation: '川 (かわ) = river' },
      { id: 'n5-k-3', question: '「日」の読み方は？(ひ)', hint: 'Sun or day', options: ['つき', 'ほし', 'ひ', 'そら'], correct: 2, explanation: '日 (ひ) = sun. Also read as にち/じつ in compounds.' },
      { id: 'n5-k-4', question: '「月」の読み方は？(つき)', hint: 'Moon or month', options: ['ひ', 'つき', 'ほし', 'くも'], correct: 1, explanation: '月 (つき) = moon. Also read as げつ/がつ for months.' },
      { id: 'n5-k-5', question: '「大きい」の読み方は？', hint: 'Means big/large', options: ['ちいさい', 'おおきい', 'ながい', 'みじかい'], correct: 1, explanation: '大きい (おおきい) = big / large' },
      { id: 'n5-k-6', question: '「小さい」の読み方は？', hint: 'Means small/little', options: ['おおきい', 'たかい', 'ちいさい', 'ひくい'], correct: 2, explanation: '小さい (ちいさい) = small / little' },
      { id: 'n5-k-7', question: '「水」の読み方は？', hint: 'Essential for life', options: ['ひ', 'かぜ', 'みず', 'ゆき'], correct: 2, explanation: '水 (みず) = water. すい in compounds e.g. 水曜日' },
      { id: 'n5-k-8', question: '「人」の読み方は？', hint: 'This kanji means person', options: ['ひと', 'こ', 'おとこ', 'おんな'], correct: 0, explanation: '人 (ひと) = person / human' },
      { id: 'n5-k-9', question: '「上」の読み方は？(うえ)', hint: 'Direction: up / above', options: ['した', 'うえ', 'なか', 'よこ'], correct: 1, explanation: '上 (うえ) = up / above / top' },
      { id: 'n5-k-10', question: '「下」の読み方は？(した)', hint: 'Direction: down / below', options: ['うえ', 'みぎ', 'ひだり', 'した'], correct: 3, explanation: '下 (した) = down / below / under' },
    ],
    grammar: [
      { id: 'n5-g-1', question: '「学校___行きます」\n(I go to school)', hint: 'Direction particle', options: ['は', 'が', 'に', 'で'], correct: 2, explanation: 'に indicates destination/direction. 学校に行きます = go to school' },
      { id: 'n5-g-2', question: '「バス___来ました」\n(I came by bus)', hint: 'Means of transportation', options: ['に', 'を', 'で', 'から'], correct: 2, explanation: 'で indicates means/method. バスで = by bus' },
      { id: 'n5-g-3', question: '「りんご___みかんを食べました」\n(I ate apples and oranges)', hint: 'List items completely (and)', options: ['も', 'と', 'や', 'か'], correct: 1, explanation: 'と connects nouns exhaustively: りんごとみかん = apples AND oranges' },
      { id: 'n5-g-4', question: '「9時___起きます」\n(I wake up at 9 o\'clock)', hint: 'Specific time particle', options: ['で', 'に', 'は', 'が'], correct: 1, explanation: 'に marks specific times. 9時に = at 9 o\'clock' },
      { id: 'n5-g-5', question: '「東京___大阪まで行きます」\n(I go FROM Tokyo to Osaka)', hint: 'Starting point particle', options: ['に', 'で', 'から', 'まで'], correct: 2, explanation: 'から = from. Pairs with まで (to/until): ～から～まで = from...to...' },
      { id: 'n5-g-6', question: '「田中さん___先生です」\n(IT IS Mr. Tanaka who is the teacher)', hint: 'Subject marker (emphasis)', options: ['は', 'が', 'も', 'を'], correct: 1, explanation: 'が emphasizes the subject. Used in answers to who/what questions.' },
      { id: 'n5-g-7', question: '「私___学生です」\n(I am a student - general topic)', hint: 'Topic marker particle', options: ['が', 'を', 'は', 'に'], correct: 2, explanation: 'は is the topic marker. 私は = as for me / I (as the topic)' },
      { id: 'n5-g-8', question: '「テレビ___見ます」\n(I watch TV)', hint: 'Direct object particle', options: ['は', 'が', 'で', 'を'], correct: 3, explanation: 'を marks the direct object. テレビを見る = watch TV' },
      { id: 'n5-g-9', question: '「私___日本語を話します」\n(I ALSO speak Japanese)', hint: 'Also / too particle', options: ['は', 'も', 'が', 'に'], correct: 1, explanation: 'も means also/too. 私も = me too / I also' },
      { id: 'n5-g-10', question: '「これ___本ですか？」\n(Is this a book?)', hint: 'Question marker', options: ['ね', 'よ', 'か', 'な'], correct: 2, explanation: 'か at the end of a sentence makes it a question. これは本ですか？ = Is this a book?' },
    ],
    reading: [
      { id: 'n5-r-1', question: '「たなかさんは まいにち 7時に おきます。そして シャワーを あびます。」\n\nたなかさんは 何時に おきますか？', hint: 'Look for the time mentioned', options: ['6時', '7時', '8時', '9時'], correct: 1, explanation: '7時に起きます = wakes up at 7 o\'clock' },
      { id: 'n5-r-2', question: '「これは 私の かばんです。あのかばんは さとうさんの です。」\n\nあのかばんは だれの ですか？', hint: 'Whose bag is "that" bag?', options: ['私の', 'さとうさんの', 'たなかさんの', 'わからない'], correct: 1, explanation: 'あのかばんはさとうさんのです = That bag is Sato-san\'s' },
      { id: 'n5-r-3', question: '「きのう えいがを みました。とても おもしろかったです。でも、ちょっと ながかったです。」\n\nえいがは どうでしたか？', hint: 'How was the movie?', options: ['つまらなかった', 'みじかかった', 'おもしろかった', 'むずかしかった'], correct: 2, explanation: 'とてもおもしろかったです = it was very interesting' },
      { id: 'n5-r-4', question: '「スーパーは ぎんこうの となりに あります。ぎんこうは えきの まえに あります。」\n\nスーパーは どこに ありますか？', hint: 'Use the location clues step by step', options: ['えきの まえ', 'えきの となり', 'ぎんこうの となり', 'えきの うしろ'], correct: 2, explanation: 'スーパーは銀行の隣にあります = The supermarket is next to the bank' },
      { id: 'n5-r-5', question: '「わたしの かぞくは 4人です。ちち、はは、あね、そして わたしです。」\n\nこの ひとの かぞくに なんにん いますか？', hint: 'Count the family members listed', options: ['3人', '4人', '5人', '2人'], correct: 1, explanation: '家族は4人: father + mother + older sister + me = 4 people' },
      { id: 'n5-r-6', question: '「このレストランは 月曜日から 金曜日まで あいています。土曜日と 日曜日は やすみです。」\n\n土曜日は？', hint: 'Is the restaurant open on Saturday?', options: ['あいている', 'やすみ', 'わからない', 'ひるだけあいている'], correct: 1, explanation: '土曜日はやすみです = Saturday is closed' },
      { id: 'n5-r-7', question: '「いま 10時です。バスは 10時15分に きます。」\n\nバスが くるまで なんぷんですか？', hint: 'Calculate waiting time', options: ['5分', '10分', '15分', '20分'], correct: 2, explanation: '10時 → 10時15分 = 15分 (15 minutes)' },
      { id: 'n5-r-8', question: '「あした 天気が よければ、こうえんに いきます。あめが ふったら、うちに います。」\n\nあしたの てんきが わるい ときは？', hint: 'What happens when weather is bad?', options: ['こうえんに いく', 'えいがに いく', 'うちに いる', 'かいものを する'], correct: 2, explanation: 'あめが降ったら、うちにいます = If it rains, I\'ll stay home' },
    ]
  },

  N4: {
    kanji: [
      { id: 'n4-k-1', question: '「電車」の読み方は？', hint: 'Common transportation in Japan', options: ['でんしゃ', 'バス', 'ちかてつ', 'じどうしゃ'], correct: 0, explanation: '電車 (でんしゃ) = electric train' },
      { id: 'n4-k-2', question: '「駅」の読み方は？', hint: 'Where you catch trains', options: ['くうこう', 'みなと', 'えき', 'ばすてい'], correct: 2, explanation: '駅 (えき) = train station' },
      { id: 'n4-k-3', question: '「時間」の読み方は？', hint: 'Related to time duration', options: ['じかん', 'とけい', 'まいにち', 'いちじ'], correct: 0, explanation: '時間 (じかん) = time / hours' },
      { id: 'n4-k-4', question: '「場所」の読み方は？', hint: 'Where things are', options: ['ものがたり', 'ばしょ', 'じかん', 'かんがえ'], correct: 1, explanation: '場所 (ばしょ) = place / location' },
      { id: 'n4-k-5', question: '「授業」の読み方は？', hint: 'Something students attend', options: ['しゅくだい', 'じゅぎょう', 'しけん', 'せんせい'], correct: 1, explanation: '授業 (じゅぎょう) = class / lesson' },
      { id: 'n4-k-6', question: '「旅行」の読み方は？', hint: 'Something fun involving going places', options: ['かいもの', 'りょこう', 'えいが', 'おんがく'], correct: 1, explanation: '旅行 (りょこう) = travel / trip' },
      { id: 'n4-k-7', question: '「医者」の読み方は？', hint: 'Person in the medical field', options: ['かんごし', 'いしゃ', 'きょうし', 'べんごし'], correct: 1, explanation: '医者 (いしゃ) = doctor / physician' },
      { id: 'n4-k-8', question: '「起きる」の読み方は？', hint: 'Opposite of sleeping', options: ['ねる', 'おきる', 'たべる', 'のむ'], correct: 1, explanation: '起きる (おきる) = to wake up / get up' },
      { id: 'n4-k-9', question: '「運動」の読み方は？', hint: 'Physical activity', options: ['うんどう', 'べんきょう', 'しごと', 'りょうり'], correct: 0, explanation: '運動 (うんどう) = exercise / physical activity' },
      { id: 'n4-k-10', question: '「図書館」の読み方は？', hint: 'Place full of books', options: ['びじゅつかん', 'はくぶつかん', 'としょかん', 'えいがかん'], correct: 2, explanation: '図書館 (としょかん) = library' },
    ],
    grammar: [
      { id: 'n4-g-1', question: '「今、雨が降って___」\n(It is currently raining)', hint: 'Ongoing action form', options: ['います', 'あります', 'きます', 'みます'], correct: 0, explanation: '〜ています expresses ongoing actions. 降っています = is raining (now)' },
      { id: 'n4-g-2', question: '「ここで写真を撮っても___か？」\n(Is it okay to take photos here?)', hint: 'Asking for permission', options: ['いけません', 'いいです', 'なりません', 'できません'], correct: 1, explanation: '〜てもいいですか = Is it okay to...? / May I...?' },
      { id: 'n4-g-3', question: '「図書館で大きな声を出して___」\n(You must not make loud noises in the library)', hint: 'Prohibition form', options: ['もいいです', 'はいけません', 'みてください', 'おきます'], correct: 1, explanation: '〜てはいけません = must not / prohibited' },
      { id: 'n4-g-4', question: '「明日までにレポートを出さ___なりません」\n(I must submit the report by tomorrow)', hint: 'Must / have to form', options: ['なくては', 'ないと', 'なければ', 'ずには'], correct: 2, explanation: '〜なければなりません = must do / have to do' },
      { id: 'n4-g-5', question: '「日本に行った___があります」\n(I have been to Japan — experience)', hint: 'Past experience marker', options: ['こと', 'もの', 'ところ', 'はず'], correct: 0, explanation: '〜たことがあります = have experienced doing ~' },
      { id: 'n4-g-6', question: '「日本語が上手に話せる___なりました」\n(I became able to speak Japanese well)', hint: 'Change / becoming able to', options: ['ように', 'ために', 'ことに', 'はずに'], correct: 0, explanation: '〜ようになりました = became able to / started to (change in ability)' },
      { id: 'n4-g-7', question: '「風邪をひいた___、明日は休みます」\n(Because I caught a cold, I will rest tomorrow)', hint: 'Reason/cause (formal)', options: ['ので', 'のに', 'から', 'けど'], correct: 0, explanation: '〜ので expresses reason/cause more politely than から' },
      { id: 'n4-g-8', question: '「宿題をして___から、ゲームをしなさい」\n(After finishing homework, play games)', hint: 'Sequential action: after doing X', options: ['から', 'あと', 'まえ', 'とき'], correct: 0, explanation: '〜てから = after doing ~. してから = after doing it' },
      { id: 'n4-g-9', question: '「彼女は疲れている___です」\n(She looks/seems tired — from observation)', hint: 'Something appears to be the case', options: ['らしい', 'ようだ', 'そうだ', 'はずだ'], correct: 2, explanation: '〜そうです = looks like / seems (based on direct visual observation)' },
      { id: 'n4-g-10', question: '「来年から、日本語を勉強する___なりました」\n(It has been decided that I will study Japanese from next year)', hint: 'Resulting state / became decided', options: ['ことに', 'ように', 'ために', 'はずに'], correct: 0, explanation: '〜ことになりました = it has been decided that ~ (external decision or natural result)' },
    ],
    reading: [
      { id: 'n4-r-1', question: '「山田さんは毎朝6時に起きて、7時に朝ごはんを食べます。そして、8時に家を出て、電車で会社に行きます。」\n\n山田さんは何時に家を出ますか？', hint: 'Find the departure time', options: ['6時', '7時', '8時', '9時'], correct: 2, explanation: '8時に家を出て = leaves home at 8 o\'clock' },
      { id: 'n4-r-2', question: '「このスーパーでは、平日は朝9時から夜10時まで、土日は朝8時から夜11時まで営業しています。」\n\n土曜日は何時から開きますか？', hint: 'Weekend (土日) opening hours', options: ['8時', '9時', '10時', '11時'], correct: 0, explanation: '土日は朝8時から = on weekends, opens from 8am' },
      { id: 'n4-r-3', question: '「鈴木さんは料理が得意ですが、歌はあまり上手ではありません。しかし、スポーツはとても好きで、毎週末テニスをしています。」\n\n鈴木さんについて正しいのは？', hint: 'What is true about Suzuki-san?', options: ['料理が苦手', '歌が上手', 'テニスが好き', '毎日テニスをする'], correct: 2, explanation: 'スポーツはとても好きでテニスをしています = loves sports and plays tennis (on weekends)' },
      { id: 'n4-r-4', question: '「このアパートのルール：ペットは飼えません。夜10時以降は静かにしてください。ゴミは月・水・金に出してください。」\n\nゴミを出せる日は？', hint: 'Which days can garbage go out?', options: ['月・火・水', '火・木・土', '月・水・金', '毎日'], correct: 2, explanation: 'ゴミは月・水・金に出してください = put out garbage on Mon, Wed, Fri' },
      { id: 'n4-r-5', question: '「健康のためには、毎日30分以上の運動が必要です。しかし、急に激しい運動をするのは体によくありません。まず、軽いウォーキングから始めましょう。」\n\nこの文章のアドバイスは？', hint: 'Main health advice given', options: ['毎日2時間運動する', 'いきなり激しく運動する', '軽い運動から始める', '運動はしなくていい'], correct: 2, explanation: 'まず軽いウォーキングから始めましょう = start with light walking first' },
      { id: 'n4-r-6', question: '「来週の月曜日から金曜日まで、駅前の道路工事があります。そのため、バスは駅前に止まらず、図書館前に止まります。」\n\n来週、バスはどこに止まりますか？', hint: 'Where will buses stop due to construction?', options: ['えきのまえ', 'としょかんのまえ', 'くうこうのまえ', 'こうえんのまえ'], correct: 1, explanation: 'バスは図書館前に止まります = buses stop in front of the library' },
      { id: 'n4-r-7', question: '「田中さんへ\nきのうは いっしょに えいがを みてくれて ありがとう。とても たのしかったです。また らいしゅうも みにいきませんか。\n　　　　　　山本より」\n\nこれは 何ですか？', hint: 'What type of text is this?', options: ['日記', 'てがみ', 'おしらせ', 'メモ'], correct: 1, explanation: 'This is a letter (手紙) written by 山本 to 田中' },
      { id: 'n4-r-8', question: '「このクラスは月曜日・水曜日・金曜日の週3回あります。クラスに3回以上休んだ場合は、試験を受けることができません。」\n\n試験が受けられないのはどんな場合？', hint: 'When cannot you take the exam?', options: ['1回休んだ', '2回休んだ', '3回以上休んだ', '毎回来た'], correct: 2, explanation: '3回以上休んだ場合は試験を受けられません = missing 3+ times = cannot take exam' },
    ]
  },

  N3: {
    kanji: [
      { id: 'n3-k-1', question: '「準備」の読み方は？', hint: 'Getting ready for something', options: ['じゅんびょう', 'じゅんび', 'しゅんび', 'じゅんじ'], correct: 1, explanation: '準備 (じゅんび) = preparation / getting ready' },
      { id: 'n3-k-2', question: '「経験」の読み方は？', hint: 'Something gained through doing things', options: ['けいけん', 'けんけい', 'きょうけん', 'けいがく'], correct: 0, explanation: '経験 (けいけん) = experience' },
      { id: 'n3-k-3', question: '「意見」の読み方は？', hint: 'What you think about a topic', options: ['いけん', 'いみ', 'きけん', 'まえ'], correct: 0, explanation: '意見 (いけん) = opinion / view' },
      { id: 'n3-k-4', question: '「努力」の読み方は？', hint: 'Hard work and dedication', options: ['ふりょく', 'どりょく', 'きりょく', 'のうりょく'], correct: 1, explanation: '努力 (どりょく) = effort / hard work' },
      { id: 'n3-k-5', question: '「注意」の読み方は？', hint: 'Be careful / pay attention', options: ['ちゅうい', 'ちゅうにち', 'じゅうい', 'つうち'], correct: 0, explanation: '注意 (ちゅうい) = attention / caution / warning' },
      { id: 'n3-k-6', question: '「理由」の読み方は？', hint: 'Why something happens', options: ['りゆう', 'りそう', 'りよう', 'りかい'], correct: 0, explanation: '理由 (りゆう) = reason / cause' },
      { id: 'n3-k-7', question: '「成功」の読み方は？', hint: 'Achieving your goal', options: ['しっぱい', 'せいこう', 'せいかつ', 'しんこう'], correct: 1, explanation: '成功 (せいこう) = success' },
      { id: 'n3-k-8', question: '「失敗」の読み方は？', hint: 'The opposite of success', options: ['せいこう', 'しっぱい', 'しんぱい', 'さいこう'], correct: 1, explanation: '失敗 (しっぱい) = failure / mistake' },
      { id: 'n3-k-9', question: '「関係」の読み方は？', hint: 'Connection between things or people', options: ['かんけい', 'かんがえ', 'かいけつ', 'きんけい'], correct: 0, explanation: '関係 (かんけい) = relationship / connection' },
      { id: 'n3-k-10', question: '「将来」の読み方は？', hint: 'What lies ahead in time', options: ['きらい', 'しょうらい', 'しゅうらい', 'かこ'], correct: 1, explanation: '将来 (しょうらい) = future' },
      { id: 'n3-k-11', question: '「危険」の読み方は？', hint: 'Something to be careful about', options: ['あんぜん', 'きけん', 'ちゅうい', 'ふあん'], correct: 1, explanation: '危険 (きけん) = danger / dangerous' },
      { id: 'n3-k-12', question: '「変化」の読み方は？', hint: 'Things become different', options: ['かわ', 'へんか', 'かいか', 'へんどう'], correct: 1, explanation: '変化 (へんか) = change / transformation' },
    ],
    grammar: [
      { id: 'n3-g-1', question: '「日本語が上手に話せる___、毎日練習しています」\n(I practice every day so that I can speak Japanese well)', hint: 'Goal: potential/change of state', options: ['ように', 'ために', 'ことで', 'から'], correct: 0, explanation: '〜ように = so that (used when the goal involves ability/natural change)' },
      { id: 'n3-g-2', question: '「試験に合格する___、一生懸命勉強しました」\n(I studied hard for the purpose of passing)', hint: 'Direct intentional purpose', options: ['ように', 'ために', 'ながら', 'から'], correct: 1, explanation: '〜ために = for the purpose of (intentional, volitional goal)' },
      { id: 'n3-g-3', question: '「音楽を聴き___、料理をします」\n(I cook while listening to music)', hint: 'Two simultaneous actions', options: ['ながら', 'てから', 'たり', 'つつ'], correct: 0, explanation: '〜ながら = while doing ~ (simultaneous actions by the same person)' },
      { id: 'n3-g-4', question: '「財布を電車に忘れて___」\n(I ended up forgetting my wallet on the train)', hint: 'Unfortunate/regrettable completion', options: ['います', 'しまいました', 'おきました', 'みました'], correct: 1, explanation: '〜てしまいました = ended up doing ~ (expresses regret or completion)' },
      { id: 'n3-g-5', question: '「明日のパーティーのために、飲み物を買って___」\n(I bought drinks in advance for tomorrow\'s party)', hint: 'Doing something in preparation', options: ['しまいました', 'みました', 'おきました', 'あります'], correct: 2, explanation: '〜ておきます = do in advance / in preparation for something future' },
      { id: 'n3-g-6', question: '「明日、雨が降る___ません」\n(It might not rain tomorrow)', hint: 'Uncertainty / possibility', options: ['かもしれ', 'はずでは', 'ようでは', 'らしくは'], correct: 0, explanation: '〜かもしれません = might / maybe / possibly' },
      { id: 'n3-g-7', question: '「彼は今頃、家にいる___です」\n(He should be home around now)', hint: 'Reasonable logical expectation', options: ['かもしれない', 'はず', 'らしい', 'ようだ'], correct: 1, explanation: '〜はずです = should be / ought to be (based on logical expectation)' },
      { id: 'n3-g-8', question: '「人___文化も違います」\n(Culture also differs depending on the person/country)', hint: 'Variation / depends on', options: ['によって', 'について', 'にとって', 'にたいして'], correct: 0, explanation: '〜によって = depending on / according to / by (cause)' },
      { id: 'n3-g-9', question: '「彼女は来月結婚する___聞きました」\n(I heard that she will get married next month)', hint: 'Hearsay / reported speech', options: ['と', 'を', 'が', 'で'], correct: 0, explanation: 'と聞きました = I heard that... (と quotes the reported content)' },
      { id: 'n3-g-10', question: '「先生に___もらいました」\n(I had my teacher explain it to me)', hint: 'Receiving a favor from someone', options: ['説明して', '説明した', '説明する', '説明の'], correct: 0, explanation: '〜てもらいました = had someone do ~ for me (receiving a favor)' },
      { id: 'n3-g-11', question: '「時間が___、もっと旅行したいです」\n(If only I had time, I would travel more)', hint: 'Conditional / if there is', options: ['あれば', 'あると', 'あっても', 'あるなら'], correct: 0, explanation: '〜ば = if ~. あれば = if there is / if I had' },
      { id: 'n3-g-12', question: '「この問題を解く___みましょう」\n(Let\'s try solving this problem)', hint: 'Trying to do something', options: ['だけ', 'ため', 'こと', 'て'], correct: 3, explanation: '〜てみましょう = let\'s try doing ~' },
    ],
    reading: [
      { id: 'n3-r-1', question: '「最近、スマートフォンの使いすぎが問題になっています。特に若い人たちの間で、食事中や歩きながらスマートフォンを使う「ながらスマホ」が増えています。これは危険なだけでなく、周りの人への失礼にもなります。」\n\nこの文章の主なテーマは何ですか？', hint: 'Main theme of the passage', options: ['スマートフォンの値段', 'スマートフォンの使いすぎ問題', 'スマートフォンの機能', '若者のマナー全般'], correct: 1, explanation: 'スマートフォンの使いすぎが問題 = the problem of overusing smartphones is the main theme' },
      { id: 'n3-r-2', question: '「日本では、春になると多くの人が桜の花見を楽しみます。家族や友人と公園に集まり、桜の木の下でお弁当を食べたり、お酒を飲んだりします。この習慣は何百年も続いています。」\n\n花見について正しいのは？', hint: 'What is correct about Hanami?', options: ['冬に行われる', '一人でするものだ', '長い歴史がある', '食べ物は持ち込めない'], correct: 2, explanation: 'この習慣は何百年も続いています = this custom has continued for hundreds of years' },
      { id: 'n3-r-3', question: '「健康的な食生活のためには、野菜をたくさん食べることが大切です。しかし、野菜だけでは栄養が偏ってしまいます。肉や魚、豆腐などのタンパク質もバランスよく摂取することが重要です。」\n\nこの文章のアドバイスは？', hint: 'Main dietary advice', options: ['野菜だけ食べる', '肉だけ食べる', 'バランスよく食べる', '食事の回数を減らす'], correct: 2, explanation: 'バランスよく摂取することが重要 = consuming food in a balanced way is important' },
      { id: 'n3-r-4', question: '「日本語の敬語は非常に複雑で、外国人にとって難しいと言われています。しかし、基本的な敬語を使えるようになるだけで、日本人との関係が大きく改善されることが多いです。完璧でなくても、努力していることが伝わります。」\n\nこの文章が言いたいことは？', hint: 'Main message of the text', options: ['敬語は必要ない', '完璧な敬語が必要', '基本だけでも役に立つ', '日本語は難しすぎる'], correct: 2, explanation: '基本的な敬語を使えるだけで改善される = even basic keigo use improves things significantly' },
      { id: 'n3-r-5', question: '「環境問題に関心が高まる中、多くの企業が持続可能な事業活動に取り組んでいます。プラスチックの使用を減らし、再生可能エネルギーを利用するなど、様々な取り組みが見られます。」\n\n企業の取り組みの例は？', hint: 'What example of company effort is mentioned?', options: ['水を節約する', 'プラスチックを減らす', '電気を多く使う', '工場を増やす'], correct: 1, explanation: 'プラスチックの使用を減らし = reducing the use of plastic is mentioned as an example' },
      { id: 'n3-r-6', question: '「旅行の計画を立てる際に、気をつけなければならないことがあります。まず、目的地の天気や季節を確認しましょう。次に、必要な書類（パスポートやビザ）を準備しましょう。そして、宿泊先と交通手段を早めに予約することをお勧めします。」\n\nこれはどんなアドバイスですか？', hint: 'What kind of advice is this?', options: ['料理のアドバイス', '旅行の準備についてのアドバイス', '日本語学習のアドバイス', '健康についてのアドバイス'], correct: 1, explanation: 'This is advice about travel preparation (旅行の計画/準備)' },
      { id: 'n3-r-7', question: '「テクノロジーの発展により、私たちの生活は便利になりました。しかし、それと同時に、人と人との直接のコミュニケーションが減ってきたという意見もあります。デジタルと人間的なつながりのバランスが大切ではないでしょうか。」\n\n筆者の主な意見は？', hint: "Author's main point", options: ['テクノロジーを使わない方がいい', 'デジタルとリアルのバランスが大事', 'コミュニケーションは不要', 'テクノロジーは生活を悪くした'], correct: 1, explanation: 'デジタルと人間的なつながりのバランスが大切 = balance between digital and human connection is important' },
      { id: 'n3-r-8', question: '「お知らせ：来月から図書館のルールが変わります。本の貸出期間が現在の2週間から3週間に延長されます。また、一度に借りられる冊数が5冊から8冊に増えます。」\n\n変更されるのは何ですか？', hint: 'What is changing at the library?', options: ['開館時間', '入館料', '貸出期間と冊数', '場所'], correct: 2, explanation: '貸出期間 (2週→3週) and 冊数 (5冊→8冊) are both changing' },
    ]
  },

  N2: {
    kanji: [
      { id: 'n2-k-1', question: '「承認」の読み方は？', hint: 'Official acceptance or approval', options: ['じょうにん', 'しょうにん', 'しょうかい', 'じゅにん'], correct: 1, explanation: '承認 (しょうにん) = approval / recognition / acknowledgment' },
      { id: 'n2-k-2', question: '「促進」の読み方は？', hint: 'To speed up or encourage progress', options: ['そくしん', 'ふくしん', 'そくてい', 'はくしん'], correct: 0, explanation: '促進 (そくしん) = promotion / acceleration / encouragement' },
      { id: 'n2-k-3', question: '「義務」の読み方は？', hint: 'Something you are required to do', options: ['けんり', 'ぎりょく', 'ぎむ', 'にんむ'], correct: 2, explanation: '義務 (ぎむ) = duty / obligation' },
      { id: 'n2-k-4', question: '「環境」の読み方は？', hint: 'Natural surroundings', options: ['かんけい', 'かんきょう', 'かんどう', 'かんしゃ'], correct: 1, explanation: '環境 (かんきょう) = environment / surroundings' },
      { id: 'n2-k-5', question: '「影響」の読み方は？', hint: 'Effect or impact on something', options: ['えいこう', 'かげひびき', 'えいきょう', 'ひびき'], correct: 2, explanation: '影響 (えいきょう) = influence / effect / impact' },
      { id: 'n2-k-6', question: '「複雑」の読み方は？', hint: 'Not simple; has many layers', options: ['かんたん', 'ふくざつ', 'もくざつ', 'へいたん'], correct: 1, explanation: '複雑 (ふくざつ) = complex / complicated' },
      { id: 'n2-k-7', question: '「批判」の読み方は？', hint: 'Negative assessment of something', options: ['ひはん', 'ひじゅん', 'ひかく', 'ひなん'], correct: 0, explanation: '批判 (ひはん) = criticism / critique' },
      { id: 'n2-k-8', question: '「矛盾」の読み方は？', hint: 'When two things cannot both be true', options: ['むじゅん', 'もとん', 'むとん', 'ぼうじゅん'], correct: 0, explanation: '矛盾 (むじゅん) = contradiction / inconsistency' },
      { id: 'n2-k-9', question: '「把握」の読み方は？', hint: 'Understanding/grasping the situation', options: ['はあく', 'わあく', 'はぎょう', 'ぱあく'], correct: 0, explanation: '把握 (はあく) = grasp / understanding / comprehension' },
      { id: 'n2-k-10', question: '「維持」の読み方は？', hint: 'Keeping something as it is', options: ['かいせい', 'いじ', 'ほじ', 'もち'], correct: 1, explanation: '維持 (いじ) = maintenance / preservation / upkeep' },
    ],
    grammar: [
      { id: 'n2-g-1', question: '「規則に___、全員参加が義務です」\n(According to the rules, everyone must participate)', hint: 'In accordance with / based on', options: ['よって', 'ついて', 'おいて', 'とって'], correct: 0, explanation: '〜によって = according to / based on / due to (N2 formal use)' },
      { id: 'n2-g-2', question: '「彼の態度___、周囲の人が困っている」\n(Concerning/surrounding his attitude, people around him are troubled)', hint: 'Concerning / surrounding an issue/dispute', options: ['によって', 'をめぐって', 'にかんして', 'として'], correct: 1, explanation: '〜をめぐって = concerning / surrounding (often used for disputes/issues)' },
      { id: 'n2-g-3', question: '「状況___、計画を変更することもあります」\n(Depending on the situation, we may change the plan)', hint: 'Depending on / in response to', options: ['に応じて', 'にとって', 'について', 'にたいして'], correct: 0, explanation: '〜に応じて = depending on / according to / in response to' },
      { id: 'n2-g-4', question: '「契約___、十分に確認してください」\n(At the time of signing the contract, please confirm thoroughly)', hint: 'At the time of / on the occasion of (formal)', options: ['に際して', 'にあたって', 'において', 'にとって'], correct: 0, explanation: '〜に際して = at the time of / on the occasion of (formal context)' },
      { id: 'n2-g-5', question: '「雨が降っていた___、試合は続けられた」\n(Despite the rain, the game continued)', hint: 'Despite / even though', options: ['から', 'ので', 'にもかかわらず', 'のに'], correct: 2, explanation: '〜にもかかわらず = despite / in spite of / regardless of (formal)' },
      { id: 'n2-g-6', question: '「忙しい___、手伝いを断ることはできない」\n(Just because I\'m busy, I cannot refuse to help)', hint: 'Just because ~ (doesn\'t mean...)', options: ['からといって', 'けれども', 'にもかかわらず', 'ものの'], correct: 0, explanation: '〜からといって = just because ~ (used to refute an assumed conclusion)' },
      { id: 'n2-g-7', question: '「努力した___、結果は思わしくなかった」\n(Although I made efforts, the result wasn\'t satisfactory)', hint: 'Although (partial concession with reservation)', options: ['のに', 'ものの', 'けれど', 'から'], correct: 1, explanation: '〜ものの = although / even though (concedes a fact but adds a reservation)' },
      { id: 'n2-g-8', question: '「ここでタバコを吸う___には行かない」\n(I cannot smoke here — it\'s socially/morally unacceptable)', hint: 'Cannot do (social/moral constraint)', options: ['わけにはいかない', 'ことはできない', 'はずがない', 'ようがない'], correct: 0, explanation: '〜わけにはいかない = cannot do (due to social, moral, or situational reasons)' },
      { id: 'n2-g-9', question: '「彼女の意見___、話し合いは進んだ」\n(Regardless of her opinion/ignoring it, the discussion proceeded)', hint: 'Ignoring / without regard for', options: ['にかかわらず', 'をよそに', 'をめぐって', 'によって'], correct: 1, explanation: '〜をよそに = ignoring / without regard for (someone\'s feelings/concerns)' },
      { id: 'n2-g-10', question: '「彼は失敗___、諦めなかった」\n(He was undeterred by failures and didn\'t give up)', hint: 'Undeterred by / without being stopped by', options: ['をものともせず', 'によって', 'をはじめ', 'にして'], correct: 0, explanation: '〜をものともせず = undeterred by / without being deterred by' },
    ],
    reading: [
      { id: 'n2-r-1', question: '「近年、テレワークの普及により、働き方が大きく変化しています。通勤時間がなくなり、育児や介護との両立がしやすくなった一方で、職場のコミュニケーション不足や孤独感を感じる社員も増えています。」\n\nテレワークのデメリットとして挙げられているのは？', hint: 'What disadvantage is mentioned?', options: ['通勤時間が増えた', 'コミュニケーション不足', '育児がしにくくなった', '給料が減った'], correct: 1, explanation: '職場のコミュニケーション不足や孤独感 = lack of workplace communication and loneliness' },
      { id: 'n2-r-2', question: '「少子高齢化が進む日本では、労働力不足が深刻な問題となっています。政府はこの問題への対策として、女性や高齢者の就労促進、外国人労働者の受け入れ拡大、そしてAIやロボットの活用推進を挙げています。」\n\n政府の対策として挙げられていないのは？', hint: 'Which measure is NOT mentioned?', options: ['女性の就労促進', '外国人労働者の受け入れ', 'AIの活用', '出生率向上策'], correct: 3, explanation: '出生率向上策 (measures to raise birth rate) is not mentioned in the text' },
      { id: 'n2-r-3', question: '「ある調査によると、日本の若者の読書離れが進んでいるという。スマートフォンの普及により、SNSや動画コンテンツに時間を費やす若者が増え、本を読む時間が減ったとされる。しかし、電子書籍の利用者は年々増加しており、読書の形態が変化しているとも考えられる。」\n\nこの文章から読み取れることは？', hint: 'What can be inferred?', options: ['若者は全く本を読まない', '電子書籍の利用者は減っている', '読書の形が変わっている可能性がある', 'スマートフォンは禁止すべきだ'], correct: 2, explanation: '読書の形態が変化しているとも考えられる = it can be thought that the form of reading is changing' },
      { id: 'n2-r-4', question: '「食品ロスとは、本来食べられるにもかかわらず捨てられてしまう食品のことです。日本では年間約600万トンの食品ロスが発生しており、これは国民一人当たり毎日おにぎり1個分に相当します。この問題の解決には、消費者、飲食店、食品メーカーが一体となった取り組みが必要です。」\n\n食品ロスを解決するために必要なことは？', hint: 'What is needed to solve food waste?', options: ['政府だけの取り組み', '消費者だけの努力', '全関係者の連携', '食品の輸入を止める'], correct: 2, explanation: '消費者、飲食店、食品メーカーが一体となった取り組みが必要 = efforts by all parties together are necessary' },
      { id: 'n2-r-5', question: '「インターネット上の情報を鵜呑みにすることは危険です。誰でも情報を発信できる時代だからこそ、情報の真偽を見極めるリテラシーが必要です。信頼できる情報源を確認し、複数の情報を比較するなど、批判的思考が求められています。」\n\nこの文章で強調されていることは？', hint: 'What is emphasized?', options: ['インターネットを使わない', '情報を批判的に見る力', '政府の情報だけ信じる', 'SNSをやめる'], correct: 1, explanation: '情報の真偽を見極めるリテラシー / 批判的思考 = critical thinking and information literacy' },
    ]
  },

  N1: {
    kanji: [
      { id: 'n1-k-1', question: '「躊躇」の読み方は？', hint: 'Hesitating before doing something', options: ['ちゅうちょ', 'じゅうちょ', 'ちゅうてん', 'しゅんじゅん'], correct: 0, explanation: '躊躇 (ちゅうちょ) = hesitation / wavering' },
      { id: 'n1-k-2', question: '「曖昧」の読み方は？', hint: 'Not clear or precise', options: ['あいまい', 'かいめい', 'めいかい', 'あいめい'], correct: 0, explanation: '曖昧 (あいまい) = vague / ambiguous / unclear' },
      { id: 'n1-k-3', question: '「憂鬱」の読み方は？', hint: 'Feeling melancholy or depressed', options: ['ゆうめつ', 'ゆううつ', 'ゆうあつ', 'うゆつ'], correct: 1, explanation: '憂鬱 (ゆううつ) = melancholy / depression / gloom' },
      { id: 'n1-k-4', question: '「逡巡」の読み方は？', hint: 'Going back and forth with indecision', options: ['しゅんじゅん', 'じゅんしゅん', 'しゅんじん', 'すんじゅん'], correct: 0, explanation: '逡巡 (しゅんじゅん) = hesitation / vacillation / indecision' },
      { id: 'n1-k-5', question: '「慈悲」の読み方は？', hint: 'Compassion and mercy', options: ['じひ', 'じびょう', 'しひ', 'しじ'], correct: 0, explanation: '慈悲 (じひ) = mercy / compassion / benevolence' },
      { id: 'n1-k-6', question: '「懸念」の読み方は？', hint: 'Worry or concern about something', options: ['ねんけん', 'けんねん', 'けねん', 'かねん'], correct: 2, explanation: '懸念 (けねん) = concern / worry / apprehension' },
      { id: 'n1-k-7', question: '「洗練」の読み方は？', hint: 'Elegance and refinement', options: ['せんれい', 'せんねん', 'せんれん', 'そうれん'], correct: 2, explanation: '洗練 (せんれん) = refinement / sophistication / polish' },
      { id: 'n1-k-8', question: '「忸怩」の読み方は？', hint: 'A feeling of shame or humiliation', options: ['じくじ', 'にくに', 'にくじ', 'じくに'], correct: 0, explanation: '忸怩 (じくじ) = shame / as in 忸怩たる思い = a shameful feeling' },
      { id: 'n1-k-9', question: '「漸次」の読み方は？', hint: 'Gradually, step by step', options: ['かんじ', 'ぜんじ', 'しんじ', 'ぜんし'], correct: 1, explanation: '漸次 (ぜんじ) = gradually / step by step' },
      { id: 'n1-k-10', question: '「蹂躙」の読み方は？', hint: 'Trampling over / violating rights', options: ['じゅうりん', 'しゅうりん', 'じゅりん', 'りゅうじん'], correct: 0, explanation: '蹂躙 (じゅうりん) = trampling / violation / ravaging' },
    ],
    grammar: [
      { id: 'n1-g-1', question: '「その事実を知る___、もう後悔してもおそかった」\n(Having reached the point of knowing that fact, it was already too late to regret)', hint: 'Having reached the point of (often implying too late)', options: ['に至って', 'にあって', 'において', 'にとって'], correct: 0, explanation: '〜に至って = having reached the point of (implies a critical/final turning point)' },
      { id: 'n1-g-2', question: '「この表彰___、これまでの努力が報われたと感じた」\n(With this award, I felt my efforts were rewarded)', hint: 'By means of / with (formal)', options: ['をもって', 'によって', 'において', 'にて'], correct: 0, explanation: '〜をもって = with / by means of (formal; also used for "as of [date]")' },
      { id: 'n1-g-3', question: '「彼___、この困難な状況でも諦めなかった」\n(Not only him, but others also didn\'t give up even in difficulty)', hint: 'Not only... but also (formal/written)', options: ['にかぎらず', 'のみならず', 'だけでなく', 'はもとより'], correct: 1, explanation: '〜のみならず = not only... but also (formal/written register)' },
      { id: 'n1-g-4', question: '「必要___、いつでも連絡してください」\n(If/given that it is necessary, please contact me anytime)', hint: 'If such is the case / given that (formal)', options: ['とあれば', 'とすれば', 'とすると', 'ならば'], correct: 0, explanation: '〜とあれば = if such is the case / given that (formal/written)' },
      { id: 'n1-g-5', question: '「結果の___、最善を尽くすことが重要だ」\n(Regardless of the result, doing one\'s best is important)', hint: 'Regardless of / no matter what', options: ['いかんによらず', 'にもかかわらず', 'をよそに', 'をよそにして'], correct: 0, explanation: '〜のいかんによらず = regardless of / irrespective of' },
      { id: 'n1-g-6', question: '「親の心配___、子供は遊んでばかりいる」\n(Ignoring the parents\' worry, the child does nothing but play)', hint: 'Without regard for / ignoring others\' feelings', options: ['をよそに', 'をもって', 'にたいして', 'にかんして'], correct: 0, explanation: '〜をよそに = ignoring / without regard for (typically others\' feelings or concerns)' },
      { id: 'n1-g-7', question: '「あの選手に勝った___、次の試合はもっと大変だ」\n(Now that I\'ve beaten that player, the next match will be even harder)', hint: 'Now that / since (commitment/consequence)', options: ['が最後', 'からには', 'とあれば', 'にしては'], correct: 1, explanation: '〜からには = now that / since (implies commitment to a natural conclusion)' },
      { id: 'n1-g-8', question: '「研究の___、多くのボランティアにご協力いただきました」\n(Alongside the research, many volunteers helped us)', hint: 'Alongside / while also doing another activity', options: ['かたわら', 'ついでに', 'がてら', 'ながら'], correct: 0, explanation: '〜かたわら = alongside / while also doing (main activity + secondary)' },
      { id: 'n1-g-9', question: '「彼が一度決めた___、誰も変えることはできない」\n(Once he has decided, no one can change it)', hint: 'Once X happens, that\'s final', options: ['が最後', 'からには', 'とあれば', 'にして'], correct: 0, explanation: '〜が最後 = once X happens, that\'s it / everything is over' },
      { id: 'n1-g-10', question: '「彼女は医師である___、患者の立場で物事を考える」\n(Although being a doctor, she thinks from the patient\'s perspective)', hint: 'Despite being / although (contrast with expected)', options: ['にして', 'にしては', 'としては', 'でありながら'], correct: 3, explanation: '〜でありながら = although being / despite being (contrast with expected behavior)' },
    ],
    reading: [
      { id: 'n1-r-1', question: '「言語はただのコミュニケーションツールではなく、その社会の文化や価値観を映す鏡でもある。ある言語には他の言語に翻訳しにくい概念が存在し、それは長年にわたってその文化が育んできたものの見方を示している。例えば日本語の「木漏れ日」や「物の哀れ」などは、日本文化特有の感性を反映していると言えるだろう。」\n\nこの文章の主張は何か？', hint: "Author's main argument", options: ['日本語は翻訳できない', '言語は文化を反映している', '日本文化は優れている', 'コミュニケーションに言語は不要'], correct: 1, explanation: '言語はその社会の文化や価値観を映す鏡 = language is a mirror reflecting culture and values' },
      { id: 'n1-r-2', question: '「グローバル化が進む現代においても、地域固有の文化や伝統が失われつつある。均一化が進む世界の中で、多様性を保つことの重要性は増している。しかし、伝統の維持と時代への適応のバランスをどのように取るかは、各社会が直面する難題である。」\n\nこの文章で提起されている問題は？', hint: 'What problem is raised in the passage?', options: ['グローバル化を止めるべき', '伝統維持と時代適応のバランス', '文化の均一化は良いこと', '地域文化は不要'], correct: 1, explanation: '伝統の維持と時代への適応のバランスをどのように取るか = how to balance tradition preservation with adapting to the times' },
      { id: 'n1-r-3', question: '「人工知能の急速な発展は、社会に恩恵をもたらす一方、雇用の喪失や格差拡大などの問題をもたらす可能性がある。技術の恩恵を社会全体で享受するためには、テクノロジーリテラシー教育の普及や、社会保障制度の再設計が不可欠であろう。」\n\n筆者はAIについてどのような立場か？', hint: "What is the author's stance on AI?", options: ['AI開発は禁止すべき', 'AIに問題はない', 'AIの恩恵と問題の両面を認識', 'AIより人間が優れている'], correct: 2, explanation: '恩恵をもたらす一方、問題をもたらす可能性がある = balanced view recognizing both benefits and problems' },
      { id: 'n1-r-4', question: '「行動経済学によれば、人間の意思決定は合理的なものとは限らず、様々な認知バイアスの影響を受けている。例えば、現在の利益を将来の利益より過大評価する「現在バイアス」や、損失を利益より強く感じる「損失回避」などが知られている。」\n\n「現在バイアス」とはどういう意味か？', hint: 'What does "present bias" mean here?', options: ['現在の損失を過大評価する', '現在の利益を将来の利益より重視する', '過去の経験を重視する', '将来の利益を優先する'], correct: 1, explanation: '現在の利益を将来の利益より過大評価する = overvaluing current benefits compared to future benefits' },
      { id: 'n1-r-5', question: '「民主主義の危機が叫ばれる現代において、その根本的な問題は情報の氾濫と分断にある。多様な情報源が存在する一方で、人々は自分の信念を確認する情報だけを選び取る「エコーチェンバー」に閉じこもりがちである。」\n\n「エコーチェンバー」の意味は？', hint: 'What does "echo chamber" mean in this context?', options: ['音楽を楽しむ空間', '自分の考えを確認する情報だけ得る環境', '政治討論の場', '公共の議論スペース'], correct: 1, explanation: '自分の信念を確認する情報だけを選び取る環境 = environment where one only selects information confirming one\'s own beliefs' },
    ]
  }
};

export const getQuestions = (level, category, count = 10) => {
  const pool = questions[level]?.[category] || [];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
};

export const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
export const CATEGORIES = ['kanji', 'grammar', 'reading'];

export const LEVEL_XP = { N5: 10, N4: 15, N3: 20, N2: 30, N1: 50 };

export const RANKS = [
  { min: 0, title: '初心者', titleEn: 'Beginner', color: '#64748b' },
  { min: 100, title: '学習者', titleEn: 'Learner', color: '#22c55e' },
  { min: 300, title: '努力家', titleEn: 'Hard Worker', color: '#3b82f6' },
  { min: 600, title: '上級者', titleEn: 'Advanced', color: '#a855f7' },
  { min: 1000, title: '達人', titleEn: 'Expert', color: '#f59e0b' },
  { min: 2000, title: '忍者', titleEn: 'Ninja', color: '#ef4444' },
];

export const getRank = (xp) => {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (xp >= RANKS[i].min) return RANKS[i];
  }
  return RANKS[0];
};

export default questions;
