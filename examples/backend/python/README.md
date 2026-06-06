# Python 示例项目

本目录包含 4 个 Python Web 框架的示例项目，遵循相同的 **Controller → Service → DAO → Model** 四层架构。

## 框架列表

| 目录 | 框架 | 特点 |
|------|------|------|
| `fastapi/` | FastAPI + SQLAlchemy | 异步、Pydantic 校验、自动生成 Swagger/ReDoc |
| `flask/` | Flask + flasgger | 轻量同步、PyMySQL |
| `django/` | Django REST + drf-spectacular | 全栈框架、ORM、自动文档 |
| `tornado/` | Tornado + PyMySQL | 异步非阻塞、手动定义 OpenAPI spec |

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
│  dao/            │  ← 数据访问，SQL/ORM 查询，只操作数据库
│  (数据访问层)     │     不包含业务逻辑
├─────────────────┤
│  models/         │  ← 数据表实体定义（dataclass / ORM Model）
│  (数据模型层)     │     对应数据库表结构
└─────────────────┘
    ↓
  数据库 (MySQL)
```

## 目录结构

```
项目根目录/
├── app.py                       # 应用入口，启动服务器
├── controllers/                 # 控制器层：接收请求、调用 service、返回响应
│   ├── user_controller.py       #   用户模块接口
│   ├── role_controller.py       #   角色模块接口
│   ├── dept_controller.py       #   部门模块接口
│   ├── menu_controller.py       #   菜单模块接口
│   └── post_controller.py       #   岗位模块接口
├── services/                    # 业务逻辑层：编排逻辑，统一返回格式
│   ├── user_service.py
│   ├── role_service.py
│   ├── dept_service.py
│   ├── menu_service.py
│   └── post_service.py
├── dao/                         # 数据访问层：SQL 查询 / ORM 操作
│   ├── user_dao.py
│   ├── role_dao.py
│   ├── dept_dao.py
│   ├── menu_dao.py
│   └── post_dao.py
├── models/                      # 数据模型层：定义表结构
│   ├── user.py                  #   sys_user 表
│   ├── role.py                  #   sys_role 表
│   ├── dept.py                  #   sys_dept 表
│   ├── menu.py                  #   sys_menu 表
│   └── post.py                  #   sys_post 表
├── schemas/                     # ⭐ 请求/响应参数定义
│   ├── request/                 #   请求参数模型
│   │   ├── user_req.py
│   │   ├── role_req.py
│   │   ├── dept_req.py
│   │   ├── menu_req.py
│   │   └── post_req.py
│   └── response/                #   响应参数模型
│       ├── user_resp.py
│       ├── role_resp.py
│       ├── dept_resp.py
│       ├── menu_resp.py
│       └── post_resp.py
├── utils/
│   └── db.py                    # 数据库连接配置
└── requirements.txt             # 依赖声明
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

协议上标准目录名应为 `http/`，但在 **Python** 项目中必须命名为 `schemas/`。

**原因**：`http` 是 Python 标准库的模块名。Python 的导入机制会优先匹配本地包路径。
像 FastAPI / Flask / Django 这些框架内部都有 `from http import cookies` 这样的代码，
如果本地存在 `http/` 目录，框架就会导入到本地包而不是标准库，
从而引发 `ImportError: cannot import name 'cookies'` 或递归导入错误。

这是 Python 导入机制的固有限制，无法通过代码绕开。

### `__init__.py` 的作用

Python 要求每个包目录必须包含 `__init__.py` 文件（可以是空文件），
否则 Python 不认为它是一个包，无法 `import`。

---

## API 端点要求

所有项目都必须提供以下端点：

| 路径 | 说明 | 生成方式 |
|------|------|---------|
| `/swagger-ui` | Swagger UI 交互式文档 | FastAPI 内置、其他项目手动实现 |
| `/redoc` | ReDoc 文档 | FastAPI 内置、其他项目手动实现 |
| `/api/v1/api-docs.json` | OpenAPI JSON 规范文件 | FastAPI 内置、其他项目手动实现 |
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
cd examples/backend/python/fastapi

# 安装依赖
pip3 install -r requirements.txt

# 确保 MySQL 中有 swagger2_doc 数据库，并已建好相关表
# 修改 .env 中的数据库连接配置

# 启动项目
python3 app.py

# 访问
# Swagger UI:   http://localhost:8080/swagger-ui
# API 文档:     http://localhost:8080/api/v1/api-docs.json
# ReDoc:        http://localhost:8080/redoc