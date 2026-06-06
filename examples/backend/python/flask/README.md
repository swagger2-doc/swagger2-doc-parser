# Python Flask API 示例

swagger2-doc 生成的 Python Flask 后端示例，采用 Controller/Service/Dao 三层架构，包含用户、角色、部门、菜单、岗位 5 个模块的 CRUD 接口。

## 使用

```bash
# 1. 安装依赖
pip3 install -r requirements.txt

# 2. 启动服务
python3 -m flask --app app run --host 0.0.0.0 --port 8080
```

服务默认运行在 `http://localhost:8080`。

## API 文档

| 地址 | 说明 |
|------|------|
| `http://localhost:8080/apidocs` | Swagger UI 交互式文档 |
| `http://localhost:8080/openapi.json` | OpenAPI 规范 JSON |

## 项目结构

```
examples/backend/python/flask/
├── app.py                         # 入口 — 注册 Blueprint + Flasgger Swagger 配置
├── controllers/                   # Controller 层（路由定义 + 请求处理）
│   ├── __init__.py
│   ├── user_controller.py         # 用户接口（6 个路由）
│   ├── role_controller.py         # 角色接口（6 个路由）
│   ├── dept_controller.py         # 部门接口（3 个路由）
│   ├── menu_controller.py         # 菜单接口（2 个路由）
│   └── post_controller.py         # 岗位接口（2 个路由）
├── services/                      # Service 层（业务逻辑 + 数据库查询）
│   ├── __init__.py
│   ├── user_service.py            # 用户业务 + 公共辅助函数（success/error/query_all/query_one/execute）
│   ├── role_service.py            # 角色业务
│   ├── dept_service.py            # 部门业务
│   ├── menu_service.py            # 菜单业务
│   └── post_service.py            # 岗位业务
├── dao/                           # Dao 层（数据库连接）
│   ├── __init__.py
│   └── db.py                      # PyMySQL 连接配置，支持环境变量
├── .env                           # 数据库环境变量
├── requirements.txt               # Python 依赖
└── README.md                      # 本文件
```

## 架构说明

每一层职责明确，与 FastAPI 版本的文件组织方式对齐：

| 层次 | 职责 | 技术 |
|------|------|------|
| **Controller** | 路由定义、HTTP 请求参数解析、调用 Service | Flask Blueprint |
| **Service** | 业务逻辑、SQL 查询组装、响应格式化 | 纯 Python |
| **Dao** | 数据库连接管理、连接池 | PyMySQL |

## API 端点 — 5 个模块 CRUD

### 用户

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/user/page` | GET | 用户分页列表 |
| `/api/user/list` | GET | 用户列表 |
| `/api/user/{user_id}` | GET | 用户详情 |
| `/api/user` | POST | 新增用户 |
| `/api/user/{user_id}` | PUT | 更新用户 |
| `/api/user/{user_id}` | DELETE | 删除用户 |

### 角色

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/role/page` | GET | 角色分页列表 |
| `/api/role/list` | GET | 角色列表 |
| `/api/role/{role_id}` | GET | 角色详情 |
| `/api/role` | POST | 新增角色 |
| `/api/role/{role_id}` | PUT | 更新角色 |
| `/api/role/{role_id}` | DELETE | 删除角色 |

### 部门

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/dept/tree` | GET | 部门树 |
| `/api/dept/{dept_id}` | GET | 部门详情 |
| `/api/dept` | POST | 新增部门 |

### 菜单

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/menu/tree` | GET | 菜单树 |
| `/api/menu/{menu_id}` | GET | 菜单详情 |

### 岗位

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/post/page` | GET | 岗位分页列表 |
| `/api/post/list` | GET | 岗位列表 |

## 配置

通过环境变量配置数据库连接（参见 `.env` 文件）：

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `MYSQL_HOST` | 127.0.0.1 | 数据库主机 |
| `MYSQL_PORT` | 3306 | 数据库端口 |
| `MYSQL_USER` | root | 数据库用户名 |
| `MYSQL_PASSWORD` | password | 数据库密码 |
| `MYSQL_DATABASE` | swagger2_doc | 数据库名称 |

## 响应格式

所有接口统一返回 JSON 格式：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {}
}
```

- `code`: 状态码（0 成功，非 0 错误）
- `msg`: 提示信息
- `data`: 业务数据