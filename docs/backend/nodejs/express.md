# Node.js Express 项目支持

## 配置文件

```javascript
export default {
  DEFINITION_FILE_EXT: 'js',
  shouldGenDefinition: false,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
const express = require('express');
const router = express.Router();
${REFS}
// ${ClassName}
${ClassMethods}
module.exports = router;`;
  },
  methodTmpl(api) {
    // 生成 Express 路由方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./routes
## 示例项目

查看完整的示例项目：[Express](examples/backend/nodejs/express/)

| 目录 | 说明 |
|------|------|
| `examples/backend/nodejs/express/` | Express 项目示例 |
