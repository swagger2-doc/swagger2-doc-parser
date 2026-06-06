# Swagger2 Doc Parser 快速开始

> ⚠️ **重要：Swagger tags 禁止使用中文！**
> 在 Swagger/OpenAPI 文档中，`tags` 字段的值必须使用英文（如 `UserController`、`RoleController`），否则生成的代码文件名和类名会出现乱码。（例如 `tags: [用户管理]` 会生成 `用户管理.ts`，应该使用 `tags: [UserController]` 生成 `UserController.ts`）

## 介绍

swagger2-doc-parser 是一个解析 Swagger 2/3 文档并生成多语言 API 客户端代码的工具。

## 安装

```bash
npm install -g swagger2-doc-parser
```

## 基本使用

### 1. 获取 API 文档

```bash
swagger2-doc-parser fetch https://api.example.com/v2/api-docs -d ./api-doc.json
```

### 2. 编写配置文件

创建 `config.js`:

```javascript
export default {
  DEFINITION_FILE_EXT: 'ts',
  shouldGenDefinition: true,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
import axios from '@/utils/request';
${REFS}

export class ${ClassName} {
  ${ClassMethods}
}`;
  },
  methodTmpl(api) {
    // 自定义方法模板
  },
}
```

### 3. 生成代码

```bash
swagger2-doc-parser gen -c ./config.js -o ./api
```

## 支持的功能

- **Swagger 2.0** 和 **Swagger 3.0** (OpenAPI 3.0) 文档解析
- 多语言代码生成支持
- 自定义模板引擎
- MCP Server 集成
- AI 技能包支持