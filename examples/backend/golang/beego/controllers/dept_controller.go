package controllers

import (
	"encoding/json"
	"strconv"

	beego "github.com/beego/beego/v2/server/web"

	"github.com/swagger2-doc/golang-beego-api-server/models"
	"github.com/swagger2-doc/golang-beego-api-server/services"
)

type DeptController struct {
	beego.Controller
	service *services.DeptService
}

func NewDeptController() *DeptController {
	return &DeptController{
		service: services.NewDeptService(),
	}
}

func (c *DeptController) URLMapping() {
	c.Mapping("Post", c.Post)
	c.Mapping("GetOne", c.GetOne)
	c.Mapping("GetAll", c.GetAll)
	c.Mapping("Put", c.Put)
	c.Mapping("Delete", c.Delete)
}

// Post 创建部门
// @router / [post]
func (c *DeptController) Post() {
	var dept models.SysDept
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &dept); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 400, "msg": "Invalid request body"}
		c.ServeJSON()
		return
	}
	if err := c.service.Create(&dept); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 500, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": dept.DeptId}
	c.ServeJSON()
}

// GetOne 根据ID获取部门
// @router /:id [get]
func (c *DeptController) GetOne() {
	id, err := strconv.ParseInt(c.Ctx.Input.Param(":id"), 10, 64)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 400, "msg": "Invalid id"}
		c.ServeJSON()
		return
	}
	dept, err := c.service.GetByID(id)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 404, "msg": "Not found"}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": dept}
	c.ServeJSON()
}

// GetAll 获取部门树
// @router / [get]
func (c *DeptController) GetAll() {
	depts, err := c.service.GetTree()
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 500, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": depts}
	c.ServeJSON()
}

// Put 更新部门
// @router /:id [put]
func (c *DeptController) Put() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// Delete 删除部门
// @router /:id [delete]
func (c *DeptController) Delete() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}
