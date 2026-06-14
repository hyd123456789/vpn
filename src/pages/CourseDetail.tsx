import React, { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Clock,
  Users,
  Star,
  Play,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  Circle,
  BookOpen,
  Award,
  User,
} from 'lucide-react'
import ProgressRing from '@/components/ProgressRing'
import { useAuthStore } from '@/store/authStore'
import { getData } from '@/data/initData'
import type { Chapter } from '@/types'

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user, enrollCourse, completeLesson } = useAuthStore()
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(new Set())

  const data = useMemo(() => getData(), [])
  const course = useMemo(() => data.courses.find((c) => c.id === id), [data, id])

  const isEnrolled = user?.enrolledCourses.includes(id || '') || false

  const totalLessons = useMemo(() => {
    if (!course) return 0
    return course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0)
  }, [course])

  const completedLessons = useMemo(() => {
    if (!course || !user) return 0
    return course.chapters.reduce(
      (sum, ch) => sum + ch.lessons.filter((l) => user.completedLessons.includes(l.id)).length,
      0
    )
  }, [course, user])

  const progress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters((prev) => {
      const next = new Set(prev)
      if (next.has(chapterId)) {
        next.delete(chapterId)
      } else {
        next.add(chapterId)
      }
      return next
    })
  }

  const handleEnroll = () => {
    if (!user) {
      navigate('/login')
      return
    }
    if (course) {
      enrollCourse(course.id)
    }
  }

  const handleCompleteLesson = (lessonId: string) => {
    if (!user || !isEnrolled) return
    completeLesson(lessonId)
  }

  const getLessonTypeLabel = (type: string) => {
    switch (type) {
      case 'video':
        return '视频'
      case 'reading':
        return '阅读'
      case 'exercise':
        return '练习'
      default:
        return '课程'
    }
  }

  const getLessonTypeColor = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-blue-100 text-blue-700'
      case 'reading':
        return 'bg-emerald-100 text-emerald-700'
      case 'exercise':
        return 'bg-orange-100 text-orange-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const renderChapterContent = (chapter: Chapter) => {
    const chapterCompleted = chapter.lessons.filter((l) => user?.completedLessons.includes(l.id)).length

    return (
      <div key={chapter.id} className="bg-white rounded-2xl shadow-soft overflow-hidden">
        <button
          onClick={() => toggleChapter(chapter.id)}
          className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center text-white font-bold">
              {chapter.title.charAt(chapter.title.length - 1)}
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-graphite">{chapter.title}</h3>
              <p className="text-sm text-gray-500 mt-0.5">
                {chapter.lessons.length} 课时 · 已完成 {chapterCompleted}/{chapter.lessons.length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block w-32">
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-accent-orange rounded-full transition-all"
                  style={{ width: `${chapter.lessons.length > 0 ? (chapterCompleted / chapter.lessons.length) * 100 : 0}%` }}
                />
              </div>
            </div>
            {expandedChapters.has(chapter.id) ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </button>

        {expandedChapters.has(chapter.id) && (
          <div className="border-t border-gray-100 bg-gray-50">
            {chapter.lessons.map((lesson, lessonIndex) => {
              const isCompleted = user?.completedLessons.includes(lesson.id) || false
              return (
                <div
                  key={lesson.id}
                  className={`flex items-center gap-4 p-4 border-b border-gray-100 last:border-b-0 hover:bg-white transition-colors ${!isEnrolled ? 'opacity-70' : ''}`}
                >
                  <div className="w-8 h-8 rounded-full bg-white shadow-soft flex items-center justify-center text-sm font-semibold text-gray-500">
                    {lessonIndex + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${getLessonTypeColor(lesson.type)}`}>
                        {getLessonTypeLabel(lesson.type)}
                      </span>
                      <h4 className="font-medium text-graphite truncate">{lesson.title}</h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{lesson.duration} 分钟</span>
                  </div>
                  {isEnrolled && (
                    <button
                      onClick={() => handleCompleteLesson(lesson.id)}
                      className={`p-2 rounded-lg transition-all ${
                        isCompleted
                          ? 'text-accent-green bg-green-50'
                          : 'text-gray-400 hover:text-primary-500 hover:bg-primary-50'
                      }`}
                    >
                      {isCompleted ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  if (!course) {
    return (
      <div className="text-center py-16 bg-white rounded-3xl shadow-soft">
        <BookOpen className="w-16 h-16 text-gray-200 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-graphite mb-2">课程未找到</h2>
        <p className="text-gray-500 mb-6">您访问的课程不存在或已被移除</p>
        <button
          onClick={() => navigate('/courses')}
          className="px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors"
        >
          返回课程中心
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* 返回按钮 */}
      <button
        onClick={() => navigate('/courses')}
        className="flex items-center gap-2 text-gray-500 hover:text-primary-500 transition-colors font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        返回课程列表
      </button>

      {/* 大横幅 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-8 md:p-12 shadow-card">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/4 -translate-x-1/4" />

        <div className="relative z-10 flex flex-col lg:flex-row gap-8">
          <div className="flex-1 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-sm font-medium">
                {course.language.toUpperCase()}
              </span>
              <span className="px-3 py-1 bg-white rounded-full text-primary-500 text-sm font-bold">
                {course.level}
              </span>
              {course.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white/10 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4 font-display">{course.title}</h1>
            <p className="text-white/90 text-lg mb-6 max-w-2xl">{course.description}</p>

            {/* 教师信息 */}
            <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur rounded-2xl mb-6 max-w-lg">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-orange to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                {course.teacher.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-white">{course.teacher.name}</p>
                <p className="text-sm text-white/80">{course.teacher.bio}</p>
              </div>
              <User className="w-5 h-5 text-white/60 ml-auto" />
            </div>

            {/* 统计信息 */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-white/80" />
                <span className="text-white/90">{course.duration} 分钟总时长</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-white/80" />
                <span className="text-white/90">{course.students} 名学员</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                <span className="text-white/90">{course.rating} 评分</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-white/80" />
                <span className="text-white/90">{totalLessons} 课时</span>
              </div>
            </div>

            {/* 报名/继续学习按钮 */}
            <div className="flex flex-wrap gap-4">
              {isEnrolled ? (
                <>
                  <button className="flex items-center gap-2 px-8 py-4 bg-white text-primary-500 rounded-2xl font-bold text-lg hover:shadow-lg hover:-translate-y-0.5 transition-all">
                    <Play className="w-5 h-5 fill-current" />
                    继续学习
                  </button>
                  <div className="flex items-center gap-3 px-6 py-4 bg-white/20 backdrop-blur rounded-2xl text-white">
                    <CheckCircle className="w-5 h-5 text-accent-green" />
                    <span>已报名</span>
                  </div>
                </>
              ) : (
                <button
                  onClick={handleEnroll}
                  className="flex items-center gap-2 px-8 py-4 bg-white text-primary-500 rounded-2xl font-bold text-lg hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <Award className="w-5 h-5" />
                  {user ? '立即报名' : '登录并报名'}
                </button>
              )}
            </div>
          </div>

          {/* 学习进度圆环 */}
          {isEnrolled && (
            <div className="flex-shrink-0">
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-white">
                <div className="text-center">
                  <ProgressRing
                    progress={progress}
                    size={160}
                    strokeWidth={12}
                    label={`${progress}%`}
                    sublabel={`${completedLessons}/${totalLessons}`}
                  />
                </div>
                <p className="text-center mt-4 text-white/90 font-medium">学习进度</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 课程大纲 */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-graphite font-display">课程大纲</h2>
            <p className="text-gray-500 mt-1">
              共 {course.chapters.length} 章 · {totalLessons} 课时
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {course.chapters.map(renderChapterContent)}
        </div>

        {!isEnrolled && (
          <div className="mt-8 bg-gradient-to-r from-primary-50 to-blue-50 rounded-3xl p-8 text-center">
            <Award className="w-12 h-12 text-primary-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-graphite mb-2">报名后解锁全部课程</h3>
            <p className="text-gray-600 mb-6">
              立即报名即可获得完整学习体验，包括所有课时和学习进度追踪
            </p>
            <button
              onClick={handleEnroll}
              className="px-8 py-4 bg-gradient-to-r from-primary-500 to-blue-600 text-white rounded-2xl font-bold text-lg hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              {user ? '立即报名' : '登录并报名'}
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
