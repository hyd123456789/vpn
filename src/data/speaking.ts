import type { SpeakingTask, Language, Level } from '@/types/index'

const enTasks: Record<Level, Omit<SpeakingTask, 'id' | 'language' | 'level'>[]> = {
  A1: [
    { prompt: 'Introduce yourself simply', targetText: 'Hello. My name is John. I am from the USA. I am a student.', difficulty: 1 },
    { prompt: 'Say what you like to eat', targetText: 'I like apples and bananas. I also like rice and fish. My favorite food is pizza.', difficulty: 1 },
    { prompt: 'Describe your daily routine', targetText: 'I wake up at seven. I eat breakfast at eight. I go to school at nine. I go home at four.', difficulty: 2 },
    { prompt: 'Talk about your family', targetText: 'My family has four people. My father, my mother, my sister, and me. We are a happy family.', difficulty: 2 },
    { prompt: 'Describe today\'s weather', targetText: 'Today is Monday. It is sunny and warm. I like sunny days.', difficulty: 1 },
  ],
  A2: [
    { prompt: 'Describe your hobby in detail', targetText: 'In my free time, I enjoy reading books. I especially like novels and history books. Reading helps me relax after a long day at work.', difficulty: 2 },
    { prompt: 'Tell about your last weekend', targetText: 'Last Saturday, I went to the park with my friends. We played tennis and had a picnic. The weather was beautiful and we had a wonderful time.', difficulty: 2 },
    { prompt: 'Describe your favorite place', targetText: 'My favorite place is a small cafe near my house. It has comfortable chairs, good music, and great coffee. I often go there to read and relax.', difficulty: 3 },
    { prompt: 'Explain why you want to learn English', targetText: 'I want to learn English because it is an international language. I would like to travel abroad and make friends from different countries. English will help me in my career too.', difficulty: 3 },
    { prompt: 'Describe someone you admire', targetText: 'I admire my mother very much. She is kind, patient, and hardworking. She always encourages me to follow my dreams and never gives up.', difficulty: 3 },
  ],
  B1: [
    { prompt: 'Describe a memorable experience from your childhood', targetText: 'One of my most memorable childhood experiences was when my family visited the beach for the first time. I remember being amazed by the vast ocean and spending hours building sandcastles with my brother.', difficulty: 4 },
    { prompt: 'Discuss the advantages and disadvantages of technology', targetText: 'Technology has made our lives more convenient in many ways. We can communicate instantly with people around the world and access information easily. However, it has also created new challenges, such as privacy concerns and reduced face-to-face interaction.', difficulty: 4 },
    { prompt: 'Describe your ideal job', targetText: 'My ideal job would be one that combines creativity with meaningful work. I want to feel challenged but also have a good work-life balance. Ideally, I would be able to travel sometimes and meet interesting people.', difficulty: 4 },
    { prompt: 'Talk about an important decision you have made', targetText: 'One of the most important decisions I have made was choosing my university major. I spent a lot of time thinking about my interests and career goals. Although it was a difficult choice, I believe I made the right decision.', difficulty: 4 },
    { prompt: 'Describe a skill you would like to learn', targetText: 'I would really like to learn how to play the piano. Music has always fascinated me, and I think playing an instrument would be both relaxing and rewarding. I hope to start taking lessons soon.', difficulty: 3 },
  ],
  B2: [
    { prompt: 'Discuss the impact of climate change on society', targetText: 'Climate change represents one of the most pressing challenges of our time. Rising temperatures, extreme weather events, and rising sea levels threaten ecosystems and human communities worldwide. Addressing this requires immediate and concerted action from governments, businesses, and individuals.', difficulty: 5 },
    { prompt: 'Describe a book that has influenced you deeply', targetText: 'The book that has influenced me most profoundly is probably "To Kill a Mockingbird" by Harper Lee. It explores themes of justice, morality, and empathy through the eyes of a child. The characters and their struggles made me reflect deeply on my own values.', difficulty: 5 },
    { prompt: 'Argue for or against the importance of a university education', targetText: 'While university education is not the only path to success, I believe it remains incredibly valuable. Beyond acquiring knowledge, university teaches critical thinking, research skills, and provides opportunities for personal growth and networking that are difficult to find elsewhere.', difficulty: 5 },
    { prompt: 'Describe a scientific discovery that has changed the world', targetText: 'The discovery of antibiotics revolutionized medicine and fundamentally changed human history. Before antibiotics, simple infections were often fatal. Today, we take them for granted, but their discovery represents one of humanity\'s greatest medical achievements.', difficulty: 5 },
    { prompt: 'Discuss the role of art in modern society', targetText: 'Art serves a vital function in modern society by challenging our assumptions, expressing cultural values, and providing emotional resonance. Whether through visual arts, music, literature, or performance, art helps us understand ourselves and the world we inhabit.', difficulty: 5 },
  ],
  C1: [
    { prompt: 'Analyze the philosophical implications of artificial intelligence', targetText: 'The development of artificial intelligence raises profound philosophical questions about consciousness, identity, and what it means to be human. As machines become increasingly sophisticated in simulating human thought and behavior, we must confront fundamental questions about the nature of intelligence itself and reconsider our unique place in the universe.', difficulty: 6 },
    { prompt: 'Discuss the ethics of genetic engineering in humans', targetText: 'The prospect of genetic engineering in humans raises profound ethical dilemmas that society must carefully consider. While the potential to eliminate hereditary diseases is undeniably compelling, we must also grapple with the implications of designer babies, genetic inequality, and the potential for unforeseen consequences.', difficulty: 6 },
    { prompt: 'Evaluate the impact of globalization on cultural identity', targetText: 'Globalization has created unprecedented cultural exchange, but it has also raised concerns about cultural homogenization and the erosion of local traditions. The tension between global interconnectedness and cultural identity represents one of the defining dynamics of our contemporary world.', difficulty: 6 },
    { prompt: 'Analyze the future of work in the digital age', targetText: 'The digital revolution is transforming the nature of work in ways that are both exhilarating and deeply concerning. While automation promises greater efficiency and productivity, it also threatens to displace millions of workers and exacerbate economic inequality.', difficulty: 6 },
    { prompt: 'Discuss the philosophical concept of happiness', targetText: 'The question of what constitutes true happiness has occupied philosophers for millennia. While some argue that happiness lies in the pursuit of pleasure, others maintain that it is found in virtue, meaning, or the fulfillment of one\'s potential.', difficulty: 6 },
  ],
  C2: [
    { prompt: 'Deliver a persuasive argument on existential risk mitigation', targetText: 'The mitigation of existential risks should be among humanity\'s highest priorities, yet it remains tragically underfunded and underappreciated. Whether from nuclear war, pandemic disease, unaligned artificial intelligence, or catastrophic climate change, the potential for civilization-level destruction demands our urgent attention.', difficulty: 7 },
    { prompt: 'Analyze the paradox of democracy in the information age', targetText: 'We find ourselves in a curious paradox: never have citizens had such unprecedented access to information, yet never have democratic institutions seemed so fragile and vulnerable. The democratization of information, which should empower citizens, has instead empowered demagogues and undermined shared reality itself.', difficulty: 7 },
    { prompt: 'Discuss the metaphysical implications of quantum physics', targetText: 'Quantum physics has profoundly challenged our classical intuitions about reality, suggesting that the universe may be fundamentally stranger than we ever imagined. The observer effect, entanglement, and the probabilistic nature of quantum phenomena force us to reconsider deeply held assumptions about causality, objectivity, and the nature of existence itself.', difficulty: 7 },
    { prompt: 'Evaluate the legacy of colonialism in the 21st century', targetText: 'The legacy of colonialism continues to shape our world in ways that are both obvious and insidious. Beyond the political boundaries drawn by colonial powers, the economic exploitation, cultural destruction, and racial hierarchies established during the colonial era continue to reverberate through contemporary societies.', difficulty: 7 },
    { prompt: 'Deliver a speech on the future of human civilization', targetText: 'We stand at an unprecedented moment in human history. For the first time, we possess both the technological power to transform our civilization and the existential awareness of our vulnerability. The choices we make today will reverberate not merely through our own lifetimes, but through the entire future of our species.', difficulty: 7 },
  ],
}

