# Golang Echo API 示例

基于 Echo v4 的 Controller/Service/Dao 三层架构 API 示例项目。

## 项目结构

```
echo/
├── main.go                     # 入口，路由注册
├── go.mod                      # 依赖管理
├── README.md                   # 说明文档
├── controllers/
│   └── user_controller.go      # Controller 层（HTTP 请求处理）
├── services/
│   └── user_service.go         # Service 层（业务逻辑）
├── dao/
│   ├── db.go                   # 数据库连接
│   └── user_dao.go             # DAO 层（数据访问）
└── models/
    └── user.go                 # 数据模型
```

## API 路由

| 模块 | 方法 | 路径 | 说明 |
|------|------|------|------|
| User | GET | /api/user/page | 用户分页 |
| User | GET | /api/user/:id | 用户详情 |
| User | POST | /api/user | 新增用户 |
| User | PUT | /api/user | 修改用户 |
| User | DELETE | /api/user/:id | 删除用户 |
| Role | GET | /api/role/page | 角色分页 |
| Role | GET | /api/role/:id | 角色详情 |
| Role | POST | /api/role | 新增角色 |
| Role | PUT | /api/role | 修改角色 |
| Role | DELETE | /api/role/:id | 删除角色 |
| Dept | GET | /api/dept/tree | 部门树 |
| Dept | GET | /api/dept/:id | 部门详情 |
| Dept | POST | /api/dept | 新增部门 |
| Menu | GET | /api/menu/tree | 菜单树 |
| Menu | GET | /api/menu/:id | 菜单详情 |
| Post | GET | /api/post/page | 岗位分页 |

## 使用

```bash
# 启动服务
go run main.go

# 服务默认监听 :8080
```

## 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| MYSQL_USER | root | 数据库用户 |
| MYSQL_PASSWORD | password | 数据库密码 |
| MYSQL_HOST | 127.0.0.1 | 数据库地址 |
| MYSQL_PORT | 3306 | 数据库端口 |
| MYSQL_DATABASE | swagger2_doc | 数据库名 |
