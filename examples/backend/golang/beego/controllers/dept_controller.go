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

// Post Create department
// @Summary Create department
// @Tags DeptController
// @Accept json
// @Produce json
// @Param body body models.SysDept true "Department info"
// @Success 200 {object} map[string]interface{} "code:200, msg:success, data:dept_id"
// @Failure 400 {object} map[string]interface{} "Invalid request body"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/depts [post]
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

// GetOne Get department by ID
// @Summary Get department by ID
// @Tags DeptController
// @Accept json
// @Produce json
// @Param id path int true "Department ID"
// @Success 200 {object} models.SysDept "Success"
// @Failure 400 {object} map[string]interface{} "Invalid id"
// @Failure 404 {object} map[string]interface{} "Not found"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/depts/{id} [get]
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

// GetAll Get department tree
// @Summary Get department tree
// @Tags DeptController
// @Accept json
// @Produce json
// @Success 200 {object} []models.SysDept "Success"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/depts [get]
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

// Put Update department
// @Summary Update department
// @Tags DeptController
// @Accept json
// @Produce json
// @Param id path int true "Department ID"
// @Param body body object true "Update fields"
// @Success 200 {object} map[string]interface{} "code:200, msg:success"
// @Failure 400 {object} map[string]interface{} "Invalid request"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/depts/{id} [put]
func (c *DeptController) Put() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// Delete Delete department
// @Summary Delete department
// @Tags DeptController
// @Accept json
// @Produce json
// @Param id path int true "Department ID"
// @Success 200 {object} map[string]interface{} "code:200, msg:success"
// @Failure 400 {object} map[string]interface{} "Invalid request"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/depts/{id} [delete]
func (c *DeptController) Delete() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}