const jaTasks: Record<Level, Omit<SpeakingTask, 'id' | 'language' | 'level'>[]> = {
  A1: [
    { prompt: '簡単な自己紹介をしてください', targetText: 'はじめまして。田中です。日本から来ました。学生です。よろしくお願いします。', difficulty: 1 },
    { prompt: '好きな食べ物について話してください', targetText: '私はりんごとみかんが好きです。魚とご飯も好きです。一番好きな食べ物は寿司です。', difficulty: 1 },
    { prompt: '毎日の予定を話してください', targetText: '私は朝七時に起きます。八時に朝ご飯を食べます。九時に学校に行きます。午後四時に家に帰ります。', difficulty: 2 },
    { prompt: '家族について話してください', targetText: '私の家族は四人です。父、母、姉、そして私です。私たちは幸せな家族です。', difficulty: 2 },
    { prompt: '今日の天気について話してください', targetText: '今日は月曜日です。天気は晴れで、暖かいです。晴れの日が好きです。', difficulty: 1 },
  ],
  A2: [
    { prompt: '趣味について詳しく話してください', targetText: '暇な時、私は本を読むのが好きです。特に小説と歴史の本が好きです。読書は長い一日の仕事の後、リラックスするのに役立ちます。', difficulty: 2 },
    { prompt: '先週末の出来事について話してください', targetText: '先週の土曜日、友達と公園に行きました。テニスをして、ピクニックをしました。天気が良くて、とても素晴らしい時間を過ごしました。', difficulty: 2 },
    { prompt: '好きな場所について話してください', targetText: '私の好きな場所は家の近くにある小さなカフェです。居心地の良い椅子、素敵な音楽、美味しいコーヒーがあります。よく読書をしに行きます。', difficulty: 3 },
    { prompt: '日本語を学びたい理由について話してください', targetText: '日本語を学びたいのは、日本の文化に興味があるからです。日本に旅行に行きたいです。そして、日本語ができると仕事でも役に立つと思います。', difficulty: 3 },
    { prompt: '尊敬する人について話してください', targetText: '私は母をとても尊敬しています。彼女は優しくて、忍耐強く、勤勉です。いつも私が夢を追うよう励ましてくれます。', difficulty: 3 },
  ],
  B1: [
    { prompt: '子供の頃の思い出について話してください', targetText: '子供の頃の一番思い出深い経験は、家族で初めて海へ行ったことです。広大な海に驚いて、兄弟と何時間も砂浜で城を作って遊んだのを覚えています。', difficulty: 4 },
    { prompt: 'テクノロジーの長所と短所について話してください', targetText: 'テクノロジーは私たちの生活を多くの面で便利にしました。世界中の人々と即座にコミュニケーションを取り、情報に簡単にアクセスできます。しかし、プライバシーの問題や対面での交流の減少といった新たな課題も生み出しました。', difficulty: 4 },
    { prompt: '理想の仕事について話してください', targetText: '私の理想の仕事は、創造性と有意義な仕事を組み合わせたものです。挑戦を感じながらも、ワークライフバランスを保ちたいです。できれば時々旅行をして、面白い人々に会いたいです。', difficulty: 4 },
    { prompt: 'あなたが下した重要な決定について話してください', targetText: '私が下した最も重要な決定の一つは、大学の専攻を選んだことです。興味や将来のキャリアの目標について多くの時間を考えました。難しい選択でしたが、正しい決断をしたと思います。', difficulty: 4 },
    { prompt: '学んでみたいスキルについて話してください', targetText: 'ピアノを弾くことをぜひ学びたいです。音楽にはいつも魅了されてきました。楽器を弾くことはリラックスできる上に、やりがいもあると思います。近いうちにレッスンを受けたいです。', difficulty: 3 },
  ],
  B2: [
    { prompt: '気候変動が社会に与える影響について話してください', targetText: '気候変動は私たちの時代の最も差し迫った課題の一つです。気温の上昇、異常気象、海面上昇は世界中の生態系と人間社会を脅かしています。これに対処するには、政府、企業、個人の即時かつ協調的な行動が必要です。', difficulty: 5 },
    { prompt: '深く影響を受けた本について話してください', targetText: '私に最も深い影響を与えた本は、ハーパー・リーの「アラバマ物語」です。子供の視点を通して正義、道徳、共感のテーマを描いています。登場人物たちとその闘いは、自分自身の価値観について深く考えさせてくれました。', difficulty: 5 },
    { prompt: '大学教育の重要性について賛成または反対の立場から話してください', targetText: '大学教育は成功への唯一の道ではありませんが、それでも非常に価値があると信じています。知識を身につけるだけでなく、批判的思考や研究スキルを養い、他では得難い個人的成長と人脈形成の機会を提供してくれます。', difficulty: 5 },
    { prompt: '世界を変えた科学的発見について話してください', targetText: '抗生物質の発見は医学に革命をもたらし、人類の歴史を根本的に変えました。抗生物質が登場する前は、単純な感染症がしばしば致命的でした。今日では当然のように思われますが、その発見は人類の最も偉大な医学的業績の一つです。', difficulty: 5 },
    { prompt: '現代社会における芸術の役割について話してください', targetText: '芸術は私たちの前提に挑戦し、文化的価値を表現し、感情的な共鳴を提供することで、現代社会において重要な機能を果たしています。視覚芸術、音楽、文学、パフォーマンスを通じて、芸術は自分自身や私たちの住む世界を理解する助けとなります。', difficulty: 5 },
  ],
  C1: [
    { prompt: '人工知能の哲学的意味合いについて分析してください', targetText: '人工知能の発展は、意識、アイデンティティ、そして人間であることの意味について、深刻な哲学的問題を提起しています。機械が人間の思考や行動をますます洗練された形でシミュレーションするようになるにつれ、知性そのものの本質について根本的な問いに直面し、宇宙における私たちの独特な位置を再考しなければなりません。', difficulty: 6 },
    { prompt: '人間の遺伝子操作の倫理について話してください', targetText: '人間の遺伝子操作の可能性は、社会が注意深く考慮しなければならない深刻な倫理的ジレンマを提起しています。遺伝性疾患を排除する可能性は否定的ですが、デザイナーベイビー、遺伝的不平等、予期せぬ結果の可能性にも取り組まなければなりません。', difficulty: 6 },
    { prompt: '文化的アイデンティティに対するグローバリゼーションの影響を評価してください', targetText: 'グローバリゼーションは前例のない文化交流を生み出しましたが、同時に文化の均質化や地域の伝統の崩壊に関する懸念も引き起こしています。世界的な相互接続性と文化的アイデンティティの間の緊張関係は、現代世界の決定的なダイナミズムの一つです。', difficulty: 6 },
    { prompt: 'デジタル時代の仕事の将来について分析してください', targetText: 'デジタル革命は、刺激的であると同時に深刻な懸念を引き起こす形で、仕事の性質を変えています。自動化は効率と生産性の向上を約束しますが、何百万人もの労働者の職を奪い、経済的不平等を悪化させる可能性もあります。', difficulty: 6 },
    { prompt: '幸福の哲学的概念について話してください', targetText: '真の幸福が何から成るのかという問題は、何千年もの間、哲学者たちを占めてきました。幸福は快楽の追求にあると主張する人もいれば、徳、意味、または自分の可能性の実現にあると主張する人もいます。', difficulty: 6 },
  ],
  C2: [
    { prompt: '存在的リスク軽減についての説得力のある主張をしてください', targetText: '存在的リスクの軽減は人類の最優先事項の一つであるべきですが、悲しいかな、資金も注目も十分ではありません。核戦争、パンデミック、調整の取れていない人工知能、あるいは壊滅的な気候変動など、文明レベルの破壊の可能性は私たちの緊急の注意を要求しています。', difficulty: 7 },
    { prompt: '情報化時代における民主主義のパラドックスを分析してください', targetText: '私たちは奇妙なパラドックスの中にいます。これまでになく情報にアクセスできるようになった一方で、民主主義制度はかつてないほど脆弱で脆弱に見えます。市民を力づけるべき情報の民主化は、逆に扇動家を力づけ、共有された現実そのものを損なっています。', difficulty: 7 },
    { prompt: '量子物理学の形而上学的意味合いについて話してください', targetText: '量子物理学は、現実についての私たちの古典的な直感を深く挑戦し、宇宙が根本的に私たちの想像よりも奇妙であることを示唆しています。観測者効果、量子もつれ、量子現象の確率的性質は、因果性、客観性、存在そのものの性質についての深く根ざした仮定を再考するよう私たちに迫ります。', difficulty: 7 },
    { prompt: '21世紀における植民地主義の遺産を評価してください', targetText: '植民地主義の遺産は、明らかな形でも陰険な形でも、私たちの世界を形作り続けています。植民地勢力によって描かれた政治的境界線を超えて、植民地時代に確立された経済的搾取、文化的破壊、人種的ヒエラルキーは、現代社会全体に反響し続けています。', difficulty: 7 },
    { prompt: '人類文明の将来についてのスピーチをしてください', targetText: '私たちは人類史上前例のない瞬間に立っています。初めて、文明を変える技術的力と、自分たちの脆弱性についての存在的認識の両方を持っています。私たちが今日下す選択は、自分自身の人生だけでなく、人類の将来全体に反響するでしょう。', difficulty: 7 },
  ],
}

