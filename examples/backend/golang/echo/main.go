package main

import (
	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"

	"github.com/swagger2-doc/golang-echo-api-server/dao"
	_ "github.com/swagger2-doc/golang-echo-api-server/docs"
	"github.com/swagger2-doc/golang-echo-api-server/router"
)

// @title           Swagger2Doc - Echo API
// @version         1.0.0
// @description     Echo + GORM 示例项目 API 文档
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
	dao.InitDB()

	e := echo.New()
	e.Use(middleware.Logger())
	e.Use(middleware.Recover())

	router.SetupRouter(e)

	e.Logger.Fatal(e.Start(":8080"))
}
