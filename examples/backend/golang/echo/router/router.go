package router

import (
	"io"
	"os"

	"github.com/labstack/echo/v4"
	echoSwagger "github.com/swaggo/echo-swagger"

	"github.com/swagger2-doc/golang-echo-api-server/controllers"
)

func SetupRouter(e *echo.Echo) {
	// Swagger UI (swaggo)
	e.GET("/swagger-ui/*", echoSwagger.WrapHandler)

	// ReDoc
	e.GET("/redoc", func(c echo.Context) error {
		return c.HTML(200, reDocHTML)
	})

	// Health check
	e.GET("/health", func(c echo.Context) error {
		return c.JSON(200, map[string]string{"status": "ok"})
	})

	// API v1 routes
	v1 := e.Group("/api/v1")

	// API 文档 JSON 规范文件
	v1.GET("/api-docs.json", func(c echo.Context) error {
		f, err := os.Open("docs/swagger.json")
		if err != nil {
			return c.JSON(500, map[string]string{"error": "swagger.json not found"})
		}
		defer f.Close()
		data, _ := io.ReadAll(f)
		return c.JSONBlob(200, data)
	})

	// User routes
	userCtrl := controllers.NewUserController()
	u := v1.Group("/user")
	{
		u.GET("/page", userCtrl.GetPage)
		u.GET("/:id", userCtrl.GetByID)
		u.POST("", userCtrl.Create)
		u.PUT("/:id", userCtrl.Update)
		u.DELETE("/:id", userCtrl.Delete)
	}

	// Role routes
	roleCtrl := controllers.NewRoleController()
	ro := v1.Group("/role")
	{
		ro.GET("/page", roleCtrl.GetPage)
		ro.GET("/:id", roleCtrl.GetByID)
		ro.POST("", roleCtrl.Create)
		ro.PUT("/:id", roleCtrl.Update)
		ro.DELETE("/:id", roleCtrl.Delete)
	}

	// Dept routes
	deptCtrl := controllers.NewDeptController()
	d := v1.Group("/dept")
	{
		d.GET("/tree", deptCtrl.GetTree)
		d.GET("/:id", deptCtrl.GetByID)
		d.POST("", deptCtrl.Create)
	}

	// Menu routes
	menuCtrl := controllers.NewMenuController()
	m := v1.Group("/menu")
	{
		m.GET("/tree", menuCtrl.GetTree)
		m.GET("/:id", menuCtrl.GetByID)
	}

	// Post routes
	postCtrl := controllers.NewPostController()
	p := v1.Group("/post")
	{
		p.GET("/page", postCtrl.GetPage)
	}
}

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
    Redoc.init("/api/v1/api-docs.json", {}, document.getElementById("redoc-container"));
  </script>
</body>
</html>`