const koTasks: Record<Level, Omit<SpeakingTask, 'id' | 'language' | 'level'>[]> = {
  A1: [
    { prompt: '간단한 자기소개를 해주세요', targetText: '안녕하세요. 저는 김민지입니다. 한국에서 왔습니다. 학생입니다. 만나서 반갑습니다.', difficulty: 1 },
    { prompt: '좋아하는 음식에 대해 이야기해 주세요', targetText: '저는 사과와 오렌지를 좋아합니다. 생선과 밥도 좋아해요. 제일 좋아하는 음식은 불고기예요.', difficulty: 1 },
    { prompt: '매일 하는 일에 대해 이야기해 주세요', targetText: '저는 아침 일곱 시에 일어나요. 여덟 시에 아침을 먹어요. 아홉 시에 학교에 가요. 오후 네 시에 집에 와요.', difficulty: 2 },
    { prompt: '가족에 대해 이야기해 주세요', targetText: '제 가족은 네 명입니다. 아버지, 어머니, 언니, 그리고 저예요. 저희는 행복한 가족입니다.', difficulty: 2 },
    { prompt: '오늘 날씨에 대해 이야기해 주세요', targetText: '오늘은 월요일입니다. 날씨는 맑고 따뜻해요. 저는 맑은 날을 좋아해요.', difficulty: 1 },
  ],
  A2: [
    { prompt: '취미에 대해 자세히 이야기해 주세요', targetText: '여가 시간에 저는 책 읽는 것을 좋아해요. 특히 소설과 역사책을 좋아해요. 독서는 긴 하루 일과 후에 긴장을 푸는 데 도움이 돼요.', difficulty: 2 },
    { prompt: '지난 주말에 대해 이야기해 주세요', targetText: '지난 토요일에 친구들과 공원에 갔어요. 테니스를 치고 피크닉을 했어요. 날씨가 좋아서 정말 즐거운 시간을 보냈어요.', difficulty: 2 },
    { prompt: '좋아하는 장소에 대해 이야기해 주세요', targetText: '제가 좋아하는 장소는 집 근처에 있는 작은 카페예요. 편안한 의자와 좋은 음악, 맛있는 커피가 있어요. 저는 종종 책을 읽으러 거기에 가요.', difficulty: 3 },
    { prompt: '한국어를 배우고 싶은 이유에 대해 이야기해 주세요', targetText: '한국어를 배우고 싶은 이유는 한국 문화에 관심이 있기 때문이에요. 한국에 여행도 가고 싶고, 다른 나라 사람들과도 친구가 되고 싶어요. 한국어는 제 경력에도 도움이 될 거예요.', difficulty: 3 },
    { prompt: '존경하는 사람에 대해 이야기해 주세요', targetText: '저는 어머니를 아주 존경해요. 어머니는 친절하고 인내심이 많으며 부지런하세요. 어머니는 항상 제가 꿈을 향해 나아가도록 격려해 주시고 결코 포기하지 않으세요.', difficulty: 3 },
  ],
  B1: [
    { prompt: '어린 시절의 기억에 남는 경험에 대해 이야기해 주세요', targetText: '제 어린 시절의 가장 기억에 남는 경험 중 하나는 가족과 함께 처음으로 바다에 갔을 때입니다. 광활한 바다에 놀란 형과 함께 몇 시간이나 모래성을 만들며 놀았던 기억이 생생합니다.', difficulty: 4 },
    { prompt: '기술의 장점과 단점에 대해 이야기해 주세요', targetText: '기술은 우리 삶을 여러 면에서 더 편리하게 만들었습니다. 전 세계 사람들과 즉시 의사소통할 수 있고 정보에 쉽게 접근할 수 있습니다. 하지만 사생활 문제나 대면 교류의 감소와 같은 새로운 도전 과제도 만들었습니다.', difficulty: 4 },
    { prompt: '당신의 이상적인 직업에 대해 이야기해 주세요', targetText: '제 이상적인 직업은 창의성과 의미 있는 일을 결합한 것입니다. 도전을 느끼면서도 좋은 일과 삶의 균형을 유지하고 싶어요. 이상적으로는 가끔 여행도 하고 흥미로운 사람들을 만나고 싶습니다.', difficulty: 4 },
    { prompt: '당신이 내린 중요한 결정에 대해 이야기해 주세요', targetText: '제가 내린 가장 중요한 결정 중 하나는 대학 전공을 선택한 것입니다. 저는 제 관심사와 진로 목표에 대해 많은 시간을 고민했습니다. 비록 어려운 선택이었지만, 저는 올바른 결정을 내렸다고 믿습니다.', difficulty: 4 },
    { prompt: '배우고 싶은 기술에 대해 이야기해 주세요', targetText: '저는 정말로 피아노를 배우고 싶습니다. 음악은 항상 저를 매료시켰고, 악기를 연주하는 것은 편안하면서도 보람 있는 일일 것이라고 생각합니다. 곧 레슨을 받기 시작했으면 좋겠어요.', difficulty: 3 },
  ],
  B2: [
    { prompt: '기후 변화가 사회에 미치는 영향에 대해 이야기해 주세요', targetText: '기후 변화는 우리 시대의 가장 시급한 과제 중 하나를 나타냅니다. 기온 상승, 극한 기상 현상, 해수면 상승은 전 세계 생태계와 인간 공동체를 위협하고 있습니다. 이를 해결하기 위해서는 정부, 기업, 개인의 즉각적이고 협력적인 행동이 필요합니다.', difficulty: 5 },
    { prompt: '당신에게 깊은 영향을 준 책에 대해 이야기해 주세요', targetText: '저에게 가장 깊은 영향을 준 책은 아마도 하퍼 리의 "앵무새 죽이기"일 것입니다. 이 책은 아이의 시선을 통해 정의, 도덕, 공감의 주제를 탐구합니다. 등장인물들과 그들의 고투는 저 자신의 가치관에 대해 깊이 생각하게 만들었습니다.', difficulty: 5 },
    { prompt: '대학 교육의 중요성에 대해 찬성 또는 반대 입장을 이야기해 주세요', targetText: '대학 교육이 성공으로 가는 유일한 길은 아니지만, 여전히 매우 가치가 있다고 저는 믿습니다. 지식을 습득하는 것 이상으로, 대학은 비판적 사고와 연구 기술을 가르치며, 다른 곳에서는 찾기 어려운 개인적 성장과 인맥 형성의 기회를 제공합니다.', difficulty: 5 },
    { prompt: '세상을 바꾼 과학적 발견에 대해 이야기해 주세요', targetText: '항생제의 발견은 의학에 혁명을 일으켰고 인류 역사를 근본적으로 변화시켰습니다. 항생제가 있기 전에는 단순한 감염도 종종 치명적이었습니다. 오늘날 우리는 당연하게 여기지만, 그 발견은 인류의 가장 위대한 의학적 업적 중 하나를 나타냅니다.', difficulty: 5 },
    { prompt: '현대 사회에서 예술의 역할에 대해 이야기해 주세요', targetText: '예술은 우리의 가정에 도전하고, 문화적 가치를 표현하며, 정서적 울림을 제공함으로써 현대 사회에서 중요한 기능을 수행합니다. 시각 예술, 음악, 문학, 공연을 통해 예술은 우리 자신과 우리가 살고 있는 세계를 이해하도록 돕습니다.', difficulty: 5 },
  ],
  C1: [
    { prompt: '인공 지능의 철학적 의미에 대해 분석해 주세요', targetText: '인공 지능의 발전은 의식, 정체성, 인간으로 산다는 것이 무엇을 의미하는지에 대한 심오한 철학적 질문들을 제기합니다. 기계가 인간의 생각과 행동을 점점 더 정교하게 시뮬레이션하게 됨에 따라, 우리는 지능 그 자체의 본성에 관한 근본적인 질문들에 직면해야 하며, 우주에서의 우리의 독특한 위치를 재고해야 합니다.', difficulty: 6 },
    { prompt: '인간 유전자 조작의 윤리학에 대해 이야기해 주세요', targetText: '인간 유전자 조작의 전망은 사회가 신중하게 고려해야 하는 깊은 윤리적 딜레마를 제기합니다. 유전병을 제거할 수 있는 잠재력은 부인할 수 없이 매력적이지만, 우리는 또한 맞춤형 아기, 유전적 불평등, 예기치 못한 결과의 가능성과 씨름해야 합니다.', difficulty: 6 },
    { prompt: '문화적 정체성에 대한 세계화의 영향을 평가해 주세요', targetText: '세계화는 전례 없는 문화 교류를 창출했지만, 문화적 획일화와 지역 전통의 쇠퇴에 대한 우려도 제기했습니다. 세계적 상호연결성과 문화적 정체성 사이의 긴장은 우리 현대 세계의 결정적인 역학 관계 중 하나를 나타냅니다.', difficulty: 6 },
    { prompt: '디지털 시대의 노동의 미래에 대해 분석해 주세요', targetText: '디지털 혁명은 짜릿하면서도 깊은 우려를 자아내는 방식으로 노동의 본질을 변화시키고 있습니다. 자동화는 더 큰 효율성과 생산성을 약속하지만, 또한 수백만 명의 노동자를 대체하고 경제적 불평등을 악화시킬 수 있습니다.', difficulty: 6 },
    { prompt: '행복의 철학적 개념에 대해 이야기해 주세요', targetText: '진정한 행복이 무엇으로 구성되는지에 대한 질문은 수천 년 동안 철학자들을 사로잡았습니다. 쾌락 추구에 행복이 있다고 주장하는 사람들도 있는 반면, 덕, 의미, 혹은 자신의 잠재력 실현에 있다고 주장하는 사람들도 있습니다.', difficulty: 6 },
  ],
  C2: [
    { prompt: '실존적 위험 완화에 관한 설득력 있는 주장을 전하세요', targetText: '실존적 위험의 완화는 인류의 최우선 과제 중 하나여야 하지만, 안타깝게도 자금도 지원도 턱없이 부족합니다. 핵전쟁, 팬데믹 질병, 정렬되지 않은 인공지능, 혹은 파괴적인 기후 변화로부터 비롯되는 문명 수준의 파괴 가능성은 우리의 긴급한 관심을 요구합니다.', difficulty: 7 },
    { prompt: '정보 시대에서 민주주의의 역설을 분석하세요', targetText: '우리는 기이한 역설 속에 있습니다. 시민들이 정보에 이처럼 전례 없이 접근하게 된 적은 결코 없었으면서도, 민주주의 제도는 그 어느 때보다 취약하고 연약해 보입니다. 시민들에게 힘을 실어주어야 할 정보의 민주화는 오히려 선동가들에게 힘을 실어주며 공유된 현실 자체를 훼손했습니다.', difficulty: 7 },
    { prompt: '양자 물리학의 형이상학적 함의에 대해 이야기하세요', targetText: '양자 물리학은 현실에 대한 우리의 고전적 직관을 심오하게 도전하며, 우주가 근본적으로 우리가 상상했던 것보다 더 이상할 수 있다는 것을 시사합니다. 관찰자 효과, 얽힘, 양자 현상의 확률적 성질은 인과성, 객관성, 존재 그 자체의 본성에 관한 깊이 자리 잡은 가정들을 재고하도록 우리를 강요합니다.', difficulty: 7 },
    { prompt: '21세기 식민지주의의 유산을 평가하세요', targetText: '식민지주의의 유산은 분명한 방식으로도 그리고 교활한 방식으로도 우리 세계를 계속해서 형성하고 있습니다. 식민지 열강들이 그린 정치적 경계를 넘어, 식민지 시대에 확립된 경제적 착취, 문화적 파괴, 인종적 위계질서는 현대 사회 전체에 계속해서 메아리치고 있습니다.', difficulty: 7 },
    { prompt: '인류 문명의 미래에 관한 연설을 전하세요', targetText: '우리는 인류 역사에서 전례 없는 순간에 서 있습니다. 처음으로 우리 문명을 변화시킬 기술적 힘과 우리 자신의 취약성에 관한 실존적 인식을 동시에 갖게 되었습니다. 우리가 오늘 내리는 선택들은 단지 우리 자신의 일생에 그치지 않고 우리 종의 전체 미래를 통해 메아리칠 것입니다.', difficulty: 7 },
  ],
}

