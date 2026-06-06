/**
 * swagger2-doc Node.js Express Backend Server
 * Controller/Service/DAO/Model 四层架构 + Sequelize ORM + Swagger 文档
 */
require('dotenv').config();
const express = require('express');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const routes = require('./routers');
const { sequelize } = require('./models');

const app = express();
app.use(express.json());

// Swagger 文档配置
const swaggerSpec = swaggerJsdoc({
  swaggerDefinition: {
    openapi: '3.0.1',
    info: { title: 'Swagger2-Doc API Server', version: '1.0.0', description: 'Node.js Express + Sequelize 四层架构示例' },
    servers: [{ url: 'http://localhost:8080' }],
    tags: [
      { name: 'UserController', description: '用户管理' },
      { name: 'RoleController', description: '角色管理' },
      { name: 'DeptController', description: '部门管理' },
      { name: 'MenuController', description: '菜单管理' },
      { name: 'PostController', description: '岗位管理' },
    ],
  },
  apis: ['./routers/*.routes.js'],
});

// Swagger UI
app.use('/swagger-ui', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/api/v1/api-docs.json', (req, res) => res.json(swaggerSpec));

// ReDoc — 使用 CDN 渲染 OpenAPI 规范
app.get('/redoc', (req, res) => {
  res.send(`<!DOCTYPE html>
<html><head><title>ReDoc - ${swaggerSpec.info.title}</title>
<meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap"/>
<style>body{margin:0;padding:0}</style></head><body>
<redoc spec-url="/api/v1/api-docs.json"></redoc>
<script src="https://cdn.redoc.ly/redoc/latest/bundles/redoc.standalone.js"></script>
</body></html>`);
});

// 挂载所有业务路由
app.use(routes);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ code: 0, msg: 'ok', data: { status: 'running' } });
});

// 测试数据库连接并启动
const PORT = process.env.PORT || 8080;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Sequelize 数据库连接成功');
  } catch (err) {
    console.warn('⚠️  数据库连接失败，服务仍可启动用于查看文档:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Express API Server running on http://0.0.0.0:${PORT}`);
    console.log(`📚 Swagger UI:    http://localhost:${PORT}/swagger-ui`);
    console.log(`📄 OpenAPI JSON:  http://localhost:${PORT}/api/v1/api-docs.json`);
    console.log(`📖 ReDoc:         http://localhost:${PORT}/redoc`);
  });
})();