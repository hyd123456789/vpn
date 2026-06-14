import React, { useMemo } from 'react'
import { Sparkles, BookOpen, Brain, MessageCircle, PenTool, ArrowRight, TrendingUp, Lightbulb } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useProgressStore } from '@/store/progressStore'
import { getData } from '@/data/initData'
import CourseCard from '@/components/CourseCard'

const languageNames: Record<string, string> = {
  en: '英语',
  ja: '日语',
  ko: '韩语',
}

const levelNames: Record<string, string> = {
  A1: '入门级',
  A2: '初级',
  B1: '中级',
  B2: '中高级',
  C1: '高级',
  C2: '精通级',
}

export default function Recommendations() {
  const { user } = useAuthStore()
  const getSkillRadar = useProgressStore((s) => s.getSkillRadar)
  const getRecommendedCourses = useProgressStore((s) => s.getRecommendedCourses)

  const skills = useMemo(() => getSkillRadar(), [getSkillRadar])
  const allData = useMemo(() => getData(), [])

  const recommendedCourseIds = useMemo(() => {
    try {
      return getRecommendedCourses()
    } catch {
      return []
    }
  }, [getRecommendedCourses])

  const recommendedCourses = useMemo(() => {
    if (recommendedCourseIds.length > 0) {
      return allData.courses.filter((c) => recommendedCourseIds.includes(c.id))
    }
    if (user) {
      return allData.courses
        .filter((c) => c.language === user.targetLanguage && c.level === user.level)
        .slice(0, 4)
    }
    return allData.courses.slice(0, 4)
  }, [recommendedCourseIds, allData.courses, user])

  const paths = [
    {
      key: 'vocabulary',
      title: '词汇强化路径',
      icon: Brain,
      color: 'from-violet-500 to-purple-600',
      steps: [
        { label: '基础高频词', detail: '500个核心词汇', progress: 85 },
        { label: '场景词汇', detail: '日常生活与工作', progress: 60 },
        { label: '进阶词汇', detail: '学术与专业用语', progress: 25 },
        { label: '高级表达', detail: '习语与俚语掌握', progress: 0 },
      ],
      next: '场景词汇学习',
      reason: '词汇是语言的基石，建议每日保持15-20个新词学习',
    },
    {
      key: 'grammar',
      title: '语法进阶路径',
      icon: PenTool,
      color: 'from-emerald-500 to-teal-600',
      steps: [
        { label: '基础语法', detail: '时态与句子结构', progress: 90 },
        { label: '中级语法', detail: '从句与复合句', progress: 55 },
        { label: '高级语法', detail: '虚拟语气与倒装', progress: 15 },
        { label: '语法精通', detail: '灵活运用与修辞', progress: 0 },
      ],
      next: '中级语法练习',
      reason: '语法结构需要系统掌握，建议每日完成专项练习',
    },
    {
      key: 'practice',
      title: '实战练习路径',
      icon: MessageCircle,
      color: 'from-orange-500 to-pink-600',
      steps: [
        { label: '听力基础', detail: '慢速对话与新闻', progress: 70 },
        { label: '口语练习', detail: '跟读与情景对话', progress: 45 },
        { label: '阅读训练', detail: '文章理解与速读', progress: 30 },
        { label: '写作实践', detail: '短文与议论文', progress: 10 },
      ],
      next: '口语情景对话',
      reason: '实战练习能帮助你快速将知识转化为能力',
    },
  ]

  const skillBar = (value: number, color: string) => (
    <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-700`}
        style={{ width: `${value}%` }}
      />
    </div>
  )

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-8 md:p-12 shadow-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <Sparkles className="w-8 h-8 text-white" />
            <h1 className="text-3xl md:text-4xl font-bold text-white font-display">个性化推荐</h1>
          </div>
          <p className="text-white/90 text-lg max-w-2xl">
            基于你的学习水平和技能评估，为你量身定制学习路径和课程推荐。
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-soft">
          <h2 className="text-xl font-bold text-graphite font-display mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary-500" />
            当前水平分析
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="rounded-2xl p-5 bg-gradient-to-br from-primary-50 to-blue-50 border border-primary-100">
              <p className="text-sm text-gray-500 mb-2">目标语言</p>
              <p className="text-2xl font-bold text-primary-600">
                {user ? languageNames[user.targetLanguage] || '英语' : '未设置'}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                当前等级：{user ? levelNames[user.level] || user.level : '—'}
              </p>
            </div>
            <div className="rounded-2xl p-5 bg-gradient-to-br from-orange-50 to-pink-50 border border-orange-100">
              <p className="text-sm text-gray-500 mb-2">累计积分</p>
              <p className="text-2xl font-bold text-orange-600">{user?.points || 0}</p>
              <p className="text-sm text-gray-500 mt-1">继续加油！</p>
            </div>
            <div className="rounded-2xl p-5 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
              <p className="text-sm text-gray-500 mb-2">已完成课时</p>
              <p className="text-2xl font-bold text-emerald-600">{user?.completedLessons.length || 0}</p>
              <p className="text-sm text-gray-500 mt-1">坚持就是胜利</p>
            </div>
          </div>

          <div className="space-y-5">
            <h3 className="text-base font-semibold text-graphite">技能评估</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-graphite">听力</span>
                  <span className="text-sm font-bold text-emerald-600">{skills.listening}</span>
                </div>
                {skillBar(skills.listening, 'from-emerald-500 to-teal-500')}
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-graphite">口语</span>
                  <span className="text-sm font-bold text-orange-600">{skills.speaking}</span>
                </div>
                {skillBar(skills.speaking, 'from-orange-500 to-pink-500')}
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-graphite">阅读</span>
                  <span className="text-sm font-bold text-blue-600">{skills.reading}</span>
                </div>
                {skillBar(skills.reading, 'from-blue-500 to-primary-500')}
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-graphite">写作</span>
                  <span className="text-sm font-bold text-violet-600">{skills.writing}</span>
                </div>
                {skillBar(skills.writing, 'from-violet-500 to-purple-500')}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl p-8 bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange shadow-card text-white">
          <Lightbulb className="w-8 h-8 mb-4" />
          <h2 className="text-xl font-bold font-display mb-3">学习建议</h2>
          <ul className="space-y-3 text-sm text-white/90">
            <li className="flex gap-2">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-white/70 flex-shrink-0" />
              建议每天保持 30 分钟以上的学习时间
            </li>
            <li className="flex gap-2">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-white/70 flex-shrink-0" />
              平衡发展听、说、读、写四项技能
            </li>
            <li className="flex gap-2">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-white/70 flex-shrink-0" />
              学习新词后及时复习，巩固记忆
            </li>
            <li className="flex gap-2">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-white/70 flex-shrink-0" />
              多听多说，创造语言环境
            </li>
          </ul>

          <div className="mt-8 pt-6 border-t border-white/20">
            <p className="text-sm text-white/80 mb-2">推荐学习时间</p>
            <p className="text-3xl font-bold">30<span className="text-lg font-medium ml-1">分钟/天</span></p>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-graphite font-display flex items-center gap-3">
              <BookOpen className="w-7 h-7 text-primary-500" />
              推荐课程
            </h2>
            <p className="text-gray-500 mt-1">为你精选的高质量学习课程</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-graphite font-display flex items-center gap-3">
            <ArrowRight className="w-7 h-7 text-primary-500" />
            学习路径规划
          </h2>
          <p className="text-gray-500 mt-1">按阶段规划学习，稳步提升你的语言能力</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {paths.map((path) => (
            <div key={path.key} className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${path.color} flex items-center justify-center mb-4 shadow-lg`}>
                <path.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-graphite font-display mb-2">{path.title}</h3>
              <p className="text-sm text-gray-500 mb-5">{path.reason}</p>

              <div className="space-y-3 mb-6">
                {path.steps.map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-graphite">{step.label}</span>
                      <span className="text-xs text-gray-500">{step.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${path.color} transition-all duration-700`}
                        style={{ width: `${step.progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{step.detail}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm">
                  <ArrowRight className="w-4 h-4 text-primary-500" />
                  <span className="text-gray-500">下一步：</span>
                  <span className="font-semibold text-primary-500">{path.next}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
