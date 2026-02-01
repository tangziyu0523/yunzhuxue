"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Wallet, TrendingUp, Gift } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUser } from "@/lib/user-context";
import { Badge } from "@/components/ui/badge";

export default function PointsPage() {
  const router = useRouter();
  const { user, isLoggedIn } = useUser();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn || !user) {
    return null;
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
          <h1 className="text-2xl font-bold">我的积分</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Balance Card */}
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-primary" />
                当前积分
              </CardTitle>
              <CardDescription>可用积分余额</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary">2,450</div>
              <div className="mt-4 flex gap-2">
                <Link href="/mall" className="w-full">
                  <Button className="w-full gap-2" variant="default">
                    <Gift className="h-4 w-4" />
                    兑换商城
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* History Card */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                积分记录
              </CardTitle>
              <CardDescription>最近的积分收支明细</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    title: "完成志愿辅导",
                    date: "2024-01-28",
                    amount: "+50",
                    type: "earn",
                  },
                  {
                    title: "每日签到",
                    date: "2024-01-28",
                    amount: "+10",
                    type: "earn",
                  },
                  {
                    title: "兑换学习资料",
                    date: "2024-01-25",
                    amount: "-200",
                    type: "spend",
                  },
                  {
                    title: "被评选为优质回答",
                    date: "2024-01-24",
                    amount: "+100",
                    type: "earn",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                  >
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.date}
                      </div>
                    </div>
                    <Badge
                      variant={item.type === "earn" ? "default" : "secondary"}
                    >
                      {item.amount}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
