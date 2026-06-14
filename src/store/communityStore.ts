import { create } from 'zustand'
import type { Language, Level, Post, Comment, Badge } from '@/types'
import { getData, saveData } from '@/data/initData'

interface CommunityState {
  posts: Post[]
  badges: Badge[]
  leaderboard: { rank: number; user: any; points: number; streak: number }[]
  
  getPosts: (sort?: 'hot' | 'new', language?: Language) => Post[]
  getPost: (id: string) => Post | undefined
  addPost: (title: string, content: string, tags: string[]) => void
  toggleLike: (postId: string) => void
  addComment: (postId: string, content: string) => void
  getBadges: () => Badge[]
  getEarnedBadges: () => Badge[]
  getLeaderboard: () => { rank: number; user: any; points: number; streak: number }[]
}

export const useCommunityStore = create<CommunityState>((set, get) => ({
  posts: [],
  badges: [],
  leaderboard: [],

  getPosts: (sort = 'hot', language) => {
    const data = getData()
    let posts = [...data.posts]
    
    if (language) {
      posts = posts.filter(p => p.language === language)
    }
    
    // 映射 authorId 到 author 对象
    const postsWithAuthor = posts.map(post => {
      const author = data.users.find(u => u.id === post.authorId)
      const authorObj = author ? {
        id: author.id,
        nickname: author.nickname,
        avatar: author.avatar || author.nickname.charAt(0).toUpperCase(),
      } : { id: 'unknown', nickname: '匿名用户', avatar: '?' }
      
      return {
        ...post,
        author: authorObj,
        liked: data.currentUser ? post.likedBy.includes(data.currentUser.id) : false,
      }
    })
    
    if (sort === 'hot') {
      return postsWithAuthor.sort((a, b) => b.likes + b.comments.length * 2 - (a.likes + a.comments.length * 2))
    }
    
    return postsWithAuthor.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  },

  getPost: (id) => {
    const data = getData()
    const post = data.posts.find(p => p.id === id)
    if (!post) return undefined
    
    const author = data.users.find(u => u.id === post.authorId)
    
    const commentsWithAuthor = post.comments.map(comment => {
      const commentAuthor = data.users.find(u => u.id === comment.authorId)
      return {
        ...comment,
        author: commentAuthor ? {
          id: commentAuthor.id,
          nickname: commentAuthor.nickname,
          avatar: commentAuthor.avatar || commentAuthor.nickname.charAt(0).toUpperCase(),
        } : { id: 'unknown', nickname: '匿名', avatar: '?' }
      }
    })
    
    return {
      ...post,
      author: author ? {
        id: author.id,
        nickname: author.nickname,
        avatar: author.avatar || author.nickname.charAt(0).toUpperCase(),
      } : { id: 'unknown', nickname: '匿名用户', avatar: '?' },
      comments: commentsWithAuthor,
      liked: data.currentUser ? post.likedBy.includes(data.currentUser.id) : false,
    }
  },

  addPost: (title, content, tags) => {
    const data = getData()
    const userId = data.currentUser?.id
    if (!userId) return
    
    const newPost: Post = {
      id: `post-${Date.now()}`,
      authorId: userId,
      title,
      content,
      language: data.currentUser?.targetLanguage || 'en',
      tags,
      likes: 0,
      comments: [],
      createdAt: new Date().toISOString(),
      likedBy: [],
    }
    
    data.posts.unshift(newPost)
    saveData(data)
  },

  toggleLike: (postId) => {
    const data = getData()
    const userId = data.currentUser?.id
    if (!userId) return
    
    const post = data.posts.find(p => p.id === postId)
    if (!post) return
    
    const likedIndex = post.likedBy.indexOf(userId)
    if (likedIndex >= 0) {
      post.likedBy.splice(likedIndex, 1)
      post.likes--
    } else {
      post.likedBy.push(userId)
      post.likes++
    }
    
    saveData(data)
  },

  addComment: (postId, content) => {
    const data = getData()
    const userId = data.currentUser?.id
    if (!userId) return
    
    const post = data.posts.find(p => p.id === postId)
    if (!post) return
    
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      authorId: userId,
      content,
      likes: 0,
      createdAt: new Date().toISOString(),
    }
    
    post.comments.push(newComment)
    saveData(data)
  },

  getBadges: () => {
    const data = getData()
    const user = data.currentUser
    const allBadges: Badge[] = [...data.badges]
    if (!user) return allBadges.map(b => ({ ...b, unlocked: false } as any))

    // 计算用户解锁的徽章
    const earnedIds = new Set<string>()

    if (user.totalMinutes >= 0) earnedIds.add('badge-1') // 初来乍到
    if (user.streak >= 3) earnedIds.add('badge-2') // 三日连击
    if (user.streak >= 7) earnedIds.add('badge-3') // 一周坚持
    if (user.streak >= 30) earnedIds.add('badge-4') // 月度学者
    if (user.completedLessons.length >= 1) earnedIds.add('badge-5') // 首课完成
    if (user.completedLessons.length >= 10) earnedIds.add('badge-6') // 十课达成
    if (user.completedLessons.length >= 50) earnedIds.add('badge-7') // 勤奋学员
    if (user.points >= 500) earnedIds.add('badge-8') // 积分达人
    if (user.points >= 2000) earnedIds.add('badge-9') // 积分专家
    if (user.enrolledCourses.length >= 1) earnedIds.add('badge-10') // 课程探索者
    if (user.enrolledCourses.length >= 3) earnedIds.add('badge-11') // 课程收藏家
    if (user.totalMinutes >= 60) earnedIds.add('badge-12') // 学习一小时
    if (user.totalMinutes >= 600) earnedIds.add('badge-13') // 学习十小时
    if (user.level === 'B1') earnedIds.add('badge-14') // 中级学员
    if (user.level === 'C1') earnedIds.add('badge-15') // 高级学员
    if (data.posts.filter(p => p.authorId === user.id).length >= 1) earnedIds.add('badge-16') // 社区新星
    if (data.posts.filter(p => p.authorId === user.id).length >= 5) earnedIds.add('badge-17') // 活跃用户

    return allBadges.map(b => ({ ...b, unlocked: earnedIds.has(b.id) } as any))
  },

  getEarnedBadges: () => {
    return get().getBadges().filter((b: any) => b.unlocked)
  },

  getLeaderboard: () => {
    const data = getData()
    const sortedUsers = [...data.users]
      .sort((a, b) => b.points - a.points)
      .slice(0, 10)
    
    return sortedUsers.map((user, index) => ({
      rank: index + 1,
      user: {
        id: user.id,
        nickname: user.nickname,
        avatar: user.avatar || user.nickname.charAt(0).toUpperCase(),
        level: user.level,
      },
      points: user.points,
      streak: user.streak,
    }))
  },
}))
