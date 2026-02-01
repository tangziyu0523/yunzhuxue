# Change: 构建 FastAPI 后端 API 服务

## Why
当前云助学前端使用 mock 数据驱动（`lib/user-context.tsx`、`lib/mock-data.ts`），需要构建真实的后端 API 服务来支撑业务功能。后端将使用 uv 管理依赖，FastAPI 作为 Web 框架，为前端提供标准化的 RESTful API。

## What Changes
- 完善现有 backend 目录结构（已有基础骨架）
- 添加用户认证 API（登录/注册/登出）
- 添加用户管理 API（CRUD、角色切换）
- 添加问答模块 API（问题列表、详情、创建）
- 添加资源模块 API（资源列表、详情）
- 添加志愿者匹配 API
- 配置 CORS 支持前端跨域请求
- 添加环境变量配置支持（dev/test/prod）

## Impact
- Affected specs: backend-api（新增）
- Affected code: `/backend` 目录
- **不修改**前端任何现有功能，后端 API 设计与前端 mock 数据结构保持一致

## Out of Scope
- 数据库集成（首期使用内存数据模拟，后续独立变更）
- 实时聊天/WebSocket（后续独立变更）
- 文件上传/下载（后续独立变更）
- 管理员后台 API（后续独立变更）
