'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Search,
  MessageCircle,
  Bell,
  Users,
  AtSign,
  Heart,
  Settings,
  Check,
  CheckCheck
} from 'lucide-react'
import { Navbar } from '@/components/navigation/navbar'
import { AnimatedCard } from '@/components/animated/animated-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const CONVERSATIONS = [
  {
    id: 1,
    name: '张老师',
    avatar: '/illustrations/avatar-teacher.jpg',
    lastMessage: '你理解得很好！有其他问题可以继续问我。',
    time: '刚刚',
    unread: 2,
    online: true,
    type: 'session',
  },
  {
    id: 2,
    name: '李老师',
    avatar: '',
    lastMessage: '物理力学其实不难，关键是理解受力分析的方法...',
    time: '30分钟前',
    unread: 0,
    online: true,
    type: 'session',
  },
  {
    id: 3,
    name: '数学学习群',
    avatar: '',
    lastMessage: '[小明]: 这道题我也不会，有人能讲一下吗？',
    time: '1小时前',
    unread: 5,
    online: false,
    type: 'group',
    members: 128,
  },
  {
    id: 4,
    name: '王老师',
    avatar: '',
    lastMessage: '好的，我们下周三继续上课。',
    time: '昨天',
    unread: 0,
    online: false,
    type: 'session',
  },
]

const NOTIFICATIONS = [
  {
    id: 1,
    type: 'like',
    content: '学习达人 赞了你的帖子',
    time: '10分钟前',
    read: false,
  },
  {
    id: 2,
    type: 'comment',
    content: '英语小王子 评论了你的问题',
    time: '1小时前',
    read: false,
  },
  {
    id: 3,
    type: 'follow',
    content: '物理老师 关注了你',
    time: '3小时前',
    read: true,
  },
  {
    id: 4,
    type: 'system',
    content: '你的问题已被采纳，获得 50 积分奖励',
    time: '昨天',
    read: true,
  },
]

export default function MessagesPage() {
  const [activeTab, setActiveTab] = useState('chats')
  const [searchQuery, setSearchQuery] = useState('')

  const unreadChats = CONVERSATIONS.filter(c => c.unread > 0).length
  const unreadNotifications = NOTIFICATIONS.filter(n => !n.read).length

  return (
    <div className="min-h-screen bg-white pt-16">
      <Navbar />

      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-foreground">消息</h1>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索消息..."
              className="pl-10"
            />
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6 grid w-full grid-cols-2">
              <TabsTrigger value="chats" className="gap-2">
                <MessageCircle className="h-4 w-4" />
                会话
                {unreadChats > 0 && (
                  <Badge className="ml-1 h-5 w-5 justify-center rounded-full p-0 text-xs">
                    {unreadChats}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2">
                <Bell className="h-4 w-4" />
                通知
                {unreadNotifications > 0 && (
                  <Badge className="ml-1 h-5 w-5 justify-center rounded-full p-0 text-xs">
                    {unreadNotifications}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            {/* Chats Tab */}
            <TabsContent value="chats" className="space-y-3">
              {CONVERSATIONS.map((conv, index) => (
                <AnimatedCard key={conv.id} delay={index * 50}>
                  <Link href={`/chat/${conv.id}`}>
                    <Card className={`border-2 transition-all hover:border-primary/50 hover:shadow-md ${
                      conv.unread > 0 ? 'bg-primary/5' : ''
                    }`}>
                      <CardContent className="flex items-center gap-4 p-4">
                        <div className="relative">
                          <Avatar className="h-14 w-14 border-2 border-white shadow">
                            <AvatarImage src={conv.avatar || "/placeholder.svg"} />
                            <AvatarFallback className={`${
                              conv.type === 'group' ? 'bg-secondary/50 text-secondary-foreground' : 'bg-primary/10 text-primary'
                            }`}>
                              {conv.type === 'group' ? (
                                <Users className="h-6 w-6" />
                              ) : (
                                conv.name.charAt(0)
                              )}
                            </AvatarFallback>
                          </Avatar>
                          {conv.online && conv.type !== 'group' && (
                            <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-green-500" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className={`font-semibold ${conv.unread > 0 ? 'text-foreground' : 'text-foreground'}`}>
                                {conv.name}
                              </span>
                              {conv.type === 'group' && (
                                <Badge variant="secondary" className="text-xs">
                                  {conv.members}人
                                </Badge>
                              )}
                            </div>
                            <span className="text-xs text-muted-foreground">{conv.time}</span>
                          </div>
                          <div className="mt-1 flex items-center justify-between">
                            <p className={`line-clamp-1 text-sm ${
                              conv.unread > 0 ? 'font-medium text-foreground' : 'text-muted-foreground'
                            }`}>
                              {conv.lastMessage}
                            </p>
                            {conv.unread > 0 ? (
                              <Badge className="ml-2 h-5 min-w-5 justify-center rounded-full p-0 text-xs">
                                {conv.unread}
                              </Badge>
                            ) : (
                              <CheckCheck className="ml-2 h-4 w-4 text-primary" />
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </AnimatedCard>
              ))}
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-3">
              {NOTIFICATIONS.map((notif, index) => (
                <AnimatedCard key={notif.id} delay={index * 50}>
                  <Card className={`border-2 transition-all hover:shadow-md ${
                    !notif.read ? 'bg-primary/5' : ''
                  }`}>
                    <CardContent className="flex items-center gap-4 p-4">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        notif.type === 'like' ? 'bg-red-100 text-red-500' :
                        notif.type === 'comment' ? 'bg-blue-100 text-blue-500' :
                        notif.type === 'follow' ? 'bg-green-100 text-green-500' :
                        'bg-primary/10 text-primary'
                      }`}>
                        {notif.type === 'like' && <Heart className="h-5 w-5" />}
                        {notif.type === 'comment' && <MessageCircle className="h-5 w-5" />}
                        {notif.type === 'follow' && <Users className="h-5 w-5" />}
                        {notif.type === 'system' && <Bell className="h-5 w-5" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={`text-sm ${!notif.read ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>
                          {notif.content}
                        </p>
                        <span className="text-xs text-muted-foreground">{notif.time}</span>
                      </div>
                      {!notif.read && (
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      )}
                    </CardContent>
                  </Card>
                </AnimatedCard>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
