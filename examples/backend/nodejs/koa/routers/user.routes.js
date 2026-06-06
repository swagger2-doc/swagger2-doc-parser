/**
 * User Routes - Koa Router
 */
const Router = require('koa-router');
const router = new Router();
const ctrl = require('../controllers/user_controller');

/**
 * @swagger
 * /api/user/page:
 *   get:
 *     tags: [UserController]
 *     summary: Page query users
 *     responses: { 200: { description: OK } }
 */
router.get('/api/user/page', ctrl.getPage);

/**
 * @swagger
 * /api/user/list:
 *   get:
 *     tags: [UserController]
 *     summary: List users
 *     responses: { 200: { description: OK } }
 */
router.get('/api/user/list', ctrl.getList);

/**
 * @swagger
 * /api/user/{id}:
 *   get:
 *     tags: [UserController]
 *     summary: Get user by ID
 *     parameters: [{name: id, in: path, required: true, schema: {type: "integer"}}]
 *     responses: { 200: { description: OK } }
 *   delete:
 *     tags: [UserController]
 *     summary: Delete user
 *     parameters: [{name: id, in: path, required: true, schema: {type: "integer"}}]
 *     responses: { 200: { description: OK } }
 */
router.get('/api/user/:id', ctrl.getDetail);
router.delete('/api/user/:id', ctrl.delete);

/**
 * @swagger
 * /api/user:
 *   post:
 *     tags: [UserController]
 *     summary: Create user
 *     requestBody: { content: { application/json: { schema: { type: 'object' } } } }
 *     responses: { 200: { description: OK } }
 *   put:
 *     tags: [UserController]
 *     summary: Update user
 *     requestBody: { content: { application/json: { schema: { type: 'object' } } } }
 *     responses: { 200: { description: OK } }
 */
router.post('/api/user', ctrl.create);
router.put('/api/user', ctrl.update);

module.exports = router.routes();