package controllers

import (
	"net/http"
	"strconv"

	"github.com/labstack/echo/v4"

	"github.com/swagger2-doc/golang-echo-api-server/models"
	"github.com/swagger2-doc/golang-echo-api-server/services"
)

type DeptController struct {
	service *services.DeptService
}

func NewDeptController() *DeptController {
	return &DeptController{service: services.NewDeptService()}
}

// GetDeptTree  godoc
// @Summary      获取部门树
// @Description  获取部门树形结构
// @Tags        DeptController
// @Accept      json
// @Produce     json
// @Success     200 {object} response.Response{data=[]models.SysDept}
// @Router      /api/v1/dept/tree [get]
func (ctr *DeptController) GetTree(c echo.Context) error {
	depts, err := ctr.service.GetTree()
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "data": depts})
}

// GetDeptByID  godoc
// @Summary      根据ID获取部门
// @Description  根据部门ID获取部门详细信息
// @Tags        DeptController
// @Accept      json
// @Produce     json
// @Param       id path int true "部门ID"
// @Success     200 {object} response.Response{data=models.SysDept}
// @Failure     404 {object} response.Response
// @Router      /api/v1/dept/{id} [get]
func (ctr *DeptController) GetByID(c echo.Context) error {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": "invalid id"})
	}
	d, err := ctr.service.GetByID(id)
	if err != nil {
		return c.JSON(http.StatusNotFound, map[string]interface{}{"code": 404, "msg": "not found"})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "data": d})
}

// CreateDept  godoc
// @Summary      创建部门
// @Description  创建新部门
// @Tags        DeptController
// @Accept      json
// @Produce     json
// @Param       dept body models.SysDept true "部门信息"
// @Success     200 {object} response.Response
// @Router      /api/v1/dept [post]
func (ctr *DeptController) Create(c echo.Context) error {
	var dept models.SysDept
	if err := c.Bind(&dept); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": err.Error()})
	}
	if err := ctr.service.Create(&dept); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "msg": "created"})
}
