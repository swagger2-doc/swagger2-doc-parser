# Flutter API 客户端示例

使用 swagger2-doc-parser 为 Flutter 项目生成 Dart API 客户端代码。

## 使用步骤

1. 获取 Swagger API 文档：

```bash
swagger2-doc-parser fetch https://your-api-server.com/v2/api-docs -d api-doc.json
```

2. 使用本目录下的 `config.dart.js` 生成代码：

```bash
swagger2-doc-parser gen -c config.dart.js -d api-doc.json -o lib/controllers
```

3. 将 `lib/services/api_service.dart` 添加到您的 Flutter 项目中。

## 项目结构

```
flutter/
├── config.dart.js          # swagger2-doc-parser 配置文件
├── lib/
│   ├── controllers/        # 生成的 API 控制器（输出目录）
│   │   └── definitions/    # 生成的实体定义（如启用）
│   └── services/
│       └── api_service.dart # HTTP 请求服务基础类
├── pubspec.yaml            # Flutter 项目配置
└── README.md