import type { Course, Teacher, Language, Level } from '@/types/index'

const teachers: Record<Language, Teacher[]> = {
  en: [
    { id: 'teacher-en-1', name: 'Emily Johnson', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20female%20english%20teacher%20portrait&image_size=square', bio: '来自伦敦的资深英语教师，拥有剑桥CELTA认证，擅长零基础教学。', language: 'en' },
    { id: 'teacher-en-2', name: 'Michael Brown', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20male%20english%20teacher%20business&image_size=square', bio: '商务英语专家，曾在多家跨国企业担任培训讲师。', language: 'en' },
    { id: 'teacher-en-3', name: 'Sarah Williams', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20female%20english%20tutor%20portrait&image_size=square', bio: 'TESOL硕士，专注于学术英语和考试备考。', language: 'en' },
  ],
  ja: [
    { id: 'teacher-ja-1', name: '田中 美咲', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20japanese%20female%20teacher%20portrait&image_size=square', bio: '东京大学日本语教育学毕业，JLPT N1满分获得者。', language: 'ja' },
    { id: 'teacher-ja-2', name: '鈴木 健一', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=japanese%20male%20teacher%20portrait%20professional&image_size=square', bio: '15年日语教学经验，曾在中国多所高校任教。', language: 'ja' },
    { id: 'teacher-ja-3', name: '佐藤 花子', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20japanese%20female%20tutor%20smile&image_size=square', bio: '动漫与流行文化爱好者，让学习日语变得有趣。', language: 'ja' },
  ],
  ko: [
    { id: 'teacher-ko-1', name: '김민지', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20korean%20female%20teacher%20portrait&image_size=square', bio: '首尔大学国语教育系毕业，TOPIK 6级讲师。', language: 'ko' },
    { id: 'teacher-ko-2', name: '이준호', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=korean%20male%20teacher%20portrait%20professional&image_size=square', bio: '韩国语教育博士，专注于语法和写作教学。', language: 'ko' },
    { id: 'teacher-ko-3', name: '박소연', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20korean%20female%20tutor%20portrait&image_size=square', bio: 'K-pop爱好者，通过流行音乐教你地道韩语。', language: 'ko' },
  ],
}

const levelTitles: Record<Language, Record<Level, { title: string; desc: string; tags: string[] }>> = {
  en: {
    A1: { title: '英语入门：日常会话基础', desc: '掌握基本问候、数字、简单自我介绍，能进行最基础的日常交流。', tags: ['入门', '零基础', '日常会话'] },
    A2: { title: '英语初级：生活场景应用', desc: '学习购物、点餐、问路等生活场景对话，能用简单的句子表达需求。', tags: ['初级', '生活英语', '实用对话'] },
    B1: { title: '英语中级：流利表达之旅', desc: '扩展词汇量，学习时态和从句，能够描述经历和表达观点。', tags: ['中级', '流利会话', '语法强化'] },
    B2: { title: '英语中高级：学术与职场', desc: '阅读报刊文章，学习辩论与演讲技巧，为雅思托福考试打好基础。', tags: ['中高级', '学术英语', '考试准备'] },
    C1: { title: '英语高级：流利与精准', desc: '深入学习习语、俚语和修辞，能够流畅阅读原著和撰写学术论文。', tags: ['高级', '原著阅读', '学术写作'] },
    C2: { title: '英语精通：母语水平', desc: '接近母语者的表达能力，理解文学作品中的微妙含义，精通商务谈判。', tags: ['精通', '母语水平', '专业应用'] },
  },
  ja: {
    A1: { title: '日语入门：五十音与基础', desc: '掌握平假名、片假名和基本汉字，学习简单的问候和自我介绍。', tags: ['五十音', '入门', '假名'] },
    A2: { title: '日语初级：N5-N4水平', desc: '学习基础语法（ます形、て形），掌握约500个常用词汇，应对简单日常对话。', tags: ['初级', 'N5', 'N4', '基础语法'] },
    B1: { title: '日语中级：N3水平进阶', desc: '深入学习动词变形、敬语基础，能够阅读简单的新闻和邮件。', tags: ['中级', 'N3', '敬语', '阅读'] },
    B2: { title: '日语中高级：N2水平', desc: '学习复杂句型和敬语体系，能够进行工作交流和撰写正式文书。', tags: ['中高级', 'N2', '敬语体系', '商务日语'] },
    C1: { title: '日语高级：N1水平', desc: '阅读日本报刊和文学作品，学习书面语和正式表达，准备JLPT N1考试。', tags: ['高级', 'N1', '报刊阅读', '文学'] },
    C2: { title: '日语精通：母语水平', desc: '理解日语中的微妙含义和文化背景，能够进行商务谈判和学术发表。', tags: ['精通', '母语水平', '商务', '文化'] },
  },
  ko: {
    A1: { title: '韩语入门：字母与基础', desc: '掌握韩语字母（한글）的读写，学习基本问候语和日常用语。', tags: ['한글', '入门', '字母'] },
    A2: { title: '韩语初级：TOPIK 1-2级', desc: '学习基本语法结构（助词、时态），掌握约800个词汇，能进行简单对话。', tags: ['初级', 'TOPIK 1', 'TOPIK 2', '基础语法'] },
    B1: { title: '韩语中级：TOPIK 3级', desc: '深入学习复合句和敬语，能够阅读短文和描述个人经历。', tags: ['中级', 'TOPIK 3', '敬语', '阅读'] },
    B2: { title: '韩语中高级：TOPIK 4级', desc: '学习新闻韩语和职场用语，能够撰写较为复杂的文章和报告。', tags: ['中高级', 'TOPIK 4', '新闻', '职场'] },
    C1: { title: '韩语高级：TOPIK 5级', desc: '阅读韩国文学和社论，深入理解文化背景，能够进行辩论和演讲。', tags: ['高级', 'TOPIK 5', '文学', '辩论'] },
    C2: { title: '韩语精通：TOPIK 6级', desc: '接近母语水平的表达能力，理解韩语中的委婉表达和文化暗示，精通专业领域应用。', tags: ['精通', 'TOPIK 6', '母语水平', '专业'] },
  },
}

function buildLessons(lang: Language, level: Level, courseIdx: number, chapterIdx: number, count: number) {
  const types: Array<'video' | 'reading' | 'exercise'> = ['video', 'reading', 'exercise']
  return Array.from({ length: count }, (_, i) => {
    const idx = i + 1
    const titleMap: Record<Language, string[]> = {
      en: [
        `第 ${idx} 课：语法要点讲解`,
        `第 ${idx} 课：核心词汇学习`,
        `第 ${idx} 课：情景对话练习`,
        `第 ${idx} 课：听力训练`,
        `第 ${idx} 课：口语跟读`,
        `第 ${idx} 课：综合练习题`,
      ],
      ja: [
        `第 ${idx} 課：文法ポイント`,
        `第 ${idx} 課：単語学習`,
        `第 ${idx} 課：会話練習`,
        `第 ${idx} 課：リスニング`,
        `第 ${idx} 課：音読練習`,
        `第 ${idx} 課：総合演習`,
      ],
      ko: [
        `${idx}과: 문법 포인트`,
        `${idx}과: 핵심 단어`,
        `${idx}과: 회화 연습`,
        `${idx}과: 듣기 훈련`,
        `${idx}과: 말하기 연습`,
        `${idx}과: 종합 문제`,
      ],
    }
    return {
      id: `lesson-${lang}-${level}-${courseIdx}-${chapterIdx}-${idx}`,
      title: titleMap[lang][i % titleMap[lang].length],
      duration: 15 + (i % 4) * 5,
      type: types[i % types.length],
    }
  })
}

function buildChapters(lang: Language, level: Level, courseIdx: number) {
  const chapterTitleMap: Record<Language, string[]> = {
    en: ['第一章：基础入门', '第二章：核心语法', '第三章：情景会话', '第四章：听力与口语', '第五章：综合应用'],
    ja: ['第一章：基礎入門', '第二章：コア文法', '第三章：シチュエーション別会話', '第四章：リスニングとスピーキング', '第五章：総合応用'],
    ko: ['1장: 기초 입문', '2장: 핵심 문법', '3장: 상황별 회화', '4장: 듣기와 말하기', '5장: 종합 응용'],
  }
  const titles = chapterTitleMap[lang]
  return titles.map((title, idx) => ({
    id: `chapter-${lang}-${level}-${courseIdx}-${idx + 1}`,
    title,
    lessons: buildLessons(lang, level, courseIdx, idx + 1, 4 + (idx % 3)),
  }))
}

function generateCoursesForLang(lang: Language): Course[] {
  const levels: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  return levels.map((level, idx) => {
    const info = levelTitles[lang][level]
    const teacher = teachers[lang][idx % teachers[lang].length]
    const totalLessons = buildChapters(lang, level, idx + 1).reduce((sum, c) => sum + c.lessons.length, 0)
    return {
      id: `course-${lang}-${level}-${idx + 1}`,
      title: info.title,
      description: info.desc,
      coverImage: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=language%20learning%20${lang}%20${level}%20educational%20cover&image_size=landscape_16_9`,
      language: lang,
      level,
      duration: totalLessons * 20,
      students: 1200 + idx * 800 + (lang === 'en' ? 2000 : 0),
      rating: parseFloat((4.3 + Math.random() * 0.6).toFixed(1)),
      teacher,
      chapters: buildChapters(lang, level, idx + 1),
      tags: info.tags,
    }
  })
}

export const courses: Course[] = [
  ...generateCoursesForLang('en'),
  ...generateCoursesForLang('ja'),
  ...generateCoursesForLang('ko'),
]

export function getCoursesByLanguage(language: Language): Course[] {
  return courses.filter((c) => c.language === language)
}

export function getCoursesByLevel(level: Level): Course[] {
  return courses.filter((c) => c.level === level)
}

export function getCourseById(id: string): Course | undefined {
  return courses.find((c) => c.id === id)
}
