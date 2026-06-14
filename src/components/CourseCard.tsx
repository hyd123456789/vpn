import React from 'react'
import type { Course } from '@/types'
import { Star, Clock, Users, PlayCircle, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

interface CourseCardProps {
  course: Course
  showProgress?: boolean
  compact?: boolean
}

const languageNames: Record<string, string> = {
  en: '英语',
  ja: '日语',
  ko: '韩语',
}

export default function CourseCard({ course, showProgress = true, compact = false }: CourseCardProps) {
  const { user } = useAuthStore()
  const isEnrolled = user?.enrolledCourses.includes(course.id)

  // 计算课程进度
  const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0)
  const completedLessons = course.chapters.reduce(
    (sum, ch) => sum + ch.lessons.filter(l => user?.completedLessons.includes(l.id)).length,
    0
  )
  const progress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

  if (compact) {
    return (
      <Link
        to={`/courses/${course.id}`}
        className="group flex items-center gap-4 p-4 bg-white rounded-2xl shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
      >
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center text-white flex-shrink-0">
          <span className="text-2xl font-bold">{languageNames[course.language]?.charAt(0) || 'E'}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-graphite truncate">{course.title}</h3>
          <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
            <span className="badge-level level-{course.level}">{course.level}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {course.duration}分钟
            </span>
          </div>
        </div>
        {isEnrolled && (
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-500">{progress}%</div>
            <div className="text-xs text-gray-500">已完成</div>
          </div>
        )}
      </Link>
    )
  }

  return (
    <div className="group bg-white rounded-3xl shadow-soft hover:shadow-card transition-all duration-300 overflow-hidden">
      {/* 封面区域 */}
      <Link to={`/courses/${course.id}`}>
        <div className="relative h-48 bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-6 flex flex-col justify-between overflow-hidden">
          {/* 装饰元素 */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          {/* 顶部标签 */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-white text-sm font-medium">
              {languageNames[course.language]}
            </span>
            <span className="px-3 py-1 bg-white rounded-full text-primary-500 text-sm font-bold">
              {course.level}
            </span>
          </div>

          {/* 标题 */}
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{course.title}</h3>
            <div className="flex items-center gap-4 text-white/80 text-sm">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {course.duration}分钟
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {course.students}名学员
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                {course.rating}
              </span>
            </div>
          </div>

          {/* 播放按钮 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-2xl">
              <PlayCircle className="w-10 h-10 text-primary-500" />
            </div>
          </div>
        </div>
      </Link>

      {/* 内容区域 */}
      <div className="p-6">
        <p className="text-gray-600 text-sm line-clamp-2 mb-4">{course.description}</p>

        {/* 教师信息 */}
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-orange to-pink-500 flex items-center justify-center text-white font-bold text-sm">
            {course.teacher.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-graphite text-sm">{course.teacher.name}</p>
            <p className="text-xs text-gray-500">{course.teacher.bio}</p>
          </div>
        </div>

        {/* 进度条 */}
        {showProgress && isEnrolled && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">学习进度</span>
              <span className="text-sm font-bold text-primary-500">{progress}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-500 to-accent-orange rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
              <CheckCircle className="w-3 h-3 text-green-500" />
              <span>已完成 {completedLessons}/{totalLessons} 课时</span>
            </div>
          </div>
        )}

        {/* 操作按钮 */}
        <Link
          to={`/courses/${course.id}`}
          className={`block w-full text-center py-3 rounded-xl font-semibold transition-all duration-300 ${
            isEnrolled
              ? 'bg-gradient-to-r from-primary-500 to-blue-600 text-white hover:shadow-lg'
              : 'bg-gray-100 text-graphite hover:bg-primary-50 hover:text-primary-500'
          }`}
        >
          {isEnrolled ? '继续学习' : '查看详情'}
        </Link>
      </div>
    </div>
  )
}
