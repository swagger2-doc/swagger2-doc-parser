/**
 * Routes Index - Koa Router 汇总所有路由模块
 */
const Router = require('koa-router');
const router = new Router();

router.use(require('./user.routes'));
router.use(require('./role.routes'));
router.use(require('./dept.routes'));
router.use(require('./menu.routes'));
router.use(require('./post.routes'));

module.exports = router;