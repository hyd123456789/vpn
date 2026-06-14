import React, { useState, useMemo } from 'react'
import { BookOpen, Search, SlidersHorizontal } from 'lucide-react'
import LanguageSelector from '@/components/LanguageSelector'
import LevelSelector from '@/components/LevelSelector'
import CourseCard from '@/components/CourseCard'
import { getData } from '@/data/initData'
import type { Language, Level } from '@/types'

export default function Courses() {
  const [language, setLanguage] = useState<Language>('en')
  const [level, setLevel] = useState<Level | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const data = useMemo(() => getData(), [])

  const filteredCourses = useMemo(() => {
    return data.courses.filter((course) => {
      const matchesLanguage = course.language === language
      const matchesLevel = level === 'all' || course.level === level
      const matchesSearch =
        searchQuery.trim() === '' ||
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchesLanguage && matchesLevel && matchesSearch
    })
  }, [data, language, level, searchQuery])

  const totalCourses = data.courses.filter((c) => c.language === language).length

  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-8 md:p-10 shadow-card">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/4 -translate-x-1/4" />

        <div className="relative z-10 text-white">
          <div className="flex items-center gap-3 mb-3">
            <BookOpen className="w-8 h-8" />
            <h1 className="text-3xl md:text-4xl font-bold font-display">课程中心</h1>
          </div>
          <p className="text-white/90 text-lg mb-6 max-w-2xl">
            探索精心设计的语言学习课程，从零基础到精通，找到适合你的学习路径。
          </p>

          {/* 搜索框 */}
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索课程名称、关键词..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 text-graphite placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-white/30 shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* 过滤器区域 */}
      <section className="bg-white rounded-3xl p-6 shadow-soft">
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <SlidersHorizontal className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-graphite">选择语言</h3>
            </div>
            <LanguageSelector selected={language} onChange={setLanguage} size="md" />
          </div>

          <div className="border-t border-gray-100 pt-6">
            <h3 className="font-semibold text-graphite mb-3">选择水平等级</h3>
            <LevelSelector selected={level} onChange={setLevel} includeAll={true} />
          </div>
        </div>

        {/* 统计信息 */}
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
          <p className="text-gray-500">
            共找到 <span className="text-primary-500 font-bold">{filteredCourses.length}</span> 门课程
            （{totalCourses} 门{language.toUpperCase()}课程）
          </p>
          {(searchQuery || level !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('')
                setLevel('all')
              }}
              className="text-sm text-primary-500 hover:text-primary-600 font-medium"
            >
              重置筛选
            </button>
          )}
        </div>
      </section>

      {/* 课程列表 */}
      <section>
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl shadow-soft">
            <BookOpen className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-graphite mb-2">未找到匹配的课程</h3>
            <p className="text-gray-500 mb-6">
              尝试调整筛选条件或搜索关键词，发现更多精彩课程
            </p>
            <button
              onClick={() => {
                setSearchQuery('')
                setLevel('all')
              }}
              className="px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors"
            >
              重置筛选条件
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
