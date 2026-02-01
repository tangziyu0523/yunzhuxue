"use client";

import React from "react";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Upload,
  FileCheck,
  Shield,
  Loader2,
  CheckCircle2,
} from "lucide-react";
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
import { cn } from "@/lib/utils";

type VerifyType = "student" | "teacher";
type VerifyStatus = "idle" | "uploading" | "submitted" | "success";

export default function VerifyPage() {
  const router = useRouter();
  const [verifyType, setVerifyType] = useState<VerifyType>("student");
  const [status, setStatus] = useState<VerifyStatus>("idle");
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setStatus("uploading");
      // 模拟上传
      setTimeout(() => {
        setUploadedFile(file.name);
        setStatus("idle");
      }, 1500);
    }
  };

  const handleSubmit = async () => {
    setStatus("submitted");
    // 模拟审核
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-white via-blue-50/30 to-secondary/10 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
          >
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </motion.div>
          <h1 className="mb-2 text-2xl font-bold">认证申请已提交</h1>
          <p className="mb-8 text-muted-foreground">
            我们将在1-3个工作日内完成审核，届时会通过邮件通知你
          </p>
          <div className="flex flex-col gap-3">
            <Button onClick={() => router.push("/home")} className="w-full">
              进入首页
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push("/login")}
              className="w-full bg-transparent"
            >
              返回登录
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-secondary/10">
      <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-12">
        <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-2">
          {/* Left - Info */}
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
              身份认证
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              完成认证后即可使用平台全部功能
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: Shield,
                  title: "安全保障",
                  desc: "实名认证保护每位用户的安全",
                },
                {
                  icon: FileCheck,
                  title: "快速审核",
                  desc: "1-3个工作日内完成审核",
                },
                {
                  icon: Upload,
                  title: "简单流程",
                  desc: "只需上传证件照片即可",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold">{item.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 relative aspect-video max-w-md overflow-hidden rounded-3xl">
              <Image
                src="/illustrations/verify.jpg"
                alt="认证"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right - Form */}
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
                <CardTitle className="text-2xl">身份认证</CardTitle>
                <CardDescription>选择认证类型并上传相关证件</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Verify Type Selection */}
                <div className="space-y-3">
                  <Label className="text-base">认证类型</Label>
                  <RadioGroup
                    value={verifyType}
                    onValueChange={(v) => setVerifyType(v as VerifyType)}
                    className="grid grid-cols-2 gap-3"
                  >
                    <Label
                      htmlFor="v-student"
                      className={cn(
                        "flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all hover:border-primary/50",
                        verifyType === "student" &&
                          "border-primary bg-primary/5",
                      )}
                    >
                      <RadioGroupItem
                        value="student"
                        id="v-student"
                        className="sr-only"
                      />
                      <div className="relative h-12 w-12 overflow-hidden rounded-full">
                        <Image
                          src="/illustrations/avatar-student1.jpg"
                          alt="学生"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="font-medium">学生认证</span>
                    </Label>
                    <Label
                      htmlFor="v-teacher"
                      className={cn(
                        "flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all hover:border-primary/50",
                        verifyType === "teacher" &&
                          "border-primary bg-primary/5",
                      )}
                    >
                      <RadioGroupItem
                        value="teacher"
                        id="v-teacher"
                        className="sr-only"
                      />
                      <div className="relative h-12 w-12 overflow-hidden rounded-full">
                        <Image
                          src="/illustrations/avatar-teacher1.jpg"
                          alt="讲师"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="font-medium">讲师认证</span>
                    </Label>
                  </RadioGroup>
                </div>

                {/* Required Documents */}
                <div className="rounded-xl bg-muted/50 p-4">
                  <h4 className="mb-2 font-medium">需要提交的材料</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {verifyType === "student" ? (
                      <>
                        <li>· 学生证照片（正面）</li>
                        <li>· 或在读证明照片</li>
                        <li>· 学校证明材料（可选）</li>
                      </>
                    ) : (
                      <>
                        <li>· 大学学生证照片（正面）</li>
                        <li>· 学信网在线验证报告</li>
                        <li>· 所在学校院系证明（可选）</li>
                      </>
                    )}
                  </ul>
                </div>

                {/* File Upload */}
                <div className="space-y-3">
                  <Label>
                    {verifyType === "student" ? "学生证照片" : "大学学生证照片"}
                  </Label>
                  <div className="relative">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <Label
                      htmlFor="file-upload"
                      className={cn(
                        "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-all hover:border-primary hover:bg-primary/5",
                        uploadedFile && "border-green-500 bg-green-50",
                      )}
                    >
                      {status === "uploading" ? (
                        <>
                          <Loader2 className="mb-2 h-8 w-8 animate-spin text-primary" />
                          <span className="text-sm text-muted-foreground">
                            上传中...
                          </span>
                        </>
                      ) : uploadedFile ? (
                        <>
                          <FileCheck className="mb-2 h-8 w-8 text-green-600" />
                          <span className="text-sm font-medium text-green-600">
                            {uploadedFile}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            点击重新上传
                          </span>
                        </>
                      ) : (
                        <>
                          <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            点击或拖拽上传
                          </span>
                          <span className="text-xs text-muted-foreground">
                            支持 JPG、PNG 格式
                          </span>
                        </>
                      )}
                    </Label>
                  </div>
                </div>

                {/* Real Name */}
                <div className="space-y-2">
                  <Label htmlFor="realName">真实姓名</Label>
                  <Input id="realName" placeholder="请输入证件上的姓名" />
                </div>

                {/* ID Number */}
                <div className="space-y-2">
                  <Label htmlFor="idNumber">
                    {verifyType === "student" ? "学籍号" : "学号"}
                  </Label>
                  <Input
                    id="idNumber"
                    placeholder={
                      verifyType === "student"
                        ? "请输入学籍号"
                        : "请输入大学学号"
                    }
                  />
                </div>

                <Button
                  onClick={handleSubmit}
                  className="w-full"
                  disabled={!uploadedFile || status === "submitted"}
                >
                  {status === "submitted" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      提交中...
                    </>
                  ) : (
                    "提交认证"
                  )}
                </Button>

                <div className="text-center">
                  <Link
                    href="/home"
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    暂时跳过，稍后认证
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
