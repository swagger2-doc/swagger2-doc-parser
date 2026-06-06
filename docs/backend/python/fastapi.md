# Python FastAPI 项目支持

## 框架简介

FastAPI 是现代化、高性能的 Python Web 框架，基于 Starlette 和 Pydantic，原生支持异步编程、自动生成 OpenAPI 文档和数据校验。FastAPI 充分利用 Python 类型注解实现请求/响应模型的自动序列化与校验，是目前 Python 生态中构建高性能 API 的首选框架之一。

## 配置文件

创建 `config.js`:

```javascript
export default {
  DEFINITION_FILE_EXT: 'py',
  shouldGenDefinition: true,
  definitionClassTmpl(CLASS_NAME, CLASS_REFS, PROPERTIES) {
    return `
from pydantic import BaseModel
${CLASS_REFS}
class ${CLASS_NAME}(BaseModel):
    ${PROPERTIES}`;
  },
  definitionPropertiesTmpl(definition) {
    // 生成 Pydantic Model 字段
  },
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
from fastapi import APIRouter, Depends, HTTPException
${REFS}
router = APIRouter(prefix="/${ClassName.toLowerCase()}", tags=["${ClassName}"])
${ClassMethods}`;
  },
  methodTmpl(api) {
    // 生成 FastAPI 路由方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./app/routers
```

## 示例项目

查看完整的示例项目：[FastAPI](examples/backend/python/fastapi/)

| 目录 | 说明 |
|------|------|
| `examples/backend/python/fastapi/` | FastAPI 项目示例 |
