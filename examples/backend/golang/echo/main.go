package main

import (
	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"

	"github.com/swagger2-doc/golang-echo-api-server/controllers"
	"github.com/swagger2-doc/golang-echo-api-server/dao"
)

func main() {
	dao.InitDB()

	e := echo.New()
	e.Use(middleware.Logger())
	e.Use(middleware.Recover())

	// Health check
	e.GET("/health", func(c echo.Context) error {
		return c.JSON(200, map[string]string{"status": "ok"})
	})

	// User routes
	userCtrl := controllers.NewUserController()
	u := e.Group("/api/user")
	{
		u.GET("/page", userCtrl.GetPage)
		u.GET("/:id", userCtrl.GetByID)
		u.POST("", userCtrl.Create)
		u.PUT("/:id", userCtrl.Update)
		u.DELETE("/:id", userCtrl.Delete)
	}

	// Role routes
	roleCtrl := controllers.NewRoleController()
	ro := e.Group("/api/role")
	{
		ro.GET("/page", roleCtrl.GetPage)
		ro.GET("/:id", roleCtrl.GetByID)
		ro.POST("", roleCtrl.Create)
		ro.PUT("/:id", roleCtrl.Update)
		ro.DELETE("/:id", roleCtrl.Delete)
	}

	// Dept routes
	deptCtrl := controllers.NewDeptController()
	d := e.Group("/api/dept")
	{
		d.GET("/tree", deptCtrl.GetTree)
		d.GET("/:id", deptCtrl.GetByID)
		d.POST("", deptCtrl.Create)
	}

	// Menu routes
	menuCtrl := controllers.NewMenuController()
	m := e.Group("/api/menu")
	{
		m.GET("/tree", menuCtrl.GetTree)
		m.GET("/:id", menuCtrl.GetByID)
	}

	// Post routes
	postCtrl := controllers.NewPostController()
	p := e.Group("/api/post")
	{
		p.GET("/page", postCtrl.GetPage)
	}

	e.Logger.Fatal(e.Start(":8080"))
}
