import React from 'react'
import type { Language } from '@/types'

interface LanguageSelectorProps {
  selected: Language
  onChange: (lang: Language) => void
  size?: 'sm' | 'md' | 'lg'
}

const languages: { code: Language; name: string; flag: string; native: string }[] = [
  { code: 'en', name: '英语', flag: '🇬🇧', native: 'English' },
  { code: 'ja', name: '日语', flag: '🇯🇵', native: '日本語' },
  { code: 'ko', name: '韩语', flag: '🇰🇷', native: '한국어' },
]

export default function LanguageSelector({ selected, onChange, size = 'md' }: LanguageSelectorProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <div className="inline-flex gap-2 p-1 bg-gray-100 rounded-2xl">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => onChange(lang.code)}
          className={`${sizeClasses[size]} rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
            selected === lang.code
              ? 'bg-white text-primary-500 shadow-md'
              : 'text-gray-600 hover:text-graphite'
          }`}
        >
          <span className="text-xl">{lang.flag}</span>
          <span className="hidden sm:inline">{lang.name}</span>
        </button>
      ))}
    </div>
  )
}
