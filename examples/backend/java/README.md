# Java 示例项目

本目录包含 2 个 Java Web 框架的示例项目，遵循相同的 **Controller → Service → Mapper → Entity** 四层架构。

## 框架列表

| 目录 | 框架 | 特点 |
|------|------|------|
| `springboot/` | Spring Boot + MyBatis-Plus | 企业级框架、自动配置、生产就绪 |
| `springcloud/` | Spring Cloud + MyBatis-Plus | 微服务架构、服务发现、网关 |

---

## 架构说明

所有项目统一采用四层架构，职责分明：

```
用户请求
    ↓
┌─────────────────┐
│  controller/     │  ← 接收 HTTP 请求，解析参数，路由分发
│  (控制器层)       │     不包含业务逻辑
├─────────────────┤
│  service/        │  ← 业务逻辑编排，调用 Mapper，封装返回格式
│  (业务逻辑层)     │     不直接操作数据库
├─────────────────┤
│  mapper/         │  ← 数据访问，MyBatis-Plus BaseMapper
│  (数据访问层)     │     不包含业务逻辑
├─────────────────┤
│  entity/         │  ← MyBatis-Plus 实体（数据表映射）
│  (数据模型层)     │     对应数据库表结构
└─────────────────┘
    ↓
  数据库 (MySQL)
```

## 目录结构

```
项目根目录/
├── Application.java              # 应用入口
├── config/                       # 配置类
├── controller/                   # 控制器层
│   ├── SysUserController.java    #   用户模块接口
│   ├── SysRoleController.java    #   角色模块接口
│   ├── SysDeptController.java    #   部门模块接口
│   ├── SysMenuController.java    #   菜单模块接口
│   └── SysPostController.java    #   岗位模块接口
├── service/                      # 业务逻辑层
│   ├── SysUserService.java
│   └── impl/SysUserServiceImpl.java
├── mapper/                       # 数据访问层
│   ├── SysUserMapper.java
│   ├── SysRoleMapper.java
│   ├── SysDeptMapper.java
│   ├── SysMenuMapper.java
│   └── SysPostMapper.java
├── entity/                       # 数据实体
│   ├── SysUser.java / SysRole.java / SysDept.java
│   └── SysMenu.java / SysPost.java
├── dto/                          # ⭐ 请求/响应参数
│   ├── request/                  #   请求 DTO
│   │   ├── UserReq.java
│   │   ├── RoleReq.java
│   │   ├── DeptReq.java
│   │   ├── MenuReq.java
│   │   └── PostReq.java
│   └── response/                 #   统一响应
│       └── Result.java
└── resources/
    └── application.yml           # 数据库配置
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
cd examples/backend/java/springboot/java-server

# 确保 MySQL 中有 swagger2_doc 数据库，并已建好相关表
# 参见 docs/assets/schema.sql

# 修改 application.yml 中的数据库连接配置

# 启动项目
mvn spring-boot:run