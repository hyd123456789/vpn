import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { 
  Home, BookOpen, Brain, MessageCircle, TrendingUp, 
  Award, User, LogOut, Languages, Sparkles 
} from 'lucide-react'
import { useAuthStore } from '@/store/authStore'

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/courses', icon: BookOpen, label: '课程中心' },
  { path: '/learn/vocabulary', icon: Brain, label: '单词记忆' },
  { path: '/learn/grammar', icon: BookOpen, label: '语法练习' },
  { path: '/learn/speaking', icon: MessageCircle, label: '口语跟读' },
  { path: '/learn/listening', icon: TrendingUp, label: '听力训练' },
  { path: '/progress', icon: TrendingUp, label: '学习进度' },
  { path: '/recommendations', icon: Sparkles, label: '推荐路径' },
  { path: '/community', icon: MessageCircle, label: '社区交流' },
  { path: '/achievements', icon: Award, label: '成就大厅' },
  { path: '/profile', icon: User, label: '个人中心' },
]

export default function Sidebar() {
  const { user, isAuthenticated, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="fixed left-0 top-0 w-64 h-full bg-white shadow-lg z-40 flex flex-col">
      {/* Logo 区域 */}
      <div className="p-6 border-b border-gray-100">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 via-blue-500 to-accent-orange flex items-center justify-center shadow-lg">
            <Languages className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-graphite">LinguaVerse</h1>
            <p className="text-xs text-gray-500">沉浸式语言学习</p>
          </div>
        </NavLink>
      </div>

      {/* 用户信息卡片 */}
      {isAuthenticated && user && (
        <div className="mx-4 mt-4 p-4 bg-gradient-to-r from-primary-500 to-blue-600 rounded-2xl text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
              {user.avatar || user.nickname.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{user.nickname}</p>
              <div className="flex items-center gap-2 text-sm text-white/80">
                <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">
                  {user.targetLanguage.toUpperCase()} · {user.level}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/20">
            <div className="text-center">
              <p className="text-lg font-bold">{user.points}</p>
              <p className="text-xs text-white/80">积分</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold">{user.streak}</p>
              <p className="text-xs text-white/80">连续天数</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold">{user.completedLessons.length}</p>
              <p className="text-xs text-white/80">已完成</p>
            </div>
          </div>
        </div>
      )}

      {/* 导航菜单 */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-graphite'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* 底部操作区 */}
      <div className="p-4 border-t border-gray-100">
        {isAuthenticated ? (
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">退出登录</span>
          </button>
        ) : (
          <NavLink
            to="/login"
            className="flex items-center gap-3 w-full px-4 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors justify-center"
          >
            <User className="w-5 h-5" />
            <span>登录 / 注册</span>
          </NavLink>
        )}
      </div>
    </aside>
  )
}