function toTasks(lang: Language, level: Level): SpeakingTask[] {
  const map = lang === 'en' ? enTasks : lang === 'ja' ? jaTasks : koTasks
  return map[level].map((t, idx) => ({
    id: `speaking-${lang}-${level}-${idx + 1}`,
    ...t,
    language: lang,
    level,
  }))
}

export const speakingTasks: SpeakingTask[] = [
  ...toTasks('en', 'A1'),
  ...toTasks('en', 'A2'),
  ...toTasks('en', 'B1'),
  ...toTasks('en', 'B2'),
  ...toTasks('en', 'C1'),
  ...toTasks('en', 'C2'),
  ...toTasks('ja', 'A1'),
  ...toTasks('ja', 'A2'),
  ...toTasks('ja', 'B1'),
  ...toTasks('ja', 'B2'),
  ...toTasks('ja', 'C1'),
  ...toTasks('ja', 'C2'),
  ...toTasks('ko', 'A1'),
  ...toTasks('ko', 'A2'),
  ...toTasks('ko', 'B1'),
  ...toTasks('ko', 'B2'),
  ...toTasks('ko', 'C1'),
  ...toTasks('ko', 'C2'),
]

export function getSpeakingByLanguage(language: Language): SpeakingTask[] {
  return speakingTasks.filter((t) => t.language === language)
}

export function getSpeakingByLevel(level: Level): SpeakingTask[] {
  return speakingTasks.filter((t) => t.level === level)
}
