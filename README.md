## swagger-doc-parser

解析swagger2文档的JSON文件，转换为特定语言(ts、js和dart)接口代码。

#### 如何安装？

```bash
git clone https://gitee.com/swagger2-doc/swagger2-doc-parser
cd swagger2-doc-parser
npm install
npm link
```

#### 如何使用？

```bash
swagger2-doc-parser
Usage: swagger2-doc-parser [options] [command]

Options:
  -V, --version          output the version number
  -h, --help             display help for command

Commands:
  fetch [options] <url>  fetch api docs from swagger ui, eg: swagger-java-to-dart fetch http://localhost:8083/v1/v2/api-docs
  gen [options]          gen dart code from api docs, eg: gen -c ./config.js -o ./lib/controllers
  help [command]         display help for command
```

#### JAVA后端选用脚手架【推荐】

需要后端脚手架工具 `springboot-restful-starter`

如果Result需要返回具体结果类，则需要修改Result为范式。

注：参考[Result.java](./java/Result.java "Result.java")。

极为推荐使用 `Result<Order> `之类的用法来返回结果。

#### 示例项目【参考借鉴】

1. java-server // TODO
2. flutter-client // TODO
3. react-js-client // TODO
4. react-ts-client // TODO
5. vue-js-client // TODO
6. vue-ts-client // TODO

#### 联系方式【参与讨论】

1. 微信群 添加WX `liuhong17happy`，备注“Swagger2"，同意后邀请进群

#### 赞助

如果你觉得本项目对你有用，提提意见或者微不足道的赞助，都是对项目作者最大的支持。

| 微信支付                                                                                                                                                | 支付宝支付                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| ![1648617667411.png](https://file+.vscode-resource.vscode-webview.net/Users/hollyliu/work2022/swagger2-doc-parser/image/README/1648617667411.png "微信支付") | ![1648617844315.png](image/README/1648617844315.png) |
