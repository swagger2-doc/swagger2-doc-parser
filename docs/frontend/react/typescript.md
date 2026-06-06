# React TypeScript 项目支持

## 配置文件

```javascript
export default {
  DEFINITION_FILE_EXT: 'ts',
  shouldGenDefinition: true,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
import axios from '@/utils/http/axios';
${REFS}

export class ${ClassName} {
${ClassMethods}
}`;
  },
  methodTmpl(api) {
    // 生成 React TypeScript API 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./src/api
---

## 示例项目

查看完整的示例项目：[React TypeScript](examples/frontend/react/react-ts/)

| 目录 | 说明 |
|------|------|
| `examples/frontend/react/react-ts/` | React TypeScript 示例项目 |
