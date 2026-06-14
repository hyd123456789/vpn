import React from 'react'
import { BookOpen, Brain, MessageCircle, Headphones } from 'lucide-react'
import { Link } from 'react-router-dom'

interface QuickLearnCardProps {
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening'
  language: string
  count: number
}

const config = {
  vocabulary: {
    title: '单词记忆',
    subtitle: '闪卡 + 测试',
    icon: Brain,
    color: 'from-emerald-500 to-teal-600',
    path: '/learn/vocabulary',
  },
  grammar: {
    title: '语法练习',
    subtitle: '即时反馈解析',
    icon: BookOpen,
    color: 'from-blue-500 to-indigo-600',
    path: '/learn/grammar',
  },
  speaking: {
    title: '口语跟读',
    subtitle: '录音对比评分',
    icon: MessageCircle,
    color: 'from-orange-500 to-pink-600',
    path: '/learn/speaking',
  },
  listening: {
    title: '听力训练',
    subtitle: '对话理解练习',
    icon: Headphones,
    color: 'from-purple-500 to-indigo-600',
    path: '/learn/listening',
  },
}

export default function QuickLearnCard({ type, language, count }: QuickLearnCardProps) {
  const cfg = config[type]
  const Icon = cfg.icon

  return (
    <Link
      to={cfg.path}
      className="group block p-6 bg-white rounded-3xl shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-2"
    >
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cfg.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="text-lg font-bold text-graphite mb-1">{cfg.title}</h3>
      <p className="text-sm text-gray-500 mb-4">{cfg.subtitle}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-primary-500">{count}</span>
          <span className="text-sm text-gray-500">道题目</span>
        </div>
        <div className="text-gray-400 group-hover:text-primary-500 transition-colors">
          →
        </div>
      </div>
    </Link>
  )
}
