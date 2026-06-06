package controllers

import (
	"net/http"

	"github.com/labstack/echo/v4"

	"github.com/swagger2-doc/golang-echo-api-server/services"
)

type PostController struct {
	service *services.PostService
}

func NewPostController() *PostController {
	return &PostController{service: services.NewPostService()}
}

func (ctr *PostController) GetPage(c echo.Context) error {
	posts, err := ctr.service.GetPage()
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]interface{}{"code": 0, "data": posts})
}
