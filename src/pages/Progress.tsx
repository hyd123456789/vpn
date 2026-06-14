import React, { useMemo } from 'react'
import { Clock, BookOpen, Flame, Target, TrendingUp } from 'lucide-react'
import { useProgressStore } from '@/store/progressStore'

export default function Progress() {
  const getWeeklyProgress = useProgressStore((s) => s.getWeeklyProgress)
  const getSkillRadar = useProgressStore((s) => s.getSkillRadar)
  const getCalendarHeatmap = useProgressStore((s) => s.getCalendarHeatmap)
  const getTotalLessons = useProgressStore((s) => s.getTotalLessons)
  const getTotalWords = useProgressStore((s) => s.getTotalWords)
  const getStreakDays = useProgressStore((s) => s.getStreakDays)

  const weekly = useMemo(() => getWeeklyProgress(), [getWeeklyProgress])
  const skills = useMemo(() => getSkillRadar(), [getSkillRadar])
  const heatmapData = useMemo(() => getCalendarHeatmap(3), [getCalendarHeatmap])
  const totalMinutes = useMemo(() => {
    const today = new Date()
    const todayStr = today.toISOString().split('T')[0]
    const record = heatmapData.find((r) => r.date === todayStr)
    return record?.minutes || 0
  }, [heatmapData])

  const totalLessons = getTotalLessons()
  const totalWords = getTotalWords()
  const streakDays = getStreakDays()

  const weeklyMax = Math.max(...weekly.minutes, 30)

  const skillLabels = [
    { key: 'listening', label: '听力', value: skills.listening, color: '#10b981' },
    { key: 'speaking', label: '口语', value: skills.speaking, color: '#f97316' },
    { key: 'reading', label: '阅读', value: skills.reading, color: '#3b82f6' },
    { key: 'writing', label: '写作', value: skills.writing, color: '#a855f7' },
  ]

  const svgSize = 320
  const center = svgSize / 2
  const maxRadius = 120

  const points = skillLabels.map((_, index) => {
    const angle = (Math.PI * 2 * index) / skillLabels.length - Math.PI / 2
    const radius = (skillLabels[index].value / 100) * maxRadius
    return {
      x: center + Math.cos(angle) * radius,
      y: center + Math.sin(angle) * radius,
    }
  })

  const gridLevels = [20, 40, 60, 80, 100]

  const heatmapColors = ['bg-gray-100', 'bg-primary-200', 'bg-primary-400', 'bg-primary-600', 'bg-primary-800']

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return `${d.getMonth() + 1}月${d.getDate()}日`
  }

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-8 md:p-12 shadow-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="w-8 h-8 text-white" />
            <h1 className="text-3xl md:text-4xl font-bold text-white font-display">学习进度</h1>
          </div>
          <p className="text-white/90 text-lg max-w-2xl">跟踪你的学习轨迹，看一眼进步的每一步。坚持学习，成就卓越。</p>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <Clock className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">总学习时长</p>
              <p className="text-2xl font-bold text-graphite">{totalMinutes} 分钟</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">已完成课时</p>
              <p className="text-2xl font-bold text-graphite">{totalLessons} 节</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Target className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">已掌握单词</p>
              <p className="text-2xl font-bold text-graphite">{totalWords} 个</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center">
              <Flame className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">连续学习</p>
              <p className="text-2xl font-bold text-graphite">{streakDays} 天</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 shadow-soft">
          <h2 className="text-xl font-bold text-graphite font-display mb-2">本周学习时长</h2>
          <p className="text-sm text-gray-500 mb-6">每日学习分钟数一览</p>
          <div className="flex items-end justify-between gap-3 h-56 pt-4">
            {weekly.days.map((day, idx) => {
              const minutes = weekly.minutes[idx]
              const heightPercent = Math.round((minutes / weeklyMax) * 100)
              return (
                <div key={idx} className="flex flex-col items-center flex-1 group">
                  <div className="text-xs font-semibold text-primary-500 mb-2">{minutes}</div>
                  <div className="w-full flex items-end h-40">
                    <div
                      className="w-full bg-gradient-to-t from-primary-500 via-blue-500 to-accent-orange rounded-t-xl transition-all duration-500 group-hover:shadow-lg"
                      style={{
                        height: `${Math.max(heightPercent, 4)}%`,
                        minHeight: '8px',
                      }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-2">{day}</div>
                </div>
              )
            })}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-sm text-gray-500">本周累计</span>
            <span className="text-lg font-bold text-primary-500">
              {weekly.minutes.reduce((a, b) => a + b, 0)} 分钟
            </span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-soft">
          <h2 className="text-xl font-bold text-graphite font-display mb-2">技能雷达图</h2>
          <p className="text-sm text-gray-500 mb-6">语言技能综合评估</p>
          <div className="flex justify-center">
            <svg width={svgSize} height={svgSize} viewBox={`0 0 ${svgSize} ${svgSize}`}>
              {gridLevels.map((level, idx) => {
                const radius = (level / 100) * maxRadius
                const points = skillLabels
                  .map((_, i) => {
                    const angle = (Math.PI * 2 * i) / skillLabels.length - Math.PI / 2
                    return `${center + Math.cos(angle) * radius},${center + Math.sin(angle) * radius}`
                  })
                  .join(' ')
                return (
                  <polygon
                    key={idx}
                    points={points}
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="1"
                  />
                )
              })}

              {skillLabels.map((_, index) => {
                const angle = (Math.PI * 2 * index) / skillLabels.length - Math.PI / 2
                return (
                  <line
                    key={`axis-${index}`}
                    x1={center}
                    y1={center}
                    x2={center + Math.cos(angle) * maxRadius}
                    y2={center + Math.sin(angle) * maxRadius}
                    stroke="#e5e7eb"
                    strokeWidth="1"
                  />
                )
              })}

              <polygon
                points={points.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="url(#radarGradient)"
                stroke="url(#radarStroke)"
                strokeWidth="2"
              />

              <defs>
                <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#f97316" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="radarStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>

              {points.map((p, idx) => (
                <circle key={`point-${idx}`} cx={p.x} cy={p.y} r="5" fill={skillLabels[idx].color} />
              ))}

              {skillLabels.map((skill, index) => {
                const angle = (Math.PI * 2 * index) / skillLabels.length - Math.PI / 2
                const labelRadius = maxRadius + 28
                const x = center + Math.cos(angle) * labelRadius
                const y = center + Math.sin(angle) * labelRadius
                return (
                  <g key={`label-${index}`}>
                    <text
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-sm font-semibold fill-graphite"
                    >
                      {skill.label}
                    </text>
                    <text
                      x={x}
                      y={y + 16}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-xs fill-gray-500"
                    >
                      {skill.value}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-3xl p-8 shadow-soft">
        <h2 className="text-xl font-bold text-graphite font-display mb-2">学习热力图</h2>
        <p className="text-sm text-gray-500 mb-6">最近三个月的学习记录</p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-8">
          {(() => {
            const byMonth: Record<string, typeof heatmapData> = {}
            heatmapData.forEach((item) => {
              const [year, month] = item.date.split('-')
              const key = `${year}-${month}`
              if (!byMonth[key]) byMonth[key] = []
              byMonth[key].push(item)
            })

            return Object.entries(byMonth).map(([key, days]) => {
              const [year, month] = key.split('-')
              return (
                <div key={key}>
                  <h3 className="text-sm font-semibold text-graphite mb-3">
                    {year}年 {parseInt(month)}月
                  </h3>
                  <div className="grid grid-cols-7 gap-1.5">
                    {days.map((day) => (
                      <div
                        key={day.date}
                        className={`aspect-square rounded-md ${heatmapColors[day.level]} hover:ring-2 hover:ring-primary-500 hover:ring-offset-2 transition-all cursor-pointer`}
                        title={`${formatDate(day.date)}: ${day.minutes}分钟`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
                    <span>少</span>
                    {heatmapColors.map((c, i) => (
                      <div key={i} className={`w-3 h-3 rounded ${c}`} />
                    ))}
                    <span>多</span>
                  </div>
                </div>
              )
            })
          })()}
        </div>
      </section>
    </div>
  )
}
