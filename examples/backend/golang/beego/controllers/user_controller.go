package controllers

import (
	"encoding/json"
	"strconv"

	beego "github.com/beego/beego/v2/server/web"

	"github.com/swagger2-doc/golang-beego-api-server/models"
	"github.com/swagger2-doc/golang-beego-api-server/services"
)

type UserController struct {
	beego.Controller
	service *services.UserService
}

func NewUserController() *UserController {
	return &UserController{
		service: services.NewUserService(),
	}
}

func (c *UserController) URLMapping() {
	c.Mapping("Post", c.Post)
	c.Mapping("GetOne", c.GetOne)
	c.Mapping("GetAll", c.GetAll)
	c.Mapping("Put", c.Put)
	c.Mapping("Delete", c.Delete)
}

// Post 创建用户
// @router / [post]
func (c *UserController) Post() {
	var user models.SysUser
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &user); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 400, "msg": "Invalid request body"}
		c.ServeJSON()
		return
	}
	if err := c.service.Create(&user); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 500, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": user.UserId}
	c.ServeJSON()
}

// GetOne 根据ID获取用户
// @router /:id [get]
func (c *UserController) GetOne() {
	id, err := strconv.ParseInt(c.Ctx.Input.Param(":id"), 10, 64)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 400, "msg": "Invalid id"}
		c.ServeJSON()
		return
	}
	user, err := c.service.GetByID(id)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 404, "msg": "Not found"}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": user}
	c.ServeJSON()
}

// GetAll 获取用户列表
// @router / [get]
func (c *UserController) GetAll() {
	users, err := c.service.GetPage()
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 500, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": users}
	c.ServeJSON()
}

// Put 更新用户
// @router /:id [put]
func (c *UserController) Put() {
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

// Delete 删除用户
// @router /:id [delete]
func (c *UserController) Delete() {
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
