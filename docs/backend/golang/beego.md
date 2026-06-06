# Golang Beego 项目支持

## 框架简介

Beego 是 Go 语言全栈式 Web 框架，采用模块化架构设计，内置 ORM、日志、缓存、配置管理、自动化路由等组件。

## 配置文件

```javascript
export default {
  DEFINITION_FILE_EXT: 'go',
  shouldGenDefinition: false,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
package api
import "github.com/beego/beego/v2/server/web"
${REFS}
type ${ClassName}Controller struct { web.Controller }
${ClassMethods}`;
  },
  methodTmpl(api) {
    // 生成 Beego Controller 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./controllers
## 示例项目

查看完整的示例项目：[Beego](examples/backend/golang/beego/)

| 目录 | 说明 |
|------|------|
| `examples/backend/golang/beego/` | Beego 项目示例 |
