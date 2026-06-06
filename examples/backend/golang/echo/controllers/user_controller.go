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

func (ctr *UserController) GetPage(c echo.Context) error {
	users, err := ctr.service.GetPage()
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "data": users})
}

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
