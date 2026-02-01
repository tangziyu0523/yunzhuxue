'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Wallet, Gift, ShoppingBag, Search } from 'lucide-react'
import { Navbar } from '@/components/navigation/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useUser } from '@/lib/user-context'

const PRODUCTS = [
  {
    id: 1,
    name: '高考数学冲刺笔记',
    description: '名师整理，涵盖所有考点，助你冲刺高分',
    price: 1200,
    image: '/illustrations/course-advanced.jpg',
    category: 'learning',
    stock: 50
  },
  {
    id: 2,
    name: '云助学定制笔记本',
    description: '精美硬壳笔记本，记录学习点滴',
    price: 500,
    image: '/illustrations/icon-knowledge.jpg',
    category: 'stationery',
    stock: 100
  },
  {
    id: 3,
    name: '在线英语口语课(1节)',
    description: '外教一对一，30分钟纯正英语对话',
    price: 800,
    image: '/illustrations/course-conversation.jpg',
    category: 'virtual',
    stock: 999
  },
  {
    id: 4,
    name: '网易云音乐黑胶会员(月卡)',
    description: '畅听千万曲库，无损音质体验',
    price: 1500,
    image: '/illustrations/icon-community.jpg',
    category: 'virtual',
    stock: 20
  },
  {
    id: 5,
    name: '高中物理公式大全',
    description: '便携小册子，随时随地背公式',
    price: 600,
    image: '/illustrations/course-intermediate.jpg',
    category: 'learning',
    stock: 30
  },
  {
    id: 6,
    name: '云助学纪念T恤',
    description: '纯棉材质，舒适透气，印有云助学Logo',
    price: 2000,
    image: '/illustrations/volunteer.jpg',
    category: 'stationery',
    stock: 10
  }
]

export default function MallPage() {
  const { user } = useUser()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-muted/20 pt-16">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <Link href="/profile">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <h1 className="text-3xl font-bold">积分商城</h1>
            </div>
            <p className="text-muted-foreground ml-12">
              用知识换取奖励，让努力更有价值
            </p>
          </div>
          
          <Card className="min-w-[200px] bg-primary/5 border-primary/20">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-full bg-primary/10 p-2">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">我的积分</div>
                <div className="text-2xl font-bold text-primary">
                  {user?.points?.toLocaleString() || '0'}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input 
              placeholder="搜索商品..." 
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Tabs defaultValue="all" className="w-full md:w-auto" onValueChange={setActiveCategory}>
            <TabsList>
              <TabsTrigger value="all">全部</TabsTrigger>
              <TabsTrigger value="learning">学习资料</TabsTrigger>
              <TabsTrigger value="stationery">文具周边</TabsTrigger>
              <TabsTrigger value="virtual">虚拟权益</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Product Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map(product => (
            <Card key={product.id} className="overflow-hidden transition-all hover:shadow-lg flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
                <Badge className="absolute right-2 top-2 bg-white/90 text-foreground shadow-sm hover:bg-white/90">
                  库存: {product.stock}
                </Badge>
              </div>
              <CardHeader className="p-4 pb-2">
                <CardTitle className="line-clamp-1 text-lg">{product.name}</CardTitle>
                <CardDescription className="line-clamp-2 text-xs mt-1">
                  {product.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0 flex-1">
                {/* Spacer */}
              </CardContent>
              <CardFooter className="flex items-center justify-between border-t p-4">
                <div className="font-bold text-primary">
                  {product.price} <span className="text-xs font-normal text-muted-foreground">积分</span>
                </div>
                <Button size="sm" className="gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  兑换
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Gift className="mb-4 h-12 w-12 text-muted-foreground/30" />
            <h3 className="text-lg font-semibold">暂无相关商品</h3>
            <p className="text-muted-foreground">换个关键词试试看吧</p>
          </div>
        )}
      </main>
    </div>
  )
}
