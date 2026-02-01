'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Phone, Video, MoreVertical, Send, Paperclip, Smile, ImageDownIcon as ImageIconIcon, Mic, Star, Clock, CheckCheck } from 'lucide-react'
import { Navbar } from '@/components/navigation/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useUser } from '@/lib/user-context'

const TEACHER_INFO = {
  id: 1,
  name: '张老师',
  avatar: '/illustrations/avatar-teacher.jpg',
  university: '北京大学',
  major: '数学与应用数学',
  rating: 4.9,
  online: true,
}

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'teacher',
    content: '你好！我是张老师，很高兴能帮助你。你在二次函数方面有什么问题呢？',
    time: '14:30',
    read: true,
  },
  {
    id: 2,
    sender: 'me',
    content: '老师好！我对二次函数的图像变换不太理解，特别是平移变换的规律。',
    time: '14:32',
    read: true,
  },
  {
    id: 3,
    sender: 'teacher',
    content: '好的，平移变换其实很简单！记住一个口诀：左加右减，上加下减。',
    time: '14:33',
    read: true,
  },
  {
    id: 4,
    sender: 'teacher',
    content: '比如 y = x² 向右平移2个单位，就变成 y = (x-2)²。注意是减号哦，这是很多同学容易搞混的地方。',
    time: '14:34',
    read: true,
  },
]

export default function ChatPage() {
  const router = useRouter()
  const { user, isLoggedIn } = useUser()
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login')
    }
  }, [isLoggedIn, router])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  if (!isLoggedIn || !user) {
    return null
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    const newMessage = {
      id: messages.length + 1,
      sender: 'me',
      content: inputValue,
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      read: false,
    }

    setMessages([...messages, newMessage])
    setInputValue('')

    // Simulate teacher typing
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'teacher',
        content: '你理解得很好！有其他问题可以继续问我。',
        time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
        read: true,
      }])
    }, 2000)
  }

  return (
    <div className="flex h-screen flex-col bg-muted/20">
      {/* Header */}
      <header className="border-b border-border bg-white px-4 py-3">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/match/results">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="h-10 w-10 border-2 border-white shadow">
                  <AvatarImage src={TEACHER_INFO.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-primary text-white">
                    {TEACHER_INFO.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                {TEACHER_INFO.online && (
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground">{TEACHER_INFO.name}</span>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="h-3 w-3 fill-current" />
                    <span className="text-xs">{TEACHER_INFO.rating}</span>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {TEACHER_INFO.online ? '在线' : '离线'} · {TEACHER_INFO.university}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Phone className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Video className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Session Info Card */}
      <div className="border-b border-border bg-white px-4 py-3">
        <div className="container mx-auto">
          <Card className="border-2 border-primary/20 bg-primary/5">
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">数学辅导会话</div>
                  <div className="text-sm text-muted-foreground">已进行 15 分钟</div>
                </div>
              </div>
              <Badge variant="secondary">进行中</Badge>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea ref={scrollRef} className="flex-1 px-4 py-6">
        <div className="container mx-auto max-w-3xl space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex max-w-[80%] gap-3 ${message.sender === 'me' ? 'flex-row-reverse' : ''}`}>
                {message.sender === 'teacher' && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={TEACHER_INFO.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {TEACHER_INFO.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                )}
                <div>
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.sender === 'me'
                        ? 'bg-primary text-white'
                        : 'bg-white text-foreground shadow-sm'
                    }`}
                  >
                    <p className="leading-relaxed">{message.content}</p>
                  </div>
                  <div className={`mt-1 flex items-center gap-1 text-xs text-muted-foreground ${
                    message.sender === 'me' ? 'justify-end' : ''
                  }`}>
                    <span>{message.time}</span>
                    {message.sender === 'me' && message.read && (
                      <CheckCheck className="h-3 w-3 text-primary" />
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Typing Indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={TEACHER_INFO.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {TEACHER_INFO.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex gap-1 rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="h-2 w-2 rounded-full bg-muted-foreground"
                  />
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    className="h-2 w-2 rounded-full bg-muted-foreground"
                  />
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    className="h-2 w-2 rounded-full bg-muted-foreground"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-border bg-white px-4 py-4">
        <div className="container mx-auto max-w-3xl">
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
                <Paperclip className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
                <ImageIconIcon className="h-5 w-5" />
              </Button>
            </div>
            <div className="relative flex-1">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="输入消息..."
                className="pr-10"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 text-muted-foreground"
              >
                <Smile className="h-4 w-4" />
              </Button>
            </div>
            {inputValue.trim() ? (
              <Button onClick={handleSend} size="icon" className="h-9 w-9">
                <Send className="h-4 w-4" />
              </Button>
            ) : (
              <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
                <Mic className="h-5 w-5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
