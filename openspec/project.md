# Project Context

## Purpose
云助学（公益教育社交平台）前端项目，面向学生与志愿者/教师的在线辅导与资源分享，包含登录注册、求助匹配、知识资源、个人中心，以及学校/协会/管理员端管理视图。

## Tech Stack
- Next.js 16（App Router）
- React 19 + TypeScript 5（严格模式）
- Tailwind CSS 4（@import + @theme inline）+ tw-animate-css
- Radix UI / shadcn/ui 组件体系
- Framer Motion 动效
- Lucide 图标库
- React Hook Form + Zod（表单与校验）
- Next Themes（主题切换）
- Vercel Analytics
- 另含最小化 Python FastAPI 后端骨架（/backend）

## Project Conventions

### Code Style
- 函数组件 + Hooks 为主，页面多为 client components（"use client"）
- 路由与页面：/app 目录；复用组件：/components；基础 UI：/components/ui
- 使用 Tailwind 工具类进行样式，基于 shadcn/ui 组件封装
- 使用路径别名 @/*（见 tsconfig.json 与 components.json）
- 常见辅助：cn 工具函数位于 /lib/utils（用于类名合并）

### Architecture Patterns
- Next.js App Router 分层：app 作为页面与路由入口，components 提供复用 UI
- 领域状态通过 React Context（/lib/user-context）管理，当前以 mock 数据驱动
- 页面内多用静态数组/本地常量构建视图与演示数据

### Testing Strategy
- 未发现测试框架或测试脚本（package.json 无 test）
- 仅配置了 ESLint（eslint-config-next/core-web-vitals）

### Git Workflow
- 仓库内未定义 Git 分支或提交规范

## Domain Context
- 角色体系：guest、student、teacher、school、association、superadmin
- 认证状态：student/teacher 的 none | pending | verified | rejected
- 业务模块：求助匹配、知识资源、聊天、积分/成长、学校/协会/管理员看板
- 当前登录与用户数据为 mock（/lib/user-context），仅用于前端演示

## Important Constraints
- Next 配置中 typescript.ignoreBuildErrors=true，构建阶段不阻塞类型错误
- Next Images unoptimized=true（资源不走优化管线）
- Tailwind 采用 v4 的 @import / @theme inline 方式，无独立 tailwind.config

## External Dependencies
- Google Fonts（ZCOOL XiaoWei、Noto Sans SC）
- Vercel Analytics
