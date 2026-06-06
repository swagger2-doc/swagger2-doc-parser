# uni-app 项目支持

## 配置文件

```javascript
export default {
  DEFINITION_FILE_EXT: 'js',
  shouldGenDefinition: false,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
import request from '@/utils/request';
${REFS}

export class ${ClassName} {
${ClassMethods}
}`;
  },
  methodTmpl(api) {
    // 生成 uni-app API 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./api
---

## 示例项目

查看完整的示例项目：[uni-app](examples/frontend/uni-app/uni-app/)

| 目录 | 说明 |
|------|------|
| `examples/frontend/uni-app/uni-app/` | uni-app 示例项目 |
