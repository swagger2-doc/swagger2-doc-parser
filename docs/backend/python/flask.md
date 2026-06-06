# Python Flask 项目支持

## 配置文件

```javascript
export default {
  DEFINITION_FILE_EXT: 'py',
  shouldGenDefinition: false,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
from flask import Flask, request, jsonify
${REFS}
class ${ClassName}:
    ${ClassMethods}`;
  },
  methodTmpl(api) {
    // 生成 Flask 路由方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./api
## 示例项目

查看完整的示例项目：[Flask](examples/backend/python/flask/)

| 目录 | 说明 |
|------|------|
| `examples/backend/python/flask/` | Flask 项目示例 |
