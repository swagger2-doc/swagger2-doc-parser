package controllers

import (
	"encoding/json"
	"strconv"

	beego "github.com/beego/beego/v2/server/web"

	"github.com/swagger2-doc/golang-beego-api-server/models"
	"github.com/swagger2-doc/golang-beego-api-server/services"
)

type RoleController struct {
	beego.Controller
	service *services.RoleService
}

func NewRoleController() *RoleController {
	return &RoleController{
		service: services.NewRoleService(),
	}
}

func (c *RoleController) URLMapping() {
	c.Mapping("Post", c.Post)
	c.Mapping("GetOne", c.GetOne)
	c.Mapping("GetAll", c.GetAll)
	c.Mapping("Put", c.Put)
	c.Mapping("Delete", c.Delete)
}

// Post 创建角色
// @router / [post]
func (c *RoleController) Post() {
	var role models.SysRole
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &role); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 400, "msg": "Invalid request body"}
		c.ServeJSON()
		return
	}
	if err := c.service.Create(&role); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 500, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": role.RoleId}
	c.ServeJSON()
}

// GetOne 根据ID获取角色
// @router /:id [get]
func (c *RoleController) GetOne() {
	id, err := strconv.ParseInt(c.Ctx.Input.Param(":id"), 10, 64)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 400, "msg": "Invalid id"}
		c.ServeJSON()
		return
	}
	role, err := c.service.GetByID(id)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 404, "msg": "Not found"}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": role}
	c.ServeJSON()
}

// GetAll 获取角色列表
// @router / [get]
func (c *RoleController) GetAll() {
	roles, err := c.service.GetPage()
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 500, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": roles}
	c.ServeJSON()
}

// Put 更新角色
// @router /:id [put]
func (c *RoleController) Put() {
	id, err := strconv.ParseInt(c.Ctx.Input.Param(":id"), 10, 64)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 400, "msg": "Invalid id"}
		c.ServeJSON()
		return
	}
	var body map[string]interface{}
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &body); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 400, "msg": "Invalid request body"}
		c.ServeJSON()
		return
	}
	if err := c.service.Update(id, body); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 500, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success"}
	c.ServeJSON()
}

// Delete 删除角色
// @router /:id [delete]
func (c *RoleController) Delete() {
	id, err := strconv.ParseInt(c.Ctx.Input.Param(":id"), 10, 64)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 400, "msg": "Invalid id"}
		c.ServeJSON()
		return
	}
	if err := c.service.Delete(id); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 500, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success"}
	c.ServeJSON()
}
