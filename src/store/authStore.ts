import { create } from 'zustand'
import type { User, Language, Level } from '@/types'
import { getData, saveData } from '@/data/initData'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => { success: boolean; message: string }
  register: (email: string, password: string, nickname: string, targetLanguage: Language, level: Level) => { success: boolean; message: string }
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
  addPoints: (points: number) => void
  incrementStreak: () => void
  enrollCourse: (courseId: string) => void
  completeLesson: (lessonId: string) => void
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: (() => {
    const data = getData()
    return data.currentUser || null
  })(),
  
  isAuthenticated: (() => {
    const data = getData()
    return !!data.currentUser
  })(),

  login: (email, password) => {
    const data = getData()
    const user = data.users.find(u => u.email.toLowerCase() === email.toLowerCase())
    
    if (!user) {
      return { success: false, message: '用户不存在' }
    }
    
    // Demo: 演示密码验证简化处理
    const demoPassword = data.demoPassword || 'demo123'
    if (password !== demoPassword && password !== user.email.split('@')[0]) {
      return { success: false, message: '密码错误' }
    }
    
    data.currentUser = user
    saveData(data)
    
    set({ user, isAuthenticated: true })
    return { success: true, message: '登录成功' }
  },

  register: (email, password, nickname, targetLanguage, level) => {
    const data = getData()
    const existing = data.users.find(u => u.email.toLowerCase() === email.toLowerCase())
    
    if (existing) {
      return { success: false, message: '该邮箱已注册' }
    }
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      nickname,
      avatar: nickname.charAt(0).toUpperCase(),
      targetLanguage,
      level,
      points: 100,
      streak: 0,
      totalMinutes: 0,
      enrolledCourses: [],
      completedLessons: [],
      createdAt: new Date().toISOString(),
    }
    
    data.users.push(newUser)
    data.currentUser = newUser
    saveData(data)
    
    set({ user: newUser, isAuthenticated: true })
    return { success: true, message: '注册成功，欢迎加入 LinguaVerse！' }
  },

  logout: () => {
    const data = getData()
    data.currentUser = null
    saveData(data)
    set({ user: null, isAuthenticated: false })
  },

  updateProfile: (updates) => {
    const { user } = get()
    if (!user) return
    
    const updatedUser = { ...user, ...updates }
    const data = getData()
    const index = data.users.findIndex(u => u.id === user.id)
    if (index >= 0) {
      data.users[index] = updatedUser
    }
    data.currentUser = updatedUser
    saveData(data)
    
    set({ user: updatedUser })
  },

  addPoints: (points) => {
    const { user } = get()
    if (!user) return
    
    const updatedUser = { ...user, points: user.points + points }
    const data = getData()
    const index = data.users.findIndex(u => u.id === user.id)
    if (index >= 0) {
      data.users[index] = updatedUser
    }
    data.currentUser = updatedUser
    saveData(data)
    
    set({ user: updatedUser })
  },

  incrementStreak: () => {
    const { user } = get()
    if (!user) return
    
    const updatedUser = { ...user, streak: user.streak + 1 }
    const data = getData()
    const index = data.users.findIndex(u => u.id === user.id)
    if (index >= 0) {
      data.users[index] = updatedUser
    }
    data.currentUser = updatedUser
    saveData(data)
    
    set({ user: updatedUser })
  },

  enrollCourse: (courseId) => {
    const { user } = get()
    if (!user || user.enrolledCourses.includes(courseId)) return
    
    const updatedUser = { ...user, enrolledCourses: [...user.enrolledCourses, courseId] }
    const data = getData()
    const index = data.users.findIndex(u => u.id === user.id)
    if (index >= 0) {
      data.users[index] = updatedUser
    }
    data.currentUser = updatedUser
    saveData(data)
    
    set({ user: updatedUser })
  },

  completeLesson: (lessonId) => {
    const { user } = get()
    if (!user || user.completedLessons.includes(lessonId)) return
    
    const updatedUser = { 
      ...user, 
      completedLessons: [...user.completedLessons, lessonId],
      totalMinutes: user.totalMinutes + 15
    }
    const data = getData()
    const index = data.users.findIndex(u => u.id === user.id)
    if (index >= 0) {
      data.users[index] = updatedUser
    }
    data.currentUser = updatedUser
    saveData(data)
    
    set({ user: updatedUser })
  },
}))
