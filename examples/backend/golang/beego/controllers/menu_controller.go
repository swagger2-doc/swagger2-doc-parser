package controllers

import (
	"strconv"

	beego "github.com/beego/beego/v2/server/web"

	"github.com/swagger2-doc/golang-beego-api-server/services"
)

type MenuController struct {
	beego.Controller
	service *services.MenuService
}

func NewMenuController() *MenuController {
	return &MenuController{
		service: services.NewMenuService(),
	}
}

func (c *MenuController) URLMapping() {
	c.Mapping("Post", c.Post)
	c.Mapping("GetOne", c.GetOne)
	c.Mapping("GetAll", c.GetAll)
	c.Mapping("Put", c.Put)
	c.Mapping("Delete", c.Delete)
}

// Post 创建菜单
// @router / [post]
func (c *MenuController) Post() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// GetOne 根据ID获取菜单
// @router /:id [get]
func (c *MenuController) GetOne() {
	id, err := strconv.ParseInt(c.Ctx.Input.Param(":id"), 10, 64)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 400, "msg": "Invalid id"}
		c.ServeJSON()
		return
	}
	menu, err := c.service.GetByID(id)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 404, "msg": "Not found"}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": menu}
	c.ServeJSON()
}

// GetAll 获取菜单树
// @router / [get]
func (c *MenuController) GetAll() {
	menus, err := c.service.GetTree()
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 500, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": menus}
	c.ServeJSON()
}

// Put 更新菜单
// @router /:id [put]
func (c *MenuController) Put() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// Delete 删除菜单
// @router /:id [delete]
func (c *MenuController) Delete() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}
