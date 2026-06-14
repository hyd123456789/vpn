import type { User, Course, Word, GrammarQuestion, ListeningExercise, SpeakingTask, Post, Badge } from '@/types/index'
import { courses } from './courses'
import { words } from './words'
import { grammarQuestions } from './grammar'
import { listeningExercises } from './listening'
import { speakingTasks } from './speaking'
import { communityPosts } from './community'
import { badges } from './badges'

const STORAGE_KEY = 'linguaverse_data'

interface LearningRecordEntry {
  id: string
  userId: string
  date: string
  minutes: number
  lessonsCompleted: number
  wordsMastered: number
}

interface MasteredWordEntry {
  id: string
  userId: string
  wordId: string
}

export interface LinguaverseData {
  version: string
  users: User[]
  currentUser: User | null
  courses: Course[]
  words: Word[]
  grammarQuestions: GrammarQuestion[]
  listeningExercises: ListeningExercise[]
  speakingTasks: SpeakingTask[]
  posts: Post[]
  badges: Badge[]
  learningRecords: LearningRecordEntry[]
  masteredWords: MasteredWordEntry[]
  demoPassword: string
}

function createDemoUser(): User {
  return {
    id: 'user-demo-learner',
    email: 'learner@demo.com',
    nickname: '演示学员',
    avatar: 'D',
    targetLanguage: 'en',
    level: 'B1',
    points: 580,
    streak: 7,
    totalMinutes: 320,
    enrolledCourses: ['course-en-A1-1', 'course-en-B1-1', 'course-ja-A1-1'],
    completedLessons: [
      'lesson-en-A1-1-1-1', 'lesson-en-A1-1-1-2', 'lesson-en-A1-1-2-1',
      'lesson-en-B1-1-1-1', 'lesson-en-B1-1-1-2'
    ],
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  }
}

function createSecondDemoUser(): User {
  return {
    id: 'user-demo-taro',
    email: 'taro@demo.com',
    nickname: '日语学习者',
    avatar: 'T',
    targetLanguage: 'ja',
    level: 'A2',
    points: 320,
    streak: 3,
    totalMinutes: 180,
    enrolledCourses: ['course-ja-A1-1', 'course-ja-A2-1'],
    completedLessons: ['lesson-ja-A1-1-1-1', 'lesson-ja-A2-1-1-1'],
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  }
}

function createInitialLearningRecords(): LearningRecordEntry[] {
  const records: LearningRecordEntry[] = []
  const today = new Date()
  
  // 为演示用户创建过去14天的学习记录
  for (let i = 0; i < 14; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    
    // 随机产生学习时长（周末更多）
    const isWeekend = date.getDay() === 0 || date.getDay() === 6
    const baseMinutes = isWeekend ? 45 : 25
    const minutes = Math.max(0, baseMinutes + Math.floor(Math.random() * 30) - 10)
    
    if (minutes > 0) {
      records.push({
        id: `record-demo-${i}`,
        userId: 'user-demo-learner',
        date: dateStr,
        minutes,
        lessonsCompleted: Math.floor(minutes / 20),
        wordsMastered: Math.floor(minutes / 5),
      })
    }
  }
  
  return records
}

export function buildInitialData(): LinguaverseData {
  return {
    version: '1.0.0',
    users: [createDemoUser(), createSecondDemoUser()],
    currentUser: null,
    courses,
    words,
    grammarQuestions,
    listeningExercises,
    speakingTasks,
    posts: communityPosts,
    badges,
    learningRecords: createInitialLearningRecords(),
    masteredWords: [],
    demoPassword: 'demo123',
  }
}

export function getData(): LinguaverseData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      // 确保所有必需的字段存在
      return {
        ...buildInitialData(),
        ...parsed,
      }
    }
  } catch (error) {
    console.error('Failed to read data from localStorage:', error)
  }
  
  // 如果没有存储数据，返回初始数据
  return buildInitialData()
}

export function saveData(data: LinguaverseData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (error) {
    console.error('Failed to save data to localStorage:', error)
  }
}

export function initDemoData(): LinguaverseData {
  const existing = localStorage.getItem(STORAGE_KEY)
  if (existing) {
    try {
      const parsed = JSON.parse(existing)
      if (parsed.version === '1.0.0') {
        return {
          ...buildInitialData(),
          ...parsed,
        }
      }
    } catch (error) {
      console.error('Failed to parse existing data:', error)
    }
  }
  
  const initialData = buildInitialData()
  saveData(initialData)
  return initialData
}

export function clearData(): void {
  localStorage.removeItem(STORAGE_KEY)
}

// 工具函数：获取课程数据
export function getCoursesByLanguage(language: string): Course[] {
  return getData().courses.filter(c => c.language === language)
}

export function getCoursesByLevel(level: string): Course[] {
  return getData().courses.filter(c => c.level === level)
}

export function getCourseById(id: string): Course | undefined {
  return getData().courses.find(c => c.id === id)
}

// 工具函数：获取单词数据
export function getWordsByLanguage(language: string): Word[] {
  return getData().words.filter(w => w.language === language)
}

export function getWordsByLevel(language: string, level: string): Word[] {
  return getData().words.filter(w => w.language === language && w.level === level)
}

// 工具函数：获取语法题
export function getGrammarByLanguage(language: string): GrammarQuestion[] {
  return getData().grammarQuestions.filter(g => g.language === language)
}

export function getGrammarByLevel(language: string, level: string): GrammarQuestion[] {
  return getData().grammarQuestions.filter(g => g.language === language && g.level === level)
}

// 工具函数：获取听力练习
export function getListeningByLanguage(language: string): ListeningExercise[] {
  return getData().listeningExercises.filter(l => l.language === language)
}

export function getListeningByLevel(language: string, level: string): ListeningExercise[] {
  return getData().listeningExercises.filter(l => l.language === language && l.level === level)
}

// 工具函数：获取口语任务
export function getSpeakingByLanguage(language: string): SpeakingTask[] {
  return getData().speakingTasks.filter(s => s.language === language)
}

export function getSpeakingByLevel(language: string, level: string): SpeakingTask[] {
  return getData().speakingTasks.filter(s => s.language === language && s.level === level)
}
