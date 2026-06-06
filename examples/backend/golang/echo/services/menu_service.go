package services

import (
	"github.com/swagger2-doc/golang-echo-api-server/dao"
	"github.com/swagger2-doc/golang-echo-api-server/models"
)

type MenuService struct{}

func NewMenuService() *MenuService {
	return &MenuService{}
}

func (s *MenuService) GetTree() ([]models.SysMenu, error) {
	return dao.GetMenuTree()
}

func (s *MenuService) GetByID(id int64) (*models.SysMenu, error) {
	return dao.GetMenuById(id)
}
