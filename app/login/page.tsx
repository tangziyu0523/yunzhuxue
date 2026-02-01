"use client";

import React from "react";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUser, MOCK_USERS } from "@/lib/user-context";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    userId: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const success = await login(formData.userId, formData.password);
    if (success) {
      router.push("/home");
    } else {
      setError("用户名或密码错误，请使用演示账号登录");
    }
  };

  // 快速登录（演示用）
  const quickLogin = async (userId: string) => {
    setFormData({ userId, password: "123456" });
    const success = await login(userId, "123456");
    if (success) {
      router.push("/home");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-secondary/10">
      <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-12">
        <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-2">
          {/* Left - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden flex-col justify-center lg:flex"
          >
            <Link href="/" className="mb-8 flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                <Image
                  src="/logo.png"
                  alt="云助学"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-2xl font-bold text-primary">云助学</span>
            </Link>

            <h1 className="mb-4 text-4xl font-bold text-foreground">
              欢迎回来
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              登录你的账号，继续云助学之旅
            </p>

            <div className="relative aspect-square max-w-md overflow-hidden rounded-3xl">
              <Image
                src="/illustrations/login.jpg"
                alt="登录"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center justify-center"
          >
            <Card className="w-full max-w-md border-2 shadow-xl">
              <CardHeader className="space-y-1">
                <div className="mb-4 flex items-center gap-2 lg:hidden">
                  <Link href="/" className="flex items-center gap-2">
                    <div className="relative h-8 w-8 overflow-hidden rounded-lg">
                      <Image
                        src="/logo.png"
                        alt="云助学"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-lg font-bold text-primary">
                      云助学
                    </span>
                  </Link>
                </div>
                <CardTitle className="text-2xl">登录账号</CardTitle>
                <CardDescription>
                  输入你的账号信息，或选择快速登录
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="userId">用户名</Label>
                    <Input
                      id="userId"
                      placeholder="请输入用户名"
                      value={formData.userId}
                      onChange={(e) =>
                        setFormData({ ...formData, userId: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">密码</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="请输入密码"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Eye className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {error && <p className="text-sm text-destructive">{error}</p>}

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        登录中...
                      </>
                    ) : (
                      "登录"
                    )}
                  </Button>
                </form>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                      或快速登录演示账号
                    </span>
                  </div>
                </div>

                {/* Quick Login Options */}
                <div className="space-y-3">
                  <p className="text-center text-xs text-muted-foreground">
                    密码均为: 123456
                  </p>
                  <div className="grid gap-2">
                    {/* 学生账号 */}
                    <Button
                      type="button"
                      variant="outline"
                      className="h-auto justify-start gap-3 bg-transparent p-3"
                      onClick={() => quickLogin("student1")}
                      disabled={isLoading}
                    >
                      <div className="relative h-10 w-10 overflow-hidden rounded-full">
                        <Image
                          src={MOCK_USERS.student1.avatar || "/placeholder.svg"}
                          alt={MOCK_USERS.student1.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <div className="font-medium">
                          {MOCK_USERS.student1.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          学生 · {MOCK_USERS.student1.school} · 已认证
                        </div>
                      </div>
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      className="h-auto justify-start gap-3 bg-transparent p-3"
                      onClick={() => quickLogin("student2")}
                      disabled={isLoading}
                    >
                      <div className="relative h-10 w-10 overflow-hidden rounded-full">
                        <Image
                          src={MOCK_USERS.student2.avatar || "/placeholder.svg"}
                          alt={MOCK_USERS.student2.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <div className="font-medium">
                          {MOCK_USERS.student2.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          学生 · {MOCK_USERS.student2.school} · 已认证
                        </div>
                      </div>
                    </Button>

                    {/* 讲师账号 */}
                    <Button
                      type="button"
                      variant="outline"
                      className="h-auto justify-start gap-3 border-primary/30 bg-transparent p-3"
                      onClick={() => quickLogin("teacher1")}
                      disabled={isLoading}
                    >
                      <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-primary/30">
                        <Image
                          src={MOCK_USERS.teacher1.avatar || "/placeholder.svg"}
                          alt={MOCK_USERS.teacher1.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <div className="font-medium">
                          {MOCK_USERS.teacher1.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          讲师 · {MOCK_USERS.teacher1.school} · 已认证
                        </div>
                      </div>
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      className="h-auto justify-start gap-3 border-primary/30 bg-transparent p-3"
                      onClick={() => quickLogin("teacher2")}
                      disabled={isLoading}
                    >
                      <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-primary/30">
                        <Image
                          src={MOCK_USERS.teacher2.avatar || "/placeholder.svg"}
                          alt={MOCK_USERS.teacher2.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <div className="font-medium">
                          {MOCK_USERS.teacher2.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          讲师 · {MOCK_USERS.teacher2.school} · 已认证
                        </div>
                      </div>
                    </Button>

                    {/* 管理员账号 */}
                    <div className="my-3 border-t border-dashed" />
                    <p className="text-center text-xs font-medium text-muted-foreground">
                      管理员账号
                    </p>

                    <Button
                      type="button"
                      variant="outline"
                      className="h-auto justify-start gap-3 border-amber-500/30 bg-amber-50/50 p-3"
                      onClick={() => quickLogin("superadmin")}
                      disabled={isLoading}
                    >
                      <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-amber-500/50">
                        <Image
                          src={
                            MOCK_USERS.superadmin.avatar || "/placeholder.svg"
                          }
                          alt={MOCK_USERS.superadmin.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-amber-900">
                          {MOCK_USERS.superadmin.name}
                        </div>
                        <div className="text-xs text-amber-700">
                          平台超级管理员
                        </div>
                      </div>
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      className="h-auto justify-start gap-3 border-secondary/50 bg-secondary/10 p-3"
                      onClick={() => quickLogin("school1")}
                      disabled={isLoading}
                    >
                      <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-secondary/50">
                        <Image
                          src={MOCK_USERS.school1.avatar || "/placeholder.svg"}
                          alt={MOCK_USERS.school1.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <div className="font-medium">
                          {MOCK_USERS.school1.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          学校管理员 · {MOCK_USERS.school1.school}
                        </div>
                      </div>
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      className="h-auto justify-start gap-3 border-secondary/50 bg-secondary/10 p-3"
                      onClick={() => quickLogin("association1")}
                      disabled={isLoading}
                    >
                      <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-secondary/50">
                        <Image
                          src={
                            MOCK_USERS.association1.avatar || "/placeholder.svg"
                          }
                          alt={MOCK_USERS.association1.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <div className="font-medium">
                          {MOCK_USERS.association1.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          志愿者协会管理员
                        </div>
                      </div>
                    </Button>
                  </div>
                </div>

                <div className="mt-6 text-center text-sm">
                  <span className="text-muted-foreground">还没有账号？</span>
                  <Link
                    href="/register"
                    className="ml-1 font-medium text-primary hover:underline"
                  >
                    立即注册
                  </Link>
                </div>

                <div className="mt-4 text-center">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    返回首页
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
