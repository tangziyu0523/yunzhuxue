"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3;

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    role: "student" as "student" | "volunteer_org" | "university_org",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    school: "",
    grade: "",
    bio: "",
    avatar: "/avatars/avatar-01.jpg",
  });

  const avatarOptions = [
    "/avatars/avatar-01.jpg",
    "/avatars/avatar-02.jpg",
    "/avatars/avatar-03.jpg",
    "/avatars/avatar-04.jpg",
    "/avatars/avatar-05.jpg",
    "/avatars/avatar-06.jpg",
    "/avatars/avatar-07.jpg",
    "/avatars/avatar-08.jpg",
    "/avatars/avatar-09.jpg",
    "/avatars/avatar-10.jpg",
    "/avatars/avatar-11.jpg",
    "/avatars/avatar-12.jpg",
  ];

  const handleNext = () => {
    if (step < 3) {
      setStep((step + 1) as Step);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((step - 1) as Step);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    // 模拟注册
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    router.push("/verify");
  };

  const steps = [
    { num: 1, title: "选择身份" },
    { num: 2, title: "填写信息" },
    { num: 3, title: "完善资料" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-secondary/10">
      <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-lg"
        >
          <Card className="border-2 shadow-xl">
            <CardHeader className="space-y-1">
              <div className="mb-4 flex items-center gap-2">
                <Link href="/" className="flex items-center gap-2">
                  <div className="relative h-8 w-8 overflow-hidden rounded-lg">
                    <Image
                      src="/logo.png"
                      alt="云助学"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="text-lg font-bold text-primary">云助学</span>
                </Link>
              </div>
              <CardTitle className="text-2xl">创建账号</CardTitle>
              <CardDescription>
                加入云助学，开启你的公益教育之旅
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Progress Steps */}
              <div className="mb-8 flex items-center justify-between">
                {steps.map((s, index) => (
                  <div key={s.num} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold transition-all",
                          step >= s.num
                            ? "border-primary bg-primary text-white"
                            : "border-border text-muted-foreground",
                        )}
                      >
                        {step > s.num ? <Check className="h-5 w-5" /> : s.num}
                      </div>
                      <span
                        className={cn(
                          "mt-2 text-xs",
                          step >= s.num
                            ? "text-primary font-medium"
                            : "text-muted-foreground",
                        )}
                      >
                        {s.title}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={cn(
                          "mx-4 h-0.5 w-16 transition-all",
                          step > s.num ? "bg-primary" : "bg-border",
                        )}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: Role Selection */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <Label className="text-base">选择你的身份</Label>
                    <RadioGroup
                      value={formData.role}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          role: value as
                            | "student"
                            | "volunteer_org"
                            | "university_org",
                        })
                      }
                      className="grid gap-4"
                    >
                      <Label
                        htmlFor="student"
                        className={cn(
                          "flex cursor-pointer items-start gap-4 rounded-xl border-2 p-4 transition-all hover:border-primary/50",
                          formData.role === "student" &&
                            "border-primary bg-primary/5",
                        )}
                      >
                        <RadioGroupItem
                          value="student"
                          id="student"
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="font-semibold">我是学生</div>
                          <div className="text-sm text-muted-foreground">
                            我来自资源匮乏地区，希望获得优质教育资源
                          </div>
                        </div>
                        <div className="relative h-16 w-16 overflow-hidden rounded-lg">
                          <Image
                            src="/illustrations/avatar-student1.jpg"
                            alt="学生"
                            fill
                            className="object-cover"
                          />
                        </div>
                      </Label>

                      <Label
                        htmlFor="volunteer_org"
                        className={cn(
                          "flex cursor-pointer items-start gap-4 rounded-xl border-2 p-4 transition-all hover:border-primary/50",
                          formData.role === "volunteer_org" &&
                            "border-primary bg-primary/5",
                        )}
                      >
                        <RadioGroupItem
                          value="volunteer_org"
                          id="volunteer_org"
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="font-semibold">学校志愿者协会</div>
                          <div className="text-sm text-muted-foreground">
                            我是学校志愿者协会负责人，组织大学生参与支教
                          </div>
                        </div>
                        <div className="relative h-16 w-16 overflow-hidden rounded-lg">
                          <Image
                            src="/illustrations/volunteer.jpg"
                            alt="志愿者协会"
                            fill
                            className="object-cover"
                          />
                        </div>
                      </Label>

                      <Label
                        htmlFor="university_org"
                        className={cn(
                          "flex cursor-pointer items-start gap-4 rounded-xl border-2 p-4 transition-all hover:border-primary/50",
                          formData.role === "university_org" &&
                            "border-primary bg-primary/5",
                        )}
                      >
                        <RadioGroupItem
                          value="university_org"
                          id="university_org"
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="font-semibold">高校学生会/团委</div>
                          <div className="text-sm text-muted-foreground">
                            我是高校学生会或团委代表，统筹校级公益活动
                          </div>
                        </div>
                        <div className="relative h-16 w-16 overflow-hidden rounded-lg">
                          <Image
                            src="/illustrations/university.jpg"
                            alt="高校组织"
                            fill
                            className="object-cover"
                          />
                        </div>
                      </Label>
                    </RadioGroup>
                  </div>

                  <Button onClick={handleNext} className="w-full gap-2">
                    下一步
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </motion.div>
              )}

              {/* Step 2: Basic Info */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name">姓名</Label>
                    <Input
                      id="name"
                      placeholder="请输入真实姓名"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">邮箱</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="请输入邮箱"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">密码</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="请设置密码（至少6位）"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">确认密码</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="请再次输入密码"
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          confirmPassword: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="outline"
                      onClick={handleBack}
                      className="flex-1 bg-transparent"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      上一步
                    </Button>
                    <Button onClick={handleNext} className="flex-1 gap-2">
                      下一步
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Additional Info */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label>选择头像</Label>
                    <div className="grid grid-cols-6 gap-3">
                      {avatarOptions.map((avatar) => (
                        <button
                          key={avatar}
                          type="button"
                          onClick={() => setFormData({ ...formData, avatar })}
                          className={cn(
                            "relative aspect-square overflow-hidden rounded-full border-2 transition-all hover:scale-110",
                            formData.avatar === avatar
                              ? "border-primary ring-2 ring-primary/30"
                              : "border-border hover:border-primary/50",
                          )}
                        >
                          <Image
                            src={avatar || "/placeholder.svg"}
                            alt="头像"
                            fill
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="school">
                      {formData.role === "student" ? "就读学校" : "所属高校"}
                    </Label>
                    <Input
                      id="school"
                      placeholder={
                        formData.role === "student"
                          ? "如：云南省昭通市第一中学"
                          : "如：北京大学"
                      }
                      value={formData.school}
                      onChange={(e) =>
                        setFormData({ ...formData, school: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="grade">
                      {formData.role === "student"
                        ? "年级"
                        : formData.role === "volunteer_org"
                          ? "协会名称"
                          : "组织名称"}
                    </Label>
                    <Input
                      id="grade"
                      placeholder={
                        formData.role === "student"
                          ? "如：高二"
                          : formData.role === "volunteer_org"
                            ? "如：北京大学爱心社"
                            : "如：北京大学校团委"
                      }
                      value={formData.grade}
                      onChange={(e) =>
                        setFormData({ ...formData, grade: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">
                      {formData.role === "student" ? "个人简介" : "组织简介"}
                    </Label>
                    <Textarea
                      id="bio"
                      placeholder={
                        formData.role === "student"
                          ? "介绍一下自己，让志愿者老师更了解你..."
                          : "介绍一下组织的情况和主要活动..."
                      }
                      value={formData.bio}
                      onChange={(e) =>
                        setFormData({ ...formData, bio: e.target.value })
                      }
                      rows={4}
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="outline"
                      onClick={handleBack}
                      className="flex-1 bg-transparent"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      上一步
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      className="flex-1"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          注册中...
                        </>
                      ) : (
                        "完成注册"
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}

              <div className="mt-6 text-center text-sm">
                <span className="text-muted-foreground">已有账号？</span>
                <Link
                  href="/login"
                  className="ml-1 font-medium text-primary hover:underline"
                >
                  立即登录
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
  );
}
