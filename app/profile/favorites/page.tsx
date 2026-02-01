'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Heart, MessageCircle, FileText } from 'lucide-react'
import { Navbar } from '@/components/navigation/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useUser } from '@/lib/user-context'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function FavoritesPage() {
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
          <h1 className="text-2xl font-bold">我的收藏</h1>
        </div>

        <Tabs defaultValue="articles" className="w-full">
          <TabsList>
            <TabsTrigger value="articles">文章</TabsTrigger>
            <TabsTrigger value="questions">问答</TabsTrigger>
            <TabsTrigger value="courses">课程</TabsTrigger>
          </TabsList>
          
          <TabsContent value="articles" className="mt-6 space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">如何高效备战高考数学？</h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        分享一些关于高考数学复习的经验和技巧，希望能帮助到大家...
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600">
                      <Heart className="h-5 w-5 fill-current" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="questions" className="mt-6 space-y-4">
            <div className="text-center text-muted-foreground py-12">暂无收藏的问答</div>
          </TabsContent>

          <TabsContent value="courses" className="mt-6 space-y-4">
            <div className="text-center text-muted-foreground py-12">暂无收藏的课程</div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
