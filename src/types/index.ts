export type Language = 'en' | 'ja' | 'ko'
export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

export interface User {
  id: string
  email: string
  nickname: string
  avatar?: string
  targetLanguage: Language
  level: Level
  points: number
  streak: number
  totalMinutes: number
  enrolledCourses: string[]
  completedLessons: string[]
  createdAt: string
}

export interface Teacher {
  id: string
  name: string
  avatar: string
  bio: string
  language: Language
}

export interface Chapter {
  id: string
  title: string
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  title: string
  duration: number
  type: 'video' | 'reading' | 'exercise'
}

export interface Course {
  id: string
  title: string
  description: string
  coverImage: string
  language: Language
  level: Level
  duration: number
  students: number
  rating: number
  teacher: Teacher
  chapters: Chapter[]
  tags: string[]
}

export interface Word {
  id: string
  text: string
  phonetic: string
  translation: string
  example: string
  exampleTranslation: string
  language: Language
  level: Level
}

export interface GrammarQuestion {
  id: string
  point: string
  explanation: string
  examples: string[]
  question: string
  options: string[]
  correctIndex: number
  language: Language
  level: Level
}

export interface ListeningExercise {
  id: string
  transcript: string
  question: string
  type: 'choice' | 'fill' | 'dictation'
  options?: string[]
  answer: string
  language: Language
  level: Level
}

export interface SpeakingTask {
  id: string
  prompt: string
  targetText: string
  difficulty: number
  language: Language
  level: Level
}

export interface LearningRecord {
  date: string
  minutes: number
  lessonsCompleted: number
  wordsMastered: number
}

export interface SkillAssessment {
  listening: number
  speaking: number
  reading: number
  writing: number
}

export interface Comment {
  id: string
  authorId: string
  content: string
  likes: number
  createdAt: string
}

export interface Post {
  id: string
  authorId: string
  title: string
  content: string
  language: Language
  tags: string[]
  likes: number
  comments: Comment[]
  createdAt: string
  likedBy: string[]
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  condition: string
  color: string
}
