import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, BookOpen, Flame, ChevronRight, Sparkles, Trophy, Target } from 'lucide-react'
import LanguageSelector from '@/components/LanguageSelector'
import LevelSelector from '@/components/LevelSelector'
import QuickLearnCard from '@/components/QuickLearnCard'
import CourseCard from '@/components/CourseCard'
import BadgeCard from '@/components/BadgeCard'
import ProgressRing from '@/components/ProgressRing'
import { useAuthStore } from '@/store/authStore'
import { getData } from '@/data/initData'
import type { Language } from '@/types'

export default function Home() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [language, setLanguage] = useState<Language>(user?.targetLanguage || 'en')

  const data = useMemo(() => getData(), [])

  const coursesByLanguage = useMemo(
    () => data.courses.filter((c) => c.language === language),
    [data, language]
  )

  const recommendedCourses = useMemo(() => {
    if (!user) return coursesByLanguage.slice(0, 4)
    const level = user.level
    const levelMatches = coursesByLanguage.filter((c) => c.level === level)
    const others = coursesByLanguage.filter((c) => c.level !== level)
    return [...levelMatches, ...others].slice(0, 4)
  }, [coursesByLanguage, user])

  const todayMinutes = useMemo(() => {
    if (!user) return 0
    const today = new Date().toISOString().split('T')[0]
    const record = data.learningRecords.find((r) => r.userId === user.id && r.date === today)
    return record?.minutes || 0
  }, [user, data])

  const totalLessons = useMemo(() => {
    return data.courses.reduce((sum, c) => sum + c.chapters.reduce((s, ch) => s + ch.lessons.length, 0), 0)
  }, [data])

  const wordCount = useMemo(() => data.words.filter((w) => w.language === language).length, [data, language])
  const grammarCount = useMemo(() => data.grammarQuestions.filter((g) => g.language === language).length, [data, language])
  const speakingCount = useMemo(() => data.speakingTasks.filter((s) => s.language === language).length, [data, language])
  const listeningCount = useMemo(() => data.listeningExercises.filter((l) => l.language === language).length, [data, language])

  const enrolledCourseCount = user?.enrolledCourses.length || 0
  const streak = user?.streak || 0
  const totalMinutes = user?.totalMinutes || 0

  const recentBadges = useMemo(() => {
    const unlockedBadges = data.badges.map((badge) => {
      let unlocked = false
      if (user) {
        if (badge.id === 'badge-first-day' && streak >= 1) unlocked = true
        if (badge.id === 'badge-streak-3' && streak >= 3) unlocked = true
        if (badge.id === 'badge-streak-7' && streak >= 7) unlocked = true
        if (badge.id === 'badge-streak-30' && streak >= 30) unlocked = true
        if (badge.id === 'badge-words-50' && data.masteredWords.filter((m) => m.userId === user.id).length >= 50) unlocked = true
        if (badge.id === 'badge-course-A1' && user.enrolledCourses.some((cid) => data.courses.find((c) => c.id === cid)?.level === 'A1')) unlocked = true
        if (badge.id === 'badge-hours-10' && totalMinutes >= 600) unlocked = true
      }
      return { ...badge, unlocked }
    })

    const withUnlocked = unlockedBadges.filter((b) => b.unlocked).slice(-3)
    const withLocked = unlockedBadges.filter((b) => !b.unlocked).slice(0, 2)
    return [...withUnlocked.reverse(), ...withLocked].slice(0, 5)
  }, [data, user, streak, totalMinutes])

  return (
    <div className="space-y-8">
      {/* Hero 区域 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-8 md:p-12 shadow-card">
        {/* 装饰元素 */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />
        <div className="absolute top-1/2 right-10 w-8 h-8 bg-white/20 rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-4 h-4 bg-white/30 rounded-full" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex-1 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
                欢迎回来，{user?.nickname || '学习者'}！
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              开启今日的语言学习之旅
            </h1>
            <p className="text-white/90 text-lg mb-6 max-w-xl">
              每天进步一点点，坚持就是胜利。选择你想学的语言，从今天开始，让世界更懂你。
            </p>

            <div className="mb-6">
              <p className="text-sm font-medium mb-3 text-white/90">选择学习语言</p>
              <LanguageSelector selected={language} onChange={setLanguage} size="md" />
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/courses')}
                className="flex items-center gap-2 px-6 py-3 bg-white text-primary-500 rounded-xl font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <BookOpen className="w-5 h-5" />
                浏览课程
              </button>
              <button
                onClick={() => navigate('/learn/vocabulary')}
                className="flex items-center gap-2 px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all backdrop-blur"
              >
                <Target className="w-5 h-5" />
                开始快速学习
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 今日学习概览 */}
          <div className="flex-shrink-0">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 text-white w-64">
              <div className="text-center">
                <ProgressRing
                  progress={Math.min(100, Math.round((todayMinutes / 30) * 100))}
                  size={140}
                  strokeWidth={10}
                  label={`${todayMinutes}`}
                  sublabel="分钟今日"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-white/20">
                <div className="text-center">
                  <p className="text-2xl font-bold">{enrolledCourseCount}</p>
                  <p className="text-xs text-white/80">已报名课程</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{streak}</p>
                  <p className="text-xs text-white/80">连续学习天数</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 学习概览卡片 */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-soft">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">今日学习时长</p>
                <p className="text-2xl font-bold text-graphite">{todayMinutes} 分钟</p>
                <p className="text-xs text-gray-400">目标 30 分钟</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-soft">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">已完成课程</p>
                <p className="text-2xl font-bold text-graphite">{enrolledCourseCount} 门</p>
                <p className="text-xs text-gray-400">{coursesByLanguage.length} 门可选</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-soft">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center">
                <Flame className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">连续学习</p>
                <p className="text-2xl font-bold text-graphite">{streak} 天</p>
                <p className="text-xs text-gray-400">累计 {totalMinutes} 分钟</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 快速学习入口 */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-graphite font-display">快速学习</h2>
            <p className="text-gray-500 mt-1">每天 10 分钟，碎片化学习也能进步</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <QuickLearnCard type="vocabulary" language={language} count={wordCount} />
          <QuickLearnCard type="grammar" language={language} count={grammarCount} />
          <QuickLearnCard type="speaking" language={language} count={speakingCount} />
          <QuickLearnCard type="listening" language={language} count={listeningCount} />
        </div>
      </section>

      {/* 推荐课程 */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-graphite font-display">推荐课程</h2>
            <p className="text-gray-500 mt-1">为你精选的高质量学习内容</p>
          </div>
          <button
            onClick={() => navigate('/courses')}
            className="flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium"
          >
            查看全部
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedCourses.length > 0 ? (
            recommendedCourses.map((course) => <CourseCard key={course.id} course={course} />)
          ) : (
            <div className="col-span-4 text-center py-12 bg-white rounded-3xl shadow-soft">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">该语言暂未有课程，请选择其他语言</p>
            </div>
          )}
        </div>
      </section>

      {/* 最近获得的徽章 */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-graphite font-display flex items-center gap-3">
              <Trophy className="w-7 h-7 text-accent-orange" />
              成就徽章
            </h2>
            <p className="text-gray-500 mt-1">记录你的每一次成长</p>
          </div>
          <button
            onClick={() => navigate('/achievements')}
            className="flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium"
          >
            全部成就
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-soft">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {recentBadges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} size="md" />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
