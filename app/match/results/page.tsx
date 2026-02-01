'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  ArrowLeft,
  Star,
  Clock,
  MessageCircle,
  Video,
  Award,
  GraduationCap,
  Heart,
  Filter,
  SlidersHorizontal
} from 'lucide-react'
import { Navbar } from '@/components/navigation/navbar'
import { AnimatedCard } from '@/components/animated/animated-card'
import { StaggerContainer, StaggerItem } from '@/components/animated/stagger-container'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useUser } from '@/lib/user-context'

// Mock data for matched volunteers
const MATCHED_VOLUNTEERS = [
  {
    id: 1,
    name: '张老师',
    avatar: '/illustrations/avatar-teacher.jpg',
    university: '北京大学',
    major: '数学与应用数学',
    rating: 4.9,
    helpCount: 156,
    tags: ['数学', '奥数', '高考'],
    online: true,
    responseTime: '< 5分钟',
    introduction: '北大数学系在读研究生，擅长高中数学和奥数辅导，耐心细致。',
    matchScore: 98,
  },
  {
    id: 2,
    name: '李老师',
    avatar: '/illustrations/avatar-teacher.jpg',
    university: '清华大学',
    major: '计算机科学',
    rating: 4.8,
    helpCount: 89,
    tags: ['数学', '编程', '物理'],
    online: true,
    responseTime: '< 10分钟',
    introduction: '清华计算机系大四学生，逻辑思维强，善于举例讲解。',
    matchScore: 95,
  },
  {
    id: 3,
    name: '王老师',
    avatar: '/illustrations/avatar-teacher.jpg',
    university: '复旦大学',
    major: '数学',
    rating: 4.7,
    helpCount: 203,
    tags: ['数学', '高考', '中考'],
    online: false,
    responseTime: '< 30分钟',
    introduction: '复旦数学系硕士，有三年家教经验，风格幽默。',
    matchScore: 92,
  },
  {
    id: 4,
    name: '陈老师',
    avatar: '/illustrations/avatar-teacher.jpg',
    university: '浙江大学',
    major: '应用数学',
    rating: 4.9,
    helpCount: 178,
    tags: ['数学', '竞赛', '高考'],
    online: true,
    responseTime: '< 15分钟',
    introduction: '浙大竺院数学方向，全国数学竞赛一等奖获得者。',
    matchScore: 90,
  },
]

export default function MatchResultsPage() {
  const router = useRouter()
  const { user, isLoggedIn } = useUser()
  const [selectedVolunteer, setSelectedVolunteer] = useState<number | null>(null)
  const [matchRequest, setMatchRequest] = useState<any>(null)

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login')
      return
    }
    
    // 从本地存储加载匹配请求
    const stored = localStorage.getItem('currentMatchRequest')
    if (stored) {
      const request = JSON.parse(stored)
      queueMicrotask(() => setMatchRequest(request))
    } else {
      queueMicrotask(() => setMatchRequest(null))
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return null
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/match/help" className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
              <ArrowLeft className="h-4 w-4" />
              返回修改
            </Link>
            <h1 className="text-3xl font-bold text-foreground">匹配结果</h1>
            <p className="mt-2 text-muted-foreground">
              根据你的需求，我们为你找到了 <span className="font-semibold text-primary">{MATCHED_VOLUNTEERS.length}</span> 位合适的志愿者
            </p>
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <SlidersHorizontal className="h-4 w-4" />
            筛选
          </Button>
        </div>

        {/* Match Summary */}
        {matchRequest && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 rounded-2xl border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5 p-6"
          >
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">学科需求：</span>
                {matchRequest.subjects?.map((subjectId: string) => (
                  <Badge key={subjectId} variant="secondary">
                    {subjectId}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">沟通方式：</span>
                <Badge variant="secondary">{matchRequest.communicationMethod}</Badge>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">时间：</span>
                <Badge variant="secondary">{matchRequest.timeOption}</Badge>
              </div>
              {matchRequest.isCloudSupport && (
                <Badge className="bg-secondary/20 text-secondary-foreground">
                  云助学帮助
                </Badge>
              )}
            </div>
            {matchRequest.description && (
              <p className="mt-4 text-sm text-muted-foreground">
                问题描述：{matchRequest.description}
              </p>
            )}
          </motion.div>
        )}

        {/* Volunteer List */}
        <StaggerContainer className="grid gap-6 lg:grid-cols-2">
          {MATCHED_VOLUNTEERS.map((volunteer, index) => (
            <StaggerItem key={volunteer.id}>
              <AnimatedCard delay={index * 100}>
                <Card 
                  className={`group cursor-pointer border-2 transition-all duration-500 hover:shadow-xl ${
                    selectedVolunteer === volunteer.id 
                      ? 'border-primary shadow-lg shadow-primary/10' 
                      : 'hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedVolunteer(volunteer.id)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <Avatar className="h-16 w-16 border-2 border-white shadow-md">
                            <AvatarImage src={volunteer.avatar || "/placeholder.svg"} alt={volunteer.name} />
                            <AvatarFallback className="bg-primary text-white">
                              {volunteer.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          {volunteer.online && (
                            <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-green-500" />
                          )}
                        </div>
                        <div>
                          <CardTitle className="flex items-center gap-2 text-xl">
                            {volunteer.name}
                            <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                              匹配度 {volunteer.matchScore}%
                            </Badge>
                          </CardTitle>
                          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                            <GraduationCap className="h-4 w-4" />
                            {volunteer.university} · {volunteer.major}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{volunteer.introduction}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {volunteer.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="bg-muted/50">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="font-medium">{volunteer.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Heart className="h-4 w-4" />
                        <span>帮助 {volunteer.helpCount} 人</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>响应 {volunteer.responseTime}</span>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Link href={`/chat/${volunteer.id}`} className="flex-1">
                        <Button className="w-full gap-2">
                          <MessageCircle className="h-4 w-4" />
                          发起会话
                        </Button>
                      </Link>
                      <Button variant="outline" className="gap-2 bg-transparent">
                        <Video className="h-4 w-4" />
                        视频
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Load More */}
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="bg-transparent">
            加载更多志愿者
          </Button>
        </div>
      </main>
    </div>
  )
}
