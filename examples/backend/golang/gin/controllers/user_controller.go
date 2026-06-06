package controllers

import (
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/swagger2-doc/golang-gin-api-server/models"
	"github.com/swagger2-doc/golang-gin-api-server/services"
)

var userSvc = &services.UserService{}
var roleSvc = &services.RoleService{}
var deptSvc = &services.DeptService{}
var menuSvc = &services.MenuService{}
var postSvc = &services.PostService{}

// ========== User ==========

func GetUserPage(c *gin.Context) {
	users, err := userSvc.GetPage()
	if err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": users})
}

func GetUserByID(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	u, err := userSvc.GetByID(id)
	if err != nil {
		c.JSON(404, gin.H{"code": 404, "msg": "not found"})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": u})
}

func CreateUser(c *gin.Context) {
	var u models.User
	if err := c.ShouldBindJSON(&u); err != nil {
		c.JSON(400, gin.H{"code": 400, "msg": err.Error()})
		return
	}
	if err := userSvc.Create(&u); err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "msg": "created"})
}

func UpdateUser(c *gin.Context) {
	var u models.User
	if err := c.ShouldBindJSON(&u); err != nil {
		c.JSON(400, gin.H{"code": 400, "msg": err.Error()})
		return
	}
	if err := userSvc.Update(&u); err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "msg": "updated"})
}

func DeleteUser(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	if err := userSvc.Delete(id); err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "msg": "deleted"})
}

func ListUsers(c *gin.Context) { GetUserPage(c) }

// ========== Role ==========

func GetRolePage(c *gin.Context) {
	roles, err := roleSvc.GetPage()
	if err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": roles})
}

func GetRoleByID(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	r, err := roleSvc.GetByID(id)
	if err != nil {
		c.JSON(404, gin.H{"code": 404, "msg": "not found"})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": r})
}

func CreateRole(c *gin.Context) {
	var r models.Role
	if err := c.ShouldBindJSON(&r); err != nil {
		c.JSON(400, gin.H{"code": 400, "msg": err.Error()})
		return
	}
	if err := roleSvc.Create(&r); err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0})
}

func UpdateRole(c *gin.Context) {
	var r models.Role
	if err := c.ShouldBindJSON(&r); err != nil {
		c.JSON(400, gin.H{"code": 400, "msg": err.Error()})
		return
	}
	if err := roleSvc.Update(&r); err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0})
}

func DeleteRole(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	if err := roleSvc.Delete(id); err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0})
}

func ListRoles(c *gin.Context) { GetRolePage(c) }

// ========== Dept ==========

func GetDeptTree(c *gin.Context) {
	depts, err := deptSvc.GetTree()
	if err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": depts})
}

func GetDeptByID(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	d, err := deptSvc.GetByID(id)
	if err != nil {
		c.JSON(404, gin.H{"code": 404, "msg": "not found"})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": d})
}

func CreateDept(c *gin.Context) {
	var d models.Dept
	if err := c.ShouldBindJSON(&d); err != nil {
		c.JSON(400, gin.H{"code": 400, "msg": err.Error()})
		return
	}
	if err := deptSvc.Create(&d); err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0})
}

// ========== Menu ==========

func GetMenuTree(c *gin.Context) {
	menus, err := menuSvc.GetTree()
	if err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": menus})
}

func GetMenuByID(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	m, err := menuSvc.GetByID(id)
	if err != nil {
		c.JSON(404, gin.H{"code": 404, "msg": "not found"})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": m})
}

// ========== Post ==========

func GetPostPage(c *gin.Context) {
	posts, err := postSvc.GetPage()
	if err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": posts})
}

func ListPosts(c *gin.Context) { GetPostPage(c) }
