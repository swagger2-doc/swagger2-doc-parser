# React Native JavaScript 项目支持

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
    // 生成 React Native API 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./src/api
---

## 示例项目

查看完整的示例项目：[React Native](examples/frontend/react-native/javascript/)

| 目录 | 说明 |
|------|------|
| `examples/frontend/react-native/javascript/` | React Native 示例项目 |
