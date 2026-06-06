# Python Django API 示例

## 使用

### 安装依赖

```bash
pip3 install -r requirements.txt
```

> **⚠️ 注意：** `mysqlclient` 是 C 扩展包，需要系统安装 MySQL 客户端库才能编译。如果安装时出现以下错误：
> ```
> Exception: Can not find valid pkg-config name.
> Specify MYSQLCLIENT_CFLAGS and MYSQLCLIENT_LDFLAGS env vars manually
> ```
> 说明 pip 无法自动检测到 MySQL C 客户端库。请确保已安装 MySQL，然后通过环境变量指定编译参数：
> ```bash
> MYSQLCLIENT_CFLAGS=$(mysql_config --cflags) \
> MYSQLCLIENT_LDFLAGS=$(mysql_config --libs) \
> pip3 install --no-cache-dir --no-binary=mysqlclient -r requirements.txt
> ```
>
> 如果运行时出现以下错误：
> ```
> Library not loaded: libssl.1.1.dylib
> ```
> 需要修复 mysqlclient 的动态链接库路径：
> ```bash
> MYSQL_SO=$(find /Library/Frameworks/Python.framework -name "_mysql.cpython-*-darwin.so" 2>/dev/null)
> install_name_tool -change "libssl.1.1.dylib" "@rpath/libssl.1.1.dylib" "$MYSQL_SO"
> install_name_tool -change "libcrypto.1.1.dylib" "@rpath/libcrypto.1.1.dylib" "$MYSQL_SO"
> ```
> 如果你使用的是 macOS，也可通过 `brew install mysql-client` 安装客户端库。

```bash
# 数据库迁移（首次使用需在 swagger2_doc 数据库创建表结构）
python3 app.py migrate

# 启动开发服务器
python3 app.py runserver 0.0.0.0:8080
```

## API 端点

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/user/` | GET | 用户列表 |
| `/api/user/page/` | GET | 用户列表（分页） |
| `/api/user/{id}/` | GET | 用户详情 |
| `/api/user/` | POST | 创建用户 |
| `/api/user/{id}/` | PUT | 更新用户 |
| `/api/user/{id}/` | DELETE | 删除用户 |
| `/api/role/` | GET | 角色列表 |
| `/api/role/page/` | GET | 角色列表（分页） |
| `/api/role/{id}/` | GET | 角色详情 |
| `/api/role/` | POST | 创建角色 |
| `/api/role/{id}/` | PUT | 更新角色 |
| `/api/role/{id}/` | DELETE | 删除角色 |

## 配置

通过环境变量配置数据库连接：

| 变量 | 默认值 |
|------|--------|
| `MYSQL_HOST` | 127.0.0.1 |
| `MYSQL_PORT` | 3306 |
| `MYSQL_USER` | root |
| `MYSQL_PASSWORD` | password |
| `MYSQL_DATABASE` | swagger2_doc |
