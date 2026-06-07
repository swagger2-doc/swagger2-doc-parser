package router

import (
	"io"
	"os"

	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"

	"github.com/swagger2-doc/golang-gin-api-server/controllers"
)

func SetupRouter(r *gin.Engine) {
	// Swagger UI (swaggo)
	r.GET("/swagger-ui/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))

	// ReDoc
	r.GET("/redoc", func(c *gin.Context) {
		c.Header("Content-Type", "text/html; charset=utf-8")
		c.String(200, reDocHTML)
	})

	// API v1 routes
	v1 := r.Group("/api/v1")

	// API 文档 JSON 规范文件
	v1.GET("/api-docs.json", func(c *gin.Context) {
		f, err := os.Open("docs/swagger.json")
		if err != nil {
			c.JSON(500, gin.H{"error": "swagger.json not found"})
			return
		}
		defer f.Close()
		data, _ := io.ReadAll(f)
		c.Header("Content-Type", "application/json")
		c.String(200, string(data))
	})

	// user routes
	u := v1.Group("/user")
	{
		u.GET("/page", controllers.GetUserPage)
		u.GET("/list", controllers.ListUsers)
		u.GET("/:id", controllers.GetUserByID)
		u.POST("", controllers.CreateUser)
		u.PUT("", controllers.UpdateUser)
		u.DELETE("/:id", controllers.DeleteUser)
	}

	// role routes
	ro := v1.Group("/role")
	{
		ro.GET("/page", controllers.GetRolePage)
		ro.GET("/list", controllers.ListRoles)
		ro.GET("/:id", controllers.GetRoleByID)
		ro.POST("", controllers.CreateRole)
		ro.PUT("", controllers.UpdateRole)
		ro.DELETE("/:id", controllers.DeleteRole)
	}

	// dept routes
	d := v1.Group("/dept")
	{
		d.GET("/tree", controllers.GetDeptTree)
		d.GET("/:id", controllers.GetDeptByID)
		d.POST("", controllers.CreateDept)
	}

	// menu routes
	m := v1.Group("/menu")
	{
		m.GET("/tree", controllers.GetMenuTree)
		m.GET("/:id", controllers.GetMenuByID)
	}

	// post routes
	p := v1.Group("/post")
	{
		p.GET("/page", controllers.GetPostPage)
		p.GET("/list", controllers.ListPosts)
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
