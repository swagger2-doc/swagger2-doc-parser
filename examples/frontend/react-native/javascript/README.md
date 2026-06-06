# React Native JavaScript API 客户端示例

使用 swagger2-doc-parser 为 React Native 项目生成 JavaScript API 客户端代码。

## 使用步骤

```bash
npm install
swagger2-doc-parser fetch https://your-api-server.com/v2/api-docs -d api-doc.json
swagger2-doc-parser gen -c config.js -d api-doc.json -o src/api