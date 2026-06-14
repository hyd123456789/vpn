import React, { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ThumbsUp, MessageCircle, Calendar, Send, Hash } from 'lucide-react'
import { useCommunityStore } from '@/store/communityStore'

const languageMap: Record<string, { name: string; color: string }> = {
  en: { name: '英语', color: 'from-blue-500 to-primary-500' },
  ja: { name: '日语', color: 'from-rose-500 to-pink-500' },
  ko: { name: '韩语', color: 'from-violet-500 to-purple-500' },
}

export default function PostDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const getPost = useCommunityStore((s) => s.getPost)
  const toggleLike = useCommunityStore((s) => s.toggleLike)
  const addComment = useCommunityStore((s) => s.addComment)

  const [commentText, setCommentText] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const post = useMemo(() => {
    if (!id) return null
    const p = getPost(id)
    return p as any
  }, [id, getPost, refreshKey])

  const formatTime = (dateStr: string) => {
    const now = new Date()
    const d = new Date(dateStr)
    const diff = Math.floor((now.getTime() - d.getTime()) / 1000)
    if (diff < 60) return '刚刚'
    if (diff < 3600) return `${Math.floor(diff / 60)}分钟前`
    if (diff < 86400) return `${Math.floor(diff / 3600)}小时前`
    if (diff < 604800) return `${Math.floor(diff / 86400)}天前`
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
  }

  const handleLike = () => {
    if (!id) return
    toggleLike(id)
    setRefreshKey((k) => k + 1)
  }

  const handleAddComment = () => {
    if (!id || !commentText.trim()) return
    addComment(id, commentText.trim())
    setCommentText('')
    setRefreshKey((k) => k + 1)
  }

  if (!post) {
    return (
      <div className="bg-white rounded-3xl p-12 shadow-soft text-center">
        <h3 className="text-xl font-bold text-graphite mb-2">帖子不存在</h3>
        <p className="text-sm text-gray-500 mb-6">该帖子可能已被删除或不存在</p>
        <button
          onClick={() => navigate('/community')}
          className="px-5 py-2.5 bg-gradient-to-r from-primary-500 to-accent-orange text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
        >
          返回社区
        </button>
      </div>
    )
  }

  const langInfo = languageMap[post.language] || languageMap.en
  const comments = post.comments || []

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/community')}
        className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-primary-500 transition-colors font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        返回社区列表
      </button>

      <article className="bg-white rounded-3xl p-8 shadow-soft">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
            {post.author?.avatar || post.author?.nickname?.charAt(0).toUpperCase() || '?'}
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold text-graphite font-display">{post.title}</h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
              <span className="font-semibold text-graphite">{post.author?.nickname || '匿名用户'}</span>
              <span className={`px-2.5 py-0.5 text-xs text-white rounded-full bg-gradient-to-r ${langInfo.color}`}>
                {langInfo.name}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatTime(post.createdAt)}
              </span>
            </div>
          </div>
        </div>

        <div className="text-graphite leading-relaxed whitespace-pre-wrap mb-8 py-4 border-y border-gray-100">
          {post.content}
        </div>

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <Hash className="w-4 h-4 text-gray-400" />
            {post.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-xs rounded-full bg-primary-50 text-primary-600 font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-4">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
              post.liked
                ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
            <span>{post.likes}</span>
          </button>
          <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-50 text-gray-600">
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm font-medium">{comments.length} 条评论</span>
          </div>
        </div>
      </article>

      <section className="bg-white rounded-3xl p-8 shadow-soft">
        <h3 className="text-lg font-bold text-graphite font-display mb-6 flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-primary-500" />
          发表评论
        </h3>
        <div className="flex items-start gap-3">
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="分享你的想法和经验..."
            rows={3}
            className="flex-1 px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-primary-500 focus:bg-white outline-none transition-all text-graphite placeholder-gray-400 resize-none"
          />
          <button
            onClick={handleAddComment}
            disabled={!commentText.trim()}
            className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-primary-500 to-accent-orange text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed self-end"
          >
            <Send className="w-4 h-4" />
            发布
          </button>
        </div>
      </section>

      <section className="bg-white rounded-3xl p-8 shadow-soft">
        <h3 className="text-lg font-bold text-graphite font-display mb-6">全部评论 ({comments.length})</h3>

        {comments.length === 0 ? (
          <div className="text-center py-12">
            <MessageCircle className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 text-sm">还没有评论，快来发表第一个评论吧！</p>
          </div>
        ) : (
          <div className="space-y-5">
            {comments.map((comment: any, idx: number) => (
              <div
                key={comment.id || idx}
                className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-gray-100/60 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {comment.author?.avatar || comment.author?.nickname?.charAt(0).toUpperCase() || '?'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-1.5">
                    <span className="font-semibold text-sm text-graphite">
                      {comment.author?.nickname || '匿名用户'}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatTime(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{comment.content}</p>
                  {typeof comment.likes === 'number' && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                      <ThumbsUp className="w-3 h-3" />
                      <span>{comment.likes}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
