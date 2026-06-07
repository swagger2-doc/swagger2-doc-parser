package controllers

import (
	"net/http"
	"strconv"

	"github.com/labstack/echo/v4"

	"github.com/swagger2-doc/golang-echo-api-server/models"
	"github.com/swagger2-doc/golang-echo-api-server/services"
)

type UserController struct {
	service *services.UserService
}

func NewUserController() *UserController {
	return &UserController{service: services.NewUserService()}
}

// GetUserPage  godoc
// @Summary      获取用户分页列表
// @Description  分页查询系统用户
// @Tags        UserController
// @Accept      json
// @Produce     json
// @Success     200 {object} response.Response{data=[]models.SysUser}
// @Router      /api/v1/user/page [get]
func (ctr *UserController) GetPage(c echo.Context) error {
	users, err := ctr.service.GetPage()
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "data": users})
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
func (ctr *UserController) GetByID(c echo.Context) error {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": "invalid id"})
	}
	u, err := ctr.service.GetByID(id)
	if err != nil {
		return c.JSON(http.StatusNotFound, map[string]interface{}{"code": 404, "msg": "not found"})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "data": u})
}

// CreateUser  godoc
// @Summary      创建用户
// @Description  创建新用户
// @Tags        UserController
// @Accept      json
// @Produce     json
// @Param       user body models.SysUser true "用户信息"
// @Success     200 {object} response.Response
// @Router      /api/v1/user [post]
func (ctr *UserController) Create(c echo.Context) error {
	var user models.SysUser
	if err := c.Bind(&user); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": err.Error()})
	}
	if err := ctr.service.Create(&user); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "msg": "created"})
}

// UpdateUser  godoc
// @Summary      更新用户
// @Description  更新用户信息
// @Tags        UserController
// @Accept      json
// @Produce     json
// @Param       id path int true "用户ID"
// @Param       user body models.SysUser true "用户信息"
// @Success     200 {object} response.Response
// @Router      /api/v1/user/{id} [put]
func (ctr *UserController) Update(c echo.Context) error {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": "invalid id"})
	}
	var body map[string]interface{}
	if err := c.Bind(&body); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": err.Error()})
	}
	if err := ctr.service.Update(id, body); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "msg": "updated"})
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
func (ctr *UserController) Delete(c echo.Context) error {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": "invalid id"})
	}
	if err := ctr.service.Delete(id); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "msg": "deleted"})
}
