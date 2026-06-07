package main

import (
	beego "github.com/beego/beego/v2/server/web"

	"github.com/swagger2-doc/golang-beego-api-server/dao"
	_ "github.com/swagger2-doc/golang-beego-api-server/docs"
	"github.com/swagger2-doc/golang-beego-api-server/router"
)

// @title           Swagger2Doc - Beego API
// @version         1.0.0
// @description     Beego + GORM 示例项目 API 文档
// @termsOfService  http://swagger.io/terms/

// @contact.name   Swagger2Doc Team
// @contact.url    http://swagger2doc.com
// @contact.email  support@swagger2doc.com

// @license.name  Apache 2.0
// @license.url   http://www.apache.org/licenses/LICENSE-2.0.html

// @host      localhost:8080
// @BasePath  /api/v1

// @securityDefinitions.basic  BasicAuth

// @externalDocs.description  OpenAPI
// @externalDocs.url          https://swagger.io/resources/open-api/
func main() {
	// 初始化 MySQL 数据库连接
	dao.InitDB()

	// 注册路由
	router.SetupRouter()

	// 启动 Beego 应用（默认监听 :8080）
	beego.Run()
}
