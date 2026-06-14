import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, Languages, Sparkles, ArrowRight } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = login(email, password)
      if (result.success) {
        navigate('/')
      } else {
        setError(result.message)
      }
    } catch (err) {
      setError('登录失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = () => {
    setEmail('learner@demo.com')
    setPassword('demo123')
  }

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
                开启你的<br />
                语言学习新旅程
              </h1>
              <p className="text-white/90 text-lg max-w-md">
                从零基础到流利表达，专业课程、智能推荐与社区交流，助你掌握一门新语言。
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="p-4 bg-white/10 backdrop-blur rounded-2xl">
                <p className="text-3xl font-bold">50+</p>
                <p className="text-sm text-white/80 mt-1">精品课程</p>
              </div>
              <div className="p-4 bg-white/10 backdrop-blur rounded-2xl">
                <p className="text-3xl font-bold">3</p>
                <p className="text-sm text-white/80 mt-1">语言学习</p>
              </div>
              <div className="p-4 bg-white/10 backdrop-blur rounded-2xl">
                <p className="text-3xl font-bold">10K+</p>
                <p className="text-sm text-white/80 mt-1">学习练习</p>
              </div>
            </div>
          </div>

          <div className="text-sm text-white/60">
            © 2025 LinguaVerse. 让世界更懂你。
          </div>
        </div>
      </div>

      {/* 右侧登录表单 */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="w-full max-w-md">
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
              <h1 className="text-3xl font-bold text-graphite font-display mb-2">欢迎回来</h1>
              <p className="text-gray-500">登录账号，继续你的学习之旅</p>
            </div>

            {/* 演示账号提示 */}
            <div className="mb-6 p-4 bg-gradient-to-r from-primary-50 to-blue-50 border border-primary-100 rounded-2xl">
              <p className="text-sm text-primary-700 font-medium mb-1">
                💡 快速体验：使用演示账号
              </p>
              <p className="text-sm text-primary-600 mb-2">
                邮箱: learner@demo.com | 密码: demo123
              </p>
              <button
                onClick={handleDemoLogin}
                className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1"
              >
                自动填充演示账号
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-700 rounded-2xl text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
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
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-graphite">密码</label>
                  <Link to="/" className="text-sm text-primary-500 hover:text-primary-600 font-medium">
                    忘记密码？
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="请输入密码"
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

              <div className="flex items-center">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-5 h-5 rounded-md border-gray-300 text-primary-500 focus:ring-primary-500 cursor-pointer"
                  />
                  <span className="ml-2 text-sm text-gray-600">记住我</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-primary-500 to-blue-600 text-white rounded-xl font-bold text-lg hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '登录中...' : '登录'}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-600">
                还没有账号？
                <Link to="/register" className="ml-1 text-primary-500 hover:text-primary-600 font-semibold">
                  立即注册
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
