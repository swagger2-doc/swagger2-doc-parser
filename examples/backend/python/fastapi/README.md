# Python FastAPI API 示例

## 使用

```bash
# 安装依赖
pip3 install -r requirements.txt

# 启动服务
python3 main.py
```

服务默认运行在 `http://localhost:8080`，API 文档地址 `http://localhost:8080/docs`。

## API 端点 — 5 个模块 CRUD

### 用户

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/user/page` | GET | 用户列表 |
| `/api/user/list` | GET | 用户列表 |
| `/api/user/{user_id}` | GET | 用户详情 |
| `/api/user` | POST | 创建用户 |
| `/api/user/{user_id}` | PUT | 更新用户 |
| `/api/user/{user_id}` | DELETE | 删除用户 |

### 角色

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/role/page` | GET | 角色列表 |
| `/api/role/list` | GET | 角色列表 |
| `/api/role/{role_id}` | GET | 角色详情 |
| `/api/role` | POST | 创建角色 |
| `/api/role/{role_id}` | PUT | 更新角色 |
| `/api/role/{role_id}` | DELETE | 删除角色 |

### 部门

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/dept/tree` | GET | 部门树 |
| `/api/dept/{dept_id}` | GET | 部门详情 |
| `/api/dept` | POST | 创建部门 |

### 菜单

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/menu/tree` | GET | 菜单树 |
| `/api/menu/{menu_id}` | GET | 菜单详情 |

### 岗位

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/post/page` | GET | 岗位列表 |
| `/api/post/list` | GET | 岗位列表 |

## 配置

通过环境变量配置数据库连接：

| 变量 | 默认值 |
|------|--------|
| `MYSQL_HOST` | 127.0.0.1 |
| `MYSQL_PORT` | 3306 |
| `MYSQL_USER` | root |
| `MYSQL_PASSWORD` | password |
| `MYSQL_DATABASE` | swagger2_doc |
