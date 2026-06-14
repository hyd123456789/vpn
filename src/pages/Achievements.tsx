import React, { useMemo } from 'react'
import { Trophy, Medal, Award, Flame, Target, CheckCircle } from 'lucide-react'
import { useCommunityStore } from '@/store/communityStore'

export default function Achievements() {
  const getLeaderboard = useCommunityStore((s) => s.getLeaderboard)
  const getBadges = useCommunityStore((s) => s.getBadges)

  const leaderboard = useMemo(() => getLeaderboard() as any[], [getLeaderboard])
  const badges = useMemo(() => getBadges() as any[], [getBadges])

  const earnedCount = badges.filter((b) => b.unlocked).length
  const totalCount = badges.length
  const progressPercent = totalCount > 0 ? Math.round((earnedCount / totalCount) * 100) : 0

  const rankIcon = (rank: number) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return `#${rank}`
  }

  const rankColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-400 to-amber-500'
    if (rank === 2) return 'from-gray-300 to-gray-500'
    if (rank === 3) return 'from-orange-400 to-amber-700'
    return 'from-blue-400 to-primary-500'
  }

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-blue-600 to-accent-orange p-8 md:p-12 shadow-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <Trophy className="w-8 h-8 text-white" />
            <h1 className="text-3xl md:text-4xl font-bold text-white font-display">成就大厅</h1>
          </div>
          <p className="text-white/90 text-lg mt-3">
            记录每一次成长，解锁每一个里程碑。你的努力将在这里获得见证。
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg">
              <Trophy className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">已获得徽章</p>
              <p className="text-2xl font-bold text-graphite">
                {earnedCount}
                <span className="text-sm text-gray-400 font-medium"> / {totalCount}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-primary-600 flex items-center justify-center shadow-lg">
              <Target className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">解锁进度</p>
              <p className="text-2xl font-bold text-graphite">{progressPercent}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center shadow-lg">
              <Medal className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">排行榜人数</p>
              <p className="text-2xl font-bold text-graphite">{leaderboard.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
              <Award className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">徽章总数</p>
              <p className="text-2xl font-bold text-graphite">{totalCount}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-3xl p-8 shadow-soft">
        <h2 className="text-xl font-bold text-graphite font-display mb-2 flex items-center gap-3">
          <Trophy className="w-6 h-6 text-primary-500" />
          学习排行榜
        </h2>
        <p className="text-sm text-gray-500 mb-6">按积分排名的优秀学员</p>

        {leaderboard.length > 0 ? (
          <div className="overflow-hidden">
            <div className="grid grid-cols-12 gap-4 px-5 py-3 bg-gray-50 rounded-xl text-xs font-semibold text-gray-500 uppercase mb-2">
              <div className="col-span-2">排名</div>
              <div className="col-span-5">学员</div>
              <div className="col-span-2 text-center">积分</div>
              <div className="col-span-3 text-center">连续学习</div>
            </div>

            <div className="space-y-2">
              {leaderboard.map((user, idx) => (
                <div
                  key={user.user?.id || idx}
                  className={`grid grid-cols-12 gap-4 items-center px-5 py-4 rounded-2xl transition-all hover:bg-gray-50 ${
                    idx < 3 ? 'bg-gradient-to-r from-primary-50/50 to-transparent' : ''
                  }`}
                >
                  <div className="col-span-2 flex items-center gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${rankColor(
                        idx + 1
                      )} flex items-center justify-center text-white font-bold shadow-md`}
                    >
                      {rankIcon(idx + 1).startsWith('#') ? idx + 1 : ''}
                    </div>
                    {idx < 3 && <span className="text-xl">{rankIcon(idx + 1)}</span>}
                  </div>

                  <div className="col-span-5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow">
                      {user.user?.avatar || user.user?.nickname?.charAt(0).toUpperCase() || '?'}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-graphite truncate">{user.user?.nickname || '匿名用户'}</p>
                      <p className="text-xs text-gray-500">{user.user?.level || '—'}</p>
                    </div>
                  </div>

                  <div className="col-span-2 text-center">
                    <span className="text-lg font-bold text-primary-600">{user.points}</span>
                  </div>

                  <div className="col-span-3 text-center flex items-center justify-center gap-2">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span className="text-sm font-semibold text-orange-600">{user.streak} 天</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <Trophy className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500">暂无排行榜数据</p>
          </div>
        )}
      </section>

      <section className="bg-white rounded-3xl p-8 shadow-soft">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-graphite font-display flex items-center gap-3">
              <Medal className="w-6 h-6 text-primary-500" />
              徽章墙
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              已解锁 <span className="font-bold text-primary-600">{earnedCount}</span> 枚徽章，共 {totalCount} 枚
            </p>
          </div>
          <div className="hidden sm:block text-right">
            <div className="text-3xl font-bold bg-gradient-to-r from-primary-500 to-accent-orange bg-clip-text text-transparent">
              {progressPercent}%
            </div>
            <div className="h-1.5 w-32 bg-gray-100 rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-gradient-to-r from-primary-500 to-accent-orange rounded-full transition-all duration-700"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {badges.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {badges.map((badge, idx) => (
              <div
                key={badge.id || idx}
                className={`relative rounded-3xl p-5 flex flex-col items-center text-center transition-all duration-300 ${
                  badge.unlocked
                    ? 'bg-gradient-to-br from-white via-gray-50 to-primary-50 shadow-soft hover:shadow-card hover:-translate-y-1'
                    : 'bg-gray-50 opacity-60'
                }`}
              >
                <div
                  className={`w-20 h-20 rounded-2xl flex items-center justify-center text-3xl shadow-lg mb-4 ${
                    badge.unlocked
                      ? ``
                      : 'bg-gray-200 grayscale'
                  }`}
                  style={
                    badge.unlocked
                      ? {
                          background: badge.color
                            ? `linear-gradient(135deg, ${badge.color}, ${badge.color}cc)`
                            : 'linear-gradient(135deg, #6366f1, #f97316)',
                        }
                      : undefined
                  }
                >
                  <span className="text-3xl">{badge.icon || '🎖'}</span>
                </div>

                <h4 className="font-bold text-graphite text-sm mb-1 line-clamp-1">{badge.name}</h4>
                <p className="text-xs text-gray-500 line-clamp-2 mb-3">{badge.description}</p>

                {badge.unlocked ? (
                  <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full">
                    <CheckCircle className="w-3.5 h-3.5" />
                    已获得
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
                    未解锁
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Award className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500">暂无徽章数据</p>
          </div>
        )}
      </section>
    </div>
  )
}
