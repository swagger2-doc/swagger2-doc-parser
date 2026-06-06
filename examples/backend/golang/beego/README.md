# Golang Beego API Server

基于 Beego v2 的 Golang API 后端示例项目，采用 **Controller / Service / DAO** 三层架构，提供 5 个管理模块的完整 CRUD 接口。

## 项目结构

```
beego/
├── main.go                  # 应用入口，初始化 DB、注册路由
├── go.mod                   # Go Module 定义
├── controllers/
│   └── user_controller.go   # Controller 层（5 个 Controller，嵌入 beego.Controller）
├── services/
│   └── user_service.go      # Service 层（5 个 Service）
├── dao/
│   ├── db.go                # MySQL 数据库连接
│   └── user_dao.go          # DAO 层（5 个模块完整 CRUD）
├── models/
│   └── user.go              # 数据模型（User / Role / Dept / Menu / Post）
└── README.md
```

## 5 个管理模块

| 模块 | 表名 | 说明 |
|------|------|------|
| User | sys_user | 用户管理，支持分页查询/批量删除 |
| Role | sys_role | 角色管理，支持分页查询/批量删除 |
| Dept | sys_dept | 部门管理，树形结构 |
| Menu | sys_menu | 菜单管理，树形结构 |
| Post | sys_post | 岗位管理，支持分页查询/批量删除 |

## 路由规则

```
POST   /api/users          -> 新增用户
GET    /api/users          -> 分页查询用户列表
GET    /api/users/:id      -> 根据 ID 查询用户
PUT    /api/users/:id      -> 更新用户
DELETE /api/users/:id      -> 删除用户
DELETE /api/users/batch    -> 批量删除用户

POST   /api/roles          -> 新增角色
GET    /api/roles          -> 分页查询角色列表
GET    /api/roles/:id      -> 根据 ID 查询角色
PUT    /api/roles/:id      -> 更新角色
DELETE /api/roles/:id      -> 删除角色
DELETE /api/roles/batch    -> 批量删除角色

POST   /api/depts          -> 新增部门
GET    /api/depts          -> 查询部门列表（树形）
GET    /api/depts/:id      -> 根据 ID 查询部门
PUT    /api/depts/:id      -> 更新部门
DELETE /api/depts/:id      -> 删除部门

POST   /api/menus          -> 新增菜单
GET    /api/menus          -> 查询菜单列表（树形）
GET    /api/menus/:id      -> 根据 ID 查询菜单
PUT    /api/menus/:id      -> 更新菜单
DELETE /api/menus/:id      -> 删除菜单

POST   /api/posts          -> 新增岗位
GET    /api/posts          -> 分页查询岗位列表
GET    /api/posts/:id      -> 根据 ID 查询岗位
PUT    /api/posts/:id      -> 更新岗位
DELETE /api/posts/:id      -> 删除岗位
DELETE /api/posts/batch    -> 批量删除岗位
```

## 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| DB_HOST | 127.0.0.1 | 数据库主机 |
| DB_PORT | 3306 | 数据库端口 |
| DB_USER | root | 数据库用户 |
| DB_PASSWORD | root | 数据库密码 |
| DB_NAME | beego_admin | 数据库名称 |

## 启动方式

```bash
# 1. 确保 MySQL 已启动，并创建数据库
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS beego_admin DEFAULT CHARSET utf8mb4;"

# 2. 初始化表结构（执行 SQL）
-- 建表 SQL 见下方

# 3. 下载依赖
go mod tidy

# 4. 启动服务（默认监听 :8080）
go run main.go

# 5. 测试
curl http://localhost:8080/api/users
```

## 建表 SQL

```sql
CREATE TABLE IF NOT EXISTS sys_user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(64) NOT NULL UNIQUE,
    password VARCHAR(128) NOT NULL DEFAULT '',
    nickname VARCHAR(64) NOT NULL DEFAULT '',
    email VARCHAR(128) NOT NULL DEFAULT '',
    phone VARCHAR(20) NOT NULL DEFAULT '',
    avatar VARCHAR(255) NOT NULL DEFAULT '',
    status TINYINT NOT NULL DEFAULT 1,
    role_id INT NOT NULL DEFAULT 0,
    dept_id INT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sys_role (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(64) NOT NULL DEFAULT '',
    code VARCHAR(64) NOT NULL UNIQUE,
    status TINYINT NOT NULL DEFAULT 1,
    sort INT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sys_dept (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(64) NOT NULL DEFAULT '',
    parent_id INT NOT NULL DEFAULT 0,
    sort INT NOT NULL DEFAULT 0,
    status TINYINT NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sys_menu (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(64) NOT NULL DEFAULT '',
    parent_id INT NOT NULL DEFAULT 0,
    url VARCHAR(255) NOT NULL DEFAULT '',
    icon VARCHAR(64) NOT NULL DEFAULT '',
    sort INT NOT NULL DEFAULT 0,
    type TINYINT NOT NULL DEFAULT 0 COMMENT '0:目录 1:菜单 2:按钮',
    status TINYINT NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sys_post (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(64) NOT NULL DEFAULT '',
    code VARCHAR(64) NOT NULL UNIQUE,
    sort INT NOT NULL DEFAULT 0,
    status TINYINT NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```
