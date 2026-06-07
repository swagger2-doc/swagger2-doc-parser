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

// Post Create menu
// @Summary Create menu
// @Tags MenuController
// @Accept json
// @Produce json
// @Param body body object true "Menu info"
// @Success 200 {object} map[string]interface{} "code:200, msg:success"
// @Failure 400 {object} map[string]interface{} "Invalid request"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/menus [post]
func (c *MenuController) Post() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// GetOne Get menu by ID
// @Summary Get menu by ID
// @Tags MenuController
// @Accept json
// @Produce json
// @Param id path int true "Menu ID"
// @Success 200 {object} models.SysMenu "Success"
// @Failure 400 {object} map[string]interface{} "Invalid id"
// @Failure 404 {object} map[string]interface{} "Not found"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/menus/{id} [get]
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

// GetAll Get menu tree
// @Summary Get menu tree
// @Tags MenuController
// @Accept json
// @Produce json
// @Success 200 {object} []models.SysMenu "Success"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/menus [get]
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

// Put Update menu
// @Summary Update menu
// @Tags MenuController
// @Accept json
// @Produce json
// @Param id path int true "Menu ID"
// @Param body body object true "Update fields"
// @Success 200 {object} map[string]interface{} "code:200, msg:success"
// @Failure 400 {object} map[string]interface{} "Invalid request"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/menus/{id} [put]
func (c *MenuController) Put() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// Delete Delete menu
// @Summary Delete menu
// @Tags MenuController
// @Accept json
// @Produce json
// @Param id path int true "Menu ID"
// @Success 200 {object} map[string]interface{} "code:200, msg:success"
// @Failure 400 {object} map[string]interface{} "Invalid request"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/menus/{id} [delete]
func (c *MenuController) Delete() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}
