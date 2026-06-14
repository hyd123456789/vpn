import type { ListeningExercise, Language, Level } from '@/types/index'

const enListening: Record<Level, Omit<ListeningExercise, 'id' | 'language' | 'level'>[]> = {
  A1: [
    { transcript: 'Good morning. My name is John. I am from the USA.', question: 'Where is John from?', type: 'choice', options: ['The UK', 'The USA', 'Canada', 'Australia'], answer: 'The USA' },
    { transcript: 'I have one apple and two bananas.', question: 'How many bananas does the speaker have?', type: 'choice', options: ['one', 'two', 'three', 'four'], answer: 'two' },
    { transcript: 'Today is Monday.', question: 'What day is it today?', type: 'choice', options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'], answer: 'Monday' },
    { transcript: 'It is seven o\'clock.', question: 'What time is it?', type: 'choice', options: ['6 o\'clock', '7 o\'clock', '8 o\'clock', '9 o\'clock'], answer: '7 o\'clock' },
    { transcript: 'The book is on the table.', question: 'Where is the book?', type: 'fill', answer: 'on the table' },
  ],
  A2: [
    { transcript: 'I usually get up at 6:30. Then I have breakfast and go to work by bus.', question: 'How does the speaker go to work?', type: 'choice', options: ['by car', 'by bus', 'by train', 'by bike'], answer: 'by bus' },
    { transcript: 'It was raining yesterday, so I stayed at home and watched TV.', question: 'Why did the speaker stay at home?', type: 'choice', options: ['Because it was sunny', 'Because it was raining', 'Because he was sick', 'Because he was tired'], answer: 'Because it was raining' },
    { transcript: 'My brother is taller than me, but I am stronger than him.', question: 'Who is stronger?', type: 'choice', options: ['The speaker', 'The brother', 'Both are equal', 'Neither'], answer: 'The speaker' },
    { transcript: 'I have been learning English for three years.', question: 'How long has the speaker been learning English?', type: 'fill', answer: 'for three years' },
    { transcript: 'The supermarket is next to the bank, across from the park.', question: 'Where is the supermarket?', type: 'choice', options: ['Next to the bank', 'In the park', 'Behind the bank', 'Opposite the bank'], answer: 'Next to the bank' },
  ],
  B1: [
    { transcript: 'Although it was a difficult decision, I decided to accept the job offer from the international company in Tokyo.', question: 'What did the speaker decide?', type: 'choice', options: ['To refuse the job', 'To accept the job', 'To think about it', 'To quit his job'], answer: 'To accept the job' },
    { transcript: 'The government has announced that it will invest more than 2 billion dollars in renewable energy over the next five years.', question: 'How much will the government invest?', type: 'choice', options: ['1 billion', 'more than 2 billion', '5 billion', 'less than 2 billion'], answer: 'more than 2 billion' },
    { transcript: 'Climate change represents one of the most significant challenges facing humanity in the 21st century.', question: 'What does climate change represent?', type: 'dictation', answer: 'one of the most significant challenges facing humanity' },
    { transcript: 'She suggested that we should postpone the meeting until next week, when everyone would be available.', question: 'What did she suggest?', type: 'choice', options: ['To cancel the meeting', 'To postpone the meeting', 'To hold the meeting today', 'To leave early'], answer: 'To postpone the meeting' },
    { transcript: 'Regular exercise, combined with a balanced diet, can significantly reduce the risk of heart disease.', question: 'What can reduce the risk of heart disease?', type: 'fill', answer: 'Regular exercise and a balanced diet' },
  ],
  B2: [
    { transcript: 'Had I known about the consequences earlier, I would have taken a different approach to solving the problem.', question: 'What does the speaker mean?', type: 'choice', options: ['He knew about the consequences', 'He did not know and now regrets it', 'He likes the consequences', 'He did not approach the problem'], answer: 'He did not know and now regrets it' },
    { transcript: 'The unprecedented economic growth in recent decades has lifted millions out of poverty, but it has also created new challenges.', question: 'What has the economic growth done?', type: 'choice', options: ['Only created problems', 'Lifted millions out of poverty and created challenges', 'Made everyone rich', 'Had no effect'], answer: 'Lifted millions out of poverty and created challenges' },
    { transcript: 'Archaeologists discovered a previously unknown civilization that flourished approximately 5,000 years ago in this region.', question: 'When did the civilization flourish?', type: 'fill', answer: 'approximately 5,000 years ago' },
    { transcript: 'It is imperative that we take immediate action to address the growing crisis before it becomes irreversible.', question: 'What is imperative?', type: 'choice', options: ['To ignore the crisis', 'To wait and see', 'To take immediate action', 'To make the crisis worse'], answer: 'To take immediate action' },
    { transcript: 'The philosophy of existentialism emphasizes individual existence, freedom, and the responsibility of making authentic choices.', question: 'What does existentialism emphasize?', type: 'dictation', answer: 'individual existence, freedom, and the responsibility of making authentic choices' },
  ],
  C1: [
    { transcript: 'The proliferation of social media platforms has fundamentally transformed the way people communicate, share information, and perceive reality itself.', question: 'What has been fundamentally transformed?', type: 'choice', options: ['The way people eat', 'The way people communicate', 'The way people sleep', 'The way people work'], answer: 'The way people communicate' },
    { transcript: 'Contrary to popular belief, the latest research suggests that moderate caffeine consumption may have several health benefits.', question: 'What does the latest research suggest?', type: 'choice', options: ['Caffeine is always harmful', 'Moderate caffeine may have health benefits', 'Caffeine has no effect', 'Everyone should drink more coffee'], answer: 'Moderate caffeine may have health benefits' },
    { transcript: 'What distinguishes great leaders from merely competent ones is their ability to envision a compelling future and inspire others to work toward it.', question: 'What distinguishes great leaders?', type: 'dictation', answer: 'their ability to envision a compelling future and inspire others to work toward it' },
    { transcript: 'Artificial intelligence, once confined to science fiction, is now rapidly transforming industries ranging from healthcare to finance.', question: 'Where was AI once confined?', type: 'fill', answer: 'to science fiction' },
    { transcript: 'The Renaissance marked a profound shift in European intellectual and cultural life, emphasizing humanism, classical learning, and scientific inquiry.', question: 'What did the Renaissance mark?', type: 'choice', options: ['A decline in culture', 'A profound shift in intellectual and cultural life', 'The end of humanism', 'A return to the Middle Ages'], answer: 'A profound shift in intellectual and cultural life' },
  ],
  C2: [
    { transcript: 'The juxtaposition of modern skyscrapers against the backdrop of ancient temples creates a fascinating dialogue between past and present in this bustling metropolis.', question: 'What creates the fascinating dialogue?', type: 'choice', options: ['Modern skyscrapers alone', 'Ancient temples alone', 'The juxtaposition of modern skyscrapers and ancient temples', 'The bustling metropolis'], answer: 'The juxtaposition of modern skyscrapers and ancient temples' },
    { transcript: 'Quantum entanglement, once described by Einstein as "spooky action at a distance," has now become the cornerstone of emerging quantum computing technologies.', question: 'How did Einstein describe quantum entanglement?', type: 'fill', answer: 'spooky action at a distance' },
    { transcript: 'The insidious spread of misinformation through social media algorithms poses an existential threat to democratic discourse and informed decision-making.', question: 'What does misinformation pose a threat to?', type: 'choice', options: ['Social media companies', 'Democratic discourse and informed decision-making', 'Teenagers only', 'Traditional media'], answer: 'Democratic discourse and informed decision-making' },
    { transcript: 'Epigenetics reveals how environmental factors can modify gene expression without altering the underlying DNA sequence—a discovery that has revolutionized biology.', question: 'What does epigenetics reveal?', type: 'dictation', answer: 'how environmental factors can modify gene expression without altering the underlying DNA sequence' },
    { transcript: 'The dialectical relationship between individual freedom and collective responsibility has been one of the enduring tensions in political philosophy throughout history.', question: 'What has been an enduring tension in political philosophy?', type: 'choice', options: ['Individual freedom only', 'Collective responsibility only', 'The dialectical relationship between individual freedom and collective responsibility', 'Neither of them'], answer: 'The dialectical relationship between individual freedom and collective responsibility' },
  ],
}

const jaListening: Record<Level, Omit<ListeningExercise, 'id' | 'language' | 'level'>[]> = {
  A1: [
    { transcript: 'おはようございます。私は田中です。日本から来ました。', question: '田中さんはどこから来ましたか？', type: 'choice', options: ['中国', '日本', '韓国', 'アメリカ'], answer: '日本' },
    { transcript: 'りんごを一つとみかんを二つ買いました。', question: 'みかんをいくつ買いましたか？', type: 'choice', options: ['一つ', '二つ', '三つ', '四つ'], answer: '二つ' },
    { transcript: '今日は月曜日です。', question: '今日は何曜日ですか？', type: 'choice', options: ['日曜日', '月曜日', '火曜日', '水曜日'], answer: '月曜日' },
    { transcript: '今は七時です。', question: '今は何時ですか？', type: 'choice', options: ['六時', '七時', '八時', '九時'], answer: '七時' },
    { transcript: '本は机の上にあります。', question: '本はどこにありますか？', type: 'fill', answer: '机の上' },
  ],
  A2: [
    { transcript: '私は毎朝六時半に起きます。それから朝ご飯を食べて、バスで会社に行きます。', question: '話者はどうやって会社に行きますか？', type: 'choice', options: ['車', 'バス', '電車', '自転車'], answer: 'バス' },
    { transcript: '昨日は雨が降っていたので、家でテレビを見ていました。', question: '話者はどうして家にいましたか？', type: 'choice', options: ['晴れていたから', '雨が降っていたから', '病気だったから', '疲れていたから'], answer: '雨が降っていたから' },
    { transcript: '兄は私より背が高いですが、私は兄より力持ちです。', question: '誰が力持ちですか？', type: 'choice', options: ['話者', '兄', '二人とも', 'どちらでもない'], answer: '話者' },
    { transcript: '私は日本語を三年間勉強しています。', question: 'どのくらい日本語を勉強していますか？', type: 'fill', answer: '三年間' },
    { transcript: 'スーパーは銀行の隣で、公園の向かいにあります。', question: 'スーパーはどこにありますか？', type: 'choice', options: ['銀行の隣', '公園の中', '銀行の後ろ', '公園の隣'], answer: '銀行の隣' },
  ],
  B1: [
    { transcript: '難しい決断でしたが、東京にある国際企業からの求人を受けることに決めました。', question: '話者は何を決めましたか？', type: 'choice', options: ['求人を断る', '求人を受ける', '考える', '仕事を辞める'], answer: '求人を受ける' },
    { transcript: '政府は今後五年間で20億ドル以上を再生可能エネルギーに投資すると発表しました。', question: '政府はいくら投資すると発表しましたか？', type: 'choice', options: ['10億ドル', '20億ドル以上', '50億ドル', '20億ドル以下'], answer: '20億ドル以上' },
    { transcript: '健康的な食事と定期的な運動は、多くの病気のリスクを大幅に減らします。', question: '何が病気のリスクを減らしますか？', type: 'dictation', answer: '健康的な食事と定期的な運動' },
    { transcript: '彼女は、全員が都合のつく来週まで会議を延期するよう提案しました。', question: '彼女は何を提案しましたか？', type: 'choice', options: ['会議をキャンセルする', '会議を延期する', '今日会議をする', '早く帰る'], answer: '会議を延期する' },
    { transcript: '駅前に新しくオープンしたカフェは、週末はいつも満員です。', question: 'カフェはいつ満員ですか？', type: 'fill', answer: '週末' },
  ],
  B2: [
    { transcript: 'もっと早くその結果を知っていれば、問題を解決するために別の方法を選んだでしょう。', question: '話者は何を言っていますか？', type: 'choice', options: ['結果を知っていた', '結果を知らなかったので後悔している', '結果が好きだ', '問題に接近しなかった'], answer: '結果を知らなかったので後悔している' },
    { transcript: 'ここ数十年の前例のない経済成長は何百万人もの人々を貧困から救い出しましたが、同時に新たな課題も生み出しました。', question: '経済成長は何をもたらしましたか？', type: 'choice', options: ['問題だけを生み出した', '何百万人もの人々を貧困から救い出し、新たな課題も生み出した', '誰もを豊かにした', '影響がなかった'], answer: '何百万人もの人々を貧困から救い出し、新たな課題も生み出した' },
    { transcript: '考古学者たちは、この地域で約5000年前に栄えた、これまで知られていなかった文明を発見しました。', question: '文明はいつ栄えましたか？', type: 'fill', answer: '約5000年前' },
    { transcript: '危機が手遅れになる前に、直ちに対策を講じることが極めて重要です。', question: '何が極めて重要ですか？', type: 'choice', options: ['危機を無視する', '様子を見る', '直ちに対策を講じること', '危機を悪化させること'], answer: '直ちに対策を講じること' },
    { transcript: '江戸時代は日本の歴史において、約260年間続いた重要な時代でした。', question: '江戸時代はどのくらい続きましたか？', type: 'dictation', answer: '約260年間' },
  ],
  C1: [
    { transcript: 'ソーシャルメディアプラットフォームの急増は、人々がコミュニケーションを取り、情報を共有し、現実そのものを認識する方法を根本的に変えました。', question: '何が根本的に変えられましたか？', type: 'choice', options: ['人々の食べ方', '人々のコミュニケーションの仕方', '人々の寝方', '人々の働き方'], answer: '人々のコミュニケーションの仕方' },
    { transcript: '一般的な考えとは反対に、最新の研究は適度なカフェイン摂取がいくつかの健康上の利点を持つ可能性を示唆しています。', question: '最新の研究は何を示唆していますか？', type: 'choice', options: ['カフェインは常に有害', '適度なカフェインに健康上の利点の可能性', 'カフェインに効果なし', '誰もがもっとコーヒーを飲むべき'], answer: '適度なカフェインに健康上の利点の可能性' },
    { transcript: '優れたリーダーと単なる有能なリーダーを区別するものは、魅力的な未来を構想し、他者がそれに向かって努力するよう促す能力です。', question: '優れたリーダーを区別するものは何ですか？', type: 'dictation', answer: '魅力的な未来を構想し、他者がそれに向かって努力するよう促す能力' },
    { transcript: 'かつてはSFに限られていた人工知能は、現在では医療から金融まで産業を急速に変えつつあります。', question: 'AIはかつてどこに限られていましたか？', type: 'fill', answer: 'SFに' },
    { transcript: 'ルネサンスはヨーロッパの知的・文化的生活における深い変革を示し、人文主義、古典的学問、科学的探究を強調しました。', question: 'ルネサンスは何を示しましたか？', type: 'choice', options: ['文化の衰退', '知的・文化的生活における深い変革', '人文主義の終焉', '中世への回帰'], answer: '知的・文化的生活における深い変革' },
  ],
  C2: [
    { transcript: 'この活気ある大都市では、古代の寺院を背景にそびえ立つ現代の超高層ビルの並置が、過去と現在の魅力的な対話を生み出しています。', question: '何が魅力的な対話を生み出していますか？', type: 'choice', options: ['現代の超高層ビルだけ', '古代の寺院だけ', '現代の超高層ビルと古代の寺院の並置', '活気ある大都市自体'], answer: '現代の超高層ビルと古代の寺院の並置' },
    { transcript: 'アインシュタインがかつて「遠隔操作の不気味な行動」と記述した量子エンタングルメントは、現在では新興の量子コンピューティング技術の礎となっています。', question: 'アインシュタインは量子エンタングルメントをどう記述しましたか？', type: 'fill', answer: '遠隔操作の不気味な行動' },
    { transcript: 'ソーシャルメディアのアルゴリズムを通じた誤情報の悪意のある拡散は、民主的な議論と情報に基づく意思決定に対する存在的な脅威を構成します。', question: '誤情報の拡散は何に対する脅威ですか？', type: 'choice', options: ['ソーシャルメディア企業', '民主的な議論と情報に基づく意思決定', 'ティーンエイジャーだけ', '伝統メディア'], answer: '民主的な議論と情報に基づく意思決定' },
    { transcript: 'エピジェネティクスは、環境要因がDNA配列自体を変えることなく遺伝子発現をどのように修飾できるかを明らかにし、生物学を革命的に変えた発見です。', question: 'エピジェネティクスは何を明らかにしますか？', type: 'dictation', answer: '環境要因がDNA配列自体を変えることなく遺伝子発現を修飾できる方法' },
    { transcript: '個人の自由と集合的責任の間の弁証法的関係は、歴史を通じて政治哲学における永続的な緊張関係の一つでした。', question: '政治哲学における永続的な緊張関係は何ですか？', type: 'choice', options: ['個人の自由だけ', '集合的責任だけ', '個人の自由と集合的責任の間の弁証法的関係', 'どちらでもない'], answer: '個人の自由と集合的責任の間の弁証法的関係' },
  ],
}

const koListening: Record<Level, Omit<ListeningExercise, 'id' | 'language' | 'level'>[]> = {
  A1: [
    { transcript: '안녕하세요. 저는 김민지입니다. 한국에서 왔습니다.', question: '김민지 씨는 어디에서 왔습니까?', type: 'choice', options: ['중국', '한국', '일본', '미국'], answer: '한국' },
    { transcript: '사과 한 개와 오렌지 두 개를 샀어요.', question: '오렌지를 몇 개 샀습니까?', type: 'choice', options: ['한 개', '두 개', '세 개', '네 개'], answer: '두 개' },
    { transcript: '오늘은 월요일입니다.', question: '오늘은 무슨 요일입니까?', type: 'choice', options: ['일요일', '월요일', '화요일', '수요일'], answer: '월요일' },
    { transcript: '지금은 일곱 시입니다.', question: '지금은 몇 시입니까?', type: 'choice', options: ['여섯 시', '일곱 시', '여덟 시', '아홉 시'], answer: '일곱 시' },
    { transcript: '책은 탁자 위에 있습니다.', question: '책은 어디에 있습니까?', type: 'fill', answer: '탁자 위에' },
  ],
  A2: [
    { transcript: '저는 매일 아침 여섯 시 반에 일어나요. 그 다음 아침을 먹고 버스로 학교에 가요.', question: '화자는 어떻게 학교에 갑니까?', type: 'choice', options: ['차로', '버스로', '기차로', '자전거로'], answer: '버스로' },
    { transcript: '어제는 비가 왔어요. 그래서 집에서 텔레비전을 봤어요.', question: '화자는 왜 집에 있었습니까?', type: 'choice', options: ['날씨가 맑아서', '비가 와서', '아파서', '피곤해서'], answer: '비가 와서' },
    { transcript: '오빠는 저보다 키가 크지만, 저는 오빠보다 힘이 세요.', question: '누가 힘이 세습니까?', type: 'choice', options: ['화자', '오빠', '둘 다', '둘 다 아님'], answer: '화자' },
    { transcript: '저는 한국어를 3년 동안 공부하고 있어요.', question: '얼마나 한국어를 공부하고 있습니까?', type: 'fill', answer: '3년 동안' },
    { transcript: '슈퍼마켓은 은행 옆에 있고 공원 건너편에 있어요.', question: '슈퍼마켓은 어디에 있습니까?', type: 'choice', options: ['은행 옆', '공원 안', '은행 뒤', '공원 옆'], answer: '은행 옆' },
  ],
  B1: [
    { transcript: '어려운 결정이었지만 서울에 있는 국제 회사의 제안을 받아들이기로 결정했어요.', question: '화자는 무엇을 결정했습니까?', type: 'choice', options: ['제안을 거절하기', '제안을 받아들이기', '생각해 보기', '일을 그만두기'], answer: '제안을 받아들이기' },
    { transcript: '정부는 앞으로 5년 동안 20억 달러 이상을 재생 가능 에너지에 투자할 것이라고 발표했습니다.', question: '정부는 얼마를 투자할 것입니까?', type: 'choice', options: ['10억 달러', '20억 달러 이상', '50억 달러', '20억 달러 이하'], answer: '20억 달러 이상' },
    { transcript: '건강한 식사와 규칙적인 운동은 많은 질병의 위험을 크게 줄여 줍니다.', question: '무엇이 질병의 위험을 줄여 줍니까?', type: 'dictation', answer: '건강한 식사와 규칙적인 운동' },
    { transcript: '그녀는 모두 가능한 다음 주까지 회의를 연기하자고 제안했어요.', question: '그녀는 무엇을 제안했습니까?', type: 'choice', options: ['회의를 취소하기', '회의를 연기하기', '오늘 회의를 하기', '일찍 가기'], answer: '회의를 연기하기' },
    { transcript: '역 앞에 새로 생긴 카페는 주말마다 항상 사람들로 가득해요.', question: '카페는 언제 가득합니까?', type: 'fill', answer: '주말마다' },
  ],
  B2: [
    { transcript: '조금만 더 일찍 그 결과를 알았더라면 문제를 풀기 위해 다른 방법을 선택했을 텐데.', question: '화자는 무엇을 말하고 있습니까?', type: 'choice', options: ['결과를 알고 있었다', '결과를 알지 못해 후회하고 있다', '결과가 좋다', '문제에 접근하지 않았다'], answer: '결과를 알지 못해 후회하고 있다' },
    { transcript: '지난 수십 년 간의 전례 없는 경제 성장은 수백만 명을 빈곤에서 구해 냈지만, 동시에 새로운 도전 과제도 만들어 냈습니다.', question: '경제 성장은 무엇을 가져왔습니까?', type: 'choice', options: ['문제만 만들었다', '수백만 명을 빈곤에서 구해 내고 새로운 도전 과제도 만들었다', '모두를 부자로 만들었다', '아무런 영향이 없었다'], answer: '수백만 명을 빈곤에서 구해 내고 새로운 도전 과제도 만들었다' },
    { transcript: '고고학자들은 이 지역에서 약 5000년 전에 번영했던, 지금까지 알려지지 않았던 문명을 발견했습니다.', question: '문명은 언제 번영했습니까?', type: 'fill', answer: '약 5000년 전' },
    { transcript: '위기가 돌이킬 수 없게 되기 전에 즉각적인 조치를 취하는 것이 매우 중요합니다.', question: '무엇이 매우 중요합니까?', type: 'choice', options: ['위기를 무시하는 것', '지켜보는 것', '즉각적인 조치를 취하는 것', '위기를 악화시키는 것'], answer: '즉각적인 조치를 취하는 것' },
    { transcript: '조선 시대는 한국 역사에서 약 500년 동안 지속된 중요한 시대였습니다.', question: '조선 시대는 얼마나 지속되었습니까?', type: 'dictation', answer: '약 500년 동안' },
  ],
  C1: [
    { transcript: '소셜 미디어 플랫폼의 급증은 사람들이 의사소통하고, 정보를 공유하며, 현실 자체를 인식하는 방식을 근본적으로 변화시켰습니다.', question: '무엇이 근본적으로 변화되었습니까?', type: 'choice', options: ['사람들의 식습관', '사람들의 의사소통 방식', '사람들의 수면 방식', '사람들의 일 방식'], answer: '사람들의 의사소통 방식' },
    { transcript: '일반적인 믿음과는 달리, 최근 연구는 적당한 카페인 섭취가 여러 가지 건강상 이점을 가질 수 있음을 시사합니다.', question: '최근 연구는 무엇을 시사합니까?', type: 'choice', options: ['카페인은 항상 해롭다', '적당한 카페인에 건강상 이점이 있을 수 있다', '카페인은 효과가 없다', '모두가 커피를 더 마셔야 한다'], answer: '적당한 카페인에 건강상 이점이 있을 수 있다' },
    { transcript: '훌륭한 지도자와 단지 유능한 지도자를 구별하는 것은 매력적인 미래를 구상하고 다른 사람들이 그것을 향해 노력하도록 고무시키는 능력이다.', question: '무엇이 훌륭한 지도자를 구별합니까?', type: 'dictation', answer: '매력적인 미래를 구상하고 다른 사람들이 그것을 향해 노력하도록 고무시키는 능력' },
    { transcript: '한때 공상 과학 소설에 국한되었던 인공 지능은 현재 의료에서 금융에 이르기까지 산업을 급속히 변형시키고 있습니다.', question: 'AI는 한때 어디에 국한되었습니까?', type: 'fill', answer: '공상 과학 소설에' },
    { transcript: '르네상스는 유럽의 지적 및 문화 생활에서 인본주의, 고전 학습, 과학적 탐구를 강조하며 중대한 전환을 나타냈습니다.', question: '르네상스는 무엇을 나타냈습니까?', type: 'choice', options: ['문화의 쇠퇴', '지적 및 문화 생활의 중대한 전환', '인본주의의 종말', '중세로의 회귀'], answer: '지적 및 문화 생활의 중대한 전환' },
  ],
  C2: [
    { transcript: '이 번화한 대도시에서 고대 사원을 배경으로 한 현대 초고층 빌딩의 병치는 과거와 현재 사이의 매혹적인 대화를 만들어 냅니다.', question: '무엇이 매혹적인 대화를 만들어 냅니까?', type: 'choice', options: ['현대 초고층 빌딩만', '고대 사원만', '현대 초고층 빌딩과 고대 사원의 병치', '번화한 대도시 자체'], answer: '현대 초고층 빌딩과 고대 사원의 병치' },
    { transcript: '아인슈타인이 한때 "원거리에서의 기묘한 작용"이라고 기술했던 양자 얽힘은 이제 신흥 양자 컴퓨팅 기술의 토대가 되었습니다.', question: '아인슈타인은 양자 얽힘을 어떻게 기술했습니까?', type: 'fill', answer: '원거리에서의 기묘한 작용' },
    { transcript: '소셜 미디어 알고리즘을 통한 잘못된 정보의 잠행적 확산은 민주적 담론과 정보에 기반한 의사 결정에 실존적 위협을 구성합니다.', question: '잘못된 정보의 확산은 무엇에 대한 위협입니까?', type: 'choice', options: ['소셜 미디어 회사', '민주적 담론과 정보에 기반한 의사 결정', '청소년만', '전통 미디어'], answer: '민주적 담론과 정보에 기반한 의사 결정' },
    { transcript: '후성유전학은 환경 요인이 근본적인 DNA 서열을 변경하지 않고도 유전자 발현을 어떻게 수정할 수 있는지 밝혀내며, 이는 생물학을 혁명적으로 변화시킨 발견입니다.', question: '후성유전학은 무엇을 밝혀냅니까?', type: 'dictation', answer: '환경 요인이 근본적인 DNA 서열을 변경하지 않고도 유전자 발현을 수정할 수 있는 방법' },
    { transcript: '개인의 자유와 집단적 책임 사이의 변증법적 관계는 역사를 통틀어 정치 철학에서 지속되는 긴장 관계 중 하나였습니다.', question: '정치 철학에서 지속되는 긴장 관계는 무엇입니까?', type: 'choice', options: ['개인의 자유만', '집단적 책임만', '개인의 자유와 집단적 책임 사이의 변증법적 관계', '둘 다 아님'], answer: '개인의 자유와 집단적 책임 사이의 변증법적 관계' },
  ],
}

function toExercises(lang: Language, level: Level): ListeningExercise[] {
  const map = lang === 'en' ? enListening : lang === 'ja' ? jaListening : koListening
  return map[level].map((e, idx) => ({
    id: `listening-${lang}-${level}-${idx + 1}`,
    ...e,
    language: lang,
    level,
  }))
}

export const listeningExercises: ListeningExercise[] = [
  ...toExercises('en', 'A1'),
  ...toExercises('en', 'A2'),
  ...toExercises('en', 'B1'),
  ...toExercises('en', 'B2'),
  ...toExercises('en', 'C1'),
  ...toExercises('en', 'C2'),
  ...toExercises('ja', 'A1'),
  ...toExercises('ja', 'A2'),
  ...toExercises('ja', 'B1'),
  ...toExercises('ja', 'B2'),
  ...toExercises('ja', 'C1'),
  ...toExercises('ja', 'C2'),
  ...toExercises('ko', 'A1'),
  ...toExercises('ko', 'A2'),
  ...toExercises('ko', 'B1'),
  ...toExercises('ko', 'B2'),
  ...toExercises('ko', 'C1'),
  ...toExercises('ko', 'C2'),
]

export function getListeningByLanguage(language: Language): ListeningExercise[] {
  return listeningExercises.filter((e) => e.language === language)
}

export function getListeningByLevel(level: Level): ListeningExercise[] {
  return listeningExercises.filter((e) => e.level === level)
}
