/**
 * Menu Routes - Koa Router
 */
const Router = require('koa-router');
const router = new Router();
const ctrl = require('../controllers/menu_controller');

/**
 * @swagger
 * /api/menu/tree:
 *   get:
 *     tags: [MenuController]
 *     summary: Menu tree
 *     responses: { 200: { description: OK } }
 */
router.get('/api/menu/tree', ctrl.getTree);

/**
 * @swagger
 * /api/menu/{id}:
 *   get:
 *     tags: [MenuController]
 *     summary: Get menu by ID
 *     parameters: [{name: id, in: path, schema: {type: "integer"}}]
 *     responses: { 200: { description: OK } }
 */
router.get('/api/menu/:id', ctrl.getDetail);

module.exports = router.routes();