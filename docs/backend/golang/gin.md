# Golang Gin 项目支持

## 配置文件

创建 `config.js`:

```javascript
export default {
  DEFINITION_FILE_EXT: 'go',
  shouldGenDefinition: true,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
package api
import (
  "github.com/gin-gonic/gin"
)
${REFS}
// ${ClassName} handler
type ${ClassName} struct {}
${ClassMethods}`;
  },
  methodTmpl(api) {
    // 生成 Gin Handler 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./api
## 示例项目

查看完整的示例项目：[Gin](examples/backend/golang/gin/)

| 目录 | 说明 |
|------|------|
| `examples/backend/golang/gin/` | Gin 项目示例 |
