# Node.js 示例项目

本目录包含 2 个 Node.js Web 框架的示例项目，遵循相同的 **Controller → Service → DAO → Model** 四层架构。

## 框架列表

| 目录 | 框架 | 特点 |
|------|------|------|
| `express/` | Express + Sequelize | 成熟稳定、中间件丰富、社区生态强大 |
| `koa/` | Koa + Sequelize | 轻量优雅、Async/Await 原生、洋葱圈中间件 |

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
│  dao/            │  ← 数据访问，Sequelize ORM 查询，只操作数据库
│  (数据访问层)     │     不包含业务逻辑
├─────────────────┤
│  models/         │  ← Sequelize Model 定义（数据表实体）
│  (数据模型层)     │     对应数据库表结构
└─────────────────┘
    ↓
  数据库 (MySQL)
```

## 目录结构

```
项目根目录/
├── app.js                       # 应用入口，启动服务器
├── config/                      # 配置文件
│   └── database.js              #   Sequelize 数据库连接配置
├── models/                      # 数据模型层：Sequelize Model
│   ├── index.js                 #   模型加载器，关联关系
│   ├── sys_user.js              #   sys_user 表
│   ├── sys_role.js              #   sys_role 表
│   ├── sys_dept.js              #   sys_dept 表
│   ├── sys_menu.js              #   sys_menu 表
│   └── sys_post.js              #   sys_post 表
├── controllers/                 # 控制器层：接收请求、调用 service、返回响应
│   ├── user_controller.js       #   用户模块接口
│   ├── role_controller.js       #   角色模块接口
│   ├── dept_controller.js       #   部门模块接口
│   ├── menu_controller.js       #   菜单模块接口
│   └── post_controller.js       #   岗位模块接口
├── services/                    # 业务逻辑层：编排逻辑，统一返回格式
│   ├── user_service.js
│   ├── role_service.js
│   ├── dept_service.js
│   ├── menu_service.js
│   └── post_service.js
├── dao/                         # 数据访问层：ORM 操作
│   ├── user_dao.js
│   ├── role_dao.js
│   ├── dept_dao.js
│   ├── menu_dao.js
│   └── post_dao.js
├── schemas/                     # ⭐ 请求/响应参数定义
│   ├── request/                 #   请求参数验证
│   │   ├── user_req.js
│   │   ├── role_req.js
│   │   ├── dept_req.js
│   │   ├── menu_req.js
│   │   └── post_req.js
│   └── response/                #   统一响应格式
│       └── response.js
├── routers/                     # 路由定义
│   ├── index.js                 #   路由汇总
│   ├── user.routes.js
│   ├── role.routes.js
│   ├── dept.routes.js
│   ├── menu.routes.js
│   └── post.routes.js
├── .env                         # 环境变量
└── package.json                 # 依赖声明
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

协议上标准目录名应为 `http/`，但在 **Node.js** 项目中必须命名为 `schemas/`。

**原因**：`http` 是 Node.js 核心模块名，虽然 Node.js 的导入机制不会像 Python 那样混淆，
但为了与 Python 后端统一目录结构，仍然使用 `schemas/` 作为参数验证目录名。

### ORM 框架选择

使用 **Sequelize** 作为 ORM 框架，原因：
- Node.js 生态最成熟的 ORM，支持 PostgreSQL、MySQL、SQLite 等多种数据库
- 有完善的 Migration、Seed、Hook 机制
- 类型定义完整，支持 TypeScript
- 与 Python 端的 SQLAlchemy 在概念上高度对应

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
cd examples/backend/nodejs/express

# 安装依赖
npm install

# 确保 MySQL 中有 swagger2_doc 数据库，并已建好相关表
# 参见 docs/assets/schema.sql

# 修改 .env 中的数据库连接配置

# 启动项目
npm start

# 访问
# Swagger UI:   http://localhost:8080/swagger-ui
# API 文档:     http://localhost:8080/api/v1/api-docs.json
# ReDoc:        http://localhost:8080/redoc