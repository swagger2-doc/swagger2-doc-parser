package services

import (
	"github.com/swagger2-doc/golang-gin-api-server/dao"
	"github.com/swagger2-doc/golang-gin-api-server/models"
)

// DeptService 部门业务逻辑
type DeptService struct{}

func (s *DeptService) GetTree() (interface{}, error) {
	return dao.GetDeptTree()
}

func (s *DeptService) GetByID(id int64) (interface{}, error) {
	return dao.GetDeptById(id)
}

func (s *DeptService) Create(d *models.Dept) error {
	dept := &models.SysDept{
		Name:      d.Name,
		ParentId:  d.ParentID,
		SortOrder: d.SortOrder,
		Leader:    &d.Leader,
		Phone:     &d.Phone,
		Status:    d.Status,
	}
	return dao.CreateDept(dept)
}
