import React, { useState, useMemo, useEffect } from 'react'
import { Volume2, VolumeX, Eye, EyeOff, ChevronRight, Check, X, Headphones, Play, Pause, RotateCcw } from 'lucide-react'
import LanguageSelector from '@/components/LanguageSelector'
import LevelSelector from '@/components/LevelSelector'
import { getListeningByLevel } from '@/data/listening'
import { useAuthStore } from '@/store/authStore'
import { useProgressStore } from '@/store/progressStore'
import type { Language, Level } from '@/types'

type SubmitState = 'pending' | 'correct' | 'wrong'

export default function Listening() {
  const { user, addPoints } = useAuthStore()
  const { recordActivity } = useProgressStore()
  const [language, setLanguage] = useState<Language>(user?.targetLanguage || 'en')
  const [level, setLevel] = useState<Level>(user?.level || 'A1')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showTranscript, setShowTranscript] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [userAnswer, setUserAnswer] = useState<string>('')
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null)
  const [submitState, setSubmitState] = useState<SubmitState>('pending')
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set())
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const exercises = useMemo(
    () => getListeningByLevel(level).filter((e) => e.language === language),
    [language, level]
  )

  const currentExercise = exercises[currentIndex]

  useEffect(() => {
    setCurrentIndex(0)
    setShowTranscript(false)
    setUserAnswer('')
    setSelectedChoice(null)
    setSubmitState('pending')
    setIsPlaying(false)
  }, [language, level])

  useEffect(() => {
    setUserAnswer('')
    setSelectedChoice(null)
    setSubmitState('pending')
    setShowTranscript(false)
    setIsPlaying(false)
  }, [currentIndex])

  const speak = () => {
    if (!currentExercise) return
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(currentExercise.transcript)
      if (language === 'en') utterance.lang = 'en-US'
      else if (language === 'ja') utterance.lang = 'ja-JP'
      else if (language === 'ko') utterance.lang = 'ko-KR'
      utterance.rate = playbackRate
      utterance.onstart = () => setIsPlaying(true)
      utterance.onend = () => setIsPlaying(false)
      utterance.onerror = () => setIsPlaying(false)
      window.speechSynthesis.speak(utterance)
    }
  }

  const stopSpeak = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      setIsPlaying(false)
    }
  }

  const showNotification = (msg: string) => {
    setToastMessage(msg)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  const handleSubmit = () => {
    if (!currentExercise) return
    let correct = false
    if (currentExercise.type === 'fill' || currentExercise.type === 'dictation') {
      const normalize = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.,!?;:'"]/g, '')
      correct = normalize(userAnswer) === normalize(currentExercise.answer)
    } else {
      if (selectedChoice === null) {
        showNotification('请先选择一个答案！')
        return
      }
      correct = currentExercise.options?.[selectedChoice] === currentExercise.answer
    }

    setSubmitState(correct ? 'correct' : 'wrong')
    setAnsweredIds((prev) => new Set(prev).add(currentExercise.id))
    if (correct) {
      addPoints(20)
      recordActivity(10, 1, 0)
      showNotification('✅ 听力正确！+20 积分')
    } else {
      showNotification('❌ 答错了，查看原文对照吧')
    }
  }

  const handleNext = () => {
    setCurrentIndex((i) => (i < exercises.length - 1 ? i + 1 : 0))
  }
  const handlePrev = () => {
    setCurrentIndex((i) => (i > 0 ? i - 1 : exercises.length - 1))
  }

  const handleReset = () => {
    setUserAnswer('')
    setSelectedChoice(null)
    setSubmitState('pending')
  }

  const correctCount = exercises.filter((e) => answeredIds.has(e.id) && (
    (e.type === 'fill' || e.type === 'dictation')
      ? false
      : e.options?.includes(e.answer)
  )).length

  const progress = exercises.length > 0 ? Math.round(((currentIndex + 1) / exercises.length) * 100) : 0

  return (
    <div className="space-y-8">
      {/* 标题 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-600 p-8 shadow-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />

        <div className="relative z-10 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Headphones className="w-6 h-6 text-yellow-200" />
            <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">听力训练</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 font-display">用耳朵征服语言</h1>
          <p className="text-white/90 max-w-xl">多听多练，熟悉不同语速与口音。先听音频再答题，即时反馈对照原文。</p>

          <div className="mt-6 grid grid-cols-3 gap-4 max-w-md">
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{exercises.length}</p>
              <p className="text-xs text-white/80 mt-1">听力题</p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{answeredIds.size}</p>
              <p className="text-xs text-white/80 mt-1">已作答</p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{correctCount}</p>
              <p className="text-xs text-white/80 mt-1">答对</p>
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

      {exercises.length > 0 && currentExercise ? (
        <>
          <section>
            {/* 进度 */}
            <div className="bg-white rounded-3xl p-4 shadow-soft mb-4">
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="font-medium text-graphite">训练进度</span>
                <span className="text-indigo-600 font-semibold">
                  {currentIndex + 1} / {exercises.length} ({progress}%)
                </span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* 音频播放区 */}
            <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-violet-900 rounded-3xl p-8 text-white shadow-card mb-4">
              <div className="flex items-center justify-between mb-6">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-200">
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400" />
                  第 {currentIndex + 1} 题 · {currentExercise.type === 'choice' ? '选择题' : currentExercise.type === 'fill' ? '填空题' : '听写题'}
                </div>
                {answeredIds.has(currentExercise.id) && (
                  <span className="text-xs font-medium text-amber-200 bg-amber-900/30 px-3 py-1 rounded-full">已作答</span>
                )}
              </div>

              {/* 播放控件 */}
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={isPlaying ? stopSpeak : speak}
                  className="w-16 h-16 flex-shrink-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-white to-indigo-100 text-indigo-700 shadow-lg hover:scale-105 transition-all"
                >
                  {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                </button>
                <div className="flex-1">
                  <p className="text-sm text-indigo-200 mb-1">
                    {isPlaying ? '正在播放音频...' : '点击左侧按钮播放音频'}
                  </p>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    {isPlaying && (
                      <div
                        className="h-full bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full animate-[progress_3s_linear]"
                        style={{ width: '100%' }}
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* 语速控制 */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-sm text-indigo-200">语速：</span>
                {[0.5, 1, 1.5].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setPlaybackRate(rate)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                      playbackRate === rate
                        ? 'bg-white text-indigo-700 shadow-md'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
                <button
                  onClick={stopSpeak}
                  className="ml-auto px-4 py-2 rounded-xl text-sm font-semibold bg-white/10 text-white hover:bg-white/20 transition-all"
                >
                  停止
                </button>
              </div>

              {/* 原文显示切换 */}
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-indigo-200">对话原文</h3>
                <button
                  onClick={() => setShowTranscript(!showTranscript)}
                  className="flex items-center gap-2 text-sm text-indigo-200 hover:text-white transition-all"
                >
                  {showTranscript ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {showTranscript ? '隐藏原文' : '显示原文'}
                </button>
              </div>
              {showTranscript ? (
                <div className="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/10">
                  <p className="text-lg leading-relaxed">{currentExercise.transcript}</p>
                </div>
              ) : (
                <div className="bg-white/5 rounded-2xl p-8 border border-white/10 text-center">
                  <VolumeX className="w-8 h-8 text-indigo-300/50 mx-auto mb-2" />
                  <p className="text-indigo-200/70 text-sm">先听几遍音频，凭听力作答吧！</p>
                </div>
              )}
            </div>

            {/* 题目区 */}
            <div className="bg-white rounded-3xl p-8 shadow-card">
              <h3 className="text-xl font-bold text-graphite font-display mb-6">📝 {currentExercise.question}</h3>

              {currentExercise.type === 'choice' && currentExercise.options ? (
                <div className="space-y-3 mb-6">
                  {currentExercise.options.map((opt, idx) => {
                    const isCorrect = opt === currentExercise.answer
                    const isSelected = selectedChoice === idx
                    let cls = 'border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 text-graphite'
                    if (submitState !== 'pending') {
                      if (isCorrect) cls = 'border-emerald-400 bg-emerald-50 text-emerald-800'
                      else if (isSelected) cls = 'border-rose-400 bg-rose-50 text-rose-800'
                      else cls = 'border-gray-200 bg-gray-50 text-gray-400'
                    } else if (isSelected) {
                      cls = 'border-indigo-400 bg-indigo-50 text-indigo-800'
                    }
                    return (
                      <button
                        key={idx}
                        onClick={() => submitState === 'pending' && setSelectedChoice(idx)}
                        disabled={submitState !== 'pending'}
                        className={`w-full text-left p-4 rounded-2xl border-2 transition-all font-medium flex items-center gap-3 ${cls}`}
                      >
                        <span className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 text-sm font-bold">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {submitState !== 'pending' && isCorrect && <Check className="w-5 h-5 text-emerald-600" />}
                        {submitState === 'wrong' && isSelected && !isCorrect && <X className="w-5 h-5 text-rose-600" />}
                      </button>
                    )
                  })}
                </div>
              ) : (
                <div className="mb-6">
                  <textarea
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    disabled={submitState !== 'pending'}
                    rows={3}
                    placeholder="请在此输入你听到的内容..."
                    className="w-full p-4 rounded-2xl border-2 border-gray-200 focus:border-indigo-400 focus:outline-none text-graphite font-medium disabled:bg-gray-50 disabled:text-gray-500"
                  />
                </div>
              )}

              {/* 提交反馈 */}
              {submitState !== 'pending' && (
                <div
                  className={`rounded-2xl p-5 mb-6 border ${
                    submitState === 'correct'
                      ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200'
                      : 'bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white ${
                        submitState === 'correct' ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    >
                      {submitState === 'correct' ? <Check className="w-6 h-6" /> : <X className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-graphite mb-1">
                        {submitState === 'correct' ? '完全正确！+20 分' : '不太对哦'}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {submitState === 'correct' ? '你对语言的敏感度很棒，继续加油！' : `正确答案：${currentExercise.answer}`}
                      </p>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-4 border border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 mb-2">原文对照</p>
                    <p className="text-graphite">{currentExercise.transcript}</p>
                  </div>
                </div>
              )}

              {/* 底部操作 */}
              <div className="flex flex-wrap gap-3 justify-center">
                {submitState === 'pending' ? (
                  <button
                    onClick={handleSubmit}
                    className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-bold hover:shadow-lg hover:scale-105 transition-all"
                  >
                    <Play className="w-5 h-5" />
                    提交答案
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-bold hover:shadow-lg hover:scale-105 transition-all"
                  >
                    下一题
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
                {submitState !== 'pending' && (
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-graphite rounded-2xl font-semibold hover:shadow-md transition-all"
                  >
                    <RotateCcw className="w-5 h-5" />
                    重做本题
                  </button>
                )}
                <button
                  onClick={speak}
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-graphite rounded-2xl font-semibold hover:shadow-md transition-all"
                >
                  <Volume2 className="w-5 h-5" />
                  再听一次
                </button>
              </div>
            </div>
          </section>

          {/* 导航按钮 */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={handlePrev}
              className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 text-graphite rounded-2xl font-semibold hover:shadow-md transition-all"
            >
              ← 上一题
            </button>
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 text-graphite rounded-2xl font-semibold hover:shadow-md transition-all"
            >
              下一题 →
            </button>
          </div>

          {/* 题目列表 */}
          <section>
            <h2 className="text-xl font-bold text-graphite font-display mb-4">本单元题目列表</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {exercises.map((e, idx) => (
                <button
                  key={e.id}
                  onClick={() => {
                    setCurrentIndex(idx)
                  }}
                  className={`text-left p-4 rounded-2xl transition-all flex items-center justify-between ${
                    idx === currentIndex
                      ? 'bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-300 shadow-md'
                      : 'bg-white border border-gray-100 hover:border-indigo-200 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 flex items-center justify-center font-semibold rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600 flex-shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-graphite truncate">{e.question}</p>
                      <p className="text-xs text-gray-500">
                        {e.type === 'choice' ? '选择题' : e.type === 'fill' ? '填空题' : '听写题'}
                      </p>
                    </div>
                  </div>
                  {answeredIds.has(e.id) && (
                    <span className="text-xs font-medium text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full flex-shrink-0">
                      已答
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="bg-white rounded-3xl p-12 shadow-soft text-center">
          <Headphones className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-graphite mb-2">暂无听力内容</h3>
          <p className="text-gray-500">该语言的该等级暂未收录听力题，请尝试其他语言或等级</p>
        </section>
      )}

      {showToast && (
        <div className="fixed top-8 right-8 z-50">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-4 rounded-2xl shadow-card font-semibold">
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  )
}
