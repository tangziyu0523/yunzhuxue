# FastAPI Backend Tasks

## 1. 项目配置
- [x] 1.1 更新 pyproject.toml，添加 pydantic、python-dotenv 依赖
- [x] 1.2 创建 .env.example 环境变量模板
- [x] 1.3 实现 core/config.py 配置模块（支持 dev/test/prod 环境）

## 2. 数据模型
- [x] 2.1 创建 models/user.py 用户模型（与前端 User 接口一致）
- [x] 2.2 创建 models/question.py 问答模型
- [x] 2.3 创建 models/resource.py 资源模型
- [x] 2.4 创建 models/volunteer.py 志愿者模型
- [x] 2.5 创建 models/university.py 高校模型

## 3. Mock 数据服务
- [x] 3.1 创建 services/mock_data.py，迁移前端 mock 数据到后端

## 4. API 路由实现
- [x] 4.1 创建 routers/auth.py 认证路由（login/logout）
- [x] 4.2 创建 routers/users.py 用户路由（me/profile）
- [x] 4.3 创建 routers/questions.py 问答路由（list/detail/create）
- [x] 4.4 创建 routers/resources.py 资源路由（list/detail）
- [x] 4.5 创建 routers/volunteers.py 志愿者路由（list/detail）
- [x] 4.6 创建 routers/universities.py 高校路由（list）

## 5. 应用配置
- [x] 5.1 更新 main.py，注册所有路由
- [x] 5.2 配置 CORS 中间件
- [x] 5.3 添加全局异常处理

## 6. 验证
- [x] 6.1 启动服务，验证 /docs 文档自动生成
- [x] 6.2 测试所有 API 端点响应正确
- [x] 6.3 验证 CORS 配置允许前端跨域请求