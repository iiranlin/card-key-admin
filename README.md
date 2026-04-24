# 卡密授权管理系统 (Card Key Admin)

基于 **Next.js 16** + **Prisma** + **MySQL** + **shadcn/ui** 构建的卡密授权后台管理系统。

支持登录认证、卡密生成与管理、设备绑定校验，以及接口文档说明页面。

---

## 功能特性

- 🔐 管理员登录 / 退出（JWT 认证 + HttpOnly Cookie）
- 🔑 卡密生成 — 支持永久卡密和限时卡密
- 📋 卡密列表 — 查看、筛选、删除卡密
- 📱 设备绑定 — 首次激活自动绑定设备 ID
- ⏱️ 到期自动失效 — 限时卡密到期后自动标记过期
- 🔒 密码管理 — 支持修改管理员密码
- 📖 接口说明 — 内置 API 文档页面

---

## 技术栈

| 分类 | 技术 |
|------|------|
| 前端框架 | Next.js 16 (App Router) |
| UI 组件 | shadcn/ui + Tailwind CSS 4 |
| 后端 ORM | Prisma |
| 数据库 | MySQL |
| 认证方式 | JWT (jose) + bcryptjs |
| 包管理器 | pnpm |

---

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

> 如果没有安装 pnpm，请先运行 `npm install -g pnpm`

### 2. 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env` 文件，填入你的实际配置：

```env
# 数据库连接（必须修改）
DATABASE_URL="mysql://用户名:密码@数据库地址:3306/数据库名"

# JWT 密钥（请替换为一段足够长的随机字符串）
JWT_SECRET="替换为你自己的随机密钥"

# 管理员初始账号（首次启动时自动创建）
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="设置你的管理员密码"
ADMIN_DISPLAY_NAME="系统管理员"
```

### 3. 生成 Prisma Client 并初始化数据库

```bash
pnpm db:generate
pnpm db:init
```

### 4. 启动开发服务器

```bash
pnpm dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

---

## Docker 部署

```bash
# 1. 配置环境变量
cp .env.example .env
# 编辑 .env 填入实际的数据库连接信息和密码

# 2. 构建并启动容器
docker compose up -d --build
```

默认端口映射为 `18026 → 3000`，可在 `docker-compose.yml` 中修改。

---

## 核心 API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| `POST` | `/api/auth/login` | 管理员登录 |
| `POST` | `/api/auth/logout` | 退出登录 |
| `POST` | `/api/keys` | 创建卡密 |
| `DELETE` | `/api/keys/:id` | 删除卡密 |
| `GET` | `/api/getKey?key=XXXX&device=设备ID` | 校验卡密（供客户端调用） |

---

## 项目结构

```
card-key-admin/
├── prisma/
│   ├── schema.prisma     # 数据库模型定义
│   └── init.sql           # 数据库初始化 SQL
├── src/
│   ├── app/               # Next.js App Router 页面
│   ├── components/        # UI 组件
│   └── lib/               # 工具函数、Prisma 客户端
├── .env.example           # 环境变量模板（⚠️ 填入你的配置后重命名为 .env）
├── Dockerfile             # Docker 构建文件
├── docker-compose.yml     # Docker Compose 配置
└── package.json           # 项目依赖和脚本
```

---

## 常用命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 构建生产版本 |
| `pnpm start` | 启动生产服务器 |
| `pnpm db:generate` | 生成 Prisma Client |
| `pnpm db:push` | 将 Schema 推送到数据库 |
| `pnpm db:init` | 执行数据库初始化 SQL |

---

## ⚠️ 安全注意事项

- **绝对不要**将 `.env` 文件提交到 Git 仓库！其中包含数据库密码和 JWT 密钥
- 仅 `.env.example` 作为模板提交，其中不包含任何真实密码
- 首次部署后请及时修改默认管理员密码
