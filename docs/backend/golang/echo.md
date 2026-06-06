# Golang Echo 项目支持

## 框架简介

Echo 是 Go 语言高性能、极简主义的 Web 框架，以其出色的路由性能、中间件机制和内置的请求校验能力著称。与 Gin 相比，Echo 拥有更简洁的 API 设计和更完善的默认配置，支持 HTTP/2、数据绑定、模板渲染等特性，适合构建 RESTful API 服务。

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
  "github.com/labstack/echo/v4"
)
${REFS}
// ${ClassName} handler
type ${ClassName} struct {}
${ClassMethods}`;
  },
  methodTmpl(api) {
    // 生成 Echo Handler 方法
    const method = api.method.toUpperCase();
    const path = api.path;
    return `
func (h *${ClassName}) ${api.operationId}(c echo.Context) error {
  // TODO: 实现 ${path} ${method} 接口逻辑
  return c.JSON(200, nil)
}`;
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./api
```

## 示例项目

查看完整的示例项目：[Echo](examples/backend/golang/echo/)

| 目录 | 说明 |
|------|------|
| `examples/backend/golang/echo/` | Echo 项目示例 |
