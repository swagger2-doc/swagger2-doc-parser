# AI Skills 支持

swagger2-doc-skills 提供了 AI 技能包，帮助 AI 编程助手更好地使用 swagger2-doc-parser 生成 API 客户端代码。

---

## 📋 目录

- [技能列表](#技能列表)
- [安装配置](#安装配置)
  - [Cline 配置](#1-cline-配置)
  - [Claude Code 配置](#2-claude-code-配置)
  - [Cursor/Codex 配置](#3-cursorcodex-配置)
  - [Trae 配置](#4-trae-配置)
- [使用示例](#使用示例)

---

## 技能列表

### swagger2-doc-gen

根据 Swagger/OpenAPI 文档生成指定语言的 API 客户端代码。

**参数：**
- `language`: 目标语言 (dart, typescript, javascript, java, go, python)
- `framework`: 目标框架 (flutter, react, vue, springboot, gin, flask, express)
- `config`: 自定义配置

### swagger2-doc-fetch

从远程 URL 获取 Swagger 文档到本地。

**参数：**
- `url`: Swagger API 文档 URL
- `output`: 本地输出路径

---

## 安装配置

### 前提条件

```bash
# 1. 安装 swagger2-doc-parser
npm install -g swagger2-doc-parser

# 2. 克隆 Skills 项目（feature-ts 分支）
git clone -b feature-ts https://gitee.com/swagger2-doc/swagger2-doc-skills.git

# 3. 克隆 MCP Server 项目（feature-ts 分支）
git clone -b feature-ts https://gitee.com/swagger2-doc/swagger2-doc-mcp.git
cd swagger2-doc-mcp
npm install
npm run build
```

### 1. Cline 配置

在 VS Code 中打开 Cline 设置，编辑 `cline_mcp_settings.json`：

```json
{
  "mcpServers": {
    "swagger2-doc": {
      "command": "node",
      "args": ["/path/to/swagger2-doc-mcp/build/index.js"],
      "alwaysAllow": ["fetch", "gen"]
    }
  }
}
```

> **提示**：将 `/path/to/swagger2-doc-mcp/` 替换为实际路径。

**使用 Skills：**

将 `swagger2-doc-skills/` 目录下的 `.mdc` 文件复制到项目的 `.clinerules/` 目录：

```bash
cp /path/to/swagger2-doc-skills/*.mdc /your-project/.clinerules/
```

或在 Cline 设置中添加 Skills 目录路径。

Cline 会自动识别 `.clinerules/` 目录下的 `swagger2-doc-gen.mdc` 和 `swagger2-doc-fetch.mdc` 文件。

在对话中直接使用：

```
请帮我获取 http://localhost:8080/api-json 的文档
```

```
请用 swagger2-doc-gen 技能，为 http://localhost:8080/api-json 生成 Flutter 客户端代码
```

### 2. Claude Code 配置

**方式一：MCP Server（推荐）**

编辑 `~/.claude/claude_desktop_config.json` 或项目根目录的 `.claude/settings.json`：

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

**方式二：CLI 命令**

在 Claude Code 终端中直接使用 CLI：

```bash
# 获取文档
swagger2-doc-parser fetch http://localhost:8080/api-json -d ./api-doc.json

# 生成代码
swagger2-doc-parser gen -c ./config.js -o ./src/api -d ./api-doc.json
```

### 3. Cursor/Codex 配置

**编辑 `.cursor/mcp.json`：**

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

**使用 Skills（导入规则）：**

将 `swagger2-doc-skills/` 中的 `.mdc` 规则文件导入到项目的 `.cursor/rules/` 目录：

```bash
mkdir -p .cursor/rules
cp /path/to/swagger2-doc-skills/swagger2-doc-gen.mdc .cursor/rules/
cp /path/to/swagger2-doc-skills/swagger2-doc-fetch.mdc .cursor/rules/
```

在 Cursor/Codex 的 Rules 设置中添加以上文件，AI 即可识别并自动应用技能。

### 4. Trae 配置

**方式一：自定义工具**

在 Trae 的插件/工具配置中添加自定义 MCP Server：

1. 打开 Trae → 设置 → 工具/MCP
2. 添加新工具：
   - 名称：`swagger2-doc`
   - 命令：`node /path/to/swagger2-doc-mcp/build/index.js`
3. 保存后可直接在对话中使用

**方式二：Skills 规则**

将 `swagger2-doc-skills/` 中的 `.mdc` 文件导入到 Trae 的知识库或自定义规则中：

1. 打开 Trae → 知识库/自定义指令
2. 导入 `swagger2-doc-gen.mdc` 和 `swagger2-doc-fetch.mdc`
3. 在对话中引用这些规则

---

## 使用示例

### 在 AI 编程助手中

```
请使用 swagger2-doc-fetch 获取 http://localhost:8080/api-json 的文档，
然后用 swagger2-doc-gen 生成 Flutter 客户端代码，输出到 lib/controllers/
```

### 实际执行步骤

```bash
# AI 助手会自动执行以下操作：

# 1. 获取文档
swagger2-doc-parser fetch http://localhost:8080/api-json -d ./api-doc.json

# 2. 使用 Flutter 配置生成代码
swagger2-doc-parser gen -c ./examples/frontend/flutter/flutter/config.dart.js \
  -o ./lib/controllers -d ./api-doc.json

# 3. 代码生成完成
# 📁 lib/controllers/
#    ├── UserController.dart
#    ├── RoleController.dart
#    ├── DeptController.dart
#    ├── MenuController.dart
#    ├── PostController.dart
#    └── definitions/
```

---

## Skills 项目地址

- **Skills 仓库**：[https://gitee.com/swagger2-doc/swagger2-doc-skills](https://gitee.com/swagger2-doc/swagger2-doc-skills)（`feature-ts` 分支）
- **MCP Server 仓库**：[https://gitee.com/swagger2-doc/swagger2-doc-mcp](https://gitee.com/swagger2-doc/swagger2-doc-mcp)（`feature-ts` 分支）
- **Parser 仓库**：[https://gitee.com/swagger2-doc/swagger2-doc-parser](https://gitee.com/swagger2-doc/swagger2-doc-parser)（`feature-ts` 分支）