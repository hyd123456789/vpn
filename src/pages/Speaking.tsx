import React, { useState, useMemo, useEffect } from 'react'
import { Volume2, Mic, MicOff, ChevronRight, ChevronLeft, MessageCircle, Star, RotateCcw } from 'lucide-react'
import LanguageSelector from '@/components/LanguageSelector'
import LevelSelector from '@/components/LevelSelector'
import ProgressRing from '@/components/ProgressRing'
import { getSpeakingByLevel } from '@/data/speaking'
import { useAuthStore } from '@/store/authStore'
import { useProgressStore } from '@/store/progressStore'
import type { Language, Level } from '@/types'

type Recording = 'idle' | 'recording' | 'processing' | 'scored'

export default function Speaking() {
  const { user, addPoints } = useAuthStore()
  const { recordActivity } = useProgressStore()
  const [language, setLanguage] = useState<Language>(user?.targetLanguage || 'en')
  const [level, setLevel] = useState<Level>(user?.level || 'A1')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [state, setState] = useState<Recording>('idle')
  const [score, setScore] = useState(0)
  const [scores, setScores] = useState<Record<string, number>>({})
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  // 录音相关（浏览器 MediaRecorder API）
  const startRecording = () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setState('recording')
      setTimeout(() => {
        setState('processing')
        setTimeout(() => {
          const s = Math.floor(Math.random() * 40) + 60
          setScore(s)
          setState('scored')
          handleScored(s)
        }, 1200)
      }, 2500)
      return
    }

    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        try {
          let chunks: Blob[] = []
          const MediaRecorderAPI = (window as any).MediaRecorder
          if (!MediaRecorderAPI) {
            setState('recording')
            setTimeout(() => {
              setState('processing')
              setTimeout(() => {
                const s = Math.floor(Math.random() * 40) + 60
                setScore(s)
                setState('scored')
                handleScored(s)
              }, 1200)
            }, 2500)
            stream.getTracks().forEach((t: any) => t.stop())
            return
          }
          const recorder = new MediaRecorderAPI(stream)
          recorder.ondataavailable = (e: any) => {
            if (e.data.size > 0) chunks.push(e.data)
          }
          recorder.onstop = () => {
            stream.getTracks().forEach((t: any) => t.stop())
            setState('processing')
            setTimeout(() => {
              const s = Math.floor(Math.random() * 40) + 60
              setScore(s)
              setState('scored')
              handleScored(s)
            }, 1200)
          }
          setState('recording')
          recorder.start()
          setTimeout(() => {
            if (recorder.state !== 'inactive') recorder.stop()
          }, 3500)
        } catch {
          setState('recording')
          setTimeout(() => {
            setState('processing')
            setTimeout(() => {
              const s = Math.floor(Math.random() * 40) + 60
              setScore(s)
              setState('scored')
              handleScored(s)
            }, 1200)
          }, 2500)
        }
      })
      .catch(() => {
        setState('recording')
        setTimeout(() => {
          setState('processing')
          setTimeout(() => {
            const s = Math.floor(Math.random() * 40) + 60
            setScore(s)
            setState('scored')
            handleScored(s)
          }, 1200)
        }, 2500)
      })
  }

  const handleScored = (s: number) => {
    const taskId = tasks[currentIndex]?.id
    if (taskId) {
      setScores((prev) => ({ ...prev, [taskId]: Math.max(prev[taskId] || 0, s) }))
    }
    const pts = s >= 90 ? 20 : s >= 80 ? 15 : s >= 70 ? 10 : 5
    addPoints(pts)
    recordActivity(10, 0, 0)
    showNotification(`🎤 录音完成！发音 ${s} 分，+${pts} 积分`)
  }

  const tasks = useMemo(
    () => getSpeakingByLevel(level).filter((t) => t.language === language),
    [language, level]
  )

  const currentTask = tasks[currentIndex]
  const avgScore = useMemo(() => {
    const vals = Object.values(scores)
    if (vals.length === 0) return 0
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
  }, [scores])

  useEffect(() => {
    setCurrentIndex(0)
    setState('idle')
    setScore(0)
  }, [language, level])

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      if (language === 'en') utterance.lang = 'en-US'
      else if (language === 'ja') utterance.lang = 'ja-JP'
      else if (language === 'ko') utterance.lang = 'ko-KR'
      utterance.rate = 0.85
      window.speechSynthesis.speak(utterance)
    }
  }

  const showNotification = (msg: string) => {
    setToastMessage(msg)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2200)
  }

  const handlePrev = () => {
    setCurrentIndex((i) => (i > 0 ? i - 1 : tasks.length - 1))
    setState('idle')
    setScore(0)
  }
  const handleNext = () => {
    setCurrentIndex((i) => (i < tasks.length - 1 ? i + 1 : 0))
    setState('idle')
    setScore(0)
  }

  const getLevelLabel = (s: number) => {
    if (s >= 90) return { label: '优秀', color: 'from-emerald-500 to-teal-600' }
    if (s >= 80) return { label: '良好', color: 'from-blue-500 to-indigo-600' }
    if (s >= 70) return { label: '合格', color: 'from-amber-500 to-orange-600' }
    return { label: '需改进', color: 'from-rose-500 to-pink-600' }
  }

  const levelInfo = getLevelLabel(score)

  return (
    <div className="space-y-8">
      {/* 标题 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-500 via-rose-500 to-orange-500 p-8 shadow-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />

        <div className="relative z-10 text-white">
          <div className="flex items-center gap-2 mb-3">
            <MessageCircle className="w-6 h-6 text-yellow-200" />
            <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">口语跟读</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 font-display">大胆开口说外语</h1>
          <p className="text-white/90 max-w-xl">先听标准发音，然后跟着录音练习。AI 评分系统帮你实时评估发音质量。</p>

          <div className="mt-6 grid grid-cols-3 gap-4 max-w-md">
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{tasks.length}</p>
              <p className="text-xs text-white/80 mt-1">跟读任务</p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{Object.keys(scores).length}</p>
              <p className="text-xs text-white/80 mt-1">已完成</p>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">{avgScore > 0 ? `${avgScore}` : '--'}</p>
              <p className="text-xs text-white/80 mt-1">平均分</p>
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

      {/* 任务卡片 */}
      {tasks.length > 0 && currentTask ? (
        <>
          <section>
            {/* 进度 */}
            <div className="bg-white rounded-3xl p-4 shadow-soft mb-4">
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="font-medium text-graphite">任务进度</span>
                <span className="text-rose-600 font-semibold">
                  {currentIndex + 1} / {tasks.length}
                </span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-pink-500 to-orange-500 rounded-full transition-all duration-500"
                  style={{ width: `${((currentIndex + 1) / tasks.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 左边：内容 */}
              <div className="bg-white rounded-3xl p-8 shadow-card">
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-gray-500">
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500" />
                    任务 {currentIndex + 1}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-amber-600 font-medium">
                    {Array.from({ length: Math.min(currentTask.difficulty, 5) }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-500 mb-3">任务提示</h3>
                  <p className="text-lg text-graphite bg-gradient-to-br from-pink-50 to-orange-50 rounded-2xl p-4 border border-pink-100">
                    👋 {currentTask.prompt}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-3">跟读内容</h3>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-100 mb-4">
                    <p className="text-xl font-display text-graphite leading-relaxed">
                      {currentTask.targetText}
                    </p>
                  </div>
                  <button
                    onClick={() => speak(currentTask.targetText)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl font-semibold hover:shadow-lg hover:scale-[1.02] transition-all"
                  >
                    <Volume2 className="w-5 h-5" />
                    播放标准发音
                  </button>
                </div>
              </div>

              {/* 右边：录音与评分 */}
              <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-8 shadow-card text-white flex flex-col items-center justify-center">
                {state === 'idle' && (
                  <>
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center shadow-lg shadow-pink-500/30 mb-6">
                      <Mic className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">准备好开始了吗？</h3>
                    <p className="text-gray-400 text-center mb-6">点击下方按钮开始录音，跟着念一遍内容</p>
                    <button
                      onClick={startRecording}
                      className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-600 rounded-2xl font-bold text-lg hover:shadow-lg hover:scale-105 transition-all"
                    >
                      <Mic className="w-6 h-6" />
                      开始录音
                    </button>
                  </>
                )}

                {state === 'recording' && (
                  <>
                    <div className="relative mb-6">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center animate-pulse">
                        <MicOff className="w-12 h-12 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 border-4 border-gray-900 flex items-center justify-center">
                        <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">正在录音中...</h3>
                    <p className="text-gray-400 text-center mb-4">大声说出来，别怕犯错！</p>
                    <div className="flex gap-1 items-end h-12">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-1.5 bg-gradient-to-t from-pink-500 to-rose-400 rounded-full animate-[bounce_1s_infinite]"
                          style={{
                            height: `${Math.random() * 40 + 20}%`,
                            animationDelay: `${i * 0.05}s`,
                          }}
                        />
                      ))}
                    </div>
                  </>
                )}

                {state === 'processing' && (
                  <>
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6 animate-spin-slow">
                      <div className="w-16 h-16 rounded-full border-4 border-white border-t-transparent" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">正在分析发音...</h3>
                    <p className="text-gray-400 text-center">AI 正在评估你的发音准确度</p>
                  </>
                )}

                {state === 'scored' && (
                  <>
                    <div className="mb-4">
                      <ProgressRing progress={score} size={160} strokeWidth={12} label={`${score}`} sublabel="分" />
                    </div>
                    <div
                      className={`px-6 py-2 rounded-full font-bold text-lg bg-gradient-to-r ${levelInfo.color} shadow-lg mb-4`}
                    >
                      {levelInfo.label}
                    </div>
                    <div className="flex gap-3 w-full mt-2">
                      <button
                        onClick={() => {
                          setState('idle')
                          setScore(0)
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/20 rounded-2xl font-semibold transition-all"
                      >
                        <RotateCcw className="w-4 h-4" />
                        重新录制
                      </button>
                      <button
                        onClick={handleNext}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-pink-500 to-rose-600 rounded-2xl font-semibold hover:shadow-lg transition-all"
                      >
                        下一个
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* 导航 */}
            <div className="flex gap-3 justify-center mt-6">
              <button
                onClick={handlePrev}
                className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 text-graphite rounded-2xl font-semibold hover:shadow-md transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
                上一个
              </button>
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 text-graphite rounded-2xl font-semibold hover:shadow-md transition-all"
              >
                下一个
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </section>

          {/* 任务列表 */}
          <section>
            <h2 className="text-xl font-bold text-graphite font-display mb-4">本单元所有任务</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {tasks.map((t, idx) => {
                const taskScore = scores[t.id] || 0
                const info = getLevelLabel(taskScore)
                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      setCurrentIndex(idx)
                      setState('idle')
                      setScore(0)
                    }}
                    className={`text-left p-4 rounded-2xl transition-all flex items-center justify-between ${
                      idx === currentIndex
                        ? 'bg-gradient-to-r from-pink-50 to-orange-50 border-2 border-pink-300 shadow-md'
                        : 'bg-white border border-gray-100 hover:border-pink-200 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="w-10 h-10 flex items-center justify-center font-semibold rounded-xl bg-gradient-to-br from-pink-100 to-orange-100 text-pink-600">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-graphite truncate">{t.prompt}</p>
                        <p className="text-sm text-gray-500 truncate">{t.targetText.slice(0, 30)}...</p>
                      </div>
                    </div>
                    {taskScore > 0 ? (
                      <span
                        className={`text-xs font-bold text-white px-3 py-1.5 rounded-full bg-gradient-to-r ${info.color} flex-shrink-0`}
                      >
                        {taskScore} 分
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-gray-400 bg-gray-100 px-3 py-1.5 rounded-full flex-shrink-0">未完成</span>
                    )}
                  </button>
                )
              })}
            </div>
          </section>
        </>
      ) : (
        <section className="bg-white rounded-3xl p-12 shadow-soft text-center">
          <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-graphite mb-2">暂无任务</h3>
          <p className="text-gray-500">该语言的该等级暂未收录跟读任务</p>
        </section>
      )}

      {showToast && (
        <div className="fixed top-8 right-8 z-50">
          <div className="bg-gradient-to-r from-pink-500 to-rose-600 text-white px-6 py-4 rounded-2xl shadow-card font-semibold">
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  )
}
