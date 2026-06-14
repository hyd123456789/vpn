import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, Languages, User as UserIcon, Globe, Sparkles } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import type { Language, Level } from '@/types'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nickname, setNickname] = useState('')
  const [targetLanguage, setTargetLanguage] = useState<Language>('en')
  const [level, setLevel] = useState<Level>('A1')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password.length < 6) {
      setError('密码长度至少为 6 位')
      return
    }

    if (nickname.trim().length < 2) {
      setError('昵称至少为 2 个字符')
      return
    }

    setLoading(true)

    try {
      const result = register(email, password, nickname, targetLanguage, level)
      if (result.success) {
        navigate('/')
      } else {
        setError(result.message)
      }
    } catch (err) {
      setError('注册失败，请重试')
    } finally {
      setLoading(false)
    }
  }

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

  return (
    <div className="min-h-screen flex">
      {/* 左侧品牌展示 */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-white/20 rounded-full" />
        <div className="absolute bottom-1/3 left-1/3 w-8 h-8 bg-white/30 rounded-full" />

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Languages className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold font-display">LinguaVerse</h2>
              <p className="text-white/80 text-sm">沉浸式语言学习平台</p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <Sparkles className="w-12 h-12 text-yellow-300 mb-6" />
              <h1 className="text-4xl font-bold font-display mb-4 leading-tight">
                加入我们<br />
                开启语言学习之旅
              </h1>
              <p className="text-white/90 text-lg max-w-md">
                今天就迈出第一步，和全世界的学习者一起，在沉浸式的环境中掌握一门新语言。
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-white/10 backdrop-blur rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">多语言支持</p>
                  <p className="text-sm text-white/80">英语、日语、韩语一站式学习</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/10 backdrop-blur rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">智能路径推荐</p>
                  <p className="text-sm text-white/80">根据水平定制专属学习计划</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/10 backdrop-blur rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold">活跃学习社区</p>
                  <p className="text-sm text-white/80">与全球学习者一起交流进步</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-sm text-white/60">
            © 2025 LinguaVerse. 让世界更懂你。
          </div>
        </div>
      </div>

      {/* 右侧注册表单 */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="w-full max-w-lg">
          <div className="lg:hidden mb-8 text-center">
            <div className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center">
                <Languages className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-graphite font-display">LinguaVerse</h1>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-card p-8 md:p-10">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-graphite font-display mb-2">创建新账号</h1>
              <p className="text-gray-500">填写信息，立即开始你的学习之旅</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-700 rounded-2xl text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-graphite mb-2">
                  昵称
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="请输入昵称"
                    required
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-graphite placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-graphite mb-2">
                  邮箱地址
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="请输入邮箱"
                    required
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-graphite placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-graphite mb-2">
                  密码
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="请输入密码（至少6位）"
                    required
                    className="w-full pl-12 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-graphite placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-graphite mb-2">
                  目标学习语言
                </label>
                <div className="grid grid-cols-3 gap-2">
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
                <label className="block text-sm font-medium text-graphite mb-2">
                  当前水平
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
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

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-4 bg-gradient-to-r from-primary-500 to-blue-600 text-white rounded-xl font-bold text-lg hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '注册中...' : '创建账号'}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-600">
                已有账号？
                <Link to="/login" className="ml-1 text-primary-500 hover:text-primary-600 font-semibold">
                  立即登录
                </Link>
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-gray-500 lg:hidden">
            © 2025 LinguaVerse. 让世界更懂你。
          </p>
        </div>
      </div>
    </div>
  )
}
