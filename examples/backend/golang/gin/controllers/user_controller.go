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

// GetUserPage  godoc
// @Summary      获取用户分页列表
// @Description  分页查询系统用户
// @Tags        UserController
// @Accept      json
// @Produce     json
// @Success     200 {object} response.Response{data=[]models.SysUser}
// @Router      /api/v1/user/page [get]
func GetUserPage(c *gin.Context) {
	users, err := userSvc.GetPage()
	if err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": users})
}

// GetUserByID  godoc
// @Summary      根据ID获取用户
// @Description  根据用户ID获取用户详细信息
// @Tags        UserController
// @Accept      json
// @Produce     json
// @Param       id path int true "用户ID"
// @Success     200 {object} response.Response{data=models.SysUser}
// @Failure     404 {object} response.Response
// @Router      /api/v1/user/{id} [get]
func GetUserByID(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	u, err := userSvc.GetByID(id)
	if err != nil {
		c.JSON(404, gin.H{"code": 404, "msg": "not found"})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": u})
}

// CreateUser  godoc
// @Summary      创建用户
// @Description  创建新用户
// @Tags        UserController
// @Accept      json
// @Produce     json
// @Param       user body models.User true "用户信息"
// @Success     200 {object} response.Response
// @Router      /api/v1/user [post]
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

// UpdateUser  godoc
// @Summary      更新用户
// @Description  更新用户信息
// @Tags        UserController
// @Accept      json
// @Produce     json
// @Param       user body models.User true "用户信息"
// @Success     200 {object} response.Response
// @Router      /api/v1/user [put]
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

// DeleteUser  godoc
// @Summary      删除用户
// @Description  根据ID删除用户（软删除）
// @Tags        UserController
// @Accept      json
// @Produce     json
// @Param       id path int true "用户ID"
// @Success     200 {object} response.Response
// @Router      /api/v1/user/{id} [delete]
func DeleteUser(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	if err := userSvc.Delete(id); err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "msg": "deleted"})
}

// ListUsers  godoc
// @Summary      获取用户列表
// @Description  获取所有未删除的用户列表
// @Tags        UserController
// @Accept      json
// @Produce     json
// @Success     200 {object} response.Response{data=[]models.SysUser}
// @Router      /api/v1/user/list [get]
func ListUsers(c *gin.Context) { GetUserPage(c) }

// ========== Role ==========

// GetRolePage  godoc
// @Summary      获取角色分页列表
// @Tags        RoleController
// @Accept      json
// @Produce     json
// @Success     200 {object} response.Response{data=[]models.SysRole}
// @Router      /api/v1/role/page [get]
func GetRolePage(c *gin.Context) {
	roles, err := roleSvc.GetPage()
	if err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": roles})
}

// GetRoleByID  godoc
// @Summary      根据ID获取角色
// @Tags        RoleController
// @Param       id path int true "角色ID"
// @Success     200 {object} response.Response{data=models.SysRole}
// @Failure     404 {object} response.Response
// @Router      /api/v1/role/{id} [get]
func GetRoleByID(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	r, err := roleSvc.GetByID(id)
	if err != nil {
		c.JSON(404, gin.H{"code": 404, "msg": "not found"})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": r})
}

// CreateRole  godoc
// @Summary      创建角色
// @Tags        RoleController
// @Accept      json
// @Produce     json
// @Param       role body models.Role true "角色信息"
// @Success     200 {object} response.Response
// @Router      /api/v1/role [post]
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

// UpdateRole  godoc
// @Summary      更新角色
// @Tags        RoleController
// @Accept      json
// @Produce     json
// @Param       role body models.Role true "角色信息"
// @Success     200 {object} response.Response
// @Router      /api/v1/role [put]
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

// DeleteRole  godoc
// @Summary      删除角色
// @Tags        RoleController
// @Param       id path int true "角色ID"
// @Success     200 {object} response.Response
// @Router      /api/v1/role/{id} [delete]
func DeleteRole(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	if err := roleSvc.Delete(id); err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0})
}

// ListRoles  godoc
// @Summary      获取角色列表
// @Tags        RoleController
// @Success     200 {object} response.Response{data=[]models.SysRole}
// @Router      /api/v1/role/list [get]
func ListRoles(c *gin.Context) { GetRolePage(c) }

// ========== Dept ==========

// GetDeptTree  godoc
// @Summary      获取部门树
// @Tags        DeptController
// @Success     200 {object} response.Response{data=[]models.SysDept}
// @Router      /api/v1/dept/tree [get]
func GetDeptTree(c *gin.Context) {
	depts, err := deptSvc.GetTree()
	if err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": depts})
}

// GetDeptByID  godoc
// @Summary      根据ID获取部门
// @Tags        DeptController
// @Param       id path int true "部门ID"
// @Success     200 {object} response.Response{data=models.SysDept}
// @Failure     404 {object} response.Response
// @Router      /api/v1/dept/{id} [get]
func GetDeptByID(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	d, err := deptSvc.GetByID(id)
	if err != nil {
		c.JSON(404, gin.H{"code": 404, "msg": "not found"})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": d})
}

// CreateDept  godoc
// @Summary      创建部门
// @Tags        DeptController
// @Accept      json
// @Produce     json
// @Param       dept body models.Dept true "部门信息"
// @Success     200 {object} response.Response
// @Router      /api/v1/dept [post]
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

// GetMenuTree  godoc
// @Summary      获取菜单树
// @Tags        MenuController
// @Success     200 {object} response.Response{data=[]models.SysMenu}
// @Router      /api/v1/menu/tree [get]
func GetMenuTree(c *gin.Context) {
	menus, err := menuSvc.GetTree()
	if err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": menus})
}

// GetMenuByID  godoc
// @Summary      根据ID获取菜单
// @Tags        MenuController
// @Param       id path int true "菜单ID"
// @Success     200 {object} response.Response{data=models.SysMenu}
// @Failure     404 {object} response.Response
// @Router      /api/v1/menu/{id} [get]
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

// GetPostPage  godoc
// @Summary      获取岗位分页列表
// @Tags        PostController
// @Success     200 {object} response.Response{data=[]models.SysPost}
// @Router      /api/v1/post/page [get]
func GetPostPage(c *gin.Context) {
	posts, err := postSvc.GetPage()
	if err != nil {
		c.JSON(500, gin.H{"code": 500, "msg": err.Error()})
		return
	}
	c.JSON(200, gin.H{"code": 0, "data": posts})
}

// ListPosts  godoc
// @Summary      获取岗位列表
// @Tags        PostController
// @Success     200 {object} response.Response{data=[]models.SysPost}
// @Router      /api/v1/post/list [get]
func ListPosts(c *gin.Context) { GetPostPage(c) }
