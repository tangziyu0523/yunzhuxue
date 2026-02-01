"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  School,
  MessageCircle,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  FileText,
  Settings,
  BarChart3,
  UserCheck,
  Shield,
  Tag,
} from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useUser } from "@/lib/user-context";
import ActivityReviewTab from "@/components/admin/activity-review-tab";
import AdminManagementTab from "@/components/admin/admin-management-tab";

const STATS = {
  totalUsers: 12543,
  students: 8934,
  volunteers: 3456,
  schools: 153,
  todayMatches: 234,
  todayQuestions: 156,
  activeChats: 89,
  pendingVerifications: 45,
};

const RECENT_ACTIVITIES = [
  {
    id: 1,
    type: "match",
    user: "小明",
    action: "发起了求助请求",
    time: "5分钟前",
  },
  {
    id: 2,
    type: "verify",
    user: "李老师",
    action: "提交了讲师认证",
    time: "10分钟前",
  },
  {
    id: 3,
    type: "school",
    user: "北京大学",
    action: "新增了3名志愿者",
    time: "15分钟前",
  },
  {
    id: 4,
    type: "report",
    user: "系统",
    action: "检测到异常行为",
    time: "20分钟前",
    warning: true,
  },
];

const PENDING_VERIFICATIONS = [
  {
    id: 1,
    name: "张三",
    type: "student",
    school: "昭通一中",
    submittedAt: "2024-01-20",
  },
  {
    id: 2,
    name: "李四",
    type: "teacher",
    university: "清华大学",
    submittedAt: "2024-01-20",
  },
  {
    id: 3,
    name: "王五",
    type: "student",
    school: "丽江二中",
    submittedAt: "2024-01-19",
  },
];

