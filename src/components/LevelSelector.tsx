import React from 'react'
import type { Level } from '@/types'

interface LevelSelectorProps {
  selected: Level | 'all'
  onChange: (level: Level | 'all') => void
  includeAll?: boolean
}

const levels: { code: Level | 'all'; label: string; color: string }[] = [
  { code: 'all', label: '全部', color: 'from-gray-500 to-gray-600' },
  { code: 'A1', label: 'A1 入门', color: 'from-green-500 to-emerald-600' },
  { code: 'A2', label: 'A2 初级', color: 'from-teal-500 to-cyan-600' },
  { code: 'B1', label: 'B1 中级', color: 'from-blue-500 to-indigo-600' },
  { code: 'B2', label: 'B2 中高', color: 'from-indigo-500 to-purple-600' },
  { code: 'C1', label: 'C1 高级', color: 'from-purple-500 to-pink-600' },
  { code: 'C2', label: 'C2 精通', color: 'from-pink-500 to-rose-600' },
]

export default function LevelSelector({ selected, onChange, includeAll = false }: LevelSelectorProps) {
  const displayLevels = includeAll ? levels : levels.filter(l => l.code !== 'all')

  return (
    <div className="flex flex-wrap gap-2">
      {displayLevels.map((level) => (
        <button
          key={level.code}
          onClick={() => onChange(level.code)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
            selected === level.code
              ? `bg-gradient-to-r ${level.color} text-white shadow-lg`
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {level.label}
        </button>
      ))}
    </div>
  )
}
