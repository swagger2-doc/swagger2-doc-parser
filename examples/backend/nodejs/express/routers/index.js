/**
 * Routes Index - 汇总所有路由模块
 */
const express = require('express');
const router = express.Router();

router.use(require('./user.routes'));
router.use(require('./role.routes'));
router.use(require('./dept.routes'));
router.use(require('./menu.routes'));
router.use(require('./post.routes'));

/**
 * @swagger
 * /api/health:
 *   get:
 *     tags: [System]
 *     summary: Health check
 *     responses: { 200: { description: OK } }
 */
router.get('/api/health', (req, res) => {
  res.json({ code: 0, msg: 'ok', data: { status: 'running' } });
});

module.exports = router;
