import React, { useState, useMemo, useEffect } from 'react'
import { BookOpen, Check, X, ChevronRight, Trophy, Lightbulb, RotateCcw } from 'lucide-react'
import LanguageSelector from '@/components/LanguageSelector'
import LevelSelector from '@/components/LevelSelector'
import { getGrammarByLevel } from '@/data/grammar'
import { useAuthStore } from '@/store/authStore'
import { useProgressStore } from '@/store/progressStore'
import type { Language, Level } from '@/types'

type Feedback = 'correct' | 'wrong' | null

export default function Grammar() {
  const { user, addPoints } = useAuthStore()
  const { recordActivity } = useProgressStore()
  const [language, setLanguage] = useState<Language>(user?.targetLanguage || 'en')
  const [level, setLevel] = useState<Level>(user?.level || 'A1')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [totalAnswered, setTotalAnswered] = useState(0)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const questions = useMemo(
    () => getGrammarByLevel(level).filter((q) => q.language === language),
    [language, level]
  )

  const currentQuestion = questions[currentIndex]
  const progress = questions.length > 0 ? Math.round(((currentIndex + 1) / questions.length) * 100) : 0
  const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0

  useEffect(() => {
    setCurrentIndex(0)
    setSelectedOption(null)
    setFeedback(null)
    setCorrectCount(0)
    setTotalAnswered(0)
  }, [language, level])

  const showNotification = (msg: string) => {
    setToastMessage(msg)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 1800)
  }

  const handleSelect = (idx: number) => {
    if (feedback !== null) return
    setSelectedOption(idx)
    if (!currentQuestion) return
    setTotalAnswered((t) => t + 1)
    if (idx === currentQuestion.correctIndex) {
      setFeedback('correct')
      setCorrectCount((c) => c + 1)
      addPoints(15)
      recordActivity(5, 1, 0)
      showNotification('✅ 回答正确！+15 积分')
    } else {
      setFeedback('wrong')
      showNotification('❌ 再想想～正确答案已标出')
    }
  }

  const handleNext = () => {
    setSelectedOption(null)
    setFeedback(null)
    setCurrentIndex((i) => (i < questions.length - 1 ? i + 1 : 0))
  }

  const handleReset = () => {
    setCurrentIndex(0)
    setSelectedOption(null)
    setFeedback(null)
    setCorrectCount(0)
    setTotalAnswered(0)
    showNotification('已重置练习进度')
  }

  const getOptionClass = (idx: number) => {
    const base = 'w-full text-left p-4 rounded-2xl border-2 transition-all font-medium flex items-center gap-3'
    if (feedback === null) {
      if (selectedOption === idx) {
        return `${base} border-primary-400 bg-primary-50 text-primary-700`
      }
      return `${base} border-gray-200 bg-white hover:border-primary-300 hover:bg-primary-50 text-graphite`
    }
    if (idx === currentQuestion?.correctIndex) {
      return `${base} border-emerald-400 bg-emerald-50 text-emerald-700`
    }
    if (selectedOption === idx) {
      return `${base} border-rose-400 bg-rose-50 text-rose-700`
    }
    return `${base} border-gray-200 bg-gray-50 text-gray-400`
  }

  return (
    <div className="space-y-8">
      {/* 标题 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 p-8 shadow-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />

        <div className="relative z-10 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-6 h-6 text-yellow-200" />
            <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">语法练习</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 font-display">掌握核心语法点</h1>
          <p className="text-white/90 max-w-xl">阅读语法解释与例句，选择最合适的答案。每题即时反馈，助你稳步提升。</p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{questions.length}</p>
              <p className="text-xs text-white/80 mt-1">总题数</p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{totalAnswered}</p>
              <p className="text-xs text-white/80 mt-1">已答题</p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold text-yellow-200">{correctCount}</p>
              <p className="text-xs text-white/80 mt-1">答对</p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{accuracy}%</p>
              <p className="text-xs text-white/80 mt-1">正确率</p>
            </div>
          </div>
        </div>
      </section>

      {/* 选择器 */}
      <section className="bg-white rounded-3xl p-6 shadow-soft space-y-5">
        <div>
          <p className="text-sm font-semibold text-graphite mb-3">选择语言</p>
          <LanguageSelector selected={language} onChange={setLanguage} />
        </div>
        <div>
          <p className="text-sm font-semibold text-graphite mb-3">选择等级</p>
          <LevelSelector selected={level} onChange={(l) => l !== 'all' && setLevel(l as Level)} />
        </div>
      </section>

      {/* 题目卡片 */}
      {questions.length > 0 && currentQuestion ? (
        <>
          <section>
            {/* 进度条 */}
            <div className="bg-white rounded-3xl p-4 shadow-soft mb-4">
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="font-medium text-graphite">答题进度</span>
                <span className="text-emerald-600 font-semibold">
                  {currentIndex + 1} / {questions.length} ({progress}%)
                </span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* 语法点说明 */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-6 mb-4">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-bold text-amber-900 mb-2">语法点：{currentQuestion.point}</h3>
                  <p className="text-amber-800 mb-3">{currentQuestion.explanation}</p>
                  <div className="space-y-1">
                    {currentQuestion.examples.map((ex, i) => (
                      <p key={i} className="text-sm text-amber-900 italic">
                        · {ex}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 题目 */}
            <div className="bg-white rounded-3xl p-8 shadow-card">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-gray-500 mb-3">
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600" />
                  第 {currentIndex + 1} 题
                </div>
                <h2 className="text-2xl font-bold text-graphite font-display">{currentQuestion.question}</h2>
              </div>

              {/* 选项 */}
              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((opt, idx) => (
                  <button key={idx} onClick={() => handleSelect(idx)} disabled={feedback !== null} className={getOptionClass(idx)}>
                    <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-xl bg-gray-100 text-sm font-bold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1 text-lg">{opt}</span>
                    {feedback !== null && idx === currentQuestion.correctIndex && <Check className="w-5 h-5 text-emerald-600" />}
                    {feedback === 'wrong' && selectedOption === idx && <X className="w-5 h-5 text-rose-600" />}
                  </button>
                ))}
              </div>

              {/* 反馈区 */}
              {feedback !== null && (
                <div
                  className={`rounded-2xl p-5 ${
                    feedback === 'correct'
                      ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200'
                      : 'bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white ${
                        feedback === 'correct' ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    >
                      {feedback === 'correct' ? <Check className="w-6 h-6" /> : <X className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-graphite mb-1">
                        {feedback === 'correct' ? '回答正确！+15 分' : '差一点！'}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {feedback === 'correct'
                          ? '太棒了！继续保持这个节奏。'
                          : `正确答案是「${currentQuestion.options[currentQuestion.correctIndex]}」。${currentQuestion.explanation}`}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 底部操作 */}
              <div className="flex flex-wrap gap-4 justify-center mt-6">
                {feedback !== null && (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl font-semibold hover:shadow-lg hover:scale-105 transition-all"
                  >
                    下一题
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-graphite rounded-2xl font-semibold hover:shadow-md hover:scale-105 transition-all"
                >
                  <RotateCcw className="w-5 h-5" />
                  重置练习
                </button>
              </div>
            </div>
          </section>

          {/* 题目导航 */}
          <section>
            <h2 className="text-xl font-bold text-graphite font-display mb-4">题目导航</h2>
            <div className="flex flex-wrap gap-2">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentIndex(idx)
                    setSelectedOption(null)
                    setFeedback(null)
                  }}
                  className={`w-12 h-12 rounded-xl font-bold transition-all ${
                    idx === currentIndex
                      ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md scale-110'
                      : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-300 hover:shadow-md'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="bg-white rounded-3xl p-12 shadow-soft text-center">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-graphite mb-2">暂无题目</h3>
          <p className="text-gray-500">该语言的该等级暂未收录语法题，请尝试其他语言或等级</p>
        </section>
      )}

      {/* Toast 提示 */}
      {showToast && (
        <div className="fixed top-8 right-8 z-50">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-4 rounded-2xl shadow-card font-semibold">
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  )
}
