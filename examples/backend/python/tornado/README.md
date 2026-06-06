# Tornado 四层架构示例项目

基于 Tornado 框架的 Controller / Service / DAO / Model 四层架构示范项目，包含5个管理模块，参考 FastAPI 项目结构重新规划。

## 项目结构

```
tornado/
├── app.py                     # 应用入口，监听 8080 端口
├── requirements.txt           # 依赖声明
├── README.md                  # 项目说明
├── __init__.py                # 包标识
├── models/
│   ├── __init__.py            # 模型导出
│   └── models.py              # 数据模型定义（SysUser / SysRole / SysDept / SysMenu / SysPost）
├── dao/
│   ├── __init__.py
│   └── db.py                  # MySQL 数据库连接（pymysql）
├── services/
│   ├── __init__.py            # 服务导出
│   ├── common.py              # 通用响应工具（ok / err）
│   ├── user_service.py        # 用户模块业务逻辑
│   ├── role_service.py        # 角色模块业务逻辑
│   ├── dept_service.py        # 部门模块业务逻辑
│   ├── menu_service.py        # 菜单模块业务逻辑
│   └── post_service.py        # 岗位模块业务逻辑
└── controllers/
    ├── __init__.py            # 控制器导出
    ├── base.py                # 基类 Handler（JSON 响应/参数解析）
    ├── schemas.py             # 请求/响应数据校验 Schemas
    ├── user_controller.py     # 用户模块 CRUD 接口
    ├── role_controller.py     # 角色模块 CRUD 接口
    ├── dept_controller.py     # 部门模块 CRUD 接口
    ├── menu_controller.py     # 菜单模块 CRUD 接口
    └── post_controller.py     # 岗位模块 CRUD 接口
```

> **与重构前对比**：新增 `models/` 目录存放数据模型定义、`controllers/base.py` 提取基类、`controllers/schemas.py` 增加请求/响应校验、`services/common.py` 抽取通用工具函数、各模块按职责分离为独立文件。

## 快速开始

```bash
# 1. 安装依赖
pip3 install -r requirements.txt

# 2. 确保 MySQL 中有 swagger2_doc 数据库，并已建好相关表
#    (sys_user, sys_role, sys_dept, sys_menu, sys_post)

# 3. 修改 dao/db.py 中的数据库连接配置
#    或在 .env 中配置环境变量:
#    MYSQL_HOST=127.0.0.1
#    MYSQL_PORT=3306
#    MYSQL_USER=root
#    MYSQL_PASSWORD=password
#    MYSQL_DATABASE=swagger2_doc

# 4. 启动服务
python app.py

# 服务运行在 http://127.0.0.1:8080
# Swagger UI: http://127.0.0.1:8080/docs
# OpenAPI JSON: http://127.0.0.1:8080/openapi.json
```

## 接口列表

| 模块 | 方法 | 路径 | 说明 |
|------|------|------|------|
| 用户 | GET    | `/api/user?page=1&size=10` | 用户分页列表 |
| 用户 | POST   | `/api/user`                | 新增用户 |
| 用户 | GET    | `/api/user/{id}`           | 用户详情 |
| 用户 | PUT    | `/api/user/{id}`           | 更新用户 |
| 用户 | DELETE | `/api/user/{id}`           | 删除用户 |
| 角色 | GET    | `/api/role?page=1&size=10` | 角色分页列表 |
| 角色 | POST   | `/api/role`                | 新增角色 |
| 角色 | GET    | `/api/role/{id}`           | 角色详情 |
| 角色 | PUT    | `/api/role/{id}`           | 更新角色 |
| 角色 | DELETE | `/api/role/{id}`           | 删除角色 |
| 部门 | GET    | `/api/dept`                | 部门列表 |
| 部门 | POST   | `/api/dept`                | 新增部门 |
| 部门 | GET    | `/api/dept/{id}`           | 部门详情 |
| 部门 | PUT    | `/api/dept/{id}`           | 更新部门 |
| 部门 | DELETE | `/api/dept/{id}`           | 删除部门 |
| 菜单 | GET    | `/api/menu`                | 菜单列表 |
| 菜单 | POST   | `/api/menu`                | 新增菜单 |
| 菜单 | GET    | `/api/menu/{id}`           | 菜单详情 |
| 菜单 | PUT    | `/api/menu/{id}`           | 更新菜单 |
| 菜单 | DELETE | `/api/menu/{id}`           | 删除菜单 |
| 岗位 | GET    | `/api/post?page=1&size=10` | 岗位分页列表 |
| 岗位 | POST   | `/api/post`                | 新增岗位 |
| 岗位 | GET    | `/api/post/{id}`           | 岗位详情 |
| 岗位 | PUT    | `/api/post/{id}`           | 更新岗位 |
| 岗位 | DELETE | `/api/post/{id}`           | 删除岗位 |

## 统一返回值格式

```json
{
  "code": 0,
  "msg": "success",
  "data": {}
}
```

## 四层架构说明

- **Controller 层**：接收 HTTP 请求、解析参数、返回 JSON 响应
- **Service 层**：业务逻辑封装，统一返回 `{code, msg, data}` 格式
- **DAO 层**：数据库连接与基础 CRUD 操作（pymysql）
- **Model 层**：数据模型定义，对应数据库表结构

## 对比 FastAPI

| 特性 | FastAPI 版本 | Tornado 版本（重构后） |
|------|-------------|----------------------|
| 路由注册 | 装饰器 `@router.get()` | `tornado.web.Application` 正则 |
| 参数校验 | Pydantic `BaseModel` | `controllers/schemas.py` 手动校验 |
| 数据模型 | SQLAlchemy ORM | `models/models.py` 手动定义 |
| 依赖注入 | `Depends()` | 无 |
| 自动文档 | 内置 Swagger/ReDoc | `app.py` 手动定义 `openapi.json` |
| 入口 | `uvicorn.run()` | `app.listen()` + `IOLoop.start()` |