# Koa API Server

A Node.js Koa API server with Controller/Service/Dao three-layer architecture, providing RESTful CRUD APIs for 5 management modules.

## Architecture

```
├── app.js                        # Entry point, route registration
├── controllers/
│   └── user_controller.js        # Controller layer (5 modules)
├── services/
│   └── user_service.js           # Service layer (business logic)
├── dao/
│   └── db.js                     # Data access layer (MySQL connection pool)
├── package.json
└── README.md
```

## Modules

| Module     | Prefix  | Table       |
|------------|---------|-------------|
| User       | /user   | sys_user    |
| Role       | /role   | sys_role    |
| Department | /dept   | sys_dept    |
| Menu       | /menu   | sys_menu    |
| Post       | /post   | sys_post    |

## API Endpoints

Each module provides 5 RESTful endpoints:

| Method   | Endpoint          | Description                |
|----------|-------------------|----------------------------|
| GET      | /api/:module/page | Paginated list (with keyword search) |
| GET      | /api/:module/:id  | Get detail by ID           |
| POST     | /api/:module      | Create new record          |
| PUT      | /api/:module/:id  | Update record by ID        |
| DELETE   | /api/:module/:id  | Delete record by ID        |
| GET      | /api/health       | Health check               |

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure database

Create a MySQL database and set environment variables (or edit `dao/db.js` defaults):

```bash
export DB_HOST=localhost
export DB_PORT=3306
export DB_USER=root
export DB_PASSWORD=root
export DB_NAME=koa_api
```

### 3. Create tables

```sql
-- sys_user
CREATE TABLE sys_user (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  password VARCHAR(255) NOT NULL,
  nickname VARCHAR(50),
  email VARCHAR(100),
  phone VARCHAR(20),
  avatar VARCHAR(255),
  status TINYINT DEFAULT 1,
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- sys_role
CREATE TABLE sys_role (
  id INT AUTO_INCREMENT PRIMARY KEY,
  role_name VARCHAR(50) NOT NULL,
  role_code VARCHAR(50) NOT NULL,
  sort INT DEFAULT 0,
  status TINYINT DEFAULT 1,
  remark VARCHAR(255),
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- sys_dept
CREATE TABLE sys_dept (
  id INT AUTO_INCREMENT PRIMARY KEY,
  parent_id INT DEFAULT 0,
  dept_name VARCHAR(50) NOT NULL,
  sort INT DEFAULT 0,
  status TINYINT DEFAULT 1,
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- sys_menu
CREATE TABLE sys_menu (
  id INT AUTO_INCREMENT PRIMARY KEY,
  parent_id INT DEFAULT 0,
  menu_name VARCHAR(50) NOT NULL,
  menu_type VARCHAR(20) NOT NULL,
  path VARCHAR(200) DEFAULT '',
  component VARCHAR(200) DEFAULT '',
  perms VARCHAR(100) DEFAULT '',
  icon VARCHAR(50) DEFAULT '',
  sort INT DEFAULT 0,
  status TINYINT DEFAULT 1,
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- sys_post
CREATE TABLE sys_post (
  id INT AUTO_INCREMENT PRIMARY KEY,
  post_name VARCHAR(50) NOT NULL,
  post_code VARCHAR(50) NOT NULL,
  sort INT DEFAULT 0,
  status TINYINT DEFAULT 1,
  remark VARCHAR(255),
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
  update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 4. Start server

```bash
npm start
```

Server runs at `http://localhost:3000`.

### 5. Test

```bash
# Health check
curl http://localhost:3000/api/health

# User page
curl http://localhost:3000/api/user/page?page=1&pageSize=10

# Create user
curl -X POST http://localhost:3000/api/user \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin","password":"123456","nickname":"Admin"}'

# Get user detail
curl http://localhost:3000/api/user/1

# Update user
curl -X PUT http://localhost:3000/api/user/1 \
  -H 'Content-Type: application/json' \
  -d '{"nickname":"Admin Updated"}'

# Delete user
curl -X DELETE http://localhost:3000/api/user/1
```

## Environment Variables

| Variable      | Default   | Description    |
|---------------|-----------|----------------|
| DB_HOST       | localhost | MySQL host     |
| DB_PORT       | 3306      | MySQL port     |
| DB_USER       | root      | MySQL user     |
| DB_PASSWORD   | root      | MySQL password |
| DB_NAME       | koa_api   | Database name  |
| PORT          | 3000      | Server port    |

## Response Format

All API responses follow a unified JSON format:

```json
{
  "code": 200,
  "message": "success",
  "data": { ... }
}
```

## License

MIT
