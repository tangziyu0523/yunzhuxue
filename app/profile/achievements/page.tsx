'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Award, Star, Lock } from 'lucide-react'
import { Navbar } from '@/components/navigation/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useUser } from '@/lib/user-context'
import { Badge } from '@/components/ui/badge'

const ACHIEVEMENTS = [
  { id: 1, name: '初出茅庐', description: '完成首次志愿服务', icon: Star, unlocked: true, date: '2023-12-01' },
  { id: 2, name: '持之以恒', description: '连续打卡30天', icon: Award, unlocked: true, date: '2024-01-15' },
  { id: 3, name: '桃李芬芳', description: '累计帮助100名学生', icon: Award, unlocked: false, date: null },
  { id: 4, name: '知识传播者', description: '在问答区被采纳50次', icon: Star, unlocked: false, date: null },
  { id: 5, name: '社区之星', description: '获得1000个赞', icon: Star, unlocked: false, date: null },
  { id: 6, name: '金牌讲师', description: '获得100次五星好评', icon: Award, unlocked: false, date: null },
]

export default function AchievementsPage() {
  const router = useRouter()
  const { user, isLoggedIn } = useUser()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login')
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return null
  }

  return (
    <div className="min-h-screen bg-muted/20 pt-16">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center gap-4">
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">我的成就</h1>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((achievement) => (
            <Card key={achievement.id} className={`relative overflow-hidden ${!achievement.unlocked ? 'opacity-75' : ''}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full ${achievement.unlocked ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                    <achievement.icon className="h-6 w-6" />
                  </div>
                  {achievement.unlocked ? (
                    <Badge variant="default">已解锁</Badge>
                  ) : (
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
                <CardTitle className="mt-4">{achievement.name}</CardTitle>
                <CardDescription>{achievement.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {achievement.unlocked ? (
                  <p className="text-xs text-muted-foreground">解锁于 {achievement.date}</p>
                ) : (
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-1/3 bg-primary/50" />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
