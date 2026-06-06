# SpringCloud 项目支持

## 框架简介

Spring Cloud 是基于 Spring Boot 的一套微服务解决方案，提供服务发现、配置管理、负载均衡、熔断器等完整微服务基础设施。与 Spring Boot 不同，Spring Cloud 项目通常包含多个微服务模块，各模块通过 Feign、RestTemplate 等方式进行服务间通信，并由 OpenFeign 声明式 HTTP 客户端调用下游接口。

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
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;
${REFS}
@FeignClient(name = "service-${ClassName.toLowerCase()}")
public interface ${ClassName} {
  ${ClassMethods}
}`;
  },
  methodTmpl(api) {
    // 生成 SpringCloud Feign Client 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./src/main/java/com/example/feign
```

## 示例项目

查看完整的示例项目：[SpringCloud](examples/backend/java/springcloud/)

| 目录 | 说明 |
|------|------|
| `examples/backend/java/springcloud/` | SpringCloud 项目示例 |
