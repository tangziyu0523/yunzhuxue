"use client";

import { Badge } from "@/components/ui/badge";

import { AvatarImage } from "@/components/ui/avatar";

import { CardHeader } from "@/components/ui/card";

import { TabsTrigger } from "@/components/ui/tabs";

import { TabsList } from "@/components/ui/tabs";

import { Tabs } from "@/components/ui/tabs";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { AvatarFallback } from "@/components/ui/avatar";

import { Avatar } from "@/components/ui/avatar";

import { CardContent } from "@/components/ui/card";

import { Card } from "@/components/ui/card";

import { useState } from "react";
import { ImageIcon } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  Plus,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  TrendingUp,
  Users,
  Hash,
  Megaphone,
} from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { AnimatedCard } from "@/components/animated/animated-card";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animated/stagger-container";
import { MOCK_POSTS } from "@/lib/mock-data";

const TRENDING_TOPICS = [
  { tag: "学习方法", count: 1234 },
  { tag: "高考加油", count: 892 },
  { tag: "云助学故事", count: 567 },
  { tag: "经验分享", count: 445 },
  { tag: "志愿者招募", count: 323 },
];

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("recommend");
  const [posts, setPosts] = useState(
    MOCK_POSTS.map((post) => ({
      ...post,
      liked: false,
      bookmarked: false,
    })),
  );

  const handleLike = (postId: number) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, liked: !post.liked } : post,
      ),
    );
  };

  const handleBookmark = (postId: number) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, bookmarked: !post.bookmarked } : post,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-muted/20 pt-16">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* Main Content */}
          <div>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground">社区广场</h1>
              <p className="mt-2 text-muted-foreground">
                分享学习心得，结识志同道合的伙伴
              </p>
            </div>

            {/* Create Post Card */}
            <Card className="mb-8 border-2">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-white">
                      我
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Input
                      placeholder="分享你的学习心得、经验或想法..."
                      className="mb-4 border-0 bg-muted/50 focus-visible:ring-0"
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2 text-muted-foreground"
                        >
                          <ImageIcon className="h-4 w-4" />
                          图片
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2 text-muted-foreground"
                        >
                          <Hash className="h-4 w-4" />
                          话题
                        </Button>
                      </div>
                      <Button size="sm">发布</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="recommend" className="mb-6">
              <TabsList>
                <TabsTrigger value="recommend">推荐</TabsTrigger>
                <TabsTrigger value="following">关注</TabsTrigger>
                <TabsTrigger value="hot">热门</TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Posts */}
            <StaggerContainer className="space-y-6">
              {posts.map((post, index) => (
                <StaggerItem key={post.id}>
                  <AnimatedCard delay={index * 100}>
                    <Card className="border-2 transition-all hover:shadow-lg">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                              <AvatarImage
                                src={post.author?.avatar || "/placeholder.svg"}
                              />
                              <AvatarFallback className="bg-primary/10 text-primary">
                                {(post.author?.name || "?").charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-semibold text-foreground">
                                {post.author?.name || "匿名用户"}
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span>
                                  {post.author?.university ||
                                    post.author?.school ||
                                    "未知学校"}
                                </span>
                                <span>·</span>
                                <span>{post.createdAt}</span>
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="whitespace-pre-line leading-relaxed text-foreground">
                          {post.content}
                        </p>

                        {post.images.length > 0 && (
                          <div className="grid gap-2">
                            {post.images.map((img, i) => (
                              <div
                                key={i}
                                className="relative aspect-video overflow-hidden rounded-xl"
                              >
                                <img
                                  src={img || "/placeholder.svg"}
                                  alt=""
                                  className="object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="cursor-pointer transition-colors hover:bg-primary/10 hover:text-primary"
                            >
                              #{tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between border-t border-border pt-4">
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleLike(post.id)}
                              className={`gap-2 ${post.liked ? "text-red-500" : "text-muted-foreground"}`}
                            >
                              <Heart
                                className={`h-4 w-4 ${post.liked ? "fill-current" : ""}`}
                              />
                              {post.likes}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="gap-2 text-muted-foreground"
                            >
                              <MessageCircle className="h-4 w-4" />
                              {post.comments}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="gap-2 text-muted-foreground"
                            >
                              <Share2 className="h-4 w-4" />
                              {post.shares}
                            </Button>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleBookmark(post.id)}
                            className={
                              post.bookmarked
                                ? "text-primary"
                                : "text-muted-foreground"
                            }
                          >
                            <Bookmark
                              className={`h-4 w-4 ${post.bookmarked ? "fill-current" : ""}`}
                            />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </AnimatedCard>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {/* Load More */}
            <div className="mt-8 text-center">
              <Button variant="outline" size="lg" className="bg-transparent">
                加载更多
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Announcement Board */}
            <Card className="border-2 border-primary/20 bg-primary/5">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 font-semibold text-primary">
                  <Megaphone className="h-5 w-5" />
                  公告栏
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { title: "【系统】云助学平台全新改版上线！", date: "01-28" },
                  { title: "【活动】“暑期支教”志愿者招募启动", date: "01-25" },
                  {
                    title: "【通知】关于调整积分兑换规则的说明",
                    date: "01-20",
                  },
                ].map((item, index) => (
                  <Link
                    key={index}
                    href="#"
                    className="flex items-start justify-between gap-2 text-sm hover:text-primary transition-colors"
                  >
                    <span className="line-clamp-1 flex-1">{item.title}</span>
                    <span className="text-muted-foreground whitespace-nowrap">
                      {item.date}
                    </span>
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Trending Topics */}
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center gap-2 font-semibold">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  热门话题
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {TRENDING_TOPICS.map((topic, index) => (
                  <motion.div
                    key={topic.tag}
                    whileHover={{ x: 4 }}
                    className="flex cursor-pointer items-center justify-between rounded-lg p-2 transition-colors hover:bg-muted"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-primary/10 text-xs font-medium text-primary">
                        {index + 1}
                      </span>
                      <span className="text-foreground">#{topic.tag}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {topic.count}
                    </span>
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            {/* Suggested Users */}
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center gap-2 font-semibold">
                  <Users className="h-5 w-5 text-primary" />
                  推荐关注
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "数学达人", university: "北京大学", followers: 1234 },
                  {
                    name: "英语小王子",
                    university: "清华大学",
                    followers: 892,
                  },
                  { name: "物理老师", university: "复旦大学", followers: 567 },
                ].map((user) => (
                  <div
                    key={user.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-foreground">
                          {user.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {user.university}
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-transparent"
                    >
                      关注
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
