package services

import (
	"github.com/swagger2-doc/golang-gin-api-server/dao"
)

// MenuService 菜单业务逻辑
type MenuService struct{}

func (s *MenuService) GetTree() (interface{}, error) {
	return dao.GetMenuTree()
}

func (s *MenuService) GetByID(id int64) (interface{}, error) {
	return dao.GetMenuById(id)
}
