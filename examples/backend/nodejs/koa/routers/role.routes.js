/**
 * Role Routes - Koa Router
 */
const Router = require('koa-router');
const router = new Router();
const ctrl = require('../controllers/role_controller');

/**
 * @swagger
 * /api/role/page:
 *   get:
 *     tags: [RoleController]
 *     summary: Page query roles
 *     responses: { 200: { description: OK } }
 */
router.get('/api/role/page', ctrl.getPage);

/**
 * @swagger
 * /api/role/list:
 *   get:
 *     tags: [RoleController]
 *     summary: List roles
 *     responses: { 200: { description: OK } }
 */
router.get('/api/role/list', ctrl.getList);

/**
 * @swagger
 * /api/role/{id}:
 *   get:
 *     tags: [RoleController]
 *     summary: Get role by ID
 *     parameters: [{name: id, in: path, schema: {type: "integer"}}]
 *     responses: { 200: { description: OK } }
 *   delete:
 *     tags: [RoleController]
 *     summary: Delete role
 *     parameters: [{name: id, in: path, schema: {type: "integer"}}]
 *     responses: { 200: { description: OK } }
 */
router.get('/api/role/:id', ctrl.getDetail);
router.delete('/api/role/:id', ctrl.delete);

/**
 * @swagger
 * /api/role:
 *   post:
 *     tags: [RoleController]
 *     summary: Create role
 *     requestBody: { content: { application/json: { schema: { type: 'object' } } } }
 *     responses: { 200: { description: OK } }
 *   put:
 *     tags: [RoleController]
 *     summary: Update role
 *     requestBody: { content: { application/json: { schema: { type: 'object' } } } }
 *     responses: { 200: { description: OK } }
 */
router.post('/api/role', ctrl.create);
router.put('/api/role', ctrl.update);

module.exports = router.routes();