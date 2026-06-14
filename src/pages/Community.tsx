import React, { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MessageCircle, ThumbsUp, Calendar, Tag, Plus, X, Send, Hash, TrendingUp } from 'lucide-react'
import { useCommunityStore } from '@/store/communityStore'
import type { Language, Post } from '@/types'

const languageMap: Record<string, { name: string; color: string }> = {
  en: { name: '英语', color: 'from-blue-500 to-primary-500' },
  ja: { name: '日语', color: 'from-rose-500 to-pink-500' },
  ko: { name: '韩语', color: 'from-violet-500 to-purple-500' },
}

export default function Community() {
  const navigate = useNavigate()
  const getPosts = useCommunityStore((s) => s.getPosts)
  const addPost = useCommunityStore((s) => s.addPost)

  const [language, setLanguage] = useState<'all' | Language>('all')
  const [sortBy, setSortBy] = useState<'hot' | 'new'>('hot')
  const [showModal, setShowModal] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [postLang, setPostLang] = useState<Language>('en')
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState<string[]>([])

  const posts = useMemo(() => {
    const result = language === 'all' ? getPosts(sortBy) : getPosts(sortBy, language)
    return result as any[]
  }, [getPosts, language, sortBy])

  const hotTags = useMemo(() => {
    const allTags: string[] = []
    const data = getPosts('hot') as any[]
    data.forEach((p: any) => p.tags?.forEach((t: string) => allTags.push(t)))
    const counts: Record<string, number> = {}
    allTags.forEach((t) => (counts[t] = (counts[t] || 0) + 1))
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
  }, [getPosts])

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [showModal])

  const formatTime = (dateStr: string) => {
    const now = new Date()
    const d = new Date(dateStr)
    const diff = Math.floor((now.getTime() - d.getTime()) / 1000)
    if (diff < 60) return '刚刚'
    if (diff < 3600) return `${Math.floor(diff / 60)}分钟前`
    if (diff < 86400) return `${Math.floor(diff / 3600)}小时前`
    if (diff < 604800) return `${Math.floor(diff / 86400)}天前`
    return `${d.getMonth() + 1}月${d.getDate()}日`
  }

  const handleAddTag = () => {
    const trimmed = tagInput.trim()
    if (trimmed && tags.length < 5 && !tags.includes(trimmed)) {
      setTags([...tags, trimmed])
      setTagInput('')
    }
  }

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) return
    addPost(title.trim(), content.trim(), tags)
    setTitle('')
    setContent('')
    setTags([])
    setShowModal(false)
  }

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-8 md:p-12 shadow-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <MessageCircle className="w-8 h-8 text-white" />
            <h1 className="text-3xl md:text-4xl font-bold text-white font-display">社区交流</h1>
          </div>
          <p className="text-white/90 text-lg mt-3">与全球学习者一起分享学习心得，交流学习经验，共同进步。</p>
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-soft">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setLanguage('all')}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    language === 'all'
                      ? 'bg-gradient-to-r from-primary-500 to-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  全部
                </button>
                {(['en', 'ja', 'ko'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      language === lang
                        ? 'bg-gradient-to-r from-primary-500 to-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {languageMap[lang].name}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSortBy('hot')}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    sortBy === 'hot' ? 'bg-orange-100 text-orange-600 font-semibold' : 'text-gray-500'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> 热门
                  </span>
                </button>
                <button
                  onClick={() => setSortBy('new')}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    sortBy === 'new' ? 'bg-blue-100 text-blue-600 font-semibold' : 'text-gray-500'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> 最新
                  </span>
                </button>

                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-2 ml-4 px-5 py-2.5 bg-gradient-to-r from-primary-500 to-accent-orange text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <Plus className="w-4 h-4" />
                  发帖
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {posts.map((post, idx) => {
              const langInfo = languageMap[post.language] || languageMap.en
              return (
                <div
                  key={post.id}
                  onClick={() => navigate(`/community/posts/${post.id}`)}
                  className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                  style={{ animation: `fadeInUp 0.4s ease-out ${idx * 0.05}s both` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {post.author?.avatar || post.author?.nickname?.charAt(0).toUpperCase() || '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="font-semibold text-graphite">{post.author?.nickname || '匿名用户'}</span>
                        <span className={`px-2.5 py-0.5 text-xs text-white rounded-full bg-gradient-to-r ${langInfo.color}`}>
                          {langInfo.name}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatTime(post.createdAt)}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-graphite mb-2 line-clamp-1">{post.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-4">{post.content}</p>

                      <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <ThumbsUp className="w-4 h-4" />
                          <span>{post.likes}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <MessageCircle className="w-4 h-4" />
                          <span>{post.comments?.length || 0}</span>
                        </div>
                        {post.tags?.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 ml-auto">
                            {post.tags.slice(0, 3).map((tag: string) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 text-xs rounded-full bg-primary-50 text-primary-600 font-medium"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}

            {posts.length === 0 && (
              <div className="bg-white rounded-3xl p-12 shadow-soft text-center">
                <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-graphite mb-2">暂无帖子</h3>
                <p className="text-sm text-gray-500 mb-4">成为第一个分享学习心得的人吧！</p>
                <button
                  onClick={() => setShowModal(true)}
                  className="px-5 py-2.5 bg-gradient-to-r from-primary-500 to-accent-orange text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  立即发帖
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-soft">
            <h3 className="font-bold text-graphite font-display mb-4 flex items-center gap-2">
              <Hash className="w-5 h-5 text-primary-500" />
              热门话题
            </h3>
            <div className="flex flex-wrap gap-2">
              {hotTags.length > 0 ? (
                hotTags.map(([tag, count], idx: number) => (
                  <button
                    key={tag}
                    onClick={() => {}}
                    className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
                      idx < 3
                        ? 'bg-gradient-to-r from-primary-500 to-accent-orange text-white shadow'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    #{tag}
                    <span className="ml-1.5 text-xs opacity-80">{count}</span>
                  </button>
                ))
              ) : (
                <p className="text-sm text-gray-400">暂无热门话题</p>
              )}
            </div>
          </div>

          <div className="rounded-3xl p-6 bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange shadow-card text-white">
            <Tag className="w-6 h-6 mb-3" />
            <h3 className="font-bold font-display mb-2">社区守则</h3>
            <ul className="space-y-2 text-sm text-white/90">
              <li>• 友善交流，尊重他人</li>
              <li>• 分享原创学习经验</li>
              <li>• 保持内容积极向上</li>
              <li>• 严禁广告和垃圾信息</li>
            </ul>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div
            className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            style={{ animation: 'scaleIn 0.25s ease-out both' }}
          >
            <div className="sticky top-0 bg-white flex items-center justify-between p-6 border-b border-gray-100 rounded-t-3xl">
              <h2 className="text-xl font-bold text-graphite font-display flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary-500" />
                发布新帖
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-graphite mb-2">标题</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="给你的帖子起一个吸引人的标题..."
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white outline-none transition-all text-graphite placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-graphite mb-2">内容</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="分享你的学习心得、经验或问题..."
                  rows={8}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white outline-none transition-all text-graphite placeholder-gray-400 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-graphite mb-2">语言</label>
                  <select
                    value={postLang}
                    onChange={(e) => setPostLang(e.target.value as Language)}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white outline-none transition-all text-graphite"
                  >
                    <option value="en">英语</option>
                    <option value="ja">日语</option>
                    <option value="ko">韩语</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-graphite mb-2">
                    标签 <span className="text-gray-400 font-normal">(最多5个)</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          handleAddTag()
                        }
                      }}
                      placeholder="输入标签后回车"
                      className="flex-1 px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white outline-none transition-all text-graphite placeholder-gray-400"
                    />
                    <button
                      onClick={handleAddTag}
                      className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-graphite rounded-xl transition-colors font-medium"
                    >
                      添加
                    </button>
                  </div>
                </div>
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-primary-100 text-primary-600 rounded-full text-sm font-medium flex items-center gap-2"
                    >
                      #{tag}
                      <button
                        onClick={() => setTags(tags.filter((_, i) => i !== idx))}
                        className="w-4 h-4 rounded-full bg-primary-200 hover:bg-primary-300 flex items-center justify-center text-xs"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="sticky bottom-0 bg-white p-6 border-t border-gray-100 flex items-center justify-between rounded-b-3xl">
              <p className="text-xs text-gray-400">请遵守社区守则，发布有价值的内容</p>
              <button
                onClick={handleSubmit}
                disabled={!title.trim() || !content.trim()}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-orange text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                发布
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  )
}
