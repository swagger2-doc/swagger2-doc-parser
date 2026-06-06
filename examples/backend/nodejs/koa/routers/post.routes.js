/**
 * Post Routes - Koa Router
 */
const Router = require('koa-router');
const router = new Router();
const ctrl = require('../controllers/post_controller');

/**
 * @swagger
 * /api/post/page:
 *   get:
 *     tags: [PostController]
 *     summary: Page query posts
 *     responses: { 200: { description: OK } }
 */
router.get('/api/post/page', ctrl.getPage);

/**
 * @swagger
 * /api/post/list:
 *   get:
 *     tags: [PostController]
 *     summary: List posts
 *     responses: { 200: { description: OK } }
 */
router.get('/api/post/list', ctrl.getList);

module.exports = router.routes();