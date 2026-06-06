package main

import (
	"github.com/gin-gonic/gin"
	"github.com/swagger2-doc/golang-gin-api-server/controllers"
	"github.com/swagger2-doc/golang-gin-api-server/dao"
)

func main() {
	dao.InitDB()

	r := gin.Default()

	// user routes
	u := r.Group("/api/user")
	{
		u.GET("/page", controllers.GetUserPage)
		u.GET("/list", controllers.ListUsers)
		u.GET("/:id", controllers.GetUserByID)
		u.POST("", controllers.CreateUser)
		u.PUT("", controllers.UpdateUser)
		u.DELETE("/:id", controllers.DeleteUser)
	}

	// role routes
	ro := r.Group("/api/role")
	{
		ro.GET("/page", controllers.GetRolePage)
		ro.GET("/list", controllers.ListRoles)
		ro.GET("/:id", controllers.GetRoleByID)
		ro.POST("", controllers.CreateRole)
		ro.PUT("", controllers.UpdateRole)
		ro.DELETE("/:id", controllers.DeleteRole)
	}

	// dept routes
	d := r.Group("/api/dept")
	{
		d.GET("/tree", controllers.GetDeptTree)
		d.GET("/:id", controllers.GetDeptByID)
		d.POST("", controllers.CreateDept)
	}

	// menu routes
	m := r.Group("/api/menu")
	{
		m.GET("/tree", controllers.GetMenuTree)
		m.GET("/:id", controllers.GetMenuByID)
	}

	// post routes
	p := r.Group("/api/post")
	{
		p.GET("/page", controllers.GetPostPage)
		p.GET("/list", controllers.ListPosts)
	}

	r.Run(":8080")
}
