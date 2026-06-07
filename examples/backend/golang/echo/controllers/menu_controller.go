package controllers

import (
	"net/http"
	"strconv"

	"github.com/labstack/echo/v4"

	"github.com/swagger2-doc/golang-echo-api-server/services"
)

type MenuController struct {
	service *services.MenuService
}

func NewMenuController() *MenuController {
	return &MenuController{service: services.NewMenuService()}
}

// GetMenuTree  godoc
// @Summary      获取菜单树
// @Description  获取菜单树形结构
// @Tags        MenuController
// @Accept      json
// @Produce     json
// @Success     200 {object} response.Response{data=[]models.SysMenu}
// @Router      /api/v1/menu/tree [get]
func (ctr *MenuController) GetTree(c echo.Context) error {
	menus, err := ctr.service.GetTree()
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "data": menus})
}

// GetMenuByID  godoc
// @Summary      根据ID获取菜单
// @Description  根据菜单ID获取菜单详细信息
// @Tags        MenuController
// @Accept      json
// @Produce     json
// @Param       id path int true "菜单ID"
// @Success     200 {object} response.Response{data=models.SysMenu}
// @Failure     404 {object} response.Response
// @Router      /api/v1/menu/{id} [get]
func (ctr *MenuController) GetByID(c echo.Context) error {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": "invalid id"})
	}
	m, err := ctr.service.GetByID(id)
	if err != nil {
		return c.JSON(http.StatusNotFound, map[string]interface{}{"code": 404, "msg": "not found"})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "data": m})
}
