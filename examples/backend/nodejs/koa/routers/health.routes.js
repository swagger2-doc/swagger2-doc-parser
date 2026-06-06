/**
 * Health Check Routes - Koa Router
 */
const Router = require('koa-router');
const router = new Router();

/**
 * @swagger
 * /api/health:
 *   get:
 *     tags: [System]
 *     summary: Health check
 *     responses: { 200: { description: OK } }
 */
router.get('/api/health', async (ctx) => {
  ctx.body = { code: 0, msg: 'ok', data: { status: 'running' } };
});

module.exports = router.routes();