import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  User,
  Mail,
  Edit2,
  Save,
  Globe,
  Clock,
  BookOpen,
  Flame,
  Award,
  Target,
  LogOut,
  ChevronRight,
  TrendingUp,
} from 'lucide-react'
import ProgressRing from '@/components/ProgressRing'
import { useAuthStore } from '@/store/authStore'
import { getData } from '@/data/initData'
import type { Language, Level } from '@/types'

export default function Profile() {
  const navigate = useNavigate()
  const { user, updateProfile, logout } = useAuthStore()
  const [isEditing, setIsEditing] = useState(false)
  const [nickname, setNickname] = useState(user?.nickname || '')
  const [targetLanguage, setTargetLanguage] = useState<Language>(user?.targetLanguage || 'en')
  const [level, setLevel] = useState<Level>(user?.level || 'A1')
  const [saveMessage, setSaveMessage] = useState('')

  const data = useMemo(() => getData(), [])

  const enrolledCourses = useMemo(() => {
    if (!user) return []
    return data.courses.filter((c) => user.enrolledCourses.includes(c.id))
  }, [data, user])

  const totalLessonsCompleted = user?.completedLessons.length || 0
  const totalMinutes = user?.totalMinutes || 0
  const streak = user?.streak || 0
  const points = user?.points || 0

  const unlockedBadges = useMemo(() => {
    if (!user) return []
    return data.badges.filter((badge) => {
      if (badge.id === 'badge-streak-3' && streak >= 3) return true
      if (badge.id === 'badge-streak-7' && streak >= 7) return true
      if (badge.id === 'badge-course-A1' && user.enrolledCourses.length > 0) return true
      if (badge.id === 'badge-words-50' && totalMinutes >= 60) return true
      if (badge.id === 'badge-first-day' && totalMinutes > 0) return true
      return false
    })
  }, [data, user, streak, totalMinutes])

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: '英语', flag: '🇬🇧' },
    { code: 'ja', label: '日语', flag: '🇯🇵' },
    { code: 'ko', label: '韩语', flag: '🇰🇷' },
  ]

  const levels: { code: Level; label: string }[] = [
    { code: 'A1', label: '入门' },
    { code: 'A2', label: '初级' },
    { code: 'B1', label: '中级' },
    { code: 'B2', label: '中高' },
    { code: 'C1', label: '高级' },
    { code: 'C2', label: '精通' },
  ]

  const handleSave = () => {
    if (!user) return
    if (nickname.trim().length < 2) {
      setSaveMessage('昵称至少为 2 个字符')
      return
    }
    updateProfile({
      nickname: nickname.trim(),
      targetLanguage,
      level,
    })
    setIsEditing(false)
    setSaveMessage('修改成功！')
    setTimeout(() => setSaveMessage(''), 2000)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!user) {
    return (
      <div className="text-center py-16 bg-white rounded-3xl shadow-soft">
        <User className="w-16 h-16 text-gray-200 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-graphite mb-2">请先登录</h2>
        <p className="text-gray-500 mb-6">登录后才能查看个人中心</p>
        <button
          onClick={() => navigate('/login')}
          className="px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors"
        >
          前往登录
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* 个人资料卡片 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-8 md:p-10 shadow-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center text-white text-4xl font-bold shadow-xl">
              {user.nickname.charAt(0).toUpperCase()}
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-accent-orange flex items-center justify-center text-white shadow-lg">
              <Award className="w-4 h-4" />
            </div>
          </div>

          <div className="flex-1 text-white">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold font-display">{user.nickname}</h1>
              <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-sm font-medium">
                {targetLanguage.toUpperCase()} · {level}
              </span>
            </div>
            <div className="flex items-center gap-2 text-white/80 mb-4">
              <Mail className="w-4 h-4" />
              <span>{user.email}</span>
            </div>
            <div className="flex flex-wrap gap-4 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-yellow-300" />
                <span>连续学习 {streak} 天</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-yellow-300" />
                <span>积分 {points}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            {!isEditing ? (
              <button
                onClick={() => {
                  setNickname(user.nickname)
                  setTargetLanguage(user.targetLanguage)
                  setLevel(user.level)
                  setIsEditing(true)
                }}
                className="flex items-center gap-2 px-5 py-3 bg-white text-primary-500 rounded-xl font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <Edit2 className="w-5 h-5" />
                编辑资料
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-5 py-3 bg-white text-primary-500 rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  <Save className="w-5 h-5" />
                  保存
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setNickname(user.nickname)
                    setTargetLanguage(user.targetLanguage)
                    setLevel(user.level)
                  }}
                  className="flex items-center gap-2 px-5 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all"
                >
                  取消
                </button>
              </>
            )}
          </div>
        </div>

        {saveMessage && (
          <div className="mt-4 text-white font-medium bg-white/20 backdrop-blur px-4 py-2 rounded-xl inline-block">
            {saveMessage}
          </div>
        )}
      </section>

      {/* 编辑模式下的表单 */}
      {isEditing && (
        <section className="bg-white rounded-3xl p-8 shadow-soft">
          <h2 className="text-xl font-bold text-graphite mb-6 font-display">修改个人资料</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-graphite mb-2">昵称</label>
              <div className="relative max-w-md">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="请输入昵称"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-graphite placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-graphite mb-2">目标学习语言</label>
              <div className="grid grid-cols-3 gap-3 max-w-md">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setTargetLanguage(lang.code)}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all ${
                      targetLanguage === lang.code
                        ? 'bg-gradient-to-r from-primary-500 to-blue-600 text-white shadow-lg'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span className="text-sm">{lang.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-graphite mb-2">当前水平</label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 max-w-2xl">
                {levels.map((lv) => (
                  <button
                    key={lv.code}
                    type="button"
                    onClick={() => setLevel(lv.code)}
                    className={`px-3 py-3 rounded-xl font-medium text-sm transition-all ${
                      level === lv.code
                        ? 'bg-gradient-to-r from-primary-500 to-blue-600 text-white shadow-lg'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {lv.code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 学习统计数据 */}
      <section>
        <h2 className="text-2xl font-bold text-graphite font-display mb-6">学习统计</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-soft text-center hover:shadow-card hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4">
              <Clock className="w-7 h-7 text-white" />
            </div>
            <p className="text-3xl font-bold text-graphite mb-1">{totalMinutes}</p>
            <p className="text-sm text-gray-500">总学习时长（分钟）</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-soft text-center hover:shadow-card hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-4">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <p className="text-3xl font-bold text-graphite mb-1">{totalLessonsCompleted}</p>
            <p className="text-sm text-gray-500">已完成课时</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-soft text-center hover:shadow-card hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center mb-4">
              <Flame className="w-7 h-7 text-white" />
            </div>
            <p className="text-3xl font-bold text-graphite mb-1">{streak}</p>
            <p className="text-sm text-gray-500">连续学习天数</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-soft text-center hover:shadow-card hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mb-4">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <p className="text-3xl font-bold text-graphite mb-1">{points}</p>
            <p className="text-sm text-gray-500">累计积分</p>
          </div>
        </div>
      </section>

      {/* 徽章展示 */}
      <section className="bg-white rounded-3xl p-8 shadow-soft">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-graphite font-display flex items-center gap-3">
              <Award className="w-7 h-7 text-accent-orange" />
              我的徽章
            </h2>
            <p className="text-gray-500 mt-1">已获得 {unlockedBadges.length} 枚徽章</p>
          </div>
        </div>

        {unlockedBadges.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {unlockedBadges.map((badge) => (
              <div key={badge.id} className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-500 flex items-center justify-center shadow-lg relative">
                  <span className="text-4xl">{badge.icon}</span>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent-green rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white text-xs">✓</span>
                  </div>
                </div>
                <h4 className="mt-3 text-sm font-semibold text-graphite text-center">{badge.name}</h4>
                <p className="text-xs text-gray-500 text-center mt-1">{badge.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Globe className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p>继续学习，解锁更多徽章成就！</p>
          </div>
        )}
      </section>

      {/* 已报名课程列表 */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-graphite font-display">已报名课程</h2>
            <p className="text-gray-500 mt-1">共 {enrolledCourses.length} 门课程</p>
          </div>
          <button
            onClick={() => navigate('/courses')}
            className="flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium"
          >
            浏览更多
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {enrolledCourses.length > 0 ? (
          <div className="space-y-4">
            {enrolledCourses.map((course) => {
              const courseTotalLessons = course.chapters.reduce(
                (sum, ch) => sum + ch.lessons.length,
                0
              )
              const courseCompleted = course.chapters.reduce(
                (sum, ch) => sum + ch.lessons.filter((l) => user.completedLessons.includes(l.id)).length,
                0
              )
              const courseProgress =
                courseTotalLessons > 0
                  ? Math.round((courseCompleted / courseTotalLessons) * 100)
                  : 0

              return (
                <div
                  key={course.id}
                  className="bg-white rounded-3xl shadow-soft overflow-hidden hover:shadow-card transition-all"
                >
                  <div
                    onClick={() => navigate(`/courses/${course.id}`)}
                    className="flex flex-col sm:flex-row items-stretch cursor-pointer"
                  >
                    <div className="sm:w-48 bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-6 flex items-center justify-center">
                      <div className="flex-shrink-0">
                        <ProgressRing
                          progress={courseProgress}
                          size={100}
                          strokeWidth={8}
                          label={`${courseProgress}%`}
                          sublabel={`${courseCompleted}/${courseTotalLessons}`}
                        />
                      </div>
                    </div>

                    <div className="flex-1 p-6">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
                          {course.language.toUpperCase()}
                        </span>
                        <span className="px-3 py-1 bg-primary-50 text-primary-500 rounded-full text-sm font-bold">
                          {course.level}
                        </span>
                        {course.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="text-sm text-gray-500">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-xl font-bold text-graphite mb-2">{course.title}</h3>
                      <p className="text-gray-500 text-sm line-clamp-2 mb-4">{course.description}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {course.duration} 分钟
                          </span>
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            {courseTotalLessons} 课时
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-primary-500 font-medium">
                          继续学习
                          <ChevronRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-3xl shadow-soft">
            <BookOpen className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-graphite mb-2">还没有报名任何课程</h3>
            <p className="text-gray-500 mb-6">浏览课程中心，找到适合你的学习内容</p>
            <button
              onClick={() => navigate('/courses')}
              className="px-6 py-3 bg-gradient-to-r from-primary-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              浏览课程
            </button>
          </div>
        )}
      </section>

      {/* 退出登录 */}
      <section>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 p-5 bg-white border border-gray-200 rounded-3xl text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all font-medium shadow-soft"
        >
          <LogOut className="w-5 h-5" />
          退出登录
        </button>
      </section>
    </div>
  )
}
