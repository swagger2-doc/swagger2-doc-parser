# Spring Cloud Demo

一个使用 Spring Cloud + MyBatis-Plus 的示例项目，演示 Controller/Service/Dao 三层架构。

## 技术栈

- **Spring Boot** 2.7.18
- **Spring Cloud** 2021.0.9
- **Spring Cloud Gateway** - API 网关
- **Spring Cloud Netflix Eureka Client** - 服务注册与发现
- **MyBatis-Plus** 3.5.5 - ORM 框架
- **MySQL** 8.0 - 数据库

## 项目结构

```
src/main/java/com/example/cloud/
├── CloudApplication.java          # 启动类
├── config/
│   └── MybatisPlusConfig.java     # MyBatis-Plus 配置（分页插件）
├── controller/
│   └── UserController.java        # REST API 控制器
├── dao/
│   └── UserDao.java               # 数据实体类
├── mapper/
│   └── UserMapper.java            # MyBatis-Plus Mapper 接口
├── service/
│   ├── UserService.java           # Service 接口
│   └── impl/
│       └── UserServiceImpl.java   # Service 实现
```

## API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/user/page?pageNum=1&pageSize=10` | 分页查询用户 |
| GET | `/api/user/{id}` | 根据 ID 查询用户 |
| POST | `/api/user` | 新增用户 |
| PUT | `/api/user` | 更新用户 |
| DELETE | `/api/user/{id}` | 删除用户 |

## 数据库

数据库名称：`swagger2_doc`

```sql
CREATE TABLE `user` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) DEFAULT NULL,
  `password` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `age` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

## 启动

1. 确保 MySQL 已启动，并创建 `swagger2_doc` 数据库
2. 确保 Eureka Server 已启动（默认地址：http://localhost:8761/eureka/）
3. 修改 `application.yml` 中的数据库连接信息
4. 运行 `mvn spring-boot:run` 或直接启动 `CloudApplication`

应用启动后访问：`http://localhost:8081`