export default function AdminDashboard() {
  const router = useRouter();
  const { user, isLoggedIn } = useUser();
  const [activeTab, setActiveTab] = useState("overview");
  const [tags, setTags] = useState([
    "数学",
    "英语",
    "物理",
    "化学",
    "生物",
    "心理咨询",
    "职业规划",
    "考研",
    "留学",
  ]);
  const [newTag, setNewTag] = useState("");

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
    }
  };

  const handleDeleteTag = (tagToDelete: string) => {
    setTags(tags.filter(tag => tag !== tagToDelete))
  };

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }
    // Check if user is superadmin
    if (user?.role !== "superadmin") {
      router.push("/home");
    }
  }, [isLoggedIn, user, router]);

  if (!isLoggedIn || user?.role !== "superadmin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-muted/20 pt-16">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            超级管理员控制台
          </h1>
          <p className="mt-2 text-muted-foreground">云助学平台全局管理与监控</p>
        </div>

        {/* 核心数据概览 */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">总用户数</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {STATS.totalUsers.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+12%</span> 较上月
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  活跃志愿者
                </CardTitle>
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {STATS.volunteers.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+8%</span> 较上月
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">合作高校</CardTitle>
                <School className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{STATS.schools}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+5</span> 本月新增
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">今日匹配</CardTitle>
                <MessageCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{STATS.todayMatches}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+15%</span> 较昨日
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* 主要功能标签页 */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-7 lg:inline-grid lg:w-auto">
            <TabsTrigger value="overview">概览</TabsTrigger>
            <TabsTrigger value="users">用户管理</TabsTrigger>
            <TabsTrigger value="activities">活动审核</TabsTrigger>
            <TabsTrigger value="admins">管理员</TabsTrigger>
            <TabsTrigger value="schools">高校管理</TabsTrigger>
            <TabsTrigger value="verification">认证审核</TabsTrigger>
            <TabsTrigger value="tags">标签管理</TabsTrigger>
            <TabsTrigger value="reports">数据报表</TabsTrigger>
          </TabsList>

          {/* 概览标签页 */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* 实时活动 */}
              <Card>
                <CardHeader>
                  <CardTitle>实时活动</CardTitle>
                  <CardDescription>平台最新动态</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {RECENT_ACTIVITIES.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex items-start gap-3 border-b pb-3 last:border-0"
                      >
                        <div
                          className={`mt-1 h-2 w-2 rounded-full ${activity.warning ? "bg-destructive" : "bg-primary"}`}
                        />
                        <div className="flex-1">
                          <p className="text-sm">
                            <span className="font-medium">{activity.user}</span>{" "}
                            {activity.action}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 待处理事项 */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    待处理事项
                    <Badge variant="destructive">
                      {STATS.pendingVerifications}
                    </Badge>
                  </CardTitle>
                  <CardDescription>需要管理员审核的项目</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Link href="/admin?tab=verification">
                      <Button
                        variant="outline"
                        className="w-full justify-start gap-2 bg-transparent"
                      >
                        <UserCheck className="h-4 w-4" />
                        <span>身份认证审核</span>
                        <Badge variant="secondary" className="ml-auto">
                          {STATS.pendingVerifications}
                        </Badge>
                      </Button>
                    </Link>
                    <Link href="/admin/reports">
                      <Button
                        variant="outline"
                        className="w-full justify-start gap-2 bg-transparent"
                      >
                        <AlertCircle className="h-4 w-4" />
                        <span>用户举报处理</span>
                        <Badge variant="secondary" className="ml-auto">
                          12
                        </Badge>
                      </Button>
                    </Link>
                    <Link href="/admin/schools">
                      <Button
                        variant="outline"
                        className="w-full justify-start gap-2 bg-transparent"
                      >
                        <School className="h-4 w-4" />
                        <span>高校入驻申请</span>
                        <Badge variant="secondary" className="ml-auto">
                          3
                        </Badge>
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 平台健康度 */}
            <Card>
              <CardHeader>
                <CardTitle>平台健康度</CardTitle>
                <CardDescription>关键指标监控</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>用户活跃度</span>
                    <span className="font-medium">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>匹配成功率</span>
                    <span className="font-medium">87%</span>
                  </div>
                  <Progress value={87} className="h-2" />
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>用户满意度</span>
                    <span className="font-medium">94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>系统稳定性</span>
                    <span className="font-medium">99.8%</span>
                  </div>
                  <Progress value={99.8} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 用户管理标签页 */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>用户管理</CardTitle>
                <CardDescription>查看和管理所有平台用户</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  用户管理功能开发中...
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 活动审核标签页 */}
          <TabsContent value="activities" className="space-y-6">
            <ActivityReviewTab />
          </TabsContent>

          {/* 管理员管理标签页 */}
          <TabsContent value="admins" className="space-y-6">
            <AdminManagementTab />
          </TabsContent>

          {/* 高校管理标签页 */}
          <TabsContent value="schools" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>高校管理</CardTitle>
                <CardDescription>管理合作高校和志愿者协会</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  高校管理功能开发中...
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 认证审核标签页 */}
          <TabsContent value="verification" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>认证审核</CardTitle>
                <CardDescription>审核用户身份认证申请</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {PENDING_VERIFICATIONS.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-lg border p-4"
                    >
                      <div>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {item.type === "student"
                            ? `学生 - ${item.school}`
                            : `讲师 - ${item.university}`}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          提交时间：{item.submittedAt}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          查看材料
                        </Button>
                        <Button size="sm">通过</Button>
                        <Button size="sm" variant="destructive">
                          拒绝
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 标签管理标签页 */}
          <TabsContent value="tags" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>标签管理</CardTitle>
                <CardDescription>
                  管理系统中的可选标签（如学科、兴趣等）
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 mb-6">
                  <Input
                    placeholder="输入新标签名称..."
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    className="max-w-xs"
                    onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
                  />
                  <Button onClick={handleAddTag}>添加标签</Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="px-3 py-1 text-sm flex items-center gap-2"
                    >
                      {tag}
                      <button
                        onClick={() => handleDeleteTag(tag)}
                        className="ml-1 hover:text-destructive focus:outline-none"
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 数据报表标签页 */}
          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>数据报表</CardTitle>
                <CardDescription>平台运营数据分析</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  数据报表功能开发中...
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
