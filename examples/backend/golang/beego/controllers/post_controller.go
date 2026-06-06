package controllers

import (
	beego "github.com/beego/beego/v2/server/web"

	"github.com/swagger2-doc/golang-beego-api-server/services"
)

type PostController struct {
	beego.Controller
	service *services.PostService
}

func NewPostController() *PostController {
	return &PostController{
		service: services.NewPostService(),
	}
}

func (c *PostController) URLMapping() {
	c.Mapping("Post", c.Post)
	c.Mapping("GetOne", c.GetOne)
	c.Mapping("GetAll", c.GetAll)
	c.Mapping("Put", c.Put)
	c.Mapping("Delete", c.Delete)
}

// Post 创建岗位
// @router / [post]
func (c *PostController) Post() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// GetOne 根据ID获取岗位
// @router /:id [get]
func (c *PostController) GetOne() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// GetAll 获取岗位列表
// @router / [get]
func (c *PostController) GetAll() {
	posts, err := c.service.GetPage()
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 500, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 200, "msg": "success", "data": posts}
	c.ServeJSON()
}

// Put 更新岗位
// @router /:id [put]
func (c *PostController) Put() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// Delete 删除岗位
// @router /:id [delete]
func (c *PostController) Delete() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}
