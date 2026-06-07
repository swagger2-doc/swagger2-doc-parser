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

// Post Create post
// @Summary Create post
// @Tags PostController
// @Accept json
// @Produce json
// @Param body body object true "Post info"
// @Success 200 {object} map[string]interface{} "code:200, msg:success"
// @Failure 400 {object} map[string]interface{} "Invalid request"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/posts [post]
func (c *PostController) Post() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// GetOne Get post by ID
// @Summary Get post by ID
// @Tags PostController
// @Accept json
// @Produce json
// @Param id path int true "Post ID"
// @Success 200 {object} models.SysPost "Success"
// @Failure 400 {object} map[string]interface{} "Invalid id"
// @Failure 404 {object} map[string]interface{} "Not found"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/posts/{id} [get]
func (c *PostController) GetOne() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// GetAll Get post list
// @Summary Get post list
// @Tags PostController
// @Accept json
// @Produce json
// @Success 200 {object} []models.SysPost "Success"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/posts [get]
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

// Put Update post
// @Summary Update post
// @Tags PostController
// @Accept json
// @Produce json
// @Param id path int true "Post ID"
// @Param body body object true "Update fields"
// @Success 200 {object} map[string]interface{} "code:200, msg:success"
// @Failure 400 {object} map[string]interface{} "Invalid request"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/posts/{id} [put]
func (c *PostController) Put() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}

// Delete Delete post
// @Summary Delete post
// @Tags PostController
// @Accept json
// @Produce json
// @Param id path int true "Post ID"
// @Success 200 {object} map[string]interface{} "code:200, msg:success"
// @Failure 400 {object} map[string]interface{} "Invalid request"
// @Failure 500 {object} map[string]interface{} "Internal server error"
// @Router /api/v1/posts/{id} [delete]
func (c *PostController) Delete() {
	c.Data["json"] = map[string]interface{}{"code": 400, "msg": "not implemented"}
	c.ServeJSON()
}
