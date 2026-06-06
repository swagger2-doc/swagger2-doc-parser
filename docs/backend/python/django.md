# Python Django 项目支持

## 框架简介

Django 是 Python 全栈 Web 框架，遵循 "batteries included" 理念，内置 ORM、认证、Admin 后台、表单处理等丰富功能。Django REST framework（DRF）是其生态中最流行的 API 扩展，提供 Serializer、ViewSet、Router 等组件，能够快速构建规范、可维护的 RESTful API。

## 配置文件

创建 `config.js`:

```javascript
export default {
  DEFINITION_FILE_EXT: 'py',
  shouldGenDefinition: true,
  definitionClassTmpl(CLASS_NAME, CLASS_REFS, PROPERTIES) {
    return `
from django.db import models
${CLASS_REFS}
class ${CLASS_NAME}(models.Model):
    ${PROPERTIES}`;
  },
  definitionPropertiesTmpl(definition) {
    // 生成 Django Model 字段
  },
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
${REFS}
class ${ClassName}(viewsets.ViewSet):
    ${ClassMethods}`;
  },
  methodTmpl(api) {
    // 生成 DRF ViewSet 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./api/views
```

## 示例项目

查看完整的示例项目：[Django](examples/backend/python/django/)

| 目录 | 说明 |
|------|------|
| `examples/backend/python/django/` | Django 项目示例 |
