# MCP Server 支持

swagger2-doc-mcp 是基于 swagger2-doc-parser 构建的 MCP (Model Context Protocol) Server。

## 安装

```bash
cd swagger2-doc-mcp
npm install
npm run build
```

## 配置

在 MCP 客户端配置文件中添加：

```json
{
  "mcpServers": {
    "swagger2-doc": {
      "command": "node",
      "args": ["/path/to/swagger2-doc-mcp/build/index.js"]
    }
  }
}
```

## 可用工具

### fetch - 获取 Swagger 文档

参数：
- `url`: Swagger API 文档 URL
- `target`: 本地保存路径

### gen - 生成代码

参数：
- `config`: 配置文件路径
- `source`: Swagger API 文档 JSON 文件路径
- `output`: 输出目录

## 使用示例

在 AI 对话中：

```
请获取 https://api.example.com/v2/api-docs 的文档，并用 config.js 配置生成代码到 ./api 目录