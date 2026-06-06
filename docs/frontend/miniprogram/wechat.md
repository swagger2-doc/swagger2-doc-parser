# 微信小程序项目支持

## 配置文件

```javascript
export default {
  DEFINITION_FILE_EXT: 'js',
  shouldGenDefinition: false,
  classTmpl(ClassName, ClassMethods, REFS) {
    return `
const request = require('../../utils/request');
${REFS}

class ${ClassName} {
${ClassMethods}
}

module.exports = new ${ClassName}();`;
  },
  methodTmpl(api) {
    // 生成微信小程序 API 方法
  },
};
```

## 使用方式

```bash
swagger2-doc-parser gen -c ./config.js -o ./api
---

## 示例项目

查看完整的示例项目：[微信小程序](examples/frontend/miniprogram/wechat/)

| 目录 | 说明 |
|------|------|
| `examples/frontend/miniprogram/wechat/` | 微信小程序示例项目 |
