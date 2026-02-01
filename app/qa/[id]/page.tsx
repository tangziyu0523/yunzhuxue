"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Eye,
  MessageCircle,
  Award,
  CheckCircle2,
  Heart,
  Share2,
  ThumbsUp,
  Send,
} from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { MOCK_QUESTIONS } from "@/lib/mock-data";

import { useUser } from "@/lib/user-context";

export default function QuestionDetailPage() {
  const params = useParams();
  const { user } = useUser();
  const questionId = Number.parseInt(params.id as string);
  const question = MOCK_QUESTIONS.find((q) => q.id === questionId);
  const [newAnswer, setNewAnswer] = useState("");
  const [liked, setLiked] = useState(false);

  const [answers, setAnswers] = useState([
    {
      id: 1,
      author: "张老师",
      avatar: "/avatars/avatar-06.jpg",
      content: "这个问题很好！我建议你可以这样理解...",
      likes: 15,
      isAccepted: true,
      createdAt: "1小时前",
    },
    {
      id: 2,
      author: "李同学",
      avatar: "/avatars/avatar-03.jpg",
      content: "我也遇到过类似的问题，后来发现...",
      likes: 8,
      isAccepted: false,
      createdAt: "3小时前",
    },
  ]);

  if (!question) {
    return (
      <div className="min-h-screen bg-white pt-16">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold">问题不存在</h1>
          <Link href="/qa">
            <Button className="mt-4">返回问答广场</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isAuthor =
    user?.name ===
      (typeof question.author === "string"
        ? question.author
        : question.author?.name) || user?.role === "superadmin";

  const authorName =
    typeof question.author === "string"
      ? question.author
      : question.author?.name || "匿名用户";
  const authorAvatar =
    typeof question.author === "string" ? undefined : question.author?.avatar;
  const authorLevel =
    typeof question.author === "string" ? 1 : question.author?.level || 1;

  const handleAcceptAnswer = (answerId: number) => {
    setAnswers(
      answers.map((a) => ({
        ...a,
        isAccepted: a.id === answerId,
      })),
    );
  };

  return (
    <div className="min-h-screen bg-muted/20 pt-16">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/qa">
          <Button variant="ghost" className="mb-6 gap-2 bg-transparent">
            <ArrowLeft className="h-4 w-4" />
            返回问答广场
          </Button>
        </Link>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Main Content */}
          <div className="space-y-6">
            {/* Question Card */}
            <Card className="border-2">
              <CardHeader className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-muted/50">
                      {question.subject}
                    </Badge>
                    {question.solved && (
                      <Badge className="bg-green-500/10 text-green-600">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        已解决
                      </Badge>
                    )}
                    {question.reward > 0 && (
                      <Badge className="bg-amber-500/10 text-amber-600">
                        <Award className="mr-1 h-3 w-3" />
                        {question.reward} 积分
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setLiked(!liked)}
                      className={liked ? "text-red-500" : ""}
                    >
                      <Heart
                        className={`h-4 w-4 ${liked ? "fill-current" : ""}`}
                      />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <h1 className="text-2xl font-bold leading-relaxed lg:text-3xl">
                  {question.title}
                </h1>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={authorAvatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {authorName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-foreground">
                      {authorName}
                    </span>
                  </div>
                  <span>{question.createdAt}</span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {question.views}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    {question.answers}
                  </span>
                </div>
              </CardHeader>

              <Separator />

              <CardContent className="pt-6">
                <div className="prose max-w-none">
                  <p className="text-base leading-relaxed text-foreground">
                    {question.content}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {question.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="font-normal"
                    >
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Answers Section */}
            <Card className="border-2">
              <CardHeader>
                <h2 className="text-xl font-bold">{answers.length} 个回答</h2>
              </CardHeader>

              <CardContent className="space-y-6">
                {answers.map((answer, index) => (
                  <div key={answer.id}>
                    {index > 0 && <Separator className="my-6" />}
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage
                              src={answer.avatar || "/placeholder.svg"}
                            />
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {answer.author.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">
                                {answer.author}
                              </span>
                              {answer.isAccepted && (
                                <Badge className="bg-green-500/10 text-green-600">
                                  <CheckCircle2 className="mr-1 h-3 w-3" />
                                  最佳答案
                                </Badge>
                              )}
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {answer.createdAt}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {isAuthor && !answer.isAccepted && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleAcceptAnswer(answer.id)}
                              className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                              <CheckCircle2 className="mr-1 h-4 w-4" />
                              采纳回答
                            </Button>
                          )}
                          <Button variant="ghost" size="sm" className="gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            {answer.likes}
                          </Button>
                        </div>
                      </div>

                      <p className="leading-relaxed text-muted-foreground">
                        {answer.content}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Answer Input */}
            <Card className="border-2">
              <CardHeader>
                <h2 className="text-xl font-bold">写下你的回答</h2>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                  placeholder="分享你的知识，帮助他人解决问题..."
                  className="min-h-32 resize-none"
                />
                <div className="mt-4 flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    {newAnswer.length} / 500
                  </span>
                  <Button className="gap-2">
                    <Send className="h-4 w-4" />
                    提交回答
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Author Info */}
            <Card className="border-2">
              <CardHeader>
                <h3 className="font-bold">提问者</h3>
              </CardHeader>
              <CardContent className="text-center">
                <Avatar className="mx-auto h-16 w-16">
                  <AvatarImage src={authorAvatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-primary/10 text-2xl text-primary">
                    {authorName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <h4 className="mt-3 font-medium">{authorName}</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  等级 {authorLevel} · 已提问 15 个问题
                </p>
                <Button
                  className="mt-4 w-full bg-transparent"
                  variant="outline"
                >
                  关注
                </Button>
              </CardContent>
            </Card>

            {/* Related Questions */}
            <Card className="border-2">
              <CardHeader>
                <h3 className="font-bold">相关问题</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {MOCK_QUESTIONS.filter(
                  (q) => q.id !== questionId && q.subject === question.subject,
                )
                  .slice(0, 3)
                  .map((q) => (
                    <Link key={q.id} href={`/qa/${q.id}`}>
                      <div className="rounded-lg border p-3 transition-all hover:border-primary/50 hover:bg-muted/50">
                        <p className="line-clamp-2 text-sm font-medium leading-relaxed">
                          {q.title}
                        </p>
                        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-3 w-3" />
                            {q.answers}
                          </span>
                          <span>{q.createdAt}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
