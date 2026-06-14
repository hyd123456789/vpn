import React from 'react'
import { Award } from 'lucide-react'
import type { Badge } from '@/types'

interface BadgeCardProps {
  badge: Badge & { unlocked?: boolean }
  size?: 'sm' | 'md' | 'lg'
}

export default function BadgeCard({ badge, size = 'md' }: BadgeCardProps) {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  }

  return (
    <div className="flex flex-col items-center">
      <div
        className={`${sizeClasses[size]} rounded-2xl bg-gradient-to-br ${badge.color || 'from-primary-500 to-accent-orange'} flex items-center justify-center shadow-lg relative ${
          badge.unlocked ? '' : 'opacity-30 grayscale'
        }`}
      >
        <Award className="w-1/2 h-1/2 text-white" />
        {badge.unlocked && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent-green rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-xs">✓</span>
          </div>
        )}
      </div>
      <h4 className="mt-3 text-sm font-semibold text-graphite text-center">{badge.name}</h4>
      <p className="text-xs text-gray-500 text-center mt-1 line-clamp-2">{badge.description}</p>
    </div>
  )
}
