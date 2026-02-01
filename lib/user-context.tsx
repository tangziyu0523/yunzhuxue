"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

// 用户角色类型
export type UserRole =
  | "guest"
  | "student"
  | "teacher"
  | "school"
  | "association"
  | "superadmin";

// 认证状态
export type VerificationStatus = "none" | "pending" | "verified" | "rejected";

// 用户信息接口
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar: string;
  role: UserRole;
  school?: string;
  grade?: string;
  bio?: string;
  tags?: string[];
  points: number;
  level: number;
  verification: {
    student: VerificationStatus;
    teacher: VerificationStatus;
  };
  stats: {
    helpCount: number;
    answerCount: number;
    postCount: number;
    rating: number;
  };
  createdAt: string;
}

// 虚拟用户数据
export const MOCK_USERS: Record<string, User> = {
  guest: {
    id: "guest",
    name: "游客",
    email: "",
    avatar: "/illustrations/avatar-guest.jpg",
    role: "guest",
    points: 0,
    level: 0,
    verification: { student: "none", teacher: "none" },
    stats: { helpCount: 0, answerCount: 0, postCount: 0, rating: 0 },
    createdAt: new Date().toISOString(),
  },
  student1: {
    id: "student1",
    name: "李明",
    email: "liming@example.com",
    avatar: "/illustrations/avatar-student1.jpg",
    role: "student",
    school: "云南省昭通市第一中学",
    grade: "高二",
    bio: "热爱学习，希望能考上好大学",
    tags: ["数学", "物理", "化学"],
    points: 1280,
    level: 3,
    verification: { student: "verified", teacher: "none" },
    stats: { helpCount: 15, answerCount: 3, postCount: 8, rating: 4.8 },
    createdAt: "2024-03-15T08:00:00Z",
  },
  student2: {
    id: "student2",
    name: "王小红",
    email: "xiaohong@example.com",
    avatar: "/illustrations/avatar-student2.jpg",
    role: "student",
    school: "贵州省毕节市民族中学",
    grade: "初三",
    bio: "喜欢英语和语文，梦想成为作家",
    tags: ["英语", "语文", "历史"],
    points: 860,
    level: 2,
    verification: { student: "verified", teacher: "none" },
    stats: { helpCount: 8, answerCount: 5, postCount: 12, rating: 4.6 },
    createdAt: "2024-05-20T10:30:00Z",
  },
  teacher1: {
    id: "teacher1",
    name: "陈老师",
    email: "chenlaoshi@pku.edu.cn",
    avatar: "/illustrations/avatar-teacher1.jpg",
    role: "teacher",
    school: "北京大学",
    bio: "北京大学数学系研究生，热心公益教育",
    tags: ["数学", "物理", "竞赛辅导"],
    points: 5680,
    level: 8,
    verification: { student: "verified", teacher: "verified" },
    stats: { helpCount: 0, answerCount: 128, postCount: 45, rating: 4.9 },
    createdAt: "2023-09-01T14:00:00Z",
  },
  teacher2: {
    id: "teacher2",
    name: "张雪",
    email: "zhangxue@tsinghua.edu.cn",
    avatar: "/illustrations/avatar-teacher2.jpg",
    role: "teacher",
    school: "清华大学",
    bio: "清华大学外语系大四学生，擅长英语口语和写作",
    tags: ["英语", "口语", "写作"],
    points: 4320,
    level: 7,
    verification: { student: "verified", teacher: "verified" },
    stats: { helpCount: 0, answerCount: 96, postCount: 32, rating: 4.95 },
    createdAt: "2023-10-15T09:00:00Z",
  },
  teacher3: {
    id: "teacher3",
    name: "刘伟",
    email: "liuwei@fudan.edu.cn",
    avatar: "/illustrations/avatar-teacher3.jpg",
    role: "teacher",
    school: "复旦大学",
    bio: "复旦大学计算机系博士，喜欢用简单的方式讲解复杂概念",
    tags: ["编程", "数学", "信息技术"],
    points: 3890,
    level: 6,
    verification: { student: "verified", teacher: "verified" },
    stats: { helpCount: 0, answerCount: 75, postCount: 28, rating: 4.85 },
    createdAt: "2024-01-10T16:00:00Z",
  },
  superadmin: {
    id: "superadmin",
    name: "超级管理员",
    email: "admin@yunzhuxue.com",
    avatar: "/avatars/avatar-09.jpg",
    role: "superadmin",
    school: "云助学平台",
    bio: "云助学平台超级管理员，负责整体运营和管理",
    tags: ["平台管理", "数据分析", "运营"],
    points: 99999,
    level: 99,
    verification: { student: "verified", teacher: "verified" },
    stats: { helpCount: 0, answerCount: 0, postCount: 0, rating: 5.0 },
    createdAt: "2023-01-01T00:00:00Z",
  },
  school1: {
    id: "school1",
    name: "北京大学管理员",
    email: "admin@pku.edu.cn",
    avatar: "/avatars/avatar-07.jpg",
    role: "school",
    school: "北京大学",
    bio: "北京大学云助学项目负责人",
    tags: ["高校管理", "志愿者组织"],
    points: 8888,
    level: 10,
    verification: { student: "verified", teacher: "verified" },
    stats: { helpCount: 0, answerCount: 0, postCount: 0, rating: 5.0 },
    createdAt: "2023-06-01T00:00:00Z",
  },
  association1: {
    id: "association1",
    name: "志愿者协会管理员",
    email: "admin@volunteer.org",
    avatar: "/avatars/avatar-08.jpg",
    role: "association",
    school: "中国青年志愿者协会",
    bio: "负责志愿者招募、培训和考核",
    tags: ["志愿者管理", "活动组织"],
    points: 7777,
    level: 9,
    verification: { student: "verified", teacher: "verified" },
    stats: { helpCount: 0, answerCount: 0, postCount: 0, rating: 5.0 },
    createdAt: "2023-07-01T00:00:00Z",
  },
};

// 上下文接口
interface UserContextType {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (userId: string, password: string) => Promise<boolean>;
  logout: () => void;
  switchUser: (userId: string) => void;
  updateUser: (updates: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Provider 组件
export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(
    async (userId: string, password: string): Promise<boolean> => {
      setIsLoading(true);

      // 模拟登录延迟
      await new Promise((resolve) => setTimeout(resolve, 800));

      // 简单的虚拟登录验证
      const mockUser = MOCK_USERS[userId];
      if (mockUser && password === "123456") {
        setUser(mockUser);
        setIsLoading(false);
        return true;
      }

      setIsLoading(false);
      return false;
    },
    [],
  );

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const switchUser = useCallback((userId: string) => {
    const mockUser = MOCK_USERS[userId];
    if (mockUser) {
      setUser(mockUser);
    }
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        isLoggedIn: user !== null && user.role !== "guest",
        isLoading,
        login,
        logout,
        switchUser,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

// Hook
export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}

// 权限检查函数
export function canAccessTeacherFeatures(user: User | null): boolean {
  return user?.role === "teacher" && user.verification.teacher === "verified";
}

export function canAccessStudentFeatures(user: User | null): boolean {
  return user !== null && user.role !== "guest";
}

export function needsVerification(
  user: User | null,
  type: "student" | "teacher",
): boolean {
  if (!user) return true;
  return user.verification[type] !== "verified";
}
