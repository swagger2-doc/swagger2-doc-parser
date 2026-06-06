# SpringBoot 项目支持

## 配置文件

创建 `config.js`:

```javascript
export default {
  DEFINITION_FILE_EXT: 'java',
  shouldGenDefinition: true,
  definitionClassTmpl(CLASS_NAME, CLASS_REFS, PROPERTIES) {
    return `
package com.example.entity;
${CLASS_REFS}
public class ${CLASS_NAME} {
  ${PROPERTIES}
}`;
  },
  definitionPropertiesTmpl(definition) {
    // 生成 Java 实体属性
  },
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
package com.example.api;
import org.springframework.web.bind.annotation.*;
${REFS}
@RestController
public class ${ClassName} {
  ${ClassMethods}
}`;
  },
  methodTmpl(api) {
    // 生成 SpringBoot Controller 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./src/main/java/com/example/api
## 示例项目

查看完整的示例项目：[SpringBoot](examples/backend/java/springboot/java-server/)

| 目录 | 说明 |
|------|------|
| `examples/backend/java/springboot/java-server/` | SpringBoot 项目示例 |
