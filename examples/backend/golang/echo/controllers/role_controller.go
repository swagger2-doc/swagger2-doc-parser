package controllers

import (
	"net/http"
	"strconv"

	"github.com/labstack/echo/v4"

	"github.com/swagger2-doc/golang-echo-api-server/models"
	"github.com/swagger2-doc/golang-echo-api-server/services"
)

type RoleController struct {
	service *services.RoleService
}

func NewRoleController() *RoleController {
	return &RoleController{service: services.NewRoleService()}
}

// GetRolePage  godoc
// @Summary      获取角色分页列表
// @Description  分页查询系统角色
// @Tags        RoleController
// @Accept      json
// @Produce     json
// @Success     200 {object} response.Response{data=[]models.SysRole}
// @Router      /api/v1/role/page [get]
func (ctr *RoleController) GetPage(c echo.Context) error {
	roles, err := ctr.service.GetPage()
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "data": roles})
}

// GetRoleByID  godoc
// @Summary      根据ID获取角色
// @Description  根据角色ID获取角色详细信息
// @Tags        RoleController
// @Accept      json
// @Produce     json
// @Param       id path int true "角色ID"
// @Success     200 {object} response.Response{data=models.SysRole}
// @Failure     404 {object} response.Response
// @Router      /api/v1/role/{id} [get]
func (ctr *RoleController) GetByID(c echo.Context) error {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": "invalid id"})
	}
	r, err := ctr.service.GetByID(id)
	if err != nil {
		return c.JSON(http.StatusNotFound, map[string]interface{}{"code": 404, "msg": "not found"})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "data": r})
}

// CreateRole  godoc
// @Summary      创建角色
// @Description  创建新角色
// @Tags        RoleController
// @Accept      json
// @Produce     json
// @Param       role body models.SysRole true "角色信息"
// @Success     200 {object} response.Response
// @Router      /api/v1/role [post]
func (ctr *RoleController) Create(c echo.Context) error {
	var role models.SysRole
	if err := c.Bind(&role); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": err.Error()})
	}
	if err := ctr.service.Create(&role); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "msg": "created"})
}

// UpdateRole  godoc
// @Summary      更新角色
// @Description  更新角色信息
// @Tags        RoleController
// @Accept      json
// @Produce     json
// @Param       id path int true "角色ID"
// @Param       role body models.SysRole true "角色信息"
// @Success     200 {object} response.Response
// @Router      /api/v1/role/{id} [put]
func (ctr *RoleController) Update(c echo.Context) error {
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

// DeleteRole  godoc
// @Summary      删除角色
// @Description  根据ID删除角色（软删除）
// @Tags        RoleController
// @Accept      json
// @Produce     json
// @Param       id path int true "角色ID"
// @Success     200 {object} response.Response
// @Router      /api/v1/role/{id} [delete]
func (ctr *RoleController) Delete(c echo.Context) error {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": "invalid id"})
	}
	if err := ctr.service.Delete(id); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "msg": "deleted"})
}
