import React, { useState, useMemo, useEffect } from 'react'
import { Volume2, RotateCcw, ChevronLeft, ChevronRight, Check, BookOpen, Sparkles } from 'lucide-react'
import LanguageSelector from '@/components/LanguageSelector'
import LevelSelector from '@/components/LevelSelector'
import { getWordsByLevel } from '@/data/words'
import { useAuthStore } from '@/store/authStore'
import { useProgressStore } from '@/store/progressStore'
import type { Language, Level } from '@/types'

export default function Vocabulary() {
  const { user, addPoints } = useAuthStore()
  const { recordActivity, masterWord } = useProgressStore()
  const [language, setLanguage] = useState<Language>(user?.targetLanguage || 'en')
  const [level, setLevel] = useState<Level>(user?.level || 'A1')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [masteredIds, setMasteredIds] = useState<Set<string>>(new Set())
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const words = useMemo(
    () => getWordsByLevel(level).filter((w) => w.language === language),
    [language, level]
  )

  const currentWord = words[currentIndex]
  const progress = words.length > 0 ? Math.round(((currentIndex + 1) / words.length) * 100) : 0

  useEffect(() => {
    setCurrentIndex(0)
    setIsFlipped(false)
  }, [language, level])

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      if (language === 'en') utterance.lang = 'en-US'
      else if (language === 'ja') utterance.lang = 'ja-JP'
      else if (language === 'ko') utterance.lang = 'ko-KR'
      utterance.rate = 0.9
      window.speechSynthesis.speak(utterance)
    }
  }

  const showNotification = (msg: string) => {
    setToastMessage(msg)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 1800)
  }

  const handleMastered = () => {
    if (!currentWord) return
    if (masteredIds.has(currentWord.id)) return
    const newSet = new Set(masteredIds)
    newSet.add(currentWord.id)
    setMasteredIds(newSet)
    masterWord(currentWord.id)
    addPoints(10)
    recordActivity(5, 0, 1)
    showNotification('🎉 太棒了！掌握 +10 积分')
  }

  const handlePrev = () => {
    setIsFlipped(false)
    setTimeout(() => setCurrentIndex((i) => (i > 0 ? i - 1 : words.length - 1)), 150)
  }

  const handleNext = () => {
    setIsFlipped(false)
    setTimeout(() => setCurrentIndex((i) => (i < words.length - 1 ? i + 1 : 0)), 150)
  }

  const resetDeck = () => {
    setCurrentIndex(0)
    setIsFlipped(false)
    showNotification('已重置进度')
  }

  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-8 shadow-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />

        <div className="relative z-10 text-white">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-6 h-6 text-yellow-200" />
            <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">词汇学习</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 font-display">闪卡记忆单词</h1>
          <p className="text-white/90 max-w-xl">点击卡片翻面，查看释义与例句。发音朗读帮助记忆，掌握后即可获得积分。</p>

          <div className="mt-6 grid grid-cols-3 gap-4 max-w-md">
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{words.length}</p>
              <p className="text-xs text-white/80 mt-1">总词数</p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{masteredIds.size}</p>
              <p className="text-xs text-white/80 mt-1">已掌握</p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{currentIndex + 1}</p>
              <p className="text-xs text-white/80 mt-1">当前位置</p>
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

      {/* 闪卡 */}
      {words.length > 0 && currentWord ? (
        <>
          <section className="space-y-4">
            {/* 进度条 */}
            <div className="bg-white rounded-3xl p-4 shadow-soft">
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="font-medium text-graphite">学习进度</span>
                <span className="text-primary-600 font-semibold">
                  {currentIndex + 1} / {words.length} ({progress}%)
                </span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-accent-orange rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* 闪卡 */}
            <div className="flex items-center justify-center gap-4 py-4">
              <button
                onClick={handlePrev}
                className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-soft hover:shadow-card hover:scale-105 transition-all text-gray-600"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="relative cursor-pointer flex-1 max-w-lg h-[340px] perspective-1000 group"
                style={{ perspective: '1000px' }}
              >
                <div
                  className="relative w-full h-full transition-transform duration-700"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* 正面 */}
                  <div
                    className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white to-blue-50 p-8 shadow-card border border-blue-100 flex flex-col items-center justify-center"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="absolute top-4 right-4 text-xs font-medium text-gray-400">点击翻面</div>
                    <div className="absolute top-4 left-4 text-xs font-medium text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
                      {level}
                    </div>
                    <Sparkles className="w-8 h-8 text-accent-orange mb-4" />
                    <h2 className="text-5xl font-bold text-graphite text-center font-display mb-3">
                      {currentWord.text}
                    </h2>
                    <p className="text-lg text-gray-500 mb-6">{currentWord.phonetic}</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        speak(currentWord.text)
                      }}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-500 to-blue-600 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all"
                    >
                      <Volume2 className="w-5 h-5" />
                      朗读单词
                    </button>
                  </div>

                  {/* 背面 */}
                  <div
                    className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-50 to-amber-50 p-8 shadow-card border border-orange-100 flex flex-col items-center justify-center"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <div className="absolute top-4 left-4 text-xs font-medium text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
                      释义
                    </div>
                    <div className="absolute top-4 right-4 text-xs font-medium text-gray-400">点击翻回</div>
                    <h3 className="text-3xl font-bold text-graphite text-center mb-3 font-display">
                      {currentWord.translation}
                    </h3>
                    <div className="w-full bg-white rounded-2xl p-4 my-3 shadow-sm border border-orange-100">
                      <p className="text-sm text-gray-500 mb-2">例句</p>
                      <p className="text-lg text-graphite mb-2">{currentWord.example}</p>
                      <p className="text-sm text-gray-500">{currentWord.exampleTranslation}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        speak(currentWord.example)
                      }}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent-orange to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all"
                    >
                      <Volume2 className="w-5 h-5" />
                      朗读例句
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-soft hover:shadow-card hover:scale-105 transition-all text-gray-600"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* 底部操作按钮 */}
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={handleMastered}
                disabled={masteredIds.has(currentWord.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all ${
                  masteredIds.has(currentWord.id)
                    ? 'bg-emerald-100 text-emerald-700 cursor-not-allowed'
                    : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-lg hover:scale-105'
                }`}
              >
                <Check className="w-5 h-5" />
                {masteredIds.has(currentWord.id) ? '已掌握 ✓' : '掌握了 +10分'}
              </button>

              <button
                onClick={() => speak(currentWord.text)}
                className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-graphite rounded-2xl font-semibold hover:shadow-md hover:scale-105 transition-all"
              >
                <Volume2 className="w-5 h-5" />
                再听一遍
              </button>

              <button
                onClick={resetDeck}
                className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-graphite rounded-2xl font-semibold hover:shadow-md hover:scale-105 transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                重新开始
              </button>
            </div>
          </section>

          {/* 单词列表 */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-graphite font-display">本单元单词列表</h2>
              <span className="text-sm text-gray-500">共 {words.length} 个</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {words.map((w, idx) => (
                <button
                  key={w.id}
                  onClick={() => {
                    setCurrentIndex(idx)
                    setIsFlipped(false)
                  }}
                  className={`text-left p-4 rounded-2xl transition-all flex items-center justify-between group ${
                    idx === currentIndex
                      ? 'bg-gradient-to-r from-primary-50 to-blue-50 border-2 border-primary-300 shadow-md'
                      : 'bg-white border border-gray-100 hover:border-primary-200 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 flex items-center justify-center text-sm font-semibold rounded-full bg-gray-100 text-gray-500">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-graphite">{w.text}</p>
                      <p className="text-sm text-gray-500">{w.translation}</p>
                    </div>
                  </div>
                  {masteredIds.has(w.id) && (
                    <span className="text-xs font-medium text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
                      已掌握
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="bg-white rounded-3xl p-12 shadow-soft text-center">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-graphite mb-2">暂无单词</h3>
          <p className="text-gray-500">该语言的该等级暂未收录单词，请尝试其他语言或等级</p>
        </section>
      )}

      {/* Toast 提示 */}
      {showToast && (
        <div className="fixed top-8 right-8 z-50 animate-bounce-in">
          <div className="bg-gradient-to-r from-primary-500 to-accent-orange text-white px-6 py-4 rounded-2xl shadow-card font-semibold">
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  )
}
