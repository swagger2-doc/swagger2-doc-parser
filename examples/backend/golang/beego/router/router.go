package router

import (
	beego "github.com/beego/beego/v2/server/web"
	"github.com/beego/beego/v2/server/web/context"

	"github.com/swagger2-doc/golang-beego-api-server/controllers"
)

func SetupRouter() {
	// 实例化 Controller
	userCtrl := controllers.NewUserController()
	roleCtrl := controllers.NewRoleController()
	deptCtrl := controllers.NewDeptController()
	menuCtrl := controllers.NewMenuController()
	postCtrl := controllers.NewPostController()

	// Swagger UI (指向 swaggo 生成的 swagger.json)
	beego.Get("/swagger-ui", func(ctx *context.Context) {
		ctx.Output.Header("Content-Type", "text/html; charset=utf-8")
		ctx.Output.Body([]byte(swaggerUIHTML))
	})

	// ReDoc
	beego.Get("/redoc", func(ctx *context.Context) {
		ctx.Output.Header("Content-Type", "text/html; charset=utf-8")
		ctx.Output.Body([]byte(reDocHTML))
	})

	// 注册 API v1 路由（Namespace）
	ns := beego.NewNamespace("/api/v1",
		beego.NSNamespace("/users",
			beego.NSInclude(userCtrl),
		),
		beego.NSNamespace("/roles",
			beego.NSInclude(roleCtrl),
		),
		beego.NSNamespace("/depts",
			beego.NSInclude(deptCtrl),
		),
		beego.NSNamespace("/menus",
			beego.NSInclude(menuCtrl),
		),
		beego.NSNamespace("/posts",
			beego.NSInclude(postCtrl),
		),
	)
	beego.AddNamespace(ns)
}

const swaggerUIHTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Swagger2Doc - API文档</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js" crossorigin></script>
  <script>
    SwaggerUIBundle({
      url: "/swagger/doc.json",
      dom_id: "#swagger-ui",
    });
  </script>
</body>
</html>`

const reDocHTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Swagger2Doc - ReDoc</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/redoc@next/bundles/redoc.css" />
</head>
<body>
  <div id="redoc-container"></div>
  <script src="https://cdn.jsdelivr.net/npm/redoc@next/bundles/redoc.standalone.js"></script>
  <script>
    Redoc.init("/swagger/doc.json", {}, document.getElementById("redoc-container"));
  </script>
</body>
</html>`
