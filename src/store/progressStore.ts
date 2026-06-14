import { create } from 'zustand'
import type { Language, Level, LearningRecord, SkillAssessment } from '@/types'
import { getData, saveData } from '@/data/initData'

interface ProgressState {
  records: LearningRecord[]
  skills: SkillAssessment
  getWeeklyProgress: () => { days: string[]; minutes: number[] }
  getSkillRadar: () => SkillAssessment
  getTotalLessons: () => number
  getTotalWords: () => number
  getStreakDays: () => number
  recordActivity: (minutes: number, lessons: number, words: number) => void
  getCalendarHeatmap: (months: number) => { date: string; minutes: number; level: number }[]
  getRecommendedCourses: () => string[]
  masterWord: (wordId: string) => void
  getMasteredWords: () => string[]
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  records: (() => {
    const data = getData()
    const userId = data.currentUser?.id
    return userId ? data.learningRecords.filter(r => r.userId === userId) : []
  })(),
  
  skills: {
    listening: 0,
    speaking: 0,
    reading: 0,
    writing: 0,
  },

  getWeeklyProgress: () => {
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    const today = new Date()
    const result = { days: [] as string[], minutes: [] as number[] }
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const dayName = days[date.getDay()]
      
      const record = get().records.find(r => r.date === dateStr)
      result.days.push(dayName)
      result.minutes.push(record?.minutes || 0)
    }
    
    return result
  },

  getSkillRadar: () => {
    const data = getData()
    const user = data.currentUser
    if (!user) return { listening: 0, speaking: 0, reading: 0, writing: 0 }
    
    // 基于用户的学习记录计算技能等级（演示逻辑）
    const base = user.level === 'A1' ? 15 : 
                 user.level === 'A2' ? 25 :
                 user.level === 'B1' ? 40 :
                 user.level === 'B2' ? 55 :
                 user.level === 'C1' ? 70 : 85
    
    return {
      listening: base + Math.floor(Math.random() * 10),
      speaking: base - 5 + Math.floor(Math.random() * 10),
      reading: base + 5 + Math.floor(Math.random() * 10),
      writing: base - 5 + Math.floor(Math.random() * 10),
    }
  },

  getTotalLessons: () => {
    const data = getData()
    return data.currentUser?.completedLessons.length || 0
  },

  getTotalWords: () => {
    const data = getData()
    const userId = data.currentUser?.id
    if (!userId) return 0
    return data.masteredWords.filter(w => w.userId === userId).length
  },

  getStreakDays: () => {
    return getData().currentUser?.streak || 0
  },

  recordActivity: (minutes, lessons, words) => {
    const data = getData()
    const userId = data.currentUser?.id
    if (!userId) return
    
    const today = new Date().toISOString().split('T')[0]
    const existingIndex = data.learningRecords.findIndex(r => r.date === today && r.userId === userId)
    
    if (existingIndex >= 0) {
      const existing = data.learningRecords[existingIndex]
      data.learningRecords[existingIndex] = {
        ...existing,
        minutes: existing.minutes + minutes,
        lessonsCompleted: existing.lessonsCompleted + lessons,
        wordsMastered: existing.wordsMastered + words,
      }
    } else {
      data.learningRecords.push({
        id: `record-${Date.now()}`,
        userId,
        date: today,
        minutes,
        lessonsCompleted: lessons,
        wordsMastered: words,
      })
    }
    
    // 更新用户总学习时长
    const userIndex = data.users.findIndex(u => u.id === userId)
    if (userIndex >= 0) {
      data.users[userIndex] = {
        ...data.users[userIndex],
        totalMinutes: data.users[userIndex].totalMinutes + minutes,
      }
      if (data.currentUser?.id === userId) {
        data.currentUser = data.users[userIndex]
      }
    }
    
    saveData(data)
    set({ records: data.learningRecords.filter(r => r.userId === userId) })
  },

  getCalendarHeatmap: (months) => {
    const data = getData()
    const userId = data.currentUser?.id
    if (!userId) return []
    
    const today = new Date()
    const result: { date: string; minutes: number; level: number }[] = []
    
    for (let m = months - 1; m >= 0; m--) {
      const monthDate = new Date(today.getFullYear(), today.getMonth() - m, 1)
      const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate()
      
      for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(monthDate.getFullYear(), monthDate.getMonth(), d)
        const dateStr = date.toISOString().split('T')[0]
        const record = data.learningRecords.find(r => r.date === dateStr && r.userId === userId)
        const minutes = record?.minutes || 0
        
        let level = 0
        if (minutes > 0) level = 1
        if (minutes >= 15) level = 2
        if (minutes >= 30) level = 3
        if (minutes >= 60) level = 4
        
        result.push({ date: dateStr, minutes, level })
      }
    }
    
    return result
  },

  getRecommendedCourses: () => {
    const data = getData()
    const user = data.currentUser
    if (!user) return []
    
    // 推荐逻辑：优先推荐用户当前语言和级别+1 的课程
    const userLevel = user.level
    const levels: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
    const currentIndex = levels.indexOf(userLevel)
    
    const recommendLevels: Level[] = [
      levels[currentIndex],
      levels[Math.min(currentIndex + 1, 5)],
      levels[Math.max(currentIndex - 1, 0)],
    ]
    
    return data.courses
      .filter(c => c.language === user.targetLanguage && recommendLevels.includes(c.level))
      .slice(0, 4)
      .map(c => c.id)
  },

  masterWord: (wordId) => {
    const data = getData()
    const userId = data.currentUser?.id
    if (!userId) return
    
    if (!data.masteredWords.find(w => w.wordId === wordId && w.userId === userId)) {
      data.masteredWords.push({ id: `mastered-${Date.now()}`, userId, wordId })
      saveData(data)
    }
  },

  getMasteredWords: () => {
    const data = getData()
    const userId = data.currentUser?.id
    if (!userId) return []
    return data.masteredWords.filter(w => w.userId === userId).map(w => w.wordId)
  },
}))
