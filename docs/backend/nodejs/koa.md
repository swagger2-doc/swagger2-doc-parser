# Node.js Koa 项目支持

## 框架简介

Koa 是 Express 原班人马打造的下一代 Node.js Web 框架，利用 async/await 彻底解决回调地狱问题。相比 Express，Koa 内核更加轻量，不捆绑任何中间件，通过洋葱模型（Onion Model）中间件机制实现灵活可组合的请求处理流程，是现代 Node.js API 开发的重要选择。

## 配置文件

创建 `config.js`:

```javascript
export default {
  DEFINITION_FILE_EXT: 'js',
  shouldGenDefinition: false,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
const Router = require('koa-router');
const router = new Router({ prefix: '/${ClassName.toLowerCase()}' });
${REFS}
// ${ClassName}
${ClassMethods}
module.exports = router;`;
  },
  methodTmpl(api) {
    // 生成 Koa 路由方法
    const method = api.method.toLowerCase();
    const path = api.path;
    return `
router.${method}('${path}', async (ctx) => {
  ctx.body = { message: 'TODO: 实现 ${path} 接口逻辑' };
});`;
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./routes
```

## 示例项目

查看完整的示例项目：[Koa](examples/backend/nodejs/koa/)

| 目录 | 说明 |
|------|------|
| `examples/backend/nodejs/koa/` | Koa 项目示例 |
