/**
 * Dept Routes - Koa Router
 */
const Router = require('koa-router');
const router = new Router();
const ctrl = require('../controllers/dept_controller');

/**
 * @swagger
 * /api/dept/tree:
 *   get:
 *     tags: [DeptController]
 *     summary: Dept tree
 *     responses: { 200: { description: OK } }
 */
router.get('/api/dept/tree', ctrl.getTree);

/**
 * @swagger
 * /api/dept/{id}:
 *   get:
 *     tags: [DeptController]
 *     summary: Get dept by ID
 *     parameters: [{name: id, in: path, schema: {type: "integer"}}]
 *     responses: { 200: { description: OK } }
 */
router.get('/api/dept/:id', ctrl.getDetail);

/**
 * @swagger
 * /api/dept:
 *   post:
 *     tags: [DeptController]
 *     summary: Create dept
 *     responses: { 200: { description: OK } }
 */
router.post('/api/dept', ctrl.create);

module.exports = router.routes();