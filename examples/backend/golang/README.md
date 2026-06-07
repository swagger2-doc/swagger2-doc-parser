# Go 示例项目

本目录包含 3 个 Go Web 框架的示例项目，遵循相同的 **Controller → Service → DAO → Model** 四层架构。

## 框架列表

| 目录 | 框架 | 特点 |
|------|------|------|
| `gin/` | Gin + GORM | 高性能、轻量级、中间件丰富 |
| `beego/` | Beego + GORM | 全栈框架、自带 ORM、自动路由 |
| `echo/` | Echo + GORM | 极简、高性能、中间件链 |

---

## 架构说明

所有项目统一采用四层架构，职责分明：

```
用户请求
    ↓
┌─────────────────┐
│  controllers/    │  ← 接收 HTTP 请求，解析参数，路由分发
│  (控制器层)       │     不包含业务逻辑
├─────────────────┤
│  services/       │  ← 业务逻辑编排，调用 DAO，封装返回格式
│  (业务逻辑层)     │     不直接操作数据库
├─────────────────┤
│  dao/            │  ← 数据访问，GORM 查询，只操作数据库
│  (数据访问层)     │     不包含业务逻辑
├─────────────────┤
│  models/         │  ← GORM 模型定义（数据表实体）
│  (数据模型层)     │     对应数据库表结构
└─────────────────┘
    ↓
  数据库 (MySQL)
```

## 目录结构

```
项目根目录/
├── main.go                      # 应用入口，启动服务器
├── config/                      # 配置文件（可选）
├── models/                      # 数据模型层：GORM Model
│   ├── sys_user.go              #   sys_user 表
│   ├── sys_role.go              #   sys_role 表
│   ├── sys_dept.go              #   sys_dept 表
│   ├── sys_menu.go              #   sys_menu 表
│   └── sys_post.go              #   sys_post 表
├── controllers/                 # 控制器层：接收请求、调用 service、返回响应
│   ├── user_controller.go       #   用户模块接口
│   ├── role_controller.go       #   角色模块接口
│   ├── dept_controller.go       #   部门模块接口
│   ├── menu_controller.go       #   菜单模块接口
│   └── post_controller.go       #   岗位模块接口
├── services/                    # 业务逻辑层：编排逻辑，统一返回格式
│   ├── user_service.go
│   ├── role_service.go
│   ├── dept_service.go
│   ├── menu_service.go
│   └── post_service.go
├── dao/                         # 数据访问层：GORM 操作
│   ├── user_dao.go
│   ├── role_dao.go
│   ├── dept_dao.go
│   ├── menu_dao.go
│   └── post_dao.go
├── schemas/                     # ⭐ 请求/响应参数定义
│   ├── request/                 #   请求参数验证
│   │   ├── user_req.go
│   │   ├── role_req.go
│   │   ├── dept_req.go
│   │   ├── menu_req.go
│   │   └── post_req.go
│   └── response/                #   统一响应格式
│       └── response.go
├── .env                         # 环境变量
└── go.mod                       # 依赖声明
```

### 5 个业务模块

每个项目都包含 5 个标准管理模块，对应 MySQL 的 5 张表：

| 模块 | 表名 | 说明 |
|------|------|------|
| User | `sys_user` | 系统用户 |
| Role | `sys_role` | 角色 |
| Dept | `sys_dept` | 部门 |
| Menu | `sys_menu` | 菜单 |
| Post | `sys_post` | 岗位 |

---

## 命名约定说明

### `schemas/` 而非 `http/`

协议上标准目录名应为 `http/`，但在 **Go** 项目中必须命名为 `schemas/`。

**原因**：为了所有后端项目（Python/Node.js/Go/Java）统一目录结构，统一使用 `schemas/` 作为参数验证目录名。

### ORM 框架选择

使用 **GORM** 作为 ORM 框架，原因：
- Go 生态最流行的 ORM，支持 MySQL、PostgreSQL、SQLite 等
- 完善的 Migration、Hook、预加载机制
- 与 Node.js 的 Sequelize、Python 的 SQLAlchemy 在概念上对应

---

## API 端点要求

所有项目都必须提供以下端点：

| 路径 | 说明 | 生成方式 |
|------|------|---------|
| `/swagger-ui` | Swagger UI 交互式文档 | Express：swagger-ui-express；Koa：koa2-swagger-ui |
| `/redoc` | ReDoc 文档 | swagger-jsdoc 配置 |
| `/api/v1/api-docs.json` | OpenAPI JSON 规范文件 | 手动实现 |
| `/api/v1/*` | 业务 API 接口 | 各项目路由注册 |

### API 统一返回格式

```json
{
  "code": 0,
  "msg": "ok",
  "data": {}
}
```

---

## 快速开始

```bash
# 选择一个项目
cd examples/backend/golang/gin

# 确保 MySQL 中有 swagger2_doc 数据库，并已建好相关表
# 参见 docs/assets/schema.sql

# 启动项目
go run main.go