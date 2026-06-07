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

// Post Create role
// @Summary Create role
// @Tags RoleController
// @Accept json
// @Produce json
// @Param body body models.SysRole true "Role info"
// @Success 200 {object} map[string]interface{} "code:200, msg:success, data:role_id"
// @Failure 400 {object} map[string]interface{} "Invalid request body"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/roles [post]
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

// GetOne Get role by ID
// @Summary Get role by ID
// @Tags RoleController
// @Accept json
// @Produce json
// @Param id path int true "Role ID"
// @Success 200 {object} models.SysRole "Success"
// @Failure 400 {object} map[string]interface{} "Invalid id"
// @Failure 404 {object} map[string]interface{} "Not found"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/roles/{id} [get]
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

// GetAll Get role list
// @Summary Get role list
// @Tags RoleController
// @Accept json
// @Produce json
// @Success 200 {object} []models.SysRole "Success"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/roles [get]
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

// Put Update role
// @Summary Update role
// @Tags RoleController
// @Accept json
// @Produce json
// @Param id path int true "Role ID"
// @Param body body object true "Update fields"
// @Success 200 {object} map[string]interface{} "code:200, msg:success"
// @Failure 400 {object} map[string]interface{} "Invalid request"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/roles/{id} [put]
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

// Delete Delete role
// @Summary Delete role
// @Tags RoleController
// @Accept json
// @Produce json
// @Param id path int true "Role ID"
// @Success 200 {object} map[string]interface{} "code:200, msg:success"
// @Failure 400 {object} map[string]interface{} "Invalid id"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/roles/{id} [delete]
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
