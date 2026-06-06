# Flutter/Dart 项目支持

## 配置文件

```javascript
export default {
  DEFINITION_FILE_EXT: 'dart',
  shouldGenDefinition: true,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
import 'dart:async';
import 'package:your_app/api/api_service.dart';
${REFS}

class ${ClassName} {
${ClassMethods}
}`;
  },
  methodTmpl(api) {
    // 生成 Flutter API 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./lib/controllers
---

## 示例项目

查看完整的示例项目：[Flutter](examples/frontend/flutter/flutter/)

| 目录 | 说明 |
|------|------|
| `examples/frontend/flutter/flutter/` | Flutter/Dart 示例项目 |
