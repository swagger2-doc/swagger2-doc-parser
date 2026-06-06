# Python Tornado 项目支持

## 框架简介

Tornado 是 Python 的异步 Web 框架，通过 epoll/kqueue 实现高并发能力，适合长连接和实时推送场景。

## 配置文件

```javascript
export default {
  DEFINITION_FILE_EXT: 'py',
  shouldGenDefinition: false,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
import tornado.web
import tornado.escape
import json
${REFS}
class ${ClassName}Handler(tornado.web.RequestHandler):
    ${ClassMethods}`;
  },
  methodTmpl(api) {
    // 生成 Tornado Handler 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./handlers
## 示例项目

查看完整的示例项目：[Tornado](examples/backend/python/tornado/)

| 目录 | 说明 |
|------|------|
| `examples/backend/python/tornado/` | Tornado 项目示例 |
