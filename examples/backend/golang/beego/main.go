package main

import (
	beego "github.com/beego/beego/v2/server/web"

	"github.com/swagger2-doc/golang-beego-api-server/controllers"
	"github.com/swagger2-doc/golang-beego-api-server/dao"
)

func main() {
	// 初始化 MySQL 数据库连接
	dao.InitDB()

	// 实例化 Controller
	userCtrl := controllers.NewUserController()
	roleCtrl := controllers.NewRoleController()
	deptCtrl := controllers.NewDeptController()
	menuCtrl := controllers.NewMenuController()
	postCtrl := controllers.NewPostController()

	// 注册 API 路由（Namespace）
	ns := beego.NewNamespace("/api",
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

	// 启动 Beego 应用（默认监听 :8080）
	beego.Run()
}
